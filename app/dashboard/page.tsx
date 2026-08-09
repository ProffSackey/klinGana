"use client";

import { useSession, signOut } from "next-auth/react";
import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ProtectedLayout } from "@/components/ProtectedLayout";

interface UserBin {
  id: string;
  publicId?: string;
  name: string;
  location?: string;
  fillLevel?: number;
  status?: string;
  lastUpdated?: string;
}

async function getApiErrorMessage(res: Response, fallback: string) {
  const data = (await res.json().catch(() => null)) as { message?: string } | null;
  return data?.message || fallback;
}

function UserDashboardContent() {
  const { data: session } = useSession();
  const [bins, setBins] = useState<UserBin[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchBins = async () => {
    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/user/bins");
      if (!res.ok) {
        throw new Error(await getApiErrorMessage(res, "Failed to load assigned bins"));
      }

      const data = (await res.json()) as { bins?: UserBin[] };
      setBins(data.bins || []);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Failed to load assigned bins");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBins();
  }, []);

  const averageFill = useMemo(
    () => Math.round(bins.reduce((total, bin) => total + (bin.fillLevel || 0), 0) / Math.max(bins.length, 1)),
    [bins]
  );
  const needsAttention = bins.filter((bin) => (bin.fillLevel || 0) >= 80 || bin.status === "Critical").length;

  if (!session?.user) {
    return null;
  }

  return (
    <div style={{ backgroundColor: "var(--background)", minHeight: "100vh" }}>
      {/* Navbar */}
      <nav
        className="sticky top-0 z-40 border-b"
        style={{
          backgroundColor: "var(--card-bg)",
          borderColor: "var(--card-border)",
        }}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <Link href="/dashboard" className="text-2xl font-bold text-green-400">
            KlinGhana
          </Link>
          <button
            onClick={() => signOut()}
            className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg transition-colors"
          >
            Sign Out
          </button>
        </div>
      </nav>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="text-4xl font-bold mb-2" style={{ color: "var(--text-primary)" }}>
            Welcome, {session.user.name}!
            </h1>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link
              href="/complaints"
              className="px-4 py-2 bg-green-500 hover:bg-green-600 text-white rounded-lg transition-colors"
            >
              Send Complaint
            </Link>
            <button
              onClick={fetchBins}
              disabled={loading}
              className="px-4 py-2 bg-green-500 hover:bg-green-600 disabled:opacity-60 text-white rounded-lg transition-colors"
            >
              {loading ? "Refreshing..." : "Refresh"}
            </button>
          </div>
        </div>

        {error && (
          <div className="mb-6 rounded-md border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-200">
            {error}
          </div>
        )}

        <div className="grid gap-6 md:grid-cols-3">
          <div
            className="rounded-2xl p-6 border"
            style={{
              backgroundColor: "var(--card-bg)",
              borderColor: "var(--card-border)",
            }}
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-semibold" style={{ color: "var(--text-primary)" }}>
                Assigned Bins
              </h3>
            </div>
            <p className="text-4xl font-bold text-green-400 mb-2">{bins.length}</p>
            <p style={{ color: "var(--text-secondary)" }}>Smart waste bins</p>
          </div>

          <div
            className="rounded-2xl p-6 border"
            style={{
              backgroundColor: "var(--card-bg)",
              borderColor: "var(--card-border)",
            }}
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-semibold" style={{ color: "var(--text-primary)" }}>
                Average Fill
              </h3>
            </div>
            <p className="text-4xl font-bold text-blue-400 mb-2">{averageFill}%</p>
            <p style={{ color: "var(--text-secondary)" }}>Across assigned bins</p>
          </div>

          <div
            className="rounded-2xl p-6 border"
            style={{
              backgroundColor: "var(--card-bg)",
              borderColor: "var(--card-border)",
            }}
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-semibold" style={{ color: "var(--text-primary)" }}>
                Needs Attention
              </h3>
            </div>
            <p className="text-4xl font-bold text-orange-400 mb-2">{needsAttention}</p>
            <p style={{ color: "var(--text-secondary)" }}>At 80% fill or critical</p>
          </div>
        </div>

        <div
          className="mt-8 rounded-2xl border overflow-hidden"
          style={{
            backgroundColor: "var(--card-bg)",
            borderColor: "var(--card-border)",
          }}
        >
          <div className="px-4 py-4 border-b" style={{ borderColor: "var(--card-border)" }}>
            <h2 className="text-xl font-semibold" style={{ color: "var(--text-primary)" }}>
              My Bins
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-[640px] w-full text-left">
              <thead>
                <tr className="text-sm text-slate-400">
                  <th className="px-4 py-3">Bin</th>
                  <th className="px-4 py-3">Location</th>
                  <th className="px-4 py-3">Fill</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3">Updated</th>
                </tr>
              </thead>
              <tbody>
                {loading && (
                  <tr>
                    <td colSpan={5} className="px-4 py-6 text-center">Loading assigned bins...</td>
                  </tr>
                )}
                {!loading && bins.length === 0 && (
                  <tr>
                    <td colSpan={5} className="px-4 py-6 text-center">No bins assigned yet.</td>
                  </tr>
                )}
                {bins.map((bin) => (
                  <tr key={bin.id} className="border-t" style={{ borderColor: "var(--card-border)" }}>
                    <td className="px-4 py-4">
                      <div className="font-medium" style={{ color: "var(--text-primary)" }}>{bin.name}</div>
                      <div className="text-sm text-slate-400">{bin.publicId || bin.id}</div>
                    </td>
                    <td className="px-4 py-4">{bin.location || "-"}</td>
                    <td className="px-4 py-4">{bin.fillLevel != null ? `${bin.fillLevel}%` : "-"}</td>
                    <td className="px-4 py-4">{bin.status || "Unknown"}</td>
                    <td className="px-4 py-4">
                      {bin.lastUpdated ? new Date(bin.lastUpdated).toLocaleString() : "-"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function UserDashboard() {
  return (
    <ProtectedLayout requiredRole="user">
      <UserDashboardContent />
    </ProtectedLayout>
  );
}
