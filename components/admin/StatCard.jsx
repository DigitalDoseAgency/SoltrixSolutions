import { Card, CardContent } from "@/components/ui/card";

export default function StatCard({ title, value, change, trend = "up", icon }) {
  const isUp = trend === "up";
  
  return (
    <Card className="shadow-sm border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/50 backdrop-blur-sm">
      <CardContent className="pt-6">
        <div className="flex items-center justify-between">
          <span className="font-medium text-zinc-500 dark:text-zinc-400">
            {title}
          </span>
          {icon && (
            <div className="text-zinc-400 dark:text-zinc-500">
              {icon}
            </div>
          )}
        </div>
        
        <div className="mt-4 flex items-baseline justify-between">
          <span className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-white">
            {value}
          </span>
          {change && (
            <span
              className={`inline-flex items-center rounded-full px-2 py-0.5 font-semibold ${
                isUp
                  ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/30 dark:text-emerald-450"
                  : "bg-red-50 text-red-700 dark:bg-red-950/30 dark:text-red-455"
              }`}
            >
              {isUp ? "+" : ""}
              {change}
            </span>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
