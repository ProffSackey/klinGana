"use client";

import { useEffect, useMemo, useState } from "react";
import { ProtectedLayout } from "@/components/ProtectedLayout";

interface ComplaintRow {
  id: string;
  userId: string;
  userName: string;
  userPhone?: string;
  message: string;
  status: "open" | "resolved";
  created_at: string;
  messages?: ComplaintMessage[];
  lastMessageAt?: string;
}

interface ComplaintMessage {
  id: string;
  sender: "user" | "admin";
  message: string;
  created_at: string;
}

async function getApiErrorMessage(res: Response, fallback: string) {
  const data = (await res.json().catch(() => null)) as { message?: string } | null;
  return data?.message || fallback;
}

export default function AdminComplaintsPage() {
  const [complaints, setComplaints] = useState<ComplaintRow[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [filter, setFilter] = useState<"open" | "all">("open");
  const [replyTextById, setReplyTextById] = useState<Record<string, string>>({});
  const [savingId, setSavingId] = useState<string | null>(null);

  const fetchComplaints = async () => {
    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/admin/complaints");
      if (!res.ok) {
        throw new Error(await getApiErrorMessage(res, "Failed to load complaints"));
      }

      const data = (await res.json()) as { complaints?: ComplaintRow[] };
      setComplaints(data.complaints || []);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Failed to load complaints");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchComplaints();
  }, []);

  const visibleComplaints = useMemo(
    () => complaints.filter((complaint) => filter === "all" || complaint.status === "open"),
    [complaints, filter]
  );

  const updateComplaint = async (
    complaint: ComplaintRow,
    updates: { status?: ComplaintRow["status"]; message?: string }
  ) => {
    setError(null);
    setSavingId(complaint.id);

    try {
      const res = await fetch("/api/admin/complaints", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId: complaint.userId,
          complaintId: complaint.id,
          ...updates,
        }),
      });

      if (!res.ok) {
        throw new Error(await getApiErrorMessage(res, "Failed to update complaint"));
      }

      setReplyTextById((prev) => ({ ...prev, [complaint.id]: "" }));
      await fetchComplaints();
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Failed to update complaint");
    } finally {
      setSavingId(null);
    }
  };

  return (
    <ProtectedLayout requiredRole="admin">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-semibold" style={{ color: "var(--text-primary)" }}>
              Support Requests
            </h1>
            <p className="text-sm text-slate-400 mt-1">Review user requests and respond from the admin team.</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value as "open" | "all")}
              className="rounded-md border px-3 py-2 bg-background outline-none"
              style={{
                borderColor: "var(--card-border)",
                backgroundColor: "var(--background)",
                color: "var(--text-primary)",
              }}
            >
              <option value="open">Open requests</option>
              <option value="all">All requests</option>
            </select>
            <button
              onClick={fetchComplaints}
              disabled={loading}
              className="px-4 py-2 rounded-md bg-green-500 text-white disabled:opacity-60"
            >
              {loading ? "Refreshing..." : "Refresh"}
            </button>
          </div>
        </div>

        {error && (
          <div className="mb-4 rounded-md border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-200">
            {error}
          </div>
        )}

        <div className="space-y-4">
          {loading && (
            <div
              className="rounded-2xl border px-4 py-6 text-center"
              style={{ backgroundColor: "var(--card-bg)", borderColor: "var(--card-border)" }}
            >
              Loading support requests...
            </div>
          )}

          {!loading && visibleComplaints.length === 0 && (
            <div
              className="rounded-2xl border px-4 py-6 text-center"
              style={{ backgroundColor: "var(--card-bg)", borderColor: "var(--card-border)" }}
            >
              No support requests found.
            </div>
          )}

          {visibleComplaints.map((complaint) => (
            <article
              key={`${complaint.userId}-${complaint.id}`}
              className="rounded-2xl border overflow-hidden"
              style={{ backgroundColor: "var(--card-bg)", borderColor: "var(--card-border)" }}
            >
              <div
                className="flex flex-col gap-3 border-b px-4 py-4 sm:flex-row sm:items-center sm:justify-between"
                style={{ borderColor: "var(--card-border)" }}
              >
                <div>
                  <div className="font-medium" style={{ color: "var(--text-primary)" }}>{complaint.userName}</div>
                  <div className="text-sm text-slate-400">
                    {complaint.userPhone || "No phone"} · Request #{complaint.id.slice(0, 6).toUpperCase()} · {new Date(complaint.created_at).toLocaleString()}
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span
                    className={`rounded-full px-3 py-1 text-xs capitalize ${
                      complaint.status === "open"
                        ? "bg-green-500/15 text-green-300"
                        : "bg-slate-700 text-slate-300"
                    }`}
                  >
                    {complaint.status}
                  </span>
                  <button
                    onClick={() =>
                      updateComplaint(complaint, {
                        status: complaint.status === "open" ? "resolved" : "open",
                      })
                    }
                    disabled={savingId === complaint.id}
                    className="px-3 py-2 rounded-md border text-sm disabled:opacity-60"
                    style={{ borderColor: "var(--card-border)" }}
                  >
                    {complaint.status === "open" ? "Resolve" : "Reopen"}
                  </button>
                </div>
              </div>

              <div className="space-y-4 px-4 py-5">
                {(complaint.messages || []).map((message) => (
                  <div
                    key={message.id}
                    className={`flex ${message.sender === "admin" ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`max-w-[80%] rounded-2xl px-4 py-3 ${
                        message.sender === "admin" ? "bg-green-500 text-white" : "bg-slate-800 text-slate-100"
                      }`}
                    >
                      <div className="mb-1 text-xs opacity-80">
                        {message.sender === "admin" ? "Admin" : complaint.userName} · {new Date(message.created_at).toLocaleString()}
                      </div>
                      <p className="whitespace-pre-wrap text-sm">{message.message}</p>
                    </div>
                  </div>
                ))}
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  updateComplaint(complaint, {
                    message: replyTextById[complaint.id] || "",
                    status: "open",
                  });
                }}
                className="border-t p-4"
                style={{ borderColor: "var(--card-border)" }}
              >
                <label className="block">
                  <span className="text-sm text-slate-400">Admin response</span>
                  <textarea
                    required
                    maxLength={1000}
                    value={replyTextById[complaint.id] || ""}
                    onChange={(e) =>
                      setReplyTextById((prev) => ({ ...prev, [complaint.id]: e.target.value }))
                    }
                    className="mt-2 min-h-24 w-full rounded-md border px-3 py-2 bg-background outline-none"
                    style={{
                      borderColor: "var(--card-border)",
                      backgroundColor: "var(--background)",
                      color: "var(--text-primary)",
                    }}
                  />
                </label>
                <div className="mt-3 flex justify-end">
                  <button
                    type="submit"
                    disabled={savingId === complaint.id}
                    className="px-4 py-2 rounded-md bg-green-500 text-white disabled:opacity-60"
                  >
                    {savingId === complaint.id ? "Sending..." : "Send Response"}
                  </button>
                </div>
              </form>
            </article>
          ))}
        </div>
      </div>
    </ProtectedLayout>
  );
}
