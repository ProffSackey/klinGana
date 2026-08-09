import { auth } from "@/auth";
import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
const supabase = supabaseUrl && supabaseRoleKey ? createClient(supabaseUrl, supabaseRoleKey) : null;

type SessionUserWithRole = {
  role?: string;
};

type Complaint = {
  id: string;
  message: string;
  status: "open" | "resolved";
  created_at: string;
  messages?: ComplaintMessage[];
};

type ComplaintMessage = {
  id: string;
  sender: "user" | "admin";
  message: string;
  created_at: string;
};

type ProfileMetadata = {
  complaints?: Complaint[];
  [key: string]: unknown;
};

type ProfileRow = {
  id: string;
  full_name?: string | null;
  phone?: string | null;
  metadata?: ProfileMetadata | null;
};

function isAdmin(sessionUser: unknown) {
  return (sessionUser as SessionUserWithRole | undefined)?.role === "admin";
}

function getComplaints(metadata: ProfileMetadata | null | undefined) {
  return Array.isArray(metadata?.complaints) ? metadata.complaints : [];
}

function normalizeComplaint(complaint: Complaint): Complaint {
  const messages = Array.isArray(complaint.messages) && complaint.messages.length > 0
    ? complaint.messages
    : [
        {
          id: `${complaint.id}-initial`,
          sender: "user" as const,
          message: complaint.message,
          created_at: complaint.created_at,
        },
      ];

  return {
    ...complaint,
    message: messages[0]?.message || complaint.message,
    messages,
  };
}

function makeAdminMessage(message: string): ComplaintMessage {
  return {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    sender: "admin",
    message,
    created_at: new Date().toISOString(),
  };
}

export async function GET() {
  const session = await auth();

  if (!isAdmin(session?.user)) {
    return NextResponse.json(
      { message: "Unauthorized - Admin access required" },
      { status: 403 }
    );
  }

  if (!supabase) {
    return NextResponse.json({ message: "Supabase is not configured" }, { status: 500 });
  }

  const { data, error } = await supabase
    .from("profiles")
    .select("id, full_name, phone, metadata");

  if (error) {
    return NextResponse.json({ message: error.message }, { status: 500 });
  }

  const complaints = ((data || []) as ProfileRow[]).flatMap((profile) =>
    getComplaints(profile.metadata).map((complaint) => {
      const normalized = normalizeComplaint(complaint);

      return {
        ...normalized,
        lastMessageAt:
          normalized.messages?.[normalized.messages.length - 1]?.created_at ||
          normalized.created_at,
        userId: profile.id,
        userName: profile.full_name || "User",
        userPhone: profile.phone || "",
      };
    })
  );

  complaints.sort((a, b) => b.lastMessageAt.localeCompare(a.lastMessageAt));

  return NextResponse.json({ complaints });
}

export async function PATCH(request: NextRequest) {
  const session = await auth();

  if (!isAdmin(session?.user)) {
    return NextResponse.json(
      { message: "Unauthorized - Admin access required" },
      { status: 403 }
    );
  }

  if (!supabase) {
    return NextResponse.json({ message: "Supabase is not configured" }, { status: 500 });
  }

  const payload = await request.json();
  const userId = String(payload.userId || "").trim();
  const complaintId = String(payload.complaintId || "").trim();
  const status = String(payload.status || "").trim();
  const message = String(payload.message || "").trim();

  if (!userId || !complaintId) {
    return NextResponse.json({ message: "Invalid complaint update." }, { status: 400 });
  }

  if (status && !["open", "resolved"].includes(status)) {
    return NextResponse.json({ message: "Invalid complaint status." }, { status: 400 });
  }

  if (message.length > 1000) {
    return NextResponse.json({ message: "Message must be 1000 characters or less." }, { status: 400 });
  }

  if (!status && !message) {
    return NextResponse.json({ message: "Status or reply message is required." }, { status: 400 });
  }

  const { data: profile, error: profileError } = await supabase
    .from("profiles")
    .select("metadata")
    .eq("id", userId)
    .single();

  if (profileError) {
    return NextResponse.json({ message: profileError.message }, { status: 500 });
  }

  const metadata = (profile?.metadata || {}) as ProfileMetadata;
  const complaints = getComplaints(metadata).map(normalizeComplaint);
  let found = false;
  const nextComplaints = complaints.map((complaint) => {
    if (complaint.id !== complaintId) return complaint;

    found = true;
    return {
      ...complaint,
      status: status ? (status as Complaint["status"]) : complaint.status,
      messages: message
        ? [...(complaint.messages || []), makeAdminMessage(message)]
        : complaint.messages,
    };
  });

  if (!found) {
    return NextResponse.json({ message: "Complaint not found." }, { status: 404 });
  }

  const { error: updateError } = await supabase
    .from("profiles")
    .update({
      metadata: {
        ...metadata,
        complaints: nextComplaints,
      },
      updated_at: new Date().toISOString(),
    })
    .eq("id", userId);

  if (updateError) {
    return NextResponse.json({ message: updateError.message }, { status: 500 });
  }

  return NextResponse.json({ message: "Complaint updated" });
}
