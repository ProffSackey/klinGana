"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";
import { signOut } from "next-auth/react";
import Link from "next/link";
import { ProtectedLayout } from "@/components/ProtectedLayout";

interface ComplaintMessage {
  id: string;
  sender: "user" | "admin";
  message: string;
  created_at: string;
}

interface ComplaintThread {
  id: string;
  message: string;
  status: "open" | "resolved";
  created_at: string;
  messages?: ComplaintMessage[];
}

async function getApiErrorMessage(res: Response, fallback: string) {
  const data = (await res.json().catch(() => null)) as { message?: string } | null;
  return data?.message || fallback;
}

export default function UserComplaintsPage() {
  const [complaints, setComplaints] = useState<ComplaintThread[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [replyMessage, setReplyMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const selectedComplaint = useMemo(
    () => complaints.find((complaint) => complaint.id === selectedId) || complaints[0],
    [complaints, selectedId]
  );

  const fetchComplaints = async () => {
    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/user/complaints");
      if (!res.ok) {
        throw new Error(await getApiErrorMessage(res, "Failed to load complaints"));
      }

      const data = (await res.json()) as { complaints?: ComplaintThread[] };
      const nextComplaints = data.complaints || [];
      setComplaints(nextComplaints);
      setSelectedId((current) => current || nextComplaints[0]?.id || null);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Failed to load complaints");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchComplaints();
  }, []);

  const replyToComplaint = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!selectedComplaint) return;

    setSending(true);
    setError(null);

    try {
      const res = await fetch("/api/user/complaints", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          complaintId: selectedComplaint.id,
          message: replyMessage,
        }),
      });

      if (!res.ok) {
        throw new Error(await getApiErrorMessage(res, "Failed to send reply"));
      }

      setReplyMessage("");
      await fetchComplaints();
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Failed to send reply");
    } finally {
      setSending(false);
    }
  };

  return (
    <ProtectedLayout requiredRole="user">
      <div style={{ backgroundColor: "var(--background)", minHeight: "100vh" }}>
        <nav
          className="sticky top-0 z-40 border-b"
          style={{ backgroundColor: "var(--card-bg)", borderColor: "var(--card-border)" }}
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
            <div className="flex items-center gap-4">
              <Link href="/dashboard" className="text-2xl font-bold text-green-400">
                KlinGhana
              </Link>
              <Link href="/dashboard" className="text-sm text-slate-300 hover:text-white">
                Dashboard
              </Link>
            </div>
            <button
              onClick={() => signOut()}
              className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg transition-colors"
            >
              Sign Out
            </button>
          </div>
        </nav>

        <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="text-2xl font-semibold" style={{ color: "var(--text-primary)" }}>
                Support Requests
              </h1>
              <p className="text-sm text-slate-400 mt-1">Send a request and follow replies from the admin team.</p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Link
                href="/dashboard"
                className="inline-flex items-center justify-center px-2 py-2 text-sm text-slate-400 transition-colors hover:text-green-400"
              >
                Back to dashboard
              </Link>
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

          <div className="grid gap-6">
            <section
              className="rounded-2xl border overflow-hidden"
              style={{ backgroundColor: "var(--card-bg)", borderColor: "var(--card-border)" }}
            >
              <div className="px-4 py-3 border-b" style={{ borderColor: "var(--card-border)" }}>
                <h2 className="font-semibold" style={{ color: "var(--text-primary)" }}>
                  Message History
                </h2>
              </div>

              <div className="min-h-[360px] space-y-4 px-4 py-5">
                {!selectedComplaint && (
                  <p className="text-sm text-slate-400">Select a request or start a new one below.</p>
                )}
                {selectedComplaint?.messages?.map((message) => (
                  <div
                    key={message.id}
                    className={`flex ${message.sender === "user" ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`max-w-[80%] rounded-2xl px-4 py-3 ${
                        message.sender === "user" ? "bg-green-500 text-white" : "bg-slate-800 text-slate-100"
                      }`}
                    >
                      <div className="mb-1 text-xs opacity-80">
                        {message.sender === "user" ? "You" : "Admin"} · {new Date(message.created_at).toLocaleString()}
                      </div>
                      <p className="whitespace-pre-wrap text-sm">{message.message}</p>
                    </div>
                  </div>
                ))}
              </div>

              {selectedComplaint && (
                <form onSubmit={replyToComplaint} className="border-t p-4" style={{ borderColor: "var(--card-border)" }}>
                  <label className="block">
                    <span className="text-sm text-slate-400">Add a message</span>
                    <textarea
                      required
                      maxLength={1000}
                      value={replyMessage}
                      onChange={(e) => setReplyMessage(e.target.value)}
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
                      disabled={sending}
                      className="px-4 py-2 rounded-md bg-green-500 text-white disabled:opacity-60"
                    >
                      {sending ? "Sending..." : "Send Message"}
                    </button>
                  </div>
                </form>
              )}
            </section>
          </div>
        </main>
      </div>
    </ProtectedLayout>
  );
}
