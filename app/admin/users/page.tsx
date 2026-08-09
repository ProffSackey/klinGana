"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";
import { ProtectedLayout } from "@/components/ProtectedLayout";

interface UserRow {
  id: string;
  email: string;
  name?: string;
  full_name?: string;
  phone?: string;
  role?: string;
  created_at?: string;
  binCodes?: string[];
}

function getErrorMessage(error: unknown, fallback: string) {
  return error instanceof Error ? error.message : fallback;
}

async function getApiErrorMessage(res: Response, fallback: string) {
  const data = (await res.json().catch(() => null)) as { message?: string } | null;
  return data?.message || fallback;
}

export default function AdminUsersPage() {
  const [users, setUsers] = useState<UserRow[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [sortKey] = useState<keyof UserRow | null>("created_at");
  const [sortDir] = useState<"asc" | "desc">("desc");
  const [page, setPage] = useState(1);
  const [showAddUser, setShowAddUser] = useState(false);
  const [newUser, setNewUser] = useState({ name: "", email: "", phone: "", role: "user", password: "" });
  const [savingUser, setSavingUser] = useState(false);
  const perPage = 12;

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/admin/users");
      if (!res.ok) {
        throw new Error(await getApiErrorMessage(res, "Failed to load users"));
      }
      const data = (await res.json()) as { users?: UserRow[] };
      setUsers(data.users || []);
    } catch (err: unknown) {
      setError(getErrorMessage(err, "Unknown error"));
    } finally {
      setLoading(false);
    }
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    let out = users.filter((u) => !q || (u.email || "").toLowerCase().includes(q) || (u.name || "").toLowerCase().includes(q) || (u.phone || "").toLowerCase().includes(q) || (u.binCodes || []).some((code) => code.toLowerCase().includes(q)));
    if (sortKey) {
      out = out.sort((a, b) => {
        const A = (a[sortKey] || "") as string;
        const B = (b[sortKey] || "") as string;
        if (sortDir === "asc") return A.localeCompare(B);
        return B.localeCompare(A);
      });
    }
    return out;
  }, [users, query, sortKey, sortDir]);

  const total = filtered.length;
  const pages = Math.max(1, Math.ceil(total / perPage));
  const pageItems = filtered.slice((page - 1) * perPage, page * perPage);

  const handleAddUser = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setSavingUser(true);
    setError(null);

    try {
      const res = await fetch("/api/admin/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: newUser.name.trim(),
          email: newUser.email.trim(),
          phone: newUser.phone.trim(),
          role: newUser.role,
          password: newUser.password,
        }),
      });

      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.message || "Failed to save user");
      }

      const data = (await res.json()) as { user: UserRow };
      setUsers((prev) => [data.user, ...prev]);
      setNewUser({ name: "", email: "", phone: "", role: "user", password: "" });
      setShowAddUser(false);
      setPage(1);
    } catch (err: unknown) {
      setError(getErrorMessage(err, "Failed to save user"));
    } finally {
      setSavingUser(false);
    }
  };

  const handleDeleteUser = async (id: string) => {
    if (!confirm('Delete this user? This cannot be undone.')) return;

    setError(null);

    try {
      const res = await fetch(`/api/admin/users/${id}`, { method: "DELETE" });

      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.message || "Failed to delete user");
      }

      setUsers((prev) => prev.filter((u) => u.id !== id));
    } catch (err: unknown) {
      setError(getErrorMessage(err, "Failed to delete user"));
    }
  };

  return (
    <ProtectedLayout requiredRole="admin">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between mb-6">
          <h1 className="text-2xl font-semibold" style={{ color: "var(--text-primary)" }}>Users</h1>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <button
              onClick={() => setShowAddUser((open) => !open)}
              className="w-full sm:w-auto px-3 py-2 bg-green-500 text-white rounded-md"
            >
              Add User
            </button>
            <input
              value={query}
              onChange={(e) => { setQuery(e.target.value); setPage(1); }}
              placeholder="Search by name or email"
              className="w-full sm:w-80 rounded-md border px-3 py-2 bg-background outline-none"
              style={{ borderColor: "var(--card-border)", backgroundColor: "var(--background)", color: "var(--text-primary)" }}
            />
            <button
              onClick={fetchUsers}
              className="w-full sm:w-auto px-3 py-2 bg-green-500 text-white rounded-md"
            >
              Refresh
            </button>
          </div>
        </div>
        {showAddUser && (
          <div className="mb-6 rounded-2xl border bg-card p-6" style={{ borderColor: "var(--card-border)" }}>
            <div className="flex items-center justify-between gap-3 mb-4">
              <div>
                <h2 className="text-lg font-semibold" style={{ color: "var(--text-primary)" }}>Add New User</h2>
              </div>
              <button
                onClick={() => setShowAddUser(false)}
                className="px-3 py-2 rounded-md border text-sm"
                style={{ borderColor: "var(--card-border)" }}
              >
                Close
              </button>
            </div>
            <form className="grid gap-4 sm:grid-cols-2" onSubmit={handleAddUser}>
              <label className="block">
                <span className="text-sm text-slate-400">Name</span>
                <input
                  required
                  value={newUser.name}
                  onChange={(e) => setNewUser((prev) => ({ ...prev, name: e.target.value }))}
                  className="mt-2 w-full rounded-md border px-3 py-2 bg-background outline-none"
                  style={{ borderColor: "var(--card-border)", backgroundColor: "var(--background)", color: "var(--text-primary)" }}
                />
              </label>
              <label className="block">
                <span className="text-sm text-slate-400">Email</span>
                <input
                  required
                  type="email"
                  value={newUser.email}
                  onChange={(e) => setNewUser((prev) => ({ ...prev, email: e.target.value }))}
                  className="mt-2 w-full rounded-md border px-3 py-2 bg-background outline-none"
                  style={{ borderColor: "var(--card-border)", backgroundColor: "var(--background)", color: "var(--text-primary)" }}
                />
              </label>
              <label className="block">
                <span className="text-sm text-slate-400">Phone</span>
                <input
                  type="tel"
                  value={newUser.phone}
                  onChange={(e) => setNewUser((prev) => ({ ...prev, phone: e.target.value }))}
                  className="mt-2 w-full rounded-md border px-3 py-2 bg-background outline-none"
                  style={{ borderColor: "var(--card-border)", backgroundColor: "var(--background)", color: "var(--text-primary)" }}
                />
              </label>
              <label className="block">
                <span className="text-sm text-slate-400">Temporary password</span>
                <input
                  required
                  minLength={6}
                  type="password"
                  value={newUser.password}
                  onChange={(e) => setNewUser((prev) => ({ ...prev, password: e.target.value }))}
                  className="mt-2 w-full rounded-md border px-3 py-2 bg-background outline-none"
                  style={{ borderColor: "var(--card-border)", backgroundColor: "var(--background)", color: "var(--text-primary)" }}
                />
              </label>
              <label className="block sm:col-span-2">
                <span className="text-sm text-slate-400">Role</span>
                <select
                  value={newUser.role}
                  onChange={(e) => setNewUser((prev) => ({ ...prev, role: e.target.value }))}
                  className="mt-2 w-full rounded-md border px-3 py-2 bg-background outline-none"
                  style={{ borderColor: "var(--card-border)", backgroundColor: "var(--background)", color: "var(--text-primary)" }}
                >
                  <option value="user">User</option>
                  <option value="admin">Admin</option>
                </select>
              </label>
              <div className="sm:col-span-2 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setShowAddUser(false)}
                  disabled={savingUser}
                  className="px-4 py-2 rounded-md border"
                  style={{ borderColor: "var(--card-border)" }}
                >
                  Cancel
                </button>
                <button type="submit" disabled={savingUser} className="px-4 py-2 rounded-md bg-green-500 text-white disabled:opacity-60">
                  {savingUser ? "Saving..." : "Save User"}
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
            <table className="min-w-[640px] w-full text-left">
            <thead>
              <tr className="text-sm text-slate-400">
                <th className="px-4 py-3">Name</th>
                <th className="px-4 py-3">Email</th>
                <th className="px-4 py-3">Phone</th>
                <th className="px-4 py-3">Role</th>
                <th className="px-4 py-3">Bin Code</th>
                <th className="px-4 py-3">Created</th>
                <th className="px-4 py-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading && (
                <tr>
                  <td colSpan={7} className="px-4 py-6 text-center">Loading users...</td>
                </tr>
              )}
              {!loading && pageItems.length === 0 && (
                <tr>
                  <td colSpan={7} className="px-4 py-6 text-center">No users found.</td>
                </tr>
              )}
              {pageItems.map((u) => (
                <tr key={u.id} className="border-t" style={{ borderColor: "var(--card-border)" }}>
                  <td className="px-4 py-4">
                    <div className="font-medium" style={{ color: "var(--text-primary)" }}>{u.name || '-'}</div>
                  </td>
                  <td className="px-4 py-4">{u.email}</td>
                  <td className="px-4 py-4">{u.phone || '-'}</td>
                  <td className="px-4 py-4">{u.role || 'user'}</td>
                  <td className="px-4 py-4 text-sm text-slate-400">
                    {(u.binCodes && u.binCodes.length > 0)
                      ? u.binCodes.join(', ')
                      : 'Unassigned'}
                  </td>
                  <td className="px-4 py-4">{u.created_at ? new Date(u.created_at).toLocaleString() : '-'}</td>
                  <td className="px-4 py-4">
                    <div className="flex gap-2">
                      <button className="px-3 py-1 rounded-md border text-sm" style={{ borderColor: "var(--card-border)" }}>Edit</button>
                      <button onClick={() => handleDeleteUser(u.id)} className="px-3 py-1 rounded-md bg-red-500 text-white text-sm">Delete</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

        <div className="flex flex-col gap-3 mt-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="text-sm text-slate-400">{total} users</div>
          <div className="flex flex-wrap gap-2 items-center">
            <button
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page === 1}
              className="px-3 py-1 rounded-md border"
            >Prev</button>
            <div className="px-3 py-1">{page} / {pages}</div>
            <button
              onClick={() => setPage((p) => Math.min(pages, p + 1))}
              disabled={page === pages}
              className="px-3 py-1 rounded-md border"
            >Next</button>
          </div>
        </div>
      </div>
    </ProtectedLayout>
  );
}
