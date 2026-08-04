"use client";

import { useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { usePathname, useRouter } from "next/navigation";
import Link from "next/link";
import {
  RefreshCw,
  ChevronRight,
  LogOut,
  Settings,
  User,
  ShieldCheck,
} from "lucide-react";

export default function AdminNavbar() {
  const { user, logout } = useAuth();
  const pathname = usePathname();
  const router = useRouter();
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);

  const handleRefresh = () => {
    setIsRefreshing(true);
    router.refresh();
    setTimeout(() => {
      window.location.reload();
    }, 300);
  };

  // Get clean page title and breadcrumb details based on active pathname
  const getPageInfo = () => {
    switch (pathname) {
      case "/admin":
        return { title: "Dashboard Overview", category: "Overview" };
      case "/admin/blog":
        return { title: "Blog Management", category: "Content" };
      case "/admin/queries":
        return { title: "Contact Queries", category: "Inquiries" };
      case "/admin/career":
        return { title: "Career Openings", category: "Recruitment" };
      case "/admin/career/applications":
        return { title: "Job Applications", category: "Recruitment" };
      case "/admin/cms":
        return { title: "Website CMS", category: "Content" };
      case "/admin/company-details":
        return { title: "Company Details", category: "Settings" };
      case "/admin/settings":
        return { title: "Admin User Settings", category: "Settings" };
      default:
        return { title: "Admin Portal", category: "System" };
    }
  };

  const pageInfo = getPageInfo();

  const userInitials = user?.name
    ? user.name
        .split(" ")
        .map((w) => w[0])
        .join("")
        .toUpperCase()
        .slice(0, 2)
    : "AD";

  return (
    <header className="h-16 py-2 border-b border-zinc-200 bg-white/95 backdrop-blur px-6 lg:px-8 flex items-center justify-between sticky top-0 z-30 dark:border-zinc-800 dark:bg-zinc-950/95">
      {/* Breadcrumb & Title */}
      <div className="flex items-center gap-2">
        <span className="text-sm font-semibold text-zinc-400 dark:text-zinc-500 uppercase tracking-wider">
          Admin
        </span>
        <ChevronRight className="h-3.5 w-3.5 text-zinc-400" />
        <span className="text-sm font-medium text-orange-600 dark:text-orange-400 bg-orange-50 dark:bg-orange-950/40 px-2 py-0.5 rounded border border-orange-200 dark:border-orange-900/40">
          {pageInfo.category}
        </span>
        <ChevronRight className="h-3.5 w-3.5 text-zinc-400" />
        <h2 className=" font-bold text-zinc-900 dark:text-zinc-100 tracking-tight">
          {pageInfo.title}
        </h2>
      </div>

      {/* User Actions */}
      <div className="flex items-center gap-3">
        {/* Global Refresh Button */}
        <button
          onClick={handleRefresh}
          disabled={isRefreshing}
          title="Refresh active page data"
          className="p-2 sm:px-3 sm:py-1.5 rounded-lg text-zinc-600 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-zinc-800/80 border border-zinc-200 dark:border-zinc-800 transition-all cursor-pointer flex items-center gap-2 text-sm font-semibold"
        >
          <RefreshCw
            className={`w-3.5 h-3.5 text-orange-500 ${
              isRefreshing ? "animate-spin" : ""
            }`}
          />
          <span className="hidden sm:inline">
            {isRefreshing ? "Refreshing..." : "Refresh"}
          </span>
        </button>

        {/* User Info & Dropdown Trigger */}
        <div className="relative">
          <button
            onClick={() => setShowDropdown(!showDropdown)}
            className="flex items-center gap-3 p-1.5 rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-800/60 transition-colors cursor-pointer text-left"
          >
            <div className="hidden md:flex flex-col text-right">
              <span className="text-sm font-bold text-zinc-900 dark:text-zinc-100 leading-tight">
                {user?.name || "Administrator"}
              </span>
              <span className="text-[10px] text-zinc-400 uppercase tracking-wider font-semibold leading-tight">
                {user?.role || "Admin"}
              </span>
            </div>

            <div className="relative">
              <div className="h-9 w-9 rounded-lg bg-zinc-900 text-white dark:bg-orange-500 dark:text-zinc-950 flex items-center justify-center font-bold text-sm tracking-tight shadow-sm border border-zinc-200 dark:border-zinc-700">
                {userInitials}
              </div>
              <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full bg-emerald-500 ring-2 ring-white dark:ring-zinc-950"></span>
            </div>
          </button>

          {/* Quick Menu Dropdown */}
          {showDropdown && (
            <>
              <div
                className="fixed inset-0 z-40"
                onClick={() => setShowDropdown(false)}
              ></div>
              <div className="absolute right-0 mt-2 w-56 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-xl py-2 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
                <div className="px-4 py-2 border-b border-zinc-100 dark:border-zinc-800">
                  <p className="text-sm font-bold text-zinc-900 dark:text-white truncate">
                    {user?.name || "Administrator"}
                  </p>
                  <p className="text-[11px] text-zinc-500 dark:text-zinc-400 truncate">
                    {user?.email || "admin@soltrix.com"}
                  </p>
                </div>

                <div className="py-1">
                  <Link
                    href="/admin/settings"
                    onClick={() => setShowDropdown(false)}
                    className="flex items-center gap-2.5 px-4 py-2 text-sm font-medium text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
                  >
                    <Settings className="h-3.5 w-3.5 text-zinc-400" />
                    <span>Account Settings</span>
                  </Link>
                </div>

                <div className="pt-1 border-t border-zinc-100 dark:border-zinc-800">
                  <button
                    onClick={() => {
                      setShowDropdown(false);
                      if (logout) logout();
                    }}
                    className="w-full flex items-center gap-2.5 px-4 py-2 text-sm font-medium text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-colors cursor-pointer text-left"
                  >
                    <LogOut className="h-3.5 w-3.5" />
                    <span>Sign Out</span>
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
