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
    <div className="fixed bottom-6 right-6 z-[9999] flex items-center gap-3 px-4 py-3.5 rounded-xl bg-zinc-900/95 dark:bg-white/95 backdrop-blur-md text-white dark:text-zinc-900 shadow-2xl border border-zinc-800 dark:border-zinc-200 animate-in fade-in slide-in-from-bottom-5 duration-300">
      {isSuccess && (
        <CheckCircle2 className="w-5 h-5 text-emerald-400 dark:text-emerald-600 shrink-0" />
      )}
      {isError && (
        <AlertCircle className="w-5 h-5 text-red-400 dark:text-red-600 shrink-0" />
      )}
      {!isSuccess && !isError && (
        <Info className="w-5 h-5 text-blue-400 dark:text-blue-600 shrink-0" />
      )}

      <p className=" font-semibold pr-2">{message}</p>

      <button
        type="button"
        onClick={onClose}
        className="p-1 rounded-lg text-zinc-400 hover:text-white dark:hover:text-zinc-900 hover:bg-zinc-800 dark:hover:bg-zinc-100 transition-colors"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
}
