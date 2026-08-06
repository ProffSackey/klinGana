import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
const supabase = supabaseUrl && supabaseRoleKey ? createClient(supabaseUrl, supabaseRoleKey) : null;

export async function POST(request: NextRequest) {
  try {
    const { name, email, password } = await request.json();

    if (!name || !email || !password) {
      return NextResponse.json(
        { message: "Missing required fields" },
        { status: 400 }
      );
    }

    if (!supabase) {
      return NextResponse.json({ message: "Supabase is not configured" }, { status: 500 });
    }

    const { data, error } = await supabase.auth.admin.createUser({
      email,
      password,
      user_metadata: { full_name: name },
      email_confirm: true,
    });

    if (error) {
      return NextResponse.json({ message: error.message }, { status: 400 });
    }

    const user = data.user || data;
    if (!user?.id) {
      return NextResponse.json({ message: "Failed to create user" }, { status: 500 });
    }

    const profile = {
      id: user.id,
      full_name: name,
      role: "user",
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };

    const { error: profileError } = await supabase.from("profiles").insert(profile);
    if (profileError) {
      return NextResponse.json({ message: profileError.message }, { status: 500 });
    }

    return NextResponse.json(
      { message: "User created successfully", user: { id: user.id, email: user.email, name } },
      { status: 201 }
    );
  } catch (error: any) {
    console.error("Signup error:", error);
    return NextResponse.json(
      { message: error.message || "Signup failed" },
      { status: 500 }
    );
  }
}
