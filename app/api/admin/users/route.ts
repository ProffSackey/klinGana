import { auth } from "@/auth";
import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
const supabase = supabaseUrl && supabaseRoleKey ? createClient(supabaseUrl, supabaseRoleKey) : null;
const VALID_ROLES = ["user", "admin"] as const;

type SessionUserWithRole = {
  role?: string;
};

type ProfileRow = {
  id: string;
  full_name?: string | null;
  role?: string | null;
  phone?: string | null;
  address?: string | null;
  latitude?: number | null;
  longitude?: number | null;
  created_at?: string | null;
};

type AuthUserRow = {
  id: string;
  email?: string;
  phone?: string;
  created_at?: string;
  user_metadata?: {
    full_name?: string;
    name?: string;
  };
  app_metadata?: {
    role?: string;
  };
};

type BinAssignmentRow = {
  public_id?: string | null;
  assigned_user_id?: string | null;
};

function getErrorMessage(error: unknown, fallback: string) {
  return error instanceof Error ? error.message : fallback;
}

export async function GET() {
  try {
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

    const [
      { data: profilesData, error: profilesError },
      { data: binsData, error: binsError },
    ] = await Promise.all([
      supabase
        .from('profiles')
        .select('id, full_name, role, phone, address, latitude, longitude, created_at'),
      supabase
        .from('waste_bins')
        .select('public_id, assigned_user_id'),
    ]);

    if (profilesError || binsError) {
      return NextResponse.json(
        { message: (profilesError || binsError)?.message || "Failed to fetch data" },
        { status: 500 }
      );
    }

    const { data: authUsersData, error: authUsersError } = await supabase.auth.admin.listUsers({
      page: 1,
      perPage: 1000,
    });

    if (authUsersError) {
      console.warn("Unable to list Supabase auth users:", authUsersError.message);
    }

    const profiles = (profilesData || []) as ProfileRow[];
    const authUsers = authUsersError ? [] : (authUsersData?.users || []) as AuthUserRow[];
    const binAssignments = (binsData || []) as BinAssignmentRow[];

    const binCodesByUser: Record<string, string[]> = {};
    binAssignments.forEach((bin) => {
      if (!bin.assigned_user_id || !bin.public_id) return;
      binCodesByUser[bin.assigned_user_id] = binCodesByUser[bin.assigned_user_id] || [];
      binCodesByUser[bin.assigned_user_id].push(bin.public_id);
    });

    const authUsersById = new Map(authUsers.map((user) => [user.id, user]));
    const profilesById = new Map(profiles.map((profile) => [profile.id, profile]));
    const ids = new Set<string>([
      ...profiles.map((profile) => profile.id),
      ...authUsers.map((user) => user.id),
    ]);

    const users = Array.from(ids).map((id) => {
      const profile = profilesById.get(id);
      const authUser = authUsersById.get(id);

      return {
        id,
        email: authUser?.email || "",
        name:
          profile?.full_name ||
          authUser?.user_metadata?.full_name ||
          authUser?.user_metadata?.name ||
          authUser?.email ||
          "",
        full_name: profile?.full_name || authUser?.user_metadata?.full_name || "",
        role: profile?.role || authUser?.app_metadata?.role || "user",
        phone: profile?.phone || authUser?.phone || "",
        address: profile?.address,
        latitude: profile?.latitude,
        longitude: profile?.longitude,
        created_at: profile?.created_at || authUser?.created_at,
        binCodes: binCodesByUser[id] || [],
      };
    });

    return NextResponse.json({ users });
  } catch (error: unknown) {
    console.error("Error fetching users:", error);
    return NextResponse.json(
      { message: getErrorMessage(error, "Failed to fetch users") },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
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

    const payload = await request.json();
    const name = String(payload.name || "").trim();
    const email = String(payload.email || "").trim().toLowerCase();
    const phone = String(payload.phone || "").trim();
    const password = String(payload.password || "");
    const role = String(payload.role || "user").trim();

    if (!name || !email || !password) {
      return NextResponse.json(
        { message: "Name, email, and password are required." },
        { status: 400 }
      );
    }

    if (password.length < 6) {
      return NextResponse.json(
        { message: "Password must be at least 6 characters." },
        { status: 400 }
      );
    }

    if (!VALID_ROLES.includes(role as typeof VALID_ROLES[number])) {
      return NextResponse.json({ message: "Invalid role" }, { status: 400 });
    }

    const { data, error } = await supabase.auth.admin.createUser({
      email,
      password,
      user_metadata: { full_name: name, phone },
      app_metadata: { role },
      email_confirm: true,
    });

    if (error) {
      return NextResponse.json({ message: error.message }, { status: 400 });
    }

    const user = data.user;
    if (!user?.id) {
      return NextResponse.json({ message: "Failed to create user" }, { status: 500 });
    }

    const { error: metadataError } = await supabase.auth.admin.updateUserById(user.id, {
      app_metadata: { role },
    });

    if (metadataError) {
      await supabase.auth.admin.deleteUser(user.id).catch(() => null);
      return NextResponse.json({ message: metadataError.message }, { status: 500 });
    }

    const profile = {
      id: user.id,
      full_name: name,
      role,
      phone: phone || null,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };

    const { data: profileData, error: profileError } = await supabase
      .from("profiles")
      .upsert(profile, { onConflict: "id" })
      .select("id, full_name, role, phone, created_at")
      .single();

    if (profileError) {
      await supabase.auth.admin.deleteUser(user.id).catch(() => null);
      return NextResponse.json({ message: profileError.message }, { status: 500 });
    }

    return NextResponse.json(
      {
        user: {
          id: user.id,
          email: user.email || email,
          name: profileData.full_name,
          full_name: profileData.full_name,
          phone: profileData.phone || "",
          role: profileData.role,
          created_at: profileData.created_at,
          binCodes: [],
        },
      },
      { status: 201 }
    );
  } catch (error: unknown) {
    console.error("Create user error:", error);
    return NextResponse.json(
      { message: getErrorMessage(error, "Failed to create user") },
      { status: 500 }
    );
  }
}
