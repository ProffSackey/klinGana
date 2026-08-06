import { auth } from "@/auth";
import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
const supabase = supabaseUrl && supabaseRoleKey ? createClient(supabaseUrl, supabaseRoleKey) : null;

const VALID_STATUSES = ["Normal", "Warning", "Critical"] as const;

type WasteBin = {
  id: string;
  name: string;
  location: string;
  assignedUserName: string;
  assignedUserContact: string;
  fillLevel: number;
  temperature: number;
  status: typeof VALID_STATUSES[number];
  lastUpdated: string;
};

export async function GET() {
  const session = await auth();

  if ((session?.user as any)?.role !== "admin") {
    return NextResponse.json(
      { message: "Unauthorized - Admin access required" },
      { status: 403 }
    );
  }

  if (!supabase) {
    return NextResponse.json({ message: "Supabase is not configured" }, { status: 500 });
  }

  const { data, error } = await supabase
    .from('waste_bins')
    .select('id, name, location_name, assigned_user_id, fill_level, temperature, status, last_reported_at, metadata, profiles(full_name, phone)')
    .order('updated_at', { ascending: false });

  if (error) {
    return NextResponse.json({ message: error.message }, { status: 500 });
  }

  const bins = (data || []).map((bin: any) => ({
    id: bin.id,
    name: bin.name,
    location: bin.location_name || bin.location,
    assignedUserName:
      bin.profiles?.full_name ||
      bin.assigned_user_name ||
      bin.metadata?.assignedUserName ||
      "Unassigned",
    assignedUserContact:
      bin.profiles?.phone ||
      bin.assigned_user_contact ||
      bin.metadata?.assignedUserContact ||
      "Unknown",
    fillLevel: bin.fill_level,
    temperature: bin.temperature,
    status: bin.status,
    lastUpdated: bin.last_reported_at || bin.updated_at || "Unknown",
  }));

  return NextResponse.json({ bins });
}

export async function POST(request: NextRequest) {
  const session = await auth();

  if ((session?.user as any)?.role !== "admin") {
    return NextResponse.json(
      { message: "Unauthorized - Admin access required" },
      { status: 403 }
    );
  }

  if (!supabase) {
    return NextResponse.json({ message: "Supabase is not configured" }, { status: 500 });
  }

  const payload = await request.json();
  const name = String(payload.name || "").trim();
  const assignedUserName = String(payload.assignedUserName || "").trim();
  const assignedUserContact = String(payload.assignedUserContact || "").trim();
  const fillLevel = Number(payload.fillLevel || 0);

  if (!name || !assignedUserName || !assignedUserContact || Number.isNaN(fillLevel)) {
    return NextResponse.json(
      { message: "Bin name, assigned user, and contact are required." },
      { status: 400 }
    );
  }

  const newBin: any = {
    name,
    fill_level: Math.min(Math.max(fillLevel, 0), 100),
    last_reported_at: new Date().toISOString(),
    metadata: {
      assignedUserName,
      assignedUserContact,
    },
  };

  if (payload.assignedUserId) {
    newBin.assigned_user_id = payload.assignedUserId;
  }

  const { data, error } = await supabase
    .from('waste_bins')
    .insert(newBin)
    .select()
    .single();

  if (error) {
    return NextResponse.json({ message: error.message }, { status: 500 });
  }

  return NextResponse.json(data, { status: 201 });
}
