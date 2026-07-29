"use client";

import { useEffect } from "react";
import { CheckCircle2, AlertCircle, X, Info } from "lucide-react";

export default function Toast({
  show,
  message,
  type = "success",
  onClose,
  duration = 4000,
}) {
  useEffect(() => {
    if (show && duration) {
      const timer = setTimeout(() => {
        onClose?.();
      }, duration);
      return () => clearTimeout(timer);
    }
  }, [show, duration, onClose]);

  if (!show) return null;

  const isSuccess = type === "success";
  const isError = type === "error";

  return (
    <div className="fixed top-6 left-1/2 -translate-x-1/2 z-[9999] flex items-center justify-between gap-3 px-5 py-3.5 rounded-2xl bg-white/95 dark:bg-zinc-900/95 backdrop-blur-xl text-zinc-900 dark:text-zinc-100 shadow-2xl border border-zinc-200/90 dark:border-zinc-800 animate-in fade-in slide-in-from-top-5 duration-300 min-w-[300px] max-w-[90vw]">
      <div className="flex items-center gap-3">
        {isSuccess && (
          <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" />
        )}
        {isError && (
          <AlertCircle className="w-5 h-5 text-red-600 dark:text-red-400 shrink-0" />
        )}
        {!isSuccess && !isError && (
          <Info className="w-5 h-5 text-blue-600 dark:text-blue-400 shrink-0" />
        )}

        <p className="text-sm font-semibold text-zinc-800 dark:text-zinc-100 pr-2">{message}</p>
      </div>

      <button
        type="button"
        onClick={onClose}
        className="p-1 rounded-lg text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors shrink-0"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
}
