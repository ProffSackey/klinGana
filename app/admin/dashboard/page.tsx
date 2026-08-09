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
    } catch (_err) {
      setBins([]);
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
        <h3 className="text-xl font-semibold mb-10" style={{ color: "var(--text-primary)" }}>
          Welcome back, {session.user.name || "operations lead"}
        </h3>

        <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-5 mb-10">
          <div className="rounded-3xl border p-8 shadow-sm" style={{ backgroundColor: "var(--card-bg)", borderColor: "var(--card-border)" }}>
            <p className="text-sm uppercase tracking-[0.2em] mb-4 text-slate-400">Total bins added</p>
            <p className="text-4xl font-bold text-green-400">{bins.length}</p>
            <p className="mt-3 text-sm text-slate-500">Total recorded bins in the system.</p>
          </div>

          <div className="rounded-3xl border p-8 shadow-sm" style={{ backgroundColor: "var(--card-bg)", borderColor: "var(--card-border)" }}>
            <p className="text-sm uppercase tracking-[0.2em] mb-4 text-slate-400">Monitored bins</p>
            <p className="text-4xl font-bold text-emerald-400">{bins.length}</p>
            <p className="mt-3 text-sm text-slate-500">Bins currently tracked by the dashboard.</p>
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
