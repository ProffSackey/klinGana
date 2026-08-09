import { auth } from "@/auth";
import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
const supabase = supabaseUrl && supabaseRoleKey ? createClient(supabaseUrl, supabaseRoleKey) : null;
const BIN_SELECT =
  'id, public_id, name, location_name, assigned_user_id, fill_level, status, last_reported_at, updated_at, metadata, profiles(full_name, phone)';

type WasteBin = {
  id: string;
  publicId?: string;
  name: string;
  location: string;
  assignedUserName: string;
  assignedUserContact: string;
  fillLevel: number;
  status: string;
  collectionStatus?: string;
  collectionStatusUpdatedAt?: string;
  lastUpdated: string;
  updated_at?: string;
};

type SessionUserWithRole = {
  role?: string;
};

type DbBinRow = {
  id: string;
  public_id?: string | null;
  name: string;
  location_name?: string | null;
  fill_level: number;
  status: WasteBin["status"];
  last_reported_at?: string | null;
  updated_at?: string | null;
  metadata?: {
    assignedUserName?: string;
    assignedUserContact?: string;
    collectionStatus?: string;
    collectionStatusUpdatedAt?: string;
  } | null;
  profiles?: {
    full_name?: string | null;
    phone?: string | null;
  } | null;
};

type CreateBinPayload = {
  publicId?: unknown;
  name?: unknown;
  assignedUserName?: unknown;
  assignedUserContact?: unknown;
  assignedUserId?: unknown;
  fillLevel?: unknown;
};

function formatBin(bin: DbBinRow): WasteBin {
  return {
    id: bin.id,
    publicId: bin.public_id || undefined,
    name: bin.name,
    location: bin.location_name || "",
    assignedUserName:
      bin.profiles?.full_name ||
      bin.metadata?.assignedUserName ||
      "Unassigned",
    assignedUserContact:
      bin.profiles?.phone ||
      bin.metadata?.assignedUserContact ||
      "Unknown",
    fillLevel: bin.fill_level,
    status: bin.status,
    collectionStatus: bin.metadata?.collectionStatus || "idle",
    collectionStatusUpdatedAt: bin.metadata?.collectionStatusUpdatedAt,
    lastUpdated: bin.last_reported_at || bin.updated_at || "Unknown",
    updated_at: bin.last_reported_at || bin.updated_at || undefined,
  };
}

function makePublicId(name: string) {
  const slug = name
    .toUpperCase()
    .replace(/[^A-Z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 24);

  return `${slug || "BIN"}-${Date.now().toString(36).toUpperCase()}`;
}

export async function GET() {
  const session = await auth();

  if ((session?.user as SessionUserWithRole | undefined)?.role !== "admin") {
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
    .select(BIN_SELECT)
    .order('updated_at', { ascending: false });

  if (error) {
    return NextResponse.json({ message: error.message }, { status: 500 });
  }

  const bins = ((data || []) as DbBinRow[]).map(formatBin);

  return NextResponse.json({ bins });
}

export async function POST(request: NextRequest) {
  const session = await auth();

  if ((session?.user as SessionUserWithRole | undefined)?.role !== "admin") {
    return NextResponse.json(
      { message: "Unauthorized - Admin access required" },
      { status: 403 }
    );
  }

  if (!supabase) {
    return NextResponse.json({ message: "Supabase is not configured" }, { status: 500 });
  }

  const payload = (await request.json()) as CreateBinPayload;
  const name = String(payload.name || "").trim();
  const assignedUserName = String(payload.assignedUserName || "").trim();
  const assignedUserContact = String(payload.assignedUserContact || "").trim();
  const fillLevel = Number(payload.fillLevel || 0);

  if (!name || Number.isNaN(fillLevel)) {
    return NextResponse.json(
      { message: "Bin name is required." },
      { status: 400 }
    );
  }

  const newBin: {
    public_id: string;
    name: string;
    assigned_user_id?: string;
    fill_level: number;
    last_reported_at: string;
    metadata: {
      assignedUserName: string;
      assignedUserContact: string;
      collectionStatus: string;
    };
  } = {
    public_id: String(payload.publicId || "").trim() || makePublicId(name),
    name,
    fill_level: Math.min(Math.max(fillLevel, 0), 100),
    last_reported_at: new Date().toISOString(),
    metadata: {
      assignedUserName,
      assignedUserContact,
      collectionStatus: "idle",
    },
  };

  if (typeof payload.assignedUserId === "string" && payload.assignedUserId.trim()) {
    newBin.assigned_user_id = payload.assignedUserId;
  }

  const { data, error } = await supabase
    .from('waste_bins')
    .insert(newBin)
    .select(BIN_SELECT)
    .single();

  if (error) {
    return NextResponse.json({ message: error.message }, { status: 500 });
  }

  return NextResponse.json(formatBin(data as DbBinRow), { status: 201 });
}
