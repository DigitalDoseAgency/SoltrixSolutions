"use client";

import { useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { usePathname, useRouter } from "next/navigation";
import { RefreshCw } from "lucide-react";

export default function AdminNavbar() {
  const { user } = useAuth();
  const pathname = usePathname();
  const router = useRouter();
  const [isRefreshing, setIsRefreshing] = useState(false);

  const handleRefresh = () => {
    setIsRefreshing(true);
    router.refresh();
    setTimeout(() => setIsRefreshing(false), 750);
  };

  // Clean title based on active path
  const getPageTitle = () => {
    switch (pathname) {
      case "/admin":
        return "Dashboard Overview";
      case "/admin/career":
        return "Career CMS Control";
      case "/admin/career/applications":
        return "Job Applications CMS";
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
      <div className="flex items-center gap-3">
        {/* Global Refresh Button */}
        <button
          onClick={handleRefresh}
          disabled={isRefreshing}
          title="Refresh active page data"
          className="p-2 sm:px-3 sm:py-1.5 rounded-xl text-zinc-600 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-zinc-800/80 border border-zinc-200 dark:border-zinc-800 transition-all cursor-pointer flex items-center gap-2 text-xs font-bold"
        >
          <RefreshCw
            className={`w-3.5 h-3.5 text-orange-500 ${
              isRefreshing ? "animate-spin" : ""
            }`}
          />
          <span className="hidden sm:inline">Refresh</span>
        </button>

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
