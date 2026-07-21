"use client";

import { useState, useEffect, useActionState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function AdminLoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const { login, isAuthenticated } = useAuth();
  const router = useRouter();

  useEffect(() => {
    // If already logged in, redirect directly to dashboard
    if (isAuthenticated) {
      router.push("/admin");
    }
  }, [isAuthenticated, router]);

  // Form action handler using React 19's useActionState hook
  const [state, formAction, isPending] = useActionState(
    async (prevState, formData) => {
      try {
        const usernameOrEmail =
          formData.get("username") || formData.get("email") || email;
        const pass = formData.get("password") || password;

        const result = await login(usernameOrEmail, pass);
        if (result === true || result?.success) {
          router.push("/admin");
          return { success: true, error: null };
        } else {
          return {
            success: false,
            error:
              result?.error ||
              "Invalid username/email or password. Please try again.",
          };
        }
      } catch (err) {
        return {
          success: false,
          error: "An unexpected error occurred. Please try again.",
        };
      }
    },
    { success: false, error: null }
  );

  return (
    <div className="dark flex flex-1 flex-col items-center justify-center p-6 sm:p-12 bg-zinc-950">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <span className="text-2xl font-extrabold tracking-tight text-white">
            Soltrix<span className="text-orange-500">Admin</span>
          </span>
          <p className="mt-2 text-zinc-400 uppercase tracking-wider font-semibold">
            Authentication Required
          </p>
        </div>

        <Card className="bg-zinc-900 border-zinc-800 text-white shadow-xl">
          <CardContent className="pt-6">
            <form action={formAction} className="space-y-6">
              {state?.error && (
                <div className="rounded-lg bg-red-500/10 border border-red-500/20 p-4 font-semibold text-red-400">
                  {state.error}
                </div>
              )}

              <div className="flex flex-col gap-1.5 w-full">
                <label htmlFor="email" className="font-medium text-zinc-300">
                  Username or Email <span className="text-red-500">*</span>
                </label>
                <Input
                  id="email"
                  name="username"
                  type="text"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@soltrix.com"
                  className="bg-zinc-950 border-zinc-800 text-white placeholder:text-zinc-550 focus-visible:ring-orange-500/50"
                />
              </div>

              <div className="flex flex-col gap-1.5 w-full">
                <label htmlFor="password" className="font-medium text-zinc-300">
                  Password <span className="text-red-500">*</span>
                </label>
                <Input
                  id="password"
                  name="password"
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="bg-zinc-950 border-zinc-800 text-white placeholder:text-zinc-550 focus-visible:ring-orange-500/50"
                />
              </div>

              <Button
                type="submit"
                className="w-full h-11 bg-white hover:bg-zinc-200 text-zinc-950 font-semibold cursor-pointer"
                disabled={isPending}
              >
                {isPending ? "Authenticating..." : "Login to Control Board"}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
