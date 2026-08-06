# KlinGhana IoT Smart Bin Schema

## 1. Overview
This schema supports a scalable smart bin system with:
- authenticated users and admin roles
- physical smart bin inventory
- connected IoT devices (ESP32)
- telemetry history for bin fill levels, temperature, and battery
- collection events for emptying and maintenance

## 2. Tables

### `profiles`
Holds user profile details, linked to Supabase Auth users.

Columns:
- `id`: UUID, PK, references `auth.users(id)`
- `full_name`: user full name
- `role`: `admin` or `user`
- `phone`, `address`
- `latitude`, `longitude`: user location
- `is_active`: whether user is active
- `metadata`: JSON metadata
- `created_at`, `updated_at`

### `iot_devices`
Tracks each ESP32 / smart bin device.

Columns:
- `device_uid`: unique hardware ID from the ESP32
- `name`, `description`, `firmware_version`
- `status`: online/offline/maintenance
- `battery_level`
- `last_seen`, `metadata`

### `waste_bins`
Represents each physical bin.

Columns:
- `public_id`: external identifier
- `name`, `description`, `external_id`
- `device_id`: linked IoT device
- `location_name`, `address`, `zone`
- `latitude`, `longitude`
- `capacity_liters`, `fill_level`
- `fill_percentage`: generated value
- `temperature`, `humidity`, `battery_level`
- `status`: `Normal` / `Warning` / `Critical`
- `assigned_user_id`
- `last_reported_at`, `metadata`

### `bin_telemetry`
Stores raw device reports and historical sensor data.

Columns:
- `bin_id` / `device_id`
- `reported_at`
- `fill_level`, `temperature`, `humidity`, `battery_level`
- `latitude`, `longitude`, `status`
- `payload`: raw JSON from the device

### `bin_collections`
Captures collection/emptying events.

Columns:
- `bin_id`
- `collected_by`
- `collected_at`
- `fill_level_before`, `fill_level_after`
- `notes`

## 3. ESP32 payload design
Use JSON payloads sent via HTTPS or MQTT.

Example payload:

```json
{
  "device_uid": "esp32-001",
  "bin_public_id": "bin-01",
  "fill_level": 78,
  "temperature": 32.5,
  "humidity": 48.2,
  "battery_level": 86,
  "latitude": 6.688,
  "longitude": -1.631,
  "status": "Warning",
  "timestamp": "2026-08-06T12:34:56Z"
}
```

## 4. Login / auth
Use Supabase Auth for email/password login.
- no hardcoded credentials
- use `profiles.role` and `auth.users` for admin authorization
- store `role` in `app_metadata` or `profiles`

## 5. Recommended API flow

1. Device sends telemetry to `/api/iot/telemetry`
2. Server validates `device_uid`
3. Create or update `iot_devices`
4. Upsert `waste_bins` location + status
5. Insert `bin_telemetry` row
6. Return success

## 6. Admin operations
- `/api/admin/bins` GET/POST
- `/api/admin/bins/:id` PATCH/DELETE
- `/api/admin/users` GET
- `/api/admin/users/:id` PATCH/DELETE

## 7. Notes for removing hardcoded demo data
Replace current API routes with real database access using Supabase or Postgres.
- remove `DEMO_BINS` and `DEMO_USERS`
- fetch from `waste_bins`, `bin_telemetry`, and `profiles`
- authorize using session role
