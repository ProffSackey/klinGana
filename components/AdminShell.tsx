"use client";

import { ReactNode } from "react";
import { usePathname } from "next/navigation";
import TopAdminNav from "./TopAdminNav";

export default function AdminShell({ children }: { children: ReactNode }) {
  const pathname = usePathname() || "/";

  // Only show admin top nav for admin routes
  const isAdmin = pathname.startsWith("/admin");

  if (!isAdmin) return <>{children}</>;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-6">
      <TopAdminNav />
      <div className="mt-6">{children}</div>
    </div>
  );
}
