import { auth } from "@/auth";
import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
const supabase = supabaseUrl && supabaseRoleKey ? createClient(supabaseUrl, supabaseRoleKey) : null;

type SessionUser = {
  id?: string;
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

function getMetadata(value: unknown): ProfileMetadata {
  return value && typeof value === "object" && !Array.isArray(value)
    ? (value as ProfileMetadata)
    : {};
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

function makeMessage(sender: ComplaintMessage["sender"], message: string): ComplaintMessage {
  return {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    sender,
    message,
    created_at: new Date().toISOString(),
  };
}

async function getUserProfile(userId: string) {
  if (!supabase) {
    return { data: null, error: { message: "Supabase is not configured" } };
  }

  return supabase
    .from("profiles")
    .select("metadata")
    .eq("id", userId)
    .single();
}

function getSessionUserId(sessionUser: unknown) {
  return (sessionUser as SessionUser | undefined)?.id;
}

export async function GET() {
  const session = await auth();
  const userId = getSessionUserId(session?.user);

  if (!userId) {
    return NextResponse.json({ message: "Unauthorized - Sign in required" }, { status: 401 });
  }

  if (!supabase) {
    return NextResponse.json({ message: "Supabase is not configured" }, { status: 500 });
  }

  const { data: profile, error: profileError } = await getUserProfile(userId);

  if (profileError) {
    return NextResponse.json({ message: profileError.message }, { status: 500 });
  }

  const metadata = getMetadata(profile?.metadata);
  const complaints = (Array.isArray(metadata.complaints) ? metadata.complaints : [])
    .map(normalizeComplaint)
    .sort((a, b) => b.created_at.localeCompare(a.created_at));

  return NextResponse.json({ complaints });
}

export async function POST(request: NextRequest) {
  const session = await auth();
  const userId = getSessionUserId(session?.user);

  if (!userId) {
    return NextResponse.json({ message: "Unauthorized - Sign in required" }, { status: 401 });
  }

  if (!supabase) {
    return NextResponse.json({ message: "Supabase is not configured" }, { status: 500 });
  }

  const payload = await request.json();
  const message = String(payload.message || "").trim();

  if (!message) {
    return NextResponse.json({ message: "Complaint message is required." }, { status: 400 });
  }

  if (message.length > 1000) {
    return NextResponse.json({ message: "Complaint message must be 1000 characters or less." }, { status: 400 });
  }

  const { data: profile, error: profileError } = await getUserProfile(userId);

  if (profileError) {
    return NextResponse.json({ message: profileError.message }, { status: 500 });
  }

  const metadata = getMetadata(profile?.metadata);
  const complaints = (Array.isArray(metadata.complaints) ? metadata.complaints : []).map(normalizeComplaint);
  const firstMessage = makeMessage("user", message);
  const complaint: Complaint = {
    id: firstMessage.id,
    message,
    status: "open",
    created_at: firstMessage.created_at,
    messages: [firstMessage],
  };

  const { error: updateError } = await supabase
    .from("profiles")
    .update({
      metadata: {
        ...metadata,
        complaints: [complaint, ...complaints],
      },
      updated_at: new Date().toISOString(),
    })
    .eq("id", userId);

  if (updateError) {
    return NextResponse.json({ message: updateError.message }, { status: 500 });
  }

  return NextResponse.json({ complaint }, { status: 201 });
}

export async function PATCH(request: NextRequest) {
  const session = await auth();
  const userId = getSessionUserId(session?.user);

  if (!userId) {
    return NextResponse.json({ message: "Unauthorized - Sign in required" }, { status: 401 });
  }

  if (!supabase) {
    return NextResponse.json({ message: "Supabase is not configured" }, { status: 500 });
  }

  const payload = await request.json();
  const complaintId = String(payload.complaintId || "").trim();
  const message = String(payload.message || "").trim();

  if (!complaintId || !message) {
    return NextResponse.json({ message: "Complaint and message are required." }, { status: 400 });
  }

  if (message.length > 1000) {
    return NextResponse.json({ message: "Message must be 1000 characters or less." }, { status: 400 });
  }

  const { data: profile, error: profileError } = await getUserProfile(userId);

  if (profileError) {
    return NextResponse.json({ message: profileError.message }, { status: 500 });
  }

  const metadata = getMetadata(profile?.metadata);
  const complaints = (Array.isArray(metadata.complaints) ? metadata.complaints : []).map(normalizeComplaint);
  let found = false;
  const nextComplaints = complaints.map((complaint) => {
    if (complaint.id !== complaintId) return complaint;

    found = true;
    return {
      ...complaint,
      status: "open" as const,
      messages: [...(complaint.messages || []), makeMessage("user", message)],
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

  return NextResponse.json({ message: "Reply sent" });
}
