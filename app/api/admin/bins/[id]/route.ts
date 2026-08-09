import { auth } from "@/auth";
import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
const supabase = supabaseUrl && supabaseRoleKey ? createClient(supabaseUrl, supabaseRoleKey) : null;

const VALID_STATUSES = ["Normal", "Warning", "Critical"] as const;
const VALID_COLLECTION_STATUSES = ["idle", "to_dump", "dumped"] as const;

type SessionUserWithRole = {
  id?: string;
  role?: string;
};

type BinMetadata = {
  assignedUserName?: string;
  assignedUserContact?: string;
  collectionStatus?: string;
  collectionStatusUpdatedAt?: string;
  [key: string]: unknown;
};

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const { params } = context;
  const { id } = await params;
  const session = await auth();
  const sessionUser = session?.user as SessionUserWithRole | undefined;

  if (sessionUser?.role !== "admin") {
    return NextResponse.json(
      { message: "Unauthorized - Admin access required" },
      { status: 403 }
    );
  }

  if (!supabase) {
    return NextResponse.json({ message: "Supabase is not configured" }, { status: 500 });
  }

  const payload = await request.json();
  const updates: Record<string, unknown> = {};
  const metadataUpdates: BinMetadata = {};

  if (payload.name) updates.name = String(payload.name).trim();
  if (payload.location) updates.location_name = String(payload.location).trim();
  if (payload.fillLevel !== undefined && !Number.isNaN(Number(payload.fillLevel))) {
    updates.fill_level = Math.min(Math.max(Number(payload.fillLevel), 0), 100);
  }
  if (payload.assignedUserName) {
    metadataUpdates.assignedUserName = String(payload.assignedUserName).trim();
  }
  if (payload.assignedUserContact) {
    metadataUpdates.assignedUserContact = String(payload.assignedUserContact).trim();
  }
  if (payload.status && VALID_STATUSES.includes(payload.status)) {
    updates.status = payload.status;
  }
  if (
    payload.collectionStatus &&
    VALID_COLLECTION_STATUSES.includes(payload.collectionStatus)
  ) {
    metadataUpdates.collectionStatus = payload.collectionStatus;
    metadataUpdates.collectionStatusUpdatedAt = new Date().toISOString();
  }

  let existingFillLevel: number | null = null;

  if (Object.keys(metadataUpdates).length > 0) {
    const { data: existingBin, error: existingBinError } = await supabase
      .from("waste_bins")
      .select("metadata, fill_level")
      .eq("id", id)
      .single();

    if (existingBinError) {
      return NextResponse.json({ message: existingBinError.message }, { status: 500 });
    }

    updates.metadata = {
      ...((existingBin?.metadata || {}) as BinMetadata),
      ...metadataUpdates,
    };
    existingFillLevel = typeof existingBin?.fill_level === "number" ? existingBin.fill_level : null;
  }

  if (Object.keys(updates).length === 0) {
    return NextResponse.json({ message: "No valid updates provided" }, { status: 400 });
  }
  updates.last_reported_at = new Date().toISOString();

  const { data, error } = await supabase
    .from('waste_bins')
    .update(updates)
    .eq('id', id)
    .select()
    .single();

  if (error) {
    return NextResponse.json({ message: error.message }, { status: 500 });
  }

  if (!data) {
    return NextResponse.json({ message: "Bin not found" }, { status: 404 });
  }

  if (payload.collectionStatus === "dumped") {
    const { error: collectionError } = await supabase
      .from("bin_collections")
      .insert({
        bin_id: id,
        collected_by: sessionUser?.id || null,
        collected_at: new Date().toISOString(),
        fill_level_before: existingFillLevel,
        fill_level_after: null,
        notes: "Marked dumped by admin",
      });

    if (collectionError) {
      return NextResponse.json({ message: collectionError.message }, { status: 500 });
    }
  }

  return NextResponse.json(data);
}

export async function DELETE(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const { params } = context;
  const { id } = await params;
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

  const { error } = await supabase
    .from('waste_bins')
    .delete()
    .eq('id', id);

  if (error) {
    return NextResponse.json({ message: error.message }, { status: 500 });
  }

  return NextResponse.json({ message: "Bin deleted successfully" });
}
