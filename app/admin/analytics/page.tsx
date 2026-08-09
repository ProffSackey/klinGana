"use client";

import { useEffect, useMemo, useState } from "react";
import { ProtectedLayout } from "@/components/ProtectedLayout";

interface BinRow {
  id: string;
  publicId?: string;
  name: string;
  location?: string;
  assignedUserName?: string;
  assignedUserContact?: string;
  fillLevel?: number;
  status?: string;
  lastUpdated?: string;
  updated_at?: string;
}

type StatusKey = "Normal" | "Warning" | "Critical" | "Unknown";

async function getApiErrorMessage(res: Response, fallback: string) {
  const data = (await res.json().catch(() => null)) as { message?: string } | null;
  return data?.message || fallback;
}

function getStatusKey(status: string | undefined): StatusKey {
  if (status === "Normal" || status === "Warning" || status === "Critical") return status;
  return "Unknown";
}

function percent(value: number, total: number) {
  if (total === 0) return 0;
  return Math.round((value / total) * 100);
}

function isStale(dateValue: string | undefined) {
  if (!dateValue) return true;
  const updated = new Date(dateValue).getTime();
  if (Number.isNaN(updated)) return true;
  return Date.now() - updated > 24 * 60 * 60 * 1000;
}

export default function AdminAnalyticsPage() {
  const [bins, setBins] = useState<BinRow[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchBins = async () => {
    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/admin/bins");
      if (!res.ok) {
        throw new Error(await getApiErrorMessage(res, "Failed to load analytics"));
      }

      const data = (await res.json()) as { bins?: BinRow[] };
      setBins(data.bins || []);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Failed to load analytics");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBins();
  }, []);

  const analytics = useMemo(() => {
    const total = bins.length;
    const totalFill = bins.reduce((sum, bin) => sum + (bin.fillLevel || 0), 0);
    const averageFill = Math.round(totalFill / Math.max(total, 1));
    const highFill = bins.filter((bin) => (bin.fillLevel || 0) >= 80).length;
    const assigned = bins.filter((bin) => bin.assignedUserName && bin.assignedUserName !== "Unassigned").length;
    const stale = bins.filter((bin) => isStale(bin.updated_at || bin.lastUpdated)).length;
    const locations = new Set(bins.map((bin) => bin.location).filter(Boolean)).size;
    const statusCounts: Record<StatusKey, number> = {
      Normal: 0,
      Warning: 0,
      Critical: 0,
      Unknown: 0,
    };

    bins.forEach((bin) => {
      statusCounts[getStatusKey(bin.status)] += 1;
    });

    const topFillBins = [...bins]
      .sort((a, b) => (b.fillLevel || 0) - (a.fillLevel || 0))
      .slice(0, 8);

    return {
      total,
      averageFill,
      highFill,
      assigned,
      unassigned: total - assigned,
      stale,
      locations,
      assignmentRate: percent(assigned, total),
      statusCounts,
      topFillBins,
    };
  }, [bins]);

  const statusRows: Array<{ key: StatusKey; label: string; color: string }> = [
    { key: "Normal", label: "Normal", color: "bg-green-500" },
    { key: "Warning", label: "Warning", color: "bg-yellow-500" },
    { key: "Critical", label: "Critical", color: "bg-red-500" },
    { key: "Unknown", label: "Unknown", color: "bg-slate-500" },
  ];

  return (
    <ProtectedLayout requiredRole="admin">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-semibold" style={{ color: "var(--text-primary)" }}>
              Analytics
            </h1>
            <p className="text-sm text-slate-400 mt-1">Operational overview from live bin telemetry.</p>
          </div>
          <button
            onClick={fetchBins}
            disabled={loading}
            className="px-4 py-2 rounded-md bg-green-500 text-white disabled:opacity-60"
          >
            {loading ? "Refreshing..." : "Refresh"}
          </button>
        </div>

        {error && (
          <div className="mb-4 rounded-md border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-200">
            {error}
          </div>
        )}

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
          {[
            ["Total Bins", analytics.total],
            ["Average Fill", `${analytics.averageFill}%`],
            ["High Fill Alerts", analytics.highFill],
            ["Assigned", `${analytics.assignmentRate}%`],
            ["Stale Reports", analytics.stale],
          ].map(([label, value]) => (
            <div
              key={label}
              className="rounded-2xl border p-5"
              style={{ backgroundColor: "var(--card-bg)", borderColor: "var(--card-border)" }}
            >
              <p className="text-sm text-slate-400">{label}</p>
              <p className="mt-3 text-3xl font-semibold text-green-400">{value}</p>
            </div>
          ))}
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_360px]">
          <section
            className="rounded-2xl border"
            style={{ backgroundColor: "var(--card-bg)", borderColor: "var(--card-border)" }}
          >
            <div className="border-b px-5 py-4" style={{ borderColor: "var(--card-border)" }}>
              <h2 className="text-lg font-semibold" style={{ color: "var(--text-primary)" }}>Highest Fill Levels</h2>
            </div>
            <div className="overflow-x-auto">
              <table className="min-w-[680px] w-full text-left">
                <thead>
                  <tr className="text-sm text-slate-400">
                    <th className="px-5 py-3">Bin</th>
                    <th className="px-5 py-3">Location</th>
                    <th className="px-5 py-3">Assigned User</th>
                    <th className="px-5 py-3">Fill</th>
                    <th className="px-5 py-3">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {loading && (
                    <tr>
                      <td colSpan={5} className="px-5 py-6 text-center">Loading analytics...</td>
                    </tr>
                  )}
                  {!loading && analytics.topFillBins.length === 0 && (
                    <tr>
                      <td colSpan={5} className="px-5 py-6 text-center">No bin data available.</td>
                    </tr>
                  )}
                  {analytics.topFillBins.map((bin) => (
                    <tr key={bin.id} className="border-t" style={{ borderColor: "var(--card-border)" }}>
                      <td className="px-5 py-4">
                        <div className="font-medium" style={{ color: "var(--text-primary)" }}>{bin.name}</div>
                        <div className="text-sm text-slate-400">{bin.publicId || bin.id}</div>
                      </td>
                      <td className="px-5 py-4">{bin.location || "-"}</td>
                      <td className="px-5 py-4">{bin.assignedUserName || "Unassigned"}</td>
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <div className="h-2 w-24 rounded-full bg-slate-800">
                            <div
                              className="h-2 rounded-full bg-green-500"
                              style={{ width: `${Math.min(Math.max(bin.fillLevel || 0, 0), 100)}%` }}
                            />
                          </div>
                          <span>{bin.fillLevel ?? 0}%</span>
                        </div>
                      </td>
                      <td className="px-5 py-4">{bin.status || "Unknown"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <aside className="space-y-6">
            <section
              className="rounded-2xl border p-5"
              style={{ backgroundColor: "var(--card-bg)", borderColor: "var(--card-border)" }}
            >
              <h2 className="text-lg font-semibold" style={{ color: "var(--text-primary)" }}>Status Mix</h2>
              <div className="mt-5 space-y-4">
                {statusRows.map((row) => {
                  const count = analytics.statusCounts[row.key];
                  const width = percent(count, analytics.total);

                  return (
                    <div key={row.key}>
                      <div className="mb-2 flex justify-between text-sm">
                        <span>{row.label}</span>
                        <span className="text-slate-400">{count}</span>
                      </div>
                      <div className="h-2 rounded-full bg-slate-800">
                        <div className={`h-2 rounded-full ${row.color}`} style={{ width: `${width}%` }} />
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            <section
              className="rounded-2xl border p-5"
              style={{ backgroundColor: "var(--card-bg)", borderColor: "var(--card-border)" }}
            >
              <h2 className="text-lg font-semibold" style={{ color: "var(--text-primary)" }}>Coverage</h2>
              <div className="mt-5 grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-slate-400">Locations</p>
                  <p className="mt-2 text-2xl font-semibold text-green-400">{analytics.locations}</p>
                </div>
                <div>
                  <p className="text-sm text-slate-400">Unassigned</p>
                  <p className="mt-2 text-2xl font-semibold text-yellow-400">{analytics.unassigned}</p>
                </div>
              </div>
            </section>
          </aside>
        </div>
      </div>
    </ProtectedLayout>
  );
}
