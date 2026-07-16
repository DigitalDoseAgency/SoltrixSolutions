"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function AdminLoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  
  const { login, isAuthenticated } = useAuth();
  const router = useRouter();

  useEffect(() => {
    // If already logged in, redirect directly to dashboard
    if (isAuthenticated) {
      router.push("/admin");
    }
  }, [isAuthenticated, router]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const success = await login(email, password);
      if (success) {
        router.push("/admin");
      } else {
        setError("Invalid email address or passcode. Try again.");
      }
    } catch (err) {
      setError("An unexpected error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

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
            <form onSubmit={handleSubmit} className="space-y-6">
              {error && (
                <div className="rounded-lg bg-red-500/10 border border-red-500/20 p-4 font-semibold text-red-400">
                  {error}
                </div>
              )}

              <div className="flex flex-col gap-1.5 w-full">
                <label htmlFor="email" className="font-medium text-zinc-300">
                  Email Address <span className="text-red-500">*</span>
                </label>
                <Input
                  id="email"
                  type="email"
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
                disabled={loading}
              >
                {loading ? "Authenticating..." : "Login to Control Board"}
              </Button>
            </form>
          </CardContent>
        </Card>
        
        <p className="text-center text-zinc-500 mt-6 font-medium">
          Demo Credentials: <span className="text-zinc-400 font-semibold">admin@soltrix.com / admin123</span>
        </p>
      </div>
    </div>
  );
}
