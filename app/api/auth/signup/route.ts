import { NextRequest, NextResponse } from "next/server";

// Demo users data
const DEMO_USERS = [
  {
    id: "1",
    name: "John Collector",
    email: "user@example.com",
    role: "user",
    created_at: new Date("2026-01-15").toISOString(),
  },
  {
    id: "2",
    name: "Admin Manager",
    email: "admin@example.com",
    role: "admin",
    created_at: new Date("2026-01-01").toISOString(),
  },
];

export async function POST(request: NextRequest) {
  try {
    const { name, email, password } = await request.json();

    if (!name || !email || !password) {
      return NextResponse.json(
        { message: "Missing required fields" },
        { status: 400 }
      );
    }

    // Check if user already exists (demo mode)
    const existingUser = DEMO_USERS.find(u => u.email === email);
    if (existingUser) {
      return NextResponse.json(
        { message: "Email already registered" },
        { status: 409 }
      );
    }

    // Create new user (demo mode)
    const newUser = {
      id: (DEMO_USERS.length + 1).toString(),
      name,
      email,
      role: "user",
      created_at: new Date().toISOString(),
    };

    DEMO_USERS.push(newUser);

    return NextResponse.json(
      { message: "User created successfully", user: newUser },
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
