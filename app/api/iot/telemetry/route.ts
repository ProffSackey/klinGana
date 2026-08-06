import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
const supabase = supabaseUrl && supabaseRoleKey ? createClient(supabaseUrl, supabaseRoleKey) : null;

const requiredFields = [
  "device_uid",
  "bin_public_id",
  "fill_level",
  "temperature",
  "humidity",
  "battery_level",
  "latitude",
  "longitude",
  "status",
  "timestamp",
];

export async function POST(request: NextRequest) {
  if (!supabase) {
    return NextResponse.json({ message: "Supabase is not configured" }, { status: 500 });
  }

  const payload = await request.json();
  for (const key of requiredFields) {
    if (payload[key] === undefined || payload[key] === null) {
      return NextResponse.json({ message: `Missing required field: ${key}` }, { status: 400 });
    }
  }

  const deviceUid = String(payload.device_uid).trim();
  const binPublicId = String(payload.bin_public_id).trim();
  const fillLevel = Number(payload.fill_level);
  const temperature = Number(payload.temperature);
  const humidity = Number(payload.humidity);
  const batteryLevel = Number(payload.battery_level);
  const latitude = Number(payload.latitude);
  const longitude = Number(payload.longitude);
  const status = String(payload.status);
  const reportedAt = new Date(payload.timestamp).toISOString();

  const { data: deviceData, error: deviceError } = await supabase
    .from("iot_devices")
    .select("id")
    .eq("device_uid", deviceUid)
    .single();

  if (deviceError && deviceError.code !== "PGRST116") {
    return NextResponse.json({ message: deviceError.message }, { status: 500 });
  }

  let deviceId = deviceData?.id;
  if (!deviceId) {
    const { data: newDevice, error: insertDeviceError } = await supabase
      .from("iot_devices")
      .insert({
        device_uid: deviceUid,
        status: "online",
        battery_level: batteryLevel,
        last_seen: reportedAt,
      })
      .select("id")
      .single();

    if (insertDeviceError) {
      return NextResponse.json({ message: insertDeviceError.message }, { status: 500 });
    }

    deviceId = newDevice.id;
  } else {
    const { error: updateDeviceError } = await supabase
      .from("iot_devices")
      .update({
        status: "online",
        battery_level: batteryLevel,
        last_seen: reportedAt,
        updated_at: reportedAt,
      })
      .eq("id", deviceId);

    if (updateDeviceError) {
      return NextResponse.json({ message: updateDeviceError.message }, { status: 500 });
    }
  }

  const { data: binData, error: binError } = await supabase
    .from("waste_bins")
    .select("id")
    .eq("public_id", binPublicId)
    .single();

  let binId = binData?.id;
  if (!binId) {
    const { data: newBin, error: insertBinError } = await supabase
      .from("waste_bins")
      .insert({
        public_id: binPublicId,
        name: binPublicId,
        device_id: deviceId,
        location_name: payload.location_name || null,
        latitude,
        longitude,
        fill_level: fillLevel,
        temperature,
        humidity,
        battery_level: batteryLevel,
        status,
        last_reported_at: reportedAt,
      })
      .select("id")
      .single();

    if (insertBinError) {
      return NextResponse.json({ message: insertBinError.message }, { status: 500 });
    }

    binId = newBin.id;
  } else {
    const { error: updateBinError } = await supabase
      .from("waste_bins")
      .update({
        device_id: deviceId,
        latitude,
        longitude,
        fill_level: fillLevel,
        temperature,
        humidity,
        battery_level: batteryLevel,
        status,
        last_reported_at: reportedAt,
        updated_at: reportedAt,
      })
      .eq("id", binId);

    if (updateBinError) {
      return NextResponse.json({ message: updateBinError.message }, { status: 500 });
    }
  }

  const { error: telemetryError } = await supabase.from("bin_telemetry").insert({
    bin_id: binId,
    device_id: deviceId,
    reported_at: reportedAt,
    fill_level: fillLevel,
    temperature,
    humidity,
    battery_level: batteryLevel,
    latitude,
    longitude,
    status,
    payload: payload,
  });

  if (telemetryError) {
    return NextResponse.json({ message: telemetryError.message }, { status: 500 });
  }

  return NextResponse.json({ message: "Telemetry recorded", bin_id: binId, device_id: deviceId });
}
