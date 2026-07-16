"use client";

import StatCard from "@/components/admin/StatCard";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";

export default function AdminDashboardPage() {
  const stats = [
    { title: "Total Users", value: "1,248", change: "12%", trend: "up" },
    { title: "Active Projects", value: "32", change: "8%", trend: "up" },
    { title: "Client Inquiries", value: "14", change: "-4%", trend: "down" },
    { title: "System Uptime", value: "99.98%", change: "0.02%", trend: "up" },
  ];

  const recentActivity = [
    { user: "Sarah Jenkins", action: "Submitted contact inquiry", time: "10 mins ago" },
    { user: "Marcus Vance", action: "Published blog article 'Scale AWS Node Server'", time: "1 hour ago" },
    { user: "Admin", action: "Updated homepage hero description text", time: "3 hours ago" },
    { user: "System Guard", action: "Automatic certificate renewal completed", time: "12 hours ago" },
  ];

  return (
    <div className="space-y-8">
      {/* Metric Cards Grid */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, idx) => (
          <StatCard
            key={idx}
            title={stat.title}
            value={stat.value}
            change={stat.change}
            trend={stat.trend}
          />
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Main activity list */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-lg font-bold text-zinc-900 dark:text-white leading-none">
              Recent Audits
            </CardTitle>
            <CardDescription className="text-zinc-500 dark:text-zinc-400">
              System audits and administrator action log.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flow-root mt-4">
              <ul className="-my-5 divide-y divide-zinc-100 dark:divide-zinc-850">
                {recentActivity.map((act, index) => (
                  <li key={index} className="py-5">
                    <div className="flex items-center space-x-4">
                      <div className="min-w-0 flex-1">
                        <p className="truncate font-semibold text-zinc-900 dark:text-white">
                          {act.user}
                        </p>
                        <p className="truncate text-zinc-500 dark:text-zinc-400">
                          {act.action}
                        </p>
                      </div>
                      <div>
                        <span className="inline-flex items-center rounded-full bg-zinc-100 px-2.5 py-0.5 font-medium text-zinc-800 dark:bg-zinc-800 dark:text-zinc-300">
                          {act.time}
                        </span>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </CardContent>
        </Card>

        {/* System Health */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg font-bold text-zinc-900 dark:text-white leading-none">
              System Performance
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              <div>
                <div className="flex justify-between font-semibold mb-1">
                  <span className="text-zinc-500 dark:text-zinc-400">CPU Usage</span>
                  <span className="text-zinc-900 dark:text-white">18%</span>
                </div>
                <div className="w-full bg-zinc-200 h-2 rounded-full dark:bg-zinc-800">
                  <div className="bg-orange-500 h-2 rounded-full" style={{ width: "18%" }}></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between font-semibold mb-1">
                  <span className="text-zinc-500 dark:text-zinc-400">Memory Usage</span>
                  <span className="text-zinc-900 dark:text-white">42%</span>
                </div>
                <div className="w-full bg-zinc-200 h-2 rounded-full dark:bg-zinc-800">
                  <div className="bg-orange-500 h-2 rounded-full" style={{ width: "42%" }}></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between font-semibold mb-1">
                  <span className="text-zinc-500 dark:text-zinc-400">Disk Storage</span>
                  <span className="text-zinc-900 dark:text-white">64%</span>
                </div>
                <div className="w-full bg-zinc-200 h-2 rounded-full dark:bg-zinc-800">
                  <div className="bg-orange-500 h-2 rounded-full" style={{ width: "64%" }}></div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
