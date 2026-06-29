import { auth } from "@/auth";
import { NextRequest, NextResponse } from "next/server";

// Demo users data (in-memory storage for demo)
let DEMO_USERS = [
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

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { params } = context;
    const { id } = await params;
    const session = await auth();

    // Check if user is admin
    if ((session?.user as any)?.role !== "admin") {
      return NextResponse.json(
        { message: "Unauthorized - Admin access required" },
        { status: 403 }
      );
    }

    const { role } = await request.json();

    if (!role || !["user", "admin"].includes(role)) {
      return NextResponse.json(
        { message: "Invalid role" },
        { status: 400 }
      );
    }

    // Find and update user in demo data
    const userIndex = DEMO_USERS.findIndex(u => u.id === id);
    if (userIndex === -1) {
      return NextResponse.json(
        { message: "User not found" },
        { status: 404 }
      );
    }

    DEMO_USERS[userIndex].role = role;
    return NextResponse.json(DEMO_USERS[userIndex]);
  } catch (error: any) {
    console.error("Update error:", error);
    return NextResponse.json(
      { message: error.message || "Failed to update user" },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { params } = context;
    const { id } = await params;
    const session = await auth();

    // Check if user is admin
    if ((session?.user as any)?.role !== "admin") {
      return NextResponse.json(
        { message: "Unauthorized - Admin access required" },
        { status: 403 }
      );
    }

    // Remove user from demo data
    DEMO_USERS = DEMO_USERS.filter(u => u.id !== id);

    return NextResponse.json({ message: "User deleted successfully" });
  } catch (error: any) {
    console.error("Delete error:", error);
    return NextResponse.json(
      { message: error.message || "Failed to delete user" },
      { status: 500 }
    );
  }
}
