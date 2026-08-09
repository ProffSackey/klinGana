import { auth } from "@/auth";
import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
const supabase = supabaseUrl && supabaseRoleKey ? createClient(supabaseUrl, supabaseRoleKey) : null;

type SessionUserWithRole = {
  role?: string;
};

type CollectionRow = {
  id: string;
  collected_at: string;
  fill_level_before?: number | null;
  fill_level_after?: number | null;
  notes?: string | null;
  profiles?: {
    full_name?: string | null;
  } | null;
};

export async function GET(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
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
    .from("bin_collections")
    .select("id, collected_at, fill_level_before, fill_level_after, notes, profiles(full_name)")
    .eq("bin_id", id)
    .order("collected_at", { ascending: false });

  if (error) {
    return NextResponse.json({ message: error.message }, { status: 500 });
  }

  const collections = ((data || []) as CollectionRow[]).map((collection) => ({
    id: collection.id,
    collected_at: collection.collected_at,
    fillLevelBefore: collection.fill_level_before,
    fillLevelAfter: collection.fill_level_after,
    notes: collection.notes || "",
    collectedBy: collection.profiles?.full_name || "Admin",
  }));

  return NextResponse.json({ collections });
}
