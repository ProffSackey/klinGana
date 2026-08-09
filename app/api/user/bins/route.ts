import { auth } from "@/auth";
import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
const supabase = supabaseUrl && supabaseRoleKey ? createClient(supabaseUrl, supabaseRoleKey) : null;
const BIN_SELECT =
  "id, public_id, name, location_name, fill_level, status, last_reported_at, updated_at, metadata";

type SessionUserWithId = {
  id?: string;
};

type DbBinRow = {
  id: string;
  public_id?: string | null;
  name: string;
  location_name?: string | null;
  fill_level: number;
  status: string;
  last_reported_at?: string | null;
  updated_at?: string | null;
  metadata?: {
    assignedUserName?: string;
    assignedUserContact?: string;
  } | null;
};

function formatBin(bin: DbBinRow) {
  return {
    id: bin.id,
    publicId: bin.public_id || undefined,
    name: bin.name,
    location: bin.location_name || "",
    fillLevel: bin.fill_level,
    status: bin.status,
    lastUpdated: bin.last_reported_at || bin.updated_at || undefined,
    assignedUserName: bin.metadata?.assignedUserName || "",
    assignedUserContact: bin.metadata?.assignedUserContact || "",
  };
}

export async function GET() {
  const session = await auth();
  const userId = (session?.user as SessionUserWithId | undefined)?.id;

  if (!userId) {
    return NextResponse.json({ message: "Unauthorized - Sign in required" }, { status: 401 });
  }

  if (!supabase) {
    return NextResponse.json({ message: "Supabase is not configured" }, { status: 500 });
  }

  const { data, error } = await supabase
    .from("waste_bins")
    .select(BIN_SELECT)
    .eq("assigned_user_id", userId)
    .order("updated_at", { ascending: false });

  if (error) {
    return NextResponse.json({ message: error.message }, { status: 500 });
  }

  return NextResponse.json({ bins: ((data || []) as DbBinRow[]).map(formatBin) });
}
