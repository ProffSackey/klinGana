"use client";

import { useSession, signOut } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import Link from "next/link";
import { ProtectedLayout } from "@/components/ProtectedLayout";

function UserDashboardContent() {
  const { data: session } = useSession();
  const router = useRouter();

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
          <Link href="/" className="text-2xl font-bold text-green-400">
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
        <div className="mb-12">
          <h1 className="text-4xl font-bold mb-2" style={{ color: "var(--text-primary)" }}>
            Welcome, {session.user.name}!
          </h1>
          <p style={{ color: "var(--text-secondary)" }}>
            {session.user.email}
          </p>
        </div>

        {/* Dashboard Grid */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {/* Card 1: Bin Status */}
          <div
            className="rounded-2xl p-8 border"
            style={{
              backgroundColor: "var(--card-bg)",
              borderColor: "var(--card-border)",
            }}
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-semibold" style={{ color: "var(--text-primary)" }}>
                Assigned Bins
              </h3>
              <div className="w-12 h-12 bg-green-500/20 rounded-xl flex items-center justify-center">
                <svg
                  className="w-6 h-6 text-green-400"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              </div>
            </div>
            <p className="text-4xl font-bold text-green-400 mb-2">0</p>
            <p style={{ color: "var(--text-secondary)" }}>Smart waste bins</p>
          </div>

          {/* Card 2: Collections */}
          <div
            className="rounded-2xl p-8 border"
            style={{
              backgroundColor: "var(--card-bg)",
              borderColor: "var(--card-border)",
            }}
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-semibold" style={{ color: "var(--text-primary)" }}>
                Collections
              </h3>
              <div className="w-12 h-12 bg-blue-500/20 rounded-xl flex items-center justify-center">
                <svg
                  className="w-6 h-6 text-blue-400"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                  />
                </svg>
              </div>
            </div>
            <p className="text-4xl font-bold text-blue-400 mb-2">0</p>
            <p style={{ color: "var(--text-secondary)" }}>Completed this month</p>
          </div>

          {/* Card 3: Performance */}
          <div
            className="rounded-2xl p-8 border"
            style={{
              backgroundColor: "var(--card-bg)",
              borderColor: "var(--card-border)",
            }}
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-semibold" style={{ color: "var(--text-primary)" }}>
                Performance
              </h3>
              <div className="w-12 h-12 bg-purple-500/20 rounded-xl flex items-center justify-center">
                <svg
                  className="w-6 h-6 text-purple-400"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 10V3L4 14h7v7l9-11h-7z"
                  />
                </svg>
              </div>
            </div>
            <p className="text-4xl font-bold text-purple-400 mb-2">N/A</p>
            <p style={{ color: "var(--text-secondary)" }}>No data yet</p>
          </div>
        </div>

        {/* Recent Activity */}
        <div
          className="mt-12 rounded-2xl p-8 border"
          style={{
            backgroundColor: "var(--card-bg)",
            borderColor: "var(--card-border)",
          }}
        >
          <h2 className="text-2xl font-bold mb-6" style={{ color: "var(--text-primary)" }}>
            Recent Activity
          </h2>
          <p style={{ color: "var(--text-secondary)" }}>
            No activity yet. Start collecting data to see insights here.
          </p>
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
