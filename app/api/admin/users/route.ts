import { auth } from "@/auth";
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
  {
    id: "3",
    name: "Marcus Johnson",
    email: "marcus@example.com",
    role: "user",
    created_at: new Date("2026-02-20").toISOString(),
  },
  {
    id: "4",
    name: "Sarah Williams",
    email: "sarah@example.com",
    role: "user",
    created_at: new Date("2026-03-05").toISOString(),
  },
  {
    id: "5",
    name: "David Brown",
    email: "david@example.com",
    role: "user",
    created_at: new Date("2026-03-10").toISOString(),
  },
];

export async function GET(request: NextRequest) {
  try {
    const session = await auth();

    // Check if user is admin
    if ((session?.user as any)?.role !== "admin") {
      return NextResponse.json(
        { message: "Unauthorized - Admin access required" },
        { status: 403 }
      );
    }

    // Return demo users
    return NextResponse.json({ users: DEMO_USERS });
  } catch (error: any) {
    console.error("Error fetching users:", error);
    return NextResponse.json(
      { message: error.message || "Failed to fetch users" },
      { status: 500 }
    );
  }
}
