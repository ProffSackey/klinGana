"use client";

import { Fragment, useEffect, useMemo, useState } from "react";
import { ProtectedLayout } from "@/components/ProtectedLayout";

interface BinRow {
  id: string;
  publicId?: string;
  name: string;
  assignedUserName?: string;
  assignedUserContact?: string;
  fillLevel?: number;
  status?: string;
  collectionStatus?: string;
  collectionStatusUpdatedAt?: string;
  lastUpdated?: string;
  updated_at?: string;
}

interface SimpleUser {
  id: string;
  full_name?: string;
  phone?: string;
}

interface NewBin {
  name: string;
  assignedUserName: string;
  assignedUserContact: string;
  assignedUserId: string;
}

interface CollectionRecord {
  id: string;
  collected_at: string;
  fillLevelBefore?: number | null;
  fillLevelAfter?: number | null;
  notes?: string;
  collectedBy?: string;
}

function getErrorMessage(error: unknown, fallback: string) {
  return error instanceof Error ? error.message : fallback;
}

async function getApiErrorMessage(res: Response, fallback: string) {
  const data = (await res.json().catch(() => null)) as { message?: string } | null;
  return data?.message || fallback;
}

export default function AdminBinsPage() {
  const [bins, setBins] = useState<BinRow[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [showAddBin, setShowAddBin] = useState(false);
  const [updatingBinId, setUpdatingBinId] = useState<string | null>(null);
  const [expandedBinId, setExpandedBinId] = useState<string | null>(null);
  const [loadingHistoryId, setLoadingHistoryId] = useState<string | null>(null);
  const [collectionHistory, setCollectionHistory] = useState<Record<string, CollectionRecord[]>>({});
  const [newBin, setNewBin] = useState<NewBin>({
    name: "",
    assignedUserName: "",
    assignedUserContact: "",
    assignedUserId: "",
  });
  const [users, setUsers] = useState<SimpleUser[]>([]);

  useEffect(() => {
    fetchBins();
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const res = await fetch('/api/admin/users');
      if (!res.ok) {
        throw new Error(await getApiErrorMessage(res, 'Failed to load users'));
      }
      const data = (await res.json()) as { users?: (SimpleUser & { name?: string })[] };
      setUsers((data.users || []).map((u) => ({ id: u.id, full_name: u.full_name || u.name || '', phone: u.phone })));
    } catch (err: unknown) {
      setError(getErrorMessage(err, 'Failed to load users'));
    }
  };

  const fetchBins = async () => {
    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/admin/bins");
      if (!res.ok) {
        throw new Error(await getApiErrorMessage(res, "Failed to load bins"));
      }
      const data = (await res.json()) as { bins?: BinRow[] };
      setBins(data.bins || []);
    } catch (err: unknown) {
      setError(getErrorMessage(err, "Unknown error"));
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
    (async () => {
      const payload: {
        name?: string;
        assignedUserName?: string;
        assignedUserContact?: string;
        assignedUserId?: string;
      } = {
        name: newBin.name.trim() || undefined,
        assignedUserName: newBin.assignedUserName || undefined,
        assignedUserContact: newBin.assignedUserContact || undefined,
      };
      if (newBin.assignedUserId) payload.assignedUserId = newBin.assignedUserId;

      try {
        const res = await fetch('/api/admin/bins', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });

        if (!res.ok) {
          const err = await res.json().catch(() => ({}));
          throw new Error(err.message || 'Failed to save bin');
        }

        const created = (await res.json()) as BinRow;

        const added: BinRow = {
          id: created.id,
          publicId: created.publicId,
          name: created.name || newBin.name.trim() || 'New Bin',
          assignedUserName: created.assignedUserName || newBin.assignedUserName || undefined,
          assignedUserContact: created.assignedUserContact || newBin.assignedUserContact || undefined,
          fillLevel: created.fillLevel ?? undefined,
          status: created.status || undefined,
          lastUpdated: created.lastUpdated,
          updated_at: created.updated_at || created.lastUpdated || new Date().toISOString(),
        };

        setBins((prev) => [added, ...prev]);
        setNewBin({ name: '', assignedUserName: '', assignedUserContact: '', assignedUserId: '' });
        setShowAddBin(false);
      } catch (err: unknown) {
        console.error('Failed to save bin:', err);
        setError(getErrorMessage(err, 'Failed to save bin'));
      }
    })();
  };

  const updateCollectionStatus = async (bin: BinRow) => {
    const nextStatus = bin.collectionStatus === 'to_dump' ? 'dumped' : 'to_dump';
    setUpdatingBinId(bin.id);
    setError(null);

    try {
      const res = await fetch(`/api/admin/bins/${bin.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ collectionStatus: nextStatus }),
      });

      if (!res.ok) {
        throw new Error(await getApiErrorMessage(res, 'Failed to update collection status'));
      }

      const collectionStatusUpdatedAt = new Date().toISOString();
      setBins((prev) =>
        prev.map((item) =>
          item.id === bin.id
            ? { ...item, collectionStatus: nextStatus, collectionStatusUpdatedAt }
            : item
        )
      );
      if (nextStatus === 'dumped') {
        setCollectionHistory((prev) => {
          const { [bin.id]: _removed, ...rest } = prev;
          return rest;
        });
      }
    } catch (err: unknown) {
      setError(getErrorMessage(err, 'Failed to update collection status'));
    } finally {
      setUpdatingBinId(null);
    }
  };

  const getCollectionLabel = (status: string | undefined) => {
    if (status === 'to_dump') return 'Taking to dump';
    if (status === 'dumped') return 'Dumped';
    return 'Ready';
  };

  const getCollectionClass = (status: string | undefined) => {
    if (status === 'to_dump') return 'bg-yellow-500/15 text-yellow-300';
    if (status === 'dumped') return 'bg-green-500/15 text-green-300';
    return 'bg-slate-700 text-slate-300';
  };

  const fetchCollectionHistory = async (binId: string) => {
    setLoadingHistoryId(binId);
    setError(null);

    try {
      const res = await fetch(`/api/admin/bins/${binId}/collections`);
      if (!res.ok) {
        throw new Error(await getApiErrorMessage(res, 'Failed to load collection history'));
      }

      const data = (await res.json()) as { collections?: CollectionRecord[] };
      setCollectionHistory((prev) => ({ ...prev, [binId]: data.collections || [] }));
    } catch (err: unknown) {
      setError(getErrorMessage(err, 'Failed to load collection history'));
    } finally {
      setLoadingHistoryId(null);
    }
  };

  const toggleBinHistory = async (binId: string) => {
    if (expandedBinId === binId) {
      setExpandedBinId(null);
      return;
    }

    setExpandedBinId(binId);
    if (!collectionHistory[binId]) {
      await fetchCollectionHistory(binId);
    }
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
                <select
                  value={newBin.assignedUserId}
                  onChange={(e) => {
                    const userId = e.target.value;
                    const u = users.find((x) => x.id === userId);
                    setNewBin((prev) => ({
                      ...prev,
                      assignedUserName: u?.full_name || '',
                      assignedUserContact: u?.phone || '',
                      assignedUserId: userId,
                    }));
                  }}
                  className="mt-2 w-full rounded-md border px-3 py-2 bg-background outline-none"
                  style={{ borderColor: "var(--card-border)", backgroundColor: "var(--background)", color: "var(--text-primary)" }}
                >
                  <option value="">-- Unassigned --</option>
                  {users.map((u) => (
                    <option key={u.id} value={u.id}>{u.full_name || u.id}</option>
                  ))}
                </select>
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
                <button type="submit" className="px-4 py-2 rounded-md text-white bg-[var(--accent)] hover:bg-[var(--accent-hover)]">
                  Save Bin
                </button>
              </div>
            </form>
          </div>
        )}

        {error && (
          <div className="mb-4 rounded-md border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-200">
            {error}
          </div>
        )}

        <div className="rounded-2xl border overflow-hidden" style={{ borderColor: "var(--card-border)", backgroundColor: "var(--card-bg)" }}>
          <div className="overflow-x-auto w-full">
            <table className="min-w-[920px] w-full text-left">
              <thead>
                <tr className="text-sm text-slate-400">
                  <th className="px-4 py-3">Bin</th>
                  <th className="px-4 py-3">Assigned user</th>
                  <th className="px-4 py-3">Contact</th>
                  <th className="px-4 py-3">Fill</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3">Collection</th>
                  <th className="px-4 py-3">Updated</th>
                  <th className="px-4 py-3">Action</th>
                </tr>
              </thead>
              <tbody>
                {loading && (
                  <tr>
                    <td colSpan={8} className="px-4 py-6 text-center">Loading bins...</td>
                  </tr>
                )}
                {!loading && filtered.length === 0 && (
                  <tr>
                    <td colSpan={8} className="px-4 py-6 text-center">No bins found.</td>
                  </tr>
                )}
                {filtered.map((bin) => {
                  const history = collectionHistory[bin.id] || [];
                  const expanded = expandedBinId === bin.id;

                  return (
                    <Fragment key={bin.id}>
                      <tr className="border-t" style={{ borderColor: "var(--card-border)" }}>
                        <td className="px-4 py-4">
                          <button
                            onClick={() => toggleBinHistory(bin.id)}
                            className="text-left"
                          >
                            <div className="font-medium hover:text-green-400" style={{ color: "var(--text-primary)" }}>{bin.name}</div>
                            <div className="text-sm text-slate-400">{bin.publicId || bin.id}</div>
                          </button>
                        </td>
                        <td className="px-4 py-4">{bin.assignedUserName || 'Unassigned'}</td>
                        <td className="px-4 py-4">{bin.assignedUserContact || '-'}</td>
                        <td className="px-4 py-4">{bin.fillLevel != null ? `${bin.fillLevel}%` : '-'}</td>
                        <td className="px-4 py-4">{bin.status || 'Unknown'}</td>
                        <td className="px-4 py-4">
                          <span className={`rounded-full px-3 py-1 text-xs font-medium ${getCollectionClass(bin.collectionStatus)}`}>
                            {getCollectionLabel(bin.collectionStatus)}
                          </span>
                        </td>
                        <td className="px-4 py-4">{bin.updated_at ? new Date(bin.updated_at).toLocaleString() : '-'}</td>
                        <td className="px-4 py-4">
                          <button
                            onClick={() => updateCollectionStatus(bin)}
                            disabled={updatingBinId === bin.id}
                            className="rounded-md border px-3 py-2 text-sm disabled:opacity-60"
                            style={{ borderColor: "var(--card-border)" }}
                          >
                            {updatingBinId === bin.id
                              ? 'Updating...'
                              : bin.collectionStatus === 'to_dump'
                                ? 'Mark dumped'
                                : 'Taking to dump'}
                          </button>
                        </td>
                      </tr>
                      {expanded && (
                        <tr className="border-t" style={{ borderColor: "var(--card-border)" }}>
                          <td colSpan={8} className="px-4 py-4">
                            <div className="rounded-xl border p-4" style={{ borderColor: "var(--card-border)", backgroundColor: "var(--background)" }}>
                              <div className="mb-3 flex items-center justify-between gap-3">
                                <h3 className="font-medium" style={{ color: "var(--text-primary)" }}>
                                  Collection history for {bin.name}
                                </h3>
                                <button
                                  onClick={() => fetchCollectionHistory(bin.id)}
                                  disabled={loadingHistoryId === bin.id}
                                  className="rounded-md border px-3 py-1 text-sm disabled:opacity-60"
                                  style={{ borderColor: "var(--card-border)" }}
                                >
                                  {loadingHistoryId === bin.id ? 'Loading...' : 'Refresh history'}
                                </button>
                              </div>
                              {loadingHistoryId === bin.id && history.length === 0 && (
                                <div className="py-4 text-sm text-slate-400">Loading collection history...</div>
                              )}
                              {loadingHistoryId !== bin.id && history.length === 0 && (
                                <div className="py-4 text-sm text-slate-400">No dump records for this bin yet.</div>
                              )}
                              {history.length > 0 && (
                                <div className="overflow-x-auto">
                                  <table className="min-w-[640px] w-full text-left text-sm">
                                    <thead className="text-slate-400">
                                      <tr>
                                        <th className="py-2 pr-4">Dumped at</th>
                                        <th className="py-2 pr-4">Fill before</th>
                                        <th className="py-2 pr-4">Fill after</th>
                                        <th className="py-2 pr-4">Recorded by</th>
                                        <th className="py-2 pr-4">Notes</th>
                                      </tr>
                                    </thead>
                                    <tbody>
                                      {history.map((record) => (
                                        <tr key={record.id} className="border-t" style={{ borderColor: "var(--card-border)" }}>
                                          <td className="py-3 pr-4">{new Date(record.collected_at).toLocaleString()}</td>
                                          <td className="py-3 pr-4">{record.fillLevelBefore != null ? `${record.fillLevelBefore}%` : '-'}</td>
                                          <td className="py-3 pr-4">{record.fillLevelAfter != null ? `${record.fillLevelAfter}%` : '-'}</td>
                                          <td className="py-3 pr-4">{record.collectedBy || 'Admin'}</td>
                                          <td className="py-3 pr-4">{record.notes || '-'}</td>
                                        </tr>
                                      ))}
                                    </tbody>
                                  </table>
                                </div>
                              )}
                            </div>
                          </td>
                        </tr>
                      )}
                    </Fragment>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </ProtectedLayout>
  );
}
