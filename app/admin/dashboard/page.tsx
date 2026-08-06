"use client";

import { useSession, signOut } from "next-auth/react";
import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ProtectedLayout } from "@/components/ProtectedLayout";

interface WasteBin {
  id: string;
  name: string;
  location: string;
  fillLevel: number;
  temperature: number;
  status: "Normal" | "Warning" | "Critical";
  assignedUserName: string;
  assignedUserContact: string;
  lastUpdated: string;
}

interface HistoricalDataPoint {
  month: string;
  averageFill: number;
  collections: number;
}

// Historical data is kept empty by default so dashboard reflects live DB state
const historicalData: HistoricalDataPoint[] = [];

function statusClass(status: WasteBin["status"]) {
  if (status === "Critical") return "bg-red-500 text-red-100";
  if (status === "Warning") return "bg-orange-400 text-orange-950";
  return "bg-emerald-500 text-emerald-100";
}

function AdminDashboardContent() {
  const { data: session } = useSession();
  const [bins, setBins] = useState<WasteBin[]>([]);
  const [binForm, setBinForm] = useState({
    name: "",
    assignedUserName: "",
    assignedUserContact: "",
  });
  const [submittingBin, setSubmittingBin] = useState(false);
  const [error, setError] = useState("");
  

  useEffect(() => {
    fetchBins();
  }, []);

  const fetchBins = async () => {
    try {
      const response = await fetch("/api/admin/bins");
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data?.message || "Failed to fetch bins");
      }
      setBins(data.bins || []);
    } catch (err: any) {
      setError(err.message);
      setBins([]);
    }
  };

  const handleBinFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setBinForm({
      ...binForm,
      [e.target.name]: e.target.value,
    });
  };

  const handleAddBin = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmittingBin(true);
    setError("");

    try {
      const response = await fetch("/api/admin/bins", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: binForm.name,
          assignedUserName: binForm.assignedUserName,
          assignedUserContact: binForm.assignedUserContact,
        }),
      });

      if (!response.ok) {
        const payload = await response.json();
        throw new Error(payload.message || "Failed to add bin");
      }

      const newBin = await response.json();
      setBins((current) => [newBin, ...current]);
      setBinForm({ name: "", assignedUserName: "", assignedUserContact: "" });
    } catch (err: any) {
      setError(err.message);
    } finally {
      setSubmittingBin(false);
    }
  };

  const activeAlerts = bins.filter((bin) => bin.fillLevel >= 80).length;
  const averageFill = useMemo(
    () => Math.round(bins.reduce((total, bin) => total + bin.fillLevel, 0) / Math.max(bins.length, 1)),
    [bins]
  );
  const collectionsTotal = historicalData.reduce((sum, item) => sum + item.collections, 0);
  

  if (!session?.user) {
    return null;
  }

  return (
    <div style={{ backgroundColor: "var(--background)", minHeight: "100vh" }}>
      {/* Admin page header removed to avoid duplication with global Navbar */}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2" style={{ color: "var(--text-primary)" }}>
            Operations Dashboard
          </h1>
          <p className="text-lg" style={{ color: "var(--text-secondary)" }}>
            Monitor waste levels and review historical performance across the collection network.
          </p>
        </div>

        <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 mb-10">
          <div className="rounded-3xl border p-8 shadow-sm" style={{ backgroundColor: "var(--card-bg)", borderColor: "var(--card-border)" }}>
            <p className="text-sm uppercase tracking-[0.2em] mb-4 text-slate-400">Monitored bins</p>
            <p className="text-4xl font-bold text-green-400">{bins.length}</p>
            <p className="mt-3 text-sm text-slate-500">Live bin network across the city.</p>
          </div>

          <div className="rounded-3xl border p-8 shadow-sm" style={{ backgroundColor: "var(--card-bg)", borderColor: "var(--card-border)" }}>
            <p className="text-sm uppercase tracking-[0.2em] mb-4 text-slate-400">Average fill</p>
            <p className="text-4xl font-bold text-blue-400">{averageFill}%</p>
            <p className="mt-3 text-sm text-slate-500">Current average across active bins.</p>
          </div>

          <div className="rounded-3xl border p-8 shadow-sm" style={{ backgroundColor: "var(--card-bg)", borderColor: "var(--card-border)" }}>
            <p className="text-sm uppercase tracking-[0.2em] mb-4 text-slate-400">Active alerts</p>
            <p className="text-4xl font-bold text-orange-500">{activeAlerts}</p>
            <p className="mt-3 text-sm text-slate-500">Bins requiring immediate attention.</p>
          </div>

          <div className="rounded-3xl border p-8 shadow-sm" style={{ backgroundColor: "var(--card-bg)", borderColor: "var(--card-border)" }}>
            <p className="text-sm uppercase tracking-[0.2em] mb-4 text-slate-400">Collections (6mo)</p>
            <p className="text-4xl font-bold text-purple-400">{collectionsTotal}</p>
            <p className="mt-3 text-sm text-slate-500">Total collections recorded over 6 months.</p>
          </div>

          
        </div>

        <div className="grid gap-8 mb-10">
          <section className="rounded-3xl border p-8 shadow-sm" style={{ backgroundColor: "var(--card-bg)", borderColor: "var(--card-border)" }}>
            <h3 className="text-xl font-semibold mb-4" style={{ color: "var(--text-primary)" }}>
              Add a new bin
            </h3>
            {error && (
              <div className="mb-4 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
                {error}
              </div>
            )}
            <form onSubmit={handleAddBin} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2" style={{ color: "var(--text-primary)" }}>
                  Bin name
                </label>
                <input
                  name="name"
                  value={binForm.name}
                  onChange={handleBinFormChange}
                  placeholder="E.g. Central Plaza"
                  required
                  className="w-full rounded-2xl border px-4 py-3 outline-none focus:ring-2 focus:ring-green-500"
                  style={{ backgroundColor: "var(--background)", borderColor: "var(--card-border)", color: "var(--text-primary)" }}
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-sm font-medium mb-2" style={{ color: "var(--text-primary)" }}>
                    Assigned user
                  </label>
                  <input
                    name="assignedUserName"
                    value={binForm.assignedUserName}
                    onChange={handleBinFormChange}
                    placeholder="E.g. Samuel Adjei"
                    required
                    className="w-full rounded-2xl border px-4 py-3 outline-none focus:ring-2 focus:ring-green-500"
                    style={{ backgroundColor: "var(--background)", borderColor: "var(--card-border)", color: "var(--text-primary)" }}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2" style={{ color: "var(--text-primary)" }}>
                    Contact info
                  </label>
                  <input
                    name="assignedUserContact"
                    value={binForm.assignedUserContact}
                    onChange={handleBinFormChange}
                    placeholder="E.g. +233 24 123 4567"
                    required
                    className="w-full rounded-2xl border px-4 py-3 outline-none focus:ring-2 focus:ring-green-500"
                    style={{ backgroundColor: "var(--background)", borderColor: "var(--card-border)", color: "var(--text-primary)" }}
                  />
                </div>
              </div>

              

              <button
                type="submit"
                disabled={submittingBin}
                className="w-full rounded-2xl bg-green-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-green-600 disabled:opacity-50"
              >
                {submittingBin ? "Saving bin..." : "Add bin"}
              </button>
            </form>
          </section>

          
        </div>

        

      </div>
    </div>
  );
}

export default function AdminDashboard() {
  return (
    <ProtectedLayout requiredRole="admin">
      <AdminDashboardContent />
    </ProtectedLayout>
  );
}
