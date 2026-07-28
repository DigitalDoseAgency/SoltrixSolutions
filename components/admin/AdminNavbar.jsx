"use client";

import { useAuth } from "@/hooks/useAuth";
import { usePathname } from "next/navigation";

export default function AdminNavbar() {
  const { user } = useAuth();
  const pathname = usePathname();

  // Clean title based on active path
  const getPageTitle = () => {
    switch (pathname) {
      case "/admin":
        return "Dashboard Overview";
      case "/admin/blog":
        return "Blog CMS Control";
      case "/admin/cms":
        return "Site Page Configuration";
      case "/admin/company-details":
        return "Company Details Management";
      case "/admin/settings":
        return "Admin Account Settings";
      default:
        return "System Settings";
    }
  };

  return (
    <header className="h-16 border-b border-zinc-200 bg-white px-8 flex items-center justify-between sticky top-0 z-30 dark:border-zinc-800 dark:bg-zinc-950">
      {/* Title */}
      <div>
        <h2 className="font-semibold tracking-wide text-zinc-900 uppercase dark:text-zinc-200">
          {getPageTitle()}
        </h2>
      </div>

      {/* User Actions */}
      <div className="flex items-center gap-4">
        <div className="flex flex-col text-right">
          <span className="font-semibold text-zinc-900 dark:text-zinc-100">
            {user?.name || "Administrator"}
          </span>
          <span className="text-zinc-400 uppercase tracking-wider font-semibold">
            {user?.role || "Staff Member"}
          </span>
        </div>

        {/* User avatar */}
        <div className="h-9 w-9 rounded-full bg-zinc-900 text-white flex items-center justify-center font-bold uppercase tracking-tight shadow-sm dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700">
          {user?.name
            ? user.name
                .split(" ")
                .map((w) => w[0])
                .join("")
            : "AD"}
        </div>
      </div>
    </header>
  );
}
