"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import StatCard from "@/components/admin/StatCard";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { getDashboardStatsAction } from "@/actions/dashboard";
import {
  MessageSquare,
  Users,
  FileText,
  Briefcase,
  RefreshCw,
  Loader2,
  Database,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  Inbox,
  Sparkles,
} from "lucide-react";

function formatRelativeTime(dateString) {
  if (!dateString) return "Just now";
  const date = new Date(dateString);
  const now = new Date();
  const diffInSeconds = Math.floor((now - date) / 1000);

  if (diffInSeconds < 60) return "Just now";
  const diffInMinutes = Math.floor(diffInSeconds / 60);
  if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
  const diffInHours = Math.floor(diffInMinutes / 60);
  if (diffInHours < 24) return `${diffInHours}h ago`;
  const diffInDays = Math.floor(diffInHours / 24);
  if (diffInDays < 7) return `${diffInDays}d ago`;

  return date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

function getBadgeStyle(badge) {
  const b = String(badge || "").toLowerCase();
  if (b === "unread" || b === "pending" || b === "draft") {
    return "bg-amber-100 text-amber-800 dark:bg-amber-950/50 dark:text-amber-300 border border-amber-200 dark:border-amber-800/40";
  }
  if (
    b === "resolved" ||
    b === "shortlisted" ||
    b === "hired" ||
    b === "published" ||
    b === "active"
  ) {
    return "bg-emerald-100 text-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800/40";
  }
  if (b === "rejected" || b === "closed" || b === "archived") {
    return "bg-rose-100 text-rose-800 dark:bg-rose-950/50 dark:text-rose-300 border border-rose-200 dark:border-rose-800/40";
  }
  return "bg-zinc-100 text-zinc-800 dark:bg-zinc-800 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-700";
}

export default function AdminDashboardPage() {
  const [data, setData] = useState({
    stats: {
      totalAdmins: 0,
      totalQueries: 0,
      unreadQueries: 0,
      resolvedQueries: 0,
      totalApplications: 0,
      pendingApplications: 0,
      totalBlogs: 0,
      publishedBlogs: 0,
      draftBlogs: 0,
      totalJobs: 0,
      activeJobs: 0,
      totalDbRecords: 0,
    },
    recentActivity: [],
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchDashboardData = async () => {
      setLoading(true);
      setError("");

      try {
        const res = await getDashboardStatsAction();
        if (res?.success) {
          setData({
            stats: res.stats || {},
            recentActivity: res.recentActivity || [],
          });
        } else {
          setError(res?.error || "Failed to load dynamic database metrics.");
        }
      } catch (err) {
        console.error("Dashboard fetch error:", err);
        setError("An unexpected error occurred while querying MongoDB.");
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  const stats = data.stats;

  const statCardsData = [
    {
      title: "Contact Queries",
      value: loading ? "..." : String(stats.totalQueries),
      change:
        stats.unreadQueries > 0 ? `${stats.unreadQueries} unread` : "All read",
      trend: stats.unreadQueries > 0 ? "down" : "up",
      icon: <MessageSquare className="h-5 w-5 text-orange-500" />,
      link: "/admin/queries",
      subtext: `${stats.resolvedQueries || 0} resolved inquiries`,
    },
    {
      title: "Job Applications",
      value: loading ? "..." : String(stats.totalApplications),
      change:
        stats.pendingApplications > 0
          ? `${stats.pendingApplications} pending`
          : "Reviewed",
      trend: stats.pendingApplications > 0 ? "up" : "up",
      icon: <Users className="h-5 w-5 text-blue-500" />,
      link: "/admin/career/applications",
      subtext: `From ${stats.activeJobs || 0} active openings`,
    },
    {
      title: "Blog Articles",
      value: loading ? "..." : String(stats.totalBlogs),
      change: `${stats.publishedBlogs || 0} live`,
      trend: "up",
      icon: <FileText className="h-5 w-5 text-emerald-500" />,
      link: "/admin/blog",
      subtext: `${stats.draftBlogs || 0} drafts in progress`,
    },
    {
      title: "Admin System",
      value: loading ? "..." : String(stats.totalAdmins),
      change: `${stats.totalJobs || 0} careers`,
      trend: "up",
      icon: <ShieldCheck className="h-5 w-5 text-purple-500" />,
      link: "/admin/settings",
      subtext: `${stats.totalDbRecords || 0} total DB entries`,
    },
  ];

  // Calculated ratios for system performance
  const queryResolvedRatio =
    stats.totalQueries > 0
      ? Math.round((stats.resolvedQueries / stats.totalQueries) * 100)
      : 100;

  const appReviewedRatio =
    stats.totalApplications > 0
      ? Math.round(
          ((stats.totalApplications - stats.pendingApplications) /
            stats.totalApplications) *
            100,
        )
      : 100;

  return (
    <div className="space-y-8">
      {/* Top Header */}
      <div className="pb-4 border-b border-zinc-200 dark:border-zinc-800">
        <h1 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-white flex items-center gap-2">
          Admin Dashboard
        </h1>
        <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1">
          Real-time MongoDB database overview and incoming client activity feed.
        </p>
      </div>

      {error && (
        <div className="p-4 rounded-lg bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800/50 text-rose-700 dark:text-rose-300 flex items-center gap-3">
          <AlertCircle className="h-5 w-5 flex-shrink-0" />
          <p className="text-sm font-medium">{error}</p>
        </div>
      )}

      {/* Metric Cards Grid */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {statCardsData.map((stat, idx) => (
          <Link key={idx} href={stat.link} className="block group">
            <StatCard
              title={stat.title}
              value={stat.value}
              change={stat.change}
              trend={stat.trend}
              icon={stat.icon}
            />
            <div className="mt-1 px-1 flex items-center justify-between text-xs text-zinc-500 dark:text-zinc-400 group-hover:text-orange-500 transition-colors">
              <span>{stat.subtext}</span>
              <ArrowRight className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
          </Link>
        ))}
      </div>

      {/* Main Recent Activity List */}
      <Card className="border-zinc-200 dark:border-zinc-800">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
          <div>
            <CardTitle className="text-lg font-bold text-zinc-900 dark:text-white leading-none">
              Recent Audits & Activity
            </CardTitle>
            <CardDescription className="text-zinc-500 dark:text-zinc-400 mt-1">
              Live stream of incoming client inquiries, applications, and blog
              updates.
            </CardDescription>
          </div>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="py-12 flex flex-col items-center justify-center text-zinc-400">
              <Loader2 className="h-8 w-8 animate-spin text-orange-500 mb-2" />
              <p className="text-sm">Fetching real-time activity stream...</p>
            </div>
          ) : data.recentActivity.length === 0 ? (
            <div className="py-12 text-center text-zinc-400">
              <Inbox className="h-10 w-10 mx-auto mb-2 opacity-50" />
              <p className="text-sm font-medium">
                No recent activities recorded yet.
              </p>
            </div>
          ) : (
            <div className="flow-root mt-2">
              <ul className="divide-y divide-zinc-100 dark:divide-zinc-800/60">
                {data.recentActivity.map((act) => (
                  <li
                    key={act.id}
                    className="py-4 hover:bg-zinc-50 dark:hover:bg-zinc-850/40 rounded-lg px-2 transition-colors"
                  >
                    <div className="flex items-center justify-between space-x-4">
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-xs font-semibold px-2 py-0.5 rounded bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300">
                            {act.category}
                          </span>
                          <span
                            className={`text-xs px-2 py-0.5 rounded font-medium capitalize ${getBadgeStyle(act.badge)}`}
                          >
                            {act.badge}
                          </span>
                        </div>

                        <p className="truncate font-semibold text-zinc-900 dark:text-white text-sm">
                          {act.user}{" "}
                          {act.email ? (
                            <span className="text-xs text-zinc-400 font-normal">
                              ({act.email})
                            </span>
                          ) : null}
                        </p>
                        <p className="truncate text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
                          {act.action}
                        </p>
                      </div>

                      <div className="flex flex-col items-end gap-2 flex-shrink-0">
                        <span className="inline-flex items-center rounded-full bg-zinc-100 px-2.5 py-0.5 text-xs font-medium text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400">
                          {formatRelativeTime(act.rawDate)}
                        </span>

                        <Link
                          href={act.link}
                          className="text-xs text-orange-600 hover:text-orange-700 dark:text-orange-400 font-medium inline-flex items-center gap-1 hover:underline"
                        >
                          <span>View</span>
                          <ArrowRight className="h-3 w-3" />
                        </Link>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
