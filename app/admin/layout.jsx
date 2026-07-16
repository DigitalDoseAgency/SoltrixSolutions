"use client";

import { usePathname } from "next/navigation";
import Sidebar from "@/components/admin/Sidebar";
import AdminNavbar from "@/components/admin/AdminNavbar";
import AuthGuard from "@/components/admin/AuthGuard";

export default function AdminLayout({ children }) {
  const pathname = usePathname();
  const isLoginPage = pathname === "/admin/login";

  // If login route, render content cleanly without sidebar wrapper
  if (isLoginPage) {
    return <div className="min-h-screen bg-zinc-950 flex flex-col">{children}</div>;
  }

  // Otherwise, wrap in auth verification guard and render dashboard panel
  return (
    <AuthGuard>
      <div className="flex h-screen bg-zinc-50 overflow-hidden dark:bg-zinc-900/10">
        <Sidebar />
        <div className="flex-1 flex flex-col overflow-y-auto">
          <AdminNavbar />
          <main className="p-8 flex-1">{children}</main>
        </div>
      </div>
    </AuthGuard>
  );
}
