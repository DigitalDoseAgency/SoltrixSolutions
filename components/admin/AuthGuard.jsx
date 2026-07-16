"use client";

import { useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import { useAuth } from "@/context/AuthContext";

export default function AuthGuard({ children }) {
  const { isAuthenticated, isLoading } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      // Direct the user to admin login
      router.push("/admin/login");
    }
  }, [isAuthenticated, isLoading, router, pathname]);

  // If loading or not authenticated, render loader
  if (isLoading || !isAuthenticated) {
    return (
      <div className="flex h-screen w-screen flex-col items-center justify-center bg-zinc-950 text-white">
        <div className="flex flex-col items-center gap-4">
          {/* Custom Elegant Spinner */}
          <div className="relative h-12 w-12">
            <div className="absolute h-full w-full rounded-full border-4 border-zinc-850"></div>
            <div className="absolute h-full w-full rounded-full border-4 border-zinc-700"></div>
            <div className="absolute h-full w-full rounded-full border-4 border-zinc-50 border-t-transparent animate-spin"></div>
          </div>
          <p className="font-medium tracking-wider text-zinc-400 uppercase">
            Verifying Authorization...
          </p>
        </div>
      </div>
    );
  }

  // Otherwise, user is verified, render child page content
  return children;
}
