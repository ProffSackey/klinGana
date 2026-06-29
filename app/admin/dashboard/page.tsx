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

const initialBins: WasteBin[] = [
  {
    id: "bin-01",
    name: "College of Science Bin",
    location: "College of Science",
    fillLevel: 82,
    temperature: 34,
    status: "Warning",
    assignedUserName: "KSB Waste Team",
    assignedUserContact: "+233 20 123 4567",
    lastUpdated: "5 minutes ago",
  },
  {
    id: "bin-02",
    name: "KSB Bin",
    location: "KSB",
    fillLevel: 45,
    temperature: 30,
    status: "Normal",
    assignedUserName: "KSB Route Manager",
    assignedUserContact: "+233 20 987 6543",
    lastUpdated: "8 minutes ago",
  },
  {
    id: "bin-03",
    name: "Commercial Area Bin",
    location: "Commercial Area",
    fillLevel: 93,
    temperature: 37,
    status: "Critical",
    assignedUserName: "KSB Terminal Ops",
    assignedUserContact: "+233 24 555 2233",
    lastUpdated: "2 minutes ago",
  },
  {
    id: "bin-04",
    name: "Engineering Gate Bin",
    location: "Engineering Gate",
    fillLevel: 58,
    temperature: 32,
    status: "Normal",
    assignedUserName: "Campus Services",
    assignedUserContact: "+233 24 777 8910",
    lastUpdated: "12 minutes ago",
  },
];

const historicalData: HistoricalDataPoint[] = [
  { month: "Jan", averageFill: 42, collections: 18 },
  { month: "Feb", averageFill: 50, collections: 22 },
  { month: "Mar", averageFill: 63, collections: 24 },
  { month: "Apr", averageFill: 58, collections: 21 },
  { month: "May", averageFill: 70, collections: 28 },
  { month: "Jun", averageFill: 82, collections: 31 },
];

function statusClass(status: WasteBin["status"]) {
  if (status === "Critical") return "bg-red-500 text-red-100";
  if (status === "Warning") return "bg-orange-400 text-orange-950";
  return "bg-emerald-500 text-emerald-100";
}

function AdminDashboardContent() {
  const { data: session } = useSession();
  const [bins, setBins] = useState<WasteBin[]>(initialBins);
  const [binForm, setBinForm] = useState({
    name: "",
    location: "",
    assignedUserName: "",
    assignedUserContact: "",
    fillLevel: "0",
    temperature: "25",
    status: "Normal",
  });
  const [submittingBin, setSubmittingBin] = useState(false);
  const [error, setError] = useState("");
  

  useEffect(() => {
    fetchBins();
  }, []);

  const fetchBins = async () => {
    try {
      const response = await fetch("/api/admin/bins");
      if (!response.ok) throw new Error("Failed to fetch bins");
      const data = await response.json();
      setBins(data.bins || initialBins);
    } catch (err: any) {
      setError(err.message);
      setBins(initialBins);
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
          location: binForm.location,
          assignedUserName: binForm.assignedUserName,
          assignedUserContact: binForm.assignedUserContact,
          fillLevel: Number(binForm.fillLevel),
          temperature: Number(binForm.temperature),
          status: binForm.status,
        }),
      });

      if (!response.ok) {
        const payload = await response.json();
        throw new Error(payload.message || "Failed to add bin");
      }

      const newBin = await response.json();
      setBins((current) => [newBin, ...current]);
      setBinForm({ name: "", location: "", assignedUserName: "", assignedUserContact: "", fillLevel: "0", temperature: "25", status: "Normal" });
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
      <nav
        className="sticky top-0 z-40 border-b"
        style={{
          backgroundColor: "var(--card-bg)",
          borderColor: "var(--card-border)",
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <Link href="/" className="text-2xl font-bold text-green-400">
            KlinGhana Admin
          </Link>
          <button
            onClick={() => signOut()}
            className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg transition-colors"
          >
            Sign Out
          </button>
        </div>
      </nav>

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

              <div>
                <label className="block text-sm font-medium mb-2" style={{ color: "var(--text-primary)" }}>
                  Location
                </label>
                <input
                  name="location"
                  value={binForm.location}
                  onChange={handleBinFormChange}
                  placeholder="E.g. North District"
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

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-sm font-medium mb-2" style={{ color: "var(--text-primary)" }}>
                    Fill level (%)
                  </label>
                  <input
                    name="fillLevel"
                    type="number"
                    min={0}
                    max={100}
                    value={binForm.fillLevel}
                    onChange={handleBinFormChange}
                    required
                    className="w-full rounded-2xl border px-4 py-3 outline-none focus:ring-2 focus:ring-green-500"
                    style={{ backgroundColor: "var(--background)", borderColor: "var(--card-border)", color: "var(--text-primary)" }}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2" style={{ color: "var(--text-primary)" }}>
                    Temperature (°C)
                  </label>
                  <input
                    name="temperature"
                    type="number"
                    min={0}
                    value={binForm.temperature}
                    onChange={handleBinFormChange}
                    required
                    className="w-full rounded-2xl border px-4 py-3 outline-none focus:ring-2 focus:ring-green-500"
                    style={{ backgroundColor: "var(--background)", borderColor: "var(--card-border)", color: "var(--text-primary)" }}
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2" style={{ color: "var(--text-primary)" }}>
                  Status
                </label>
                <select
                  name="status"
                  value={binForm.status}
                  onChange={handleBinFormChange}
                  className="w-full rounded-2xl border px-4 py-3 outline-none focus:ring-2 focus:ring-green-500"
                  style={{ backgroundColor: "var(--background)", borderColor: "var(--card-border)", color: "var(--text-primary)" }}
                >
                  <option value="Normal">Normal</option>
                  <option value="Warning">Warning</option>
                  <option value="Critical">Critical</option>
                </select>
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

          <div className="grid gap-8">
            <section className="rounded-3xl border p-8 shadow-sm" style={{ backgroundColor: "var(--card-bg)", borderColor: "var(--card-border)" }}>
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                  <h2 className="text-2xl font-semibold" style={{ color: "var(--text-primary)" }}>
                    Waste Level Monitoring
                  </h2>
                  <p className="text-sm text-slate-500 mt-2">
                    Real-time fill rates and status for all monitored bins.
                  </p>
                </div>
                <span className="inline-flex items-center rounded-full bg-slate-100 px-3 py-1 text-sm text-slate-700">
                  Updated just now
                </span>
              </div>
              <div className="mt-8 space-y-5">
                {bins.map((bin) => (
                  <div key={bin.id} className="rounded-3xl border p-5" style={{ backgroundColor: "var(--background)", borderColor: "var(--card-border)" }}>
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                      <div>
                        <p className="text-base font-semibold" style={{ color: "var(--text-primary)" }}>
                          {bin.name}
                        </p>
                        <p className="text-sm text-slate-500">{bin.location}</p>
                      </div>
                      <span className={`inline-flex items-center rounded-full px-3 py-1 text-sm font-medium ${statusClass(bin.status)}`}>
                        {bin.status}
                      </span>
                    </div>
                    <div className="mt-5">
                      <div className="h-3 rounded-full bg-slate-200 overflow-hidden">
                        <div
                          className={`h-full rounded-full ${bin.status === "Critical" ? "bg-red-500" : bin.status === "Warning" ? "bg-orange-400" : "bg-emerald-500"}`}
                          style={{ width: `${bin.fillLevel}%` }}
                        />
                      </div>
                      <div className="mt-3 flex flex-wrap justify-between text-sm text-slate-500 gap-4">
                        <span>Fill: {bin.fillLevel}%</span>
                        <span>Temp: {bin.temperature}°C</span>
                        <span>Last updated: {bin.lastUpdated}</span>
                      </div>
                      <div className="mt-3 text-sm text-slate-500">
                        Assigned to: <span className="text-slate-700">{bin.assignedUserName}</span> • <span className="text-slate-700">{bin.assignedUserContact}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            
          </div>
        </div>

        <section className="rounded-3xl border p-8 shadow-sm mb-10" style={{ backgroundColor: "var(--card-bg)", borderColor: "var(--card-border)" }}>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h2 className="text-2xl font-semibold" style={{ color: "var(--text-primary)" }}>
                Historical Performance
              </h2>
              <p className="text-sm text-slate-500 mt-2">
                Review six months of collection history and fill-rate trends.
              </p>
            </div>
          </div>

          <div className="mt-8 grid gap-5 lg:grid-cols-[1.4fr_0.9fr]">
            <div className="rounded-3xl border p-6" style={{ backgroundColor: "var(--background)", borderColor: "var(--card-border)" }}>
              <div className="flex items-end gap-4">
                {historicalData.map((point) => (
                  <div key={point.month} className="flex flex-col items-center gap-2 text-center">
                    <div className="h-40 w-10 rounded-full bg-slate-200 flex items-end overflow-hidden">
                      <div
                        className="w-full rounded-t-full bg-green-400"
                        style={{ height: `${point.averageFill}%` }}
                      />
                    </div>
                    <p className="text-sm text-slate-500">{point.month}</p>
                  </div>
                ))}
              </div>
              <div className="mt-6 flex items-center justify-between text-sm text-slate-500">
                <span>Average fill per month</span>
                <span>{Math.round(historicalData.reduce((sum, item) => sum + item.averageFill, 0) / historicalData.length)}%</span>
              </div>
            </div>

            <div className="grid gap-4">
              <div className="rounded-3xl border p-6" style={{ backgroundColor: "var(--background)", borderColor: "var(--card-border)" }}>
                <h3 className="text-base font-semibold" style={{ color: "var(--text-primary)" }}>
                  Collection Count
                </h3>
                <p className="mt-3 text-3xl font-bold text-blue-500">{historicalData.reduce((sum, item) => sum + item.collections, 0)}</p>
                <p className="mt-2 text-sm text-slate-500">Total collections recorded over 6 months.</p>
              </div>

              <div className="rounded-3xl border p-6" style={{ backgroundColor: "var(--background)", borderColor: "var(--card-border)" }}>
                <h3 className="text-base font-semibold" style={{ color: "var(--text-primary)" }}>
                  Trend Insight
                </h3>
                <p className="mt-3 text-sm text-slate-500">
                  Fill levels have steadily increased as sensor adoption grows, helping your team plan more efficient pickups.
                </p>
              </div>
            </div>
          </div>
        </section>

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
