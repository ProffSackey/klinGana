"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function TopAdminNav() {
  const pathname = usePathname() || "/";

  const items = [
    { href: "/admin/dashboard", label: "Overview" },
    { href: "/admin/users", label: "Users" },
    { href: "/admin/bins", label: "Bins" },
    { href: "/admin/complaints", label: "User Support" },
    { href: "/admin/analytics", label: "Analytics" },
    { href: "/admin/newsletter", label: "Newsletter" },
  ];

  return (
    <div className="w-full">
      <nav
        className="rounded-2xl border px-3 py-3 flex gap-2 items-center overflow-x-auto"
        style={{ backgroundColor: "var(--card-bg)", borderColor: "var(--card-border)" }}
        aria-label="Admin navigation"
      >
        {items.map((it) => {
          const active = pathname === it.href;
          return (
            <Link
              key={it.href}
              href={it.href}
              className={`whitespace-nowrap px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                active ? 'bg-green-500 text-white' : 'text-slate-300 hover:bg-slate-800/60'
              }`}
            >
              {it.label}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
