"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function SideMenu() {
  const pathname = usePathname() || "/";

  const items = [
    { href: "/admin/users", label: "Users" },
    { href: "/admin/bins", label: "Bins" },
    { href: "/admin/complaints", label: "User Support" },
    { href: "/admin/analytics", label: "Analytics" },
    { href: "/admin/newsletter", label: "Newsletter" },
  ];

  return (
    <nav className="h-full sticky top-20">
      <div className="rounded-2xl border p-4 bg-card-bg" style={{ backgroundColor: "var(--card-bg)", borderColor: "var(--card-border)" }}>
        <ul className="space-y-2">
          {items.map((it) => {
            const active = pathname === it.href;
            return (
              <li key={it.href}>
                <Link
                  href={it.href}
                  className={`block w-full rounded-lg px-3 py-2 text-sm font-medium transition-colors ${active ? 'bg-green-500 text-white' : 'text-slate-700 hover:bg-slate-100'}`}
                >
                  {it.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}
