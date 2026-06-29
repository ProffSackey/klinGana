import { auth } from "@/auth";
import { NextRequest, NextResponse } from "next/server";
import { DEMO_BINS, type WasteBin } from "../data";

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const { params } = context;
  const { id } = await params;
  const session = await auth();

  if ((session?.user as any)?.role !== "admin") {
    return NextResponse.json(
      { message: "Unauthorized - Admin access required" },
      { status: 403 }
    );
  }

  const payload = await request.json();
  const name = payload.name ? String(payload.name).trim() : undefined;
  const location = payload.location ? String(payload.location).trim() : undefined;
  const fillLevel = payload.fillLevel !== undefined ? Number(payload.fillLevel) : undefined;
  const temperature = payload.temperature !== undefined ? Number(payload.temperature) : undefined;
  const status = payload.status ? String(payload.status) as WasteBin["status"] : undefined;

  const index = DEMO_BINS.findIndex((bin) => bin.id === id);

  if (index === -1) {
    return NextResponse.json({ message: "Bin not found" }, { status: 404 });
  }

  const updatedBin = { ...DEMO_BINS[index] };

  if (name) updatedBin.name = name;
  if (location) updatedBin.location = location;
  if (fillLevel !== undefined && !Number.isNaN(fillLevel)) {
    updatedBin.fillLevel = Math.min(Math.max(fillLevel, 0), 100);
  }
  if (temperature !== undefined && !Number.isNaN(temperature)) {
    updatedBin.temperature = temperature;
  }
  if (status && ["Normal", "Warning", "Critical"].includes(status)) {
    updatedBin.status = status;
  }

  updatedBin.lastUpdated = "Just now";
  DEMO_BINS[index] = updatedBin;

  return NextResponse.json(updatedBin);
}

export async function DELETE(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const { params } = context;
  const { id } = await params;
  const session = await auth();

  if ((session?.user as any)?.role !== "admin") {
    return NextResponse.json(
      { message: "Unauthorized - Admin access required" },
      { status: 403 }
    );
  }

  const index = DEMO_BINS.findIndex((bin) => bin.id === id);
  if (index === -1) {
    return NextResponse.json({ message: "Bin not found" }, { status: 404 });
  }

  DEMO_BINS.splice(index, 1);

  return NextResponse.json({ message: "Bin deleted successfully" });
}
