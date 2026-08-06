"use client";

import { useEffect, useMemo, useState } from "react";
import { ProtectedLayout } from "@/components/ProtectedLayout";

interface BinRow {
  id: string;
  name: string;
  assignedUserName?: string;
  assignedUserContact?: string;
  fillLevel?: number;
  status?: string;
  updated_at?: string;
}

export default function AdminBinsPage() {
  const [bins, setBins] = useState<BinRow[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [showAddBin, setShowAddBin] = useState(false);
  const [newBin, setNewBin] = useState({
    name: "",
    assignedUserName: "",
    assignedUserContact: "",
  });

  useEffect(() => {
    fetchBins();
  }, []);

  const fetchBins = async () => {
    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/admin/bins");
      if (!res.ok) throw new Error("Failed to load bins");
      const data = await res.json();
      setBins(data.bins || []);
    } catch (err: any) {
      setError(err.message || "Unknown error");
    } finally {
      setLoading(false);
    }
  };

  const filtered = useMemo(() => {
    const q = query.toLowerCase().trim();
    return bins.filter((bin) =>
      !q ||
      bin.name.toLowerCase().includes(q) ||
      (bin.assignedUserName || "").toLowerCase().includes(q) ||
      (bin.assignedUserContact || "").toLowerCase().includes(q)
    );
  }, [bins, query]);

  const handleAddBin = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const createdBin: BinRow = {
      id: `bin-${Date.now()}`,
      name: newBin.name.trim() || "New Bin",
      assignedUserName: newBin.assignedUserName.trim() || undefined,
      assignedUserContact: newBin.assignedUserContact.trim() || undefined,
      updated_at: new Date().toISOString(),
    };

    setBins((prev) => [createdBin, ...prev]);
    setNewBin({ name: "", assignedUserName: "", assignedUserContact: "" });
    setShowAddBin(false);
  };

  return (
    <ProtectedLayout requiredRole="admin">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between mb-6">
          <div>
            <h1 className="text-2xl font-semibold" style={{ color: "var(--text-primary)" }}>
              Bins
            </h1>
            <p className="text-sm text-slate-400 mt-1">Manage all active bins and monitor fill status.</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <button
              onClick={() => setShowAddBin((open) => !open)}
              className="w-full sm:w-auto px-3 py-2 bg-green-500 text-white rounded-md"
            >
              Add Bin
            </button>
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by bin or assigned user"
              className="w-full sm:w-80 rounded-md border px-3 py-2 bg-background outline-none"
              style={{ borderColor: "var(--card-border)", backgroundColor: "var(--background)", color: "var(--text-primary)" }}
            />
            <button
              onClick={fetchBins}
              className="w-full sm:w-auto px-3 py-2 bg-green-500 text-white rounded-md"
            >
              Refresh
            </button>
          </div>
        </div>
        {showAddBin && (
          <div className="mb-6 rounded-2xl border bg-card p-6" style={{ borderColor: "var(--card-border)" }}>
            <div className="flex items-center justify-between gap-3 mb-4">
              <div>
                <h2 className="text-lg font-semibold" style={{ color: "var(--text-primary)" }}>Add New Bin</h2>
                <p className="text-sm text-slate-400">Fill in the details and save the new bin.</p>
              </div>
              <button
                onClick={() => setShowAddBin(false)}
                className="px-3 py-2 rounded-md border text-sm"
                style={{ borderColor: "var(--card-border)" }}
              >
                Close
              </button>
            </div>
            <form className="grid gap-4 sm:grid-cols-2" onSubmit={handleAddBin}>
              <label className="block">
                <span className="text-sm text-slate-400">Bin name</span>
                <input
                  required
                  value={newBin.name}
                  onChange={(e) => setNewBin((prev) => ({ ...prev, name: e.target.value }))}
                  className="mt-2 w-full rounded-md border px-3 py-2 bg-background outline-none"
                  style={{ borderColor: "var(--card-border)", backgroundColor: "var(--background)", color: "var(--text-primary)" }}
                />
              </label>
              <label className="block">
                <span className="text-sm text-slate-400">Assigned user</span>
                <input
                  value={newBin.assignedUserName}
                  onChange={(e) => setNewBin((prev) => ({ ...prev, assignedUserName: e.target.value }))}
                  className="mt-2 w-full rounded-md border px-3 py-2 bg-background outline-none"
                  style={{ borderColor: "var(--card-border)", backgroundColor: "var(--background)", color: "var(--text-primary)" }}
                />
              </label>
              <label className="block">
                <span className="text-sm text-slate-400">Contact</span>
                <input
                  value={newBin.assignedUserContact}
                  onChange={(e) => setNewBin((prev) => ({ ...prev, assignedUserContact: e.target.value }))}
                  className="mt-2 w-full rounded-md border px-3 py-2 bg-background outline-none"
                  style={{ borderColor: "var(--card-border)", backgroundColor: "var(--background)", color: "var(--text-primary)" }}
                />
              </label>
              <div className="sm:col-span-2 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setShowAddBin(false)}
                  className="px-4 py-2 rounded-md border"
                  style={{ borderColor: "var(--card-border)" }}
                >
                  Cancel
                </button>
                <button type="submit" className="px-4 py-2 rounded-md bg-blue-600 text-white">
                  Save Bin
                </button>
              </div>
            </form>
          </div>
        )}

        <div className="rounded-2xl border overflow-hidden" style={{ borderColor: "var(--card-border)", backgroundColor: "var(--card-bg)" }}>
          <div className="overflow-x-auto w-full">
            <table className="min-w-[720px] w-full text-left">
              <thead>
                <tr className="text-sm text-slate-400">
                  <th className="px-4 py-3">Bin</th>
                  <th className="px-4 py-3">Assigned user</th>
                  <th className="px-4 py-3">Contact</th>
                  <th className="px-4 py-3">Fill</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3">Updated</th>
                </tr>
              </thead>
              <tbody>
                {loading && (
                  <tr>
                    <td colSpan={6} className="px-4 py-6 text-center">Loading bins...</td>
                  </tr>
                )}
                {!loading && filtered.length === 0 && (
                  <tr>
                    <td colSpan={6} className="px-4 py-6 text-center">No bins found.</td>
                  </tr>
                )}
                {filtered.map((bin) => (
                  <tr key={bin.id} className="border-t" style={{ borderColor: "var(--card-border)" }}>
                    <td className="px-4 py-4">
                      <div className="font-medium" style={{ color: "var(--text-primary)" }}>{bin.name}</div>
                      <div className="text-sm text-slate-400">{bin.id}</div>
                    </td>
                    <td className="px-4 py-4">{bin.assignedUserName || 'Unassigned'}</td>
                    <td className="px-4 py-4">{bin.assignedUserContact || '—'}</td>
                    <td className="px-4 py-4">{bin.fillLevel != null ? `${bin.fillLevel}%` : '—'}</td>
                    <td className="px-4 py-4">{bin.status || 'Unknown'}</td>
                    <td className="px-4 py-4">{bin.updated_at ? new Date(bin.updated_at).toLocaleString() : '—'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </ProtectedLayout>
  );
}
