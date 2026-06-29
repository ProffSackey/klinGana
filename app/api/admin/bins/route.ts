import { auth } from "@/auth";
import { NextRequest, NextResponse } from "next/server";
import { DEMO_BINS, type WasteBin } from "./data";

export async function GET() {
  const session = await auth();

  if ((session?.user as any)?.role !== "admin") {
    return NextResponse.json(
      { message: "Unauthorized - Admin access required" },
      { status: 403 }
    );
  }

  return NextResponse.json({ bins: DEMO_BINS });
}

export async function POST(request: NextRequest) {
  const session = await auth();

  if ((session?.user as any)?.role !== "admin") {
    return NextResponse.json(
      { message: "Unauthorized - Admin access required" },
      { status: 403 }
    );
  }

  const payload = await request.json();
  const name = String(payload.name || "").trim();
  const location = String(payload.location || "").trim();
  const assignedUserName = String(payload.assignedUserName || "").trim();
  const assignedUserContact = String(payload.assignedUserContact || "").trim();
  const fillLevel = Number(payload.fillLevel);
  const temperature = Number(payload.temperature);
  const status = String(payload.status || "Normal") as WasteBin["status"];

  if (!name || !location || !assignedUserName || !assignedUserContact || Number.isNaN(fillLevel) || Number.isNaN(temperature)) {
    return NextResponse.json(
      { message: "Bin name, location, fill level, and temperature are required." },
      { status: 400 }
    );
  }

  if (!["Normal", "Warning", "Critical"].includes(status)) {
    return NextResponse.json(
      { message: "Invalid bin status." },
      { status: 400 }
    );
  }

  const newBin: WasteBin = {
    id: `bin-${Date.now()}`,
    name,
    location,
    assignedUserName,
    assignedUserContact,
    fillLevel: Math.min(Math.max(fillLevel, 0), 100),
    temperature,
    status,
    lastUpdated: "Just now",
  };

  DEMO_BINS.unshift(newBin);

  return NextResponse.json(newBin, { status: 201 });
}
