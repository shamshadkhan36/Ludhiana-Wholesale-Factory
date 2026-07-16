"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { useAuth } from "@/context/AuthContext";
import { LuxuryButton, LuxuryInput } from "@/components/ui/LuxuryUI";
import { KeyRound, ShieldAlert, Sparkles, Mail } from "lucide-react";

export default function LoginPage() {
  const { login, user } = useAuth();
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  // Redirect if user is already logged in
  useEffect(() => {
    if (user) {
      router.push("/my-account");
    }
  }, [user, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) return;

    setError(null);
    setLoading(true);

    try {
      const success = await login(email, password);
      if (success) {
        router.push("/my-account");
      } else {
        setError("Invalid email or password.");
      }
    } catch (err) {
      setError("An unexpected error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Header />

      <main className="flex-grow py-16 px-4 bg-luxury-beige flex items-center justify-center">
        <div className="w-full max-w-md space-y-8 bg-luxury-beige border border-luxury-gold/15 p-6 sm:p-10 shadow-2xl">
          <div className="text-center space-y-2">
            <span className="text-[9px] uppercase tracking-[0.3em] text-luxury-gold font-bold block">
              Identity Portal
            </span>
            <h1 className="font-serif text-3xl font-bold tracking-wide text-luxury-black">
              Customer Sign In
            </h1>
            <p className="text-xs text-luxury-charcoal/50 font-sans">
              Enter credentials to access wholesale lists and order histories.
            </p>
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-800 text-xs p-3.5 flex items-start gap-2.5 font-sans">
              <ShieldAlert className="h-4.5 w-4.5 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <LuxuryInput
              label="Email Address"
              placeholder="name@company.com"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <LuxuryInput
              label="Password"
              placeholder="••••••••"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <LuxuryButton type="submit" variant="primary" className="w-full h-12" isLoading={loading}>
              Sign In Account
            </LuxuryButton>
          </form>

          {/* Test Profiles Panel (Very helpful user guidance) */}
          <div className="bg-luxury-gold/5 border border-luxury-gold/20 p-4 space-y-3 font-sans text-xs">
            <div className="flex items-center gap-2 text-luxury-gold-dark font-bold uppercase tracking-wider text-[10px]">
              <KeyRound className="h-3.5 w-3.5" /> Simulation credentials (Test logins)
            </div>
            <div className="space-y-2 text-luxury-charcoal/80 leading-relaxed">
              <p>
                <strong>Admin access:</strong> <br />
                Email: <code className="font-mono text-luxury-black font-semibold">admin@ludhianawholesale.com</code> <br />
                Password: <code className="font-mono text-luxury-black font-semibold">admin123</code>
              </p>
              <p className="border-t border-luxury-cream pt-2">
                <strong>Customer access:</strong> <br />
                Use any other email/password to simulate a standard retail customer profile.
              </p>
            </div>
          </div>

          <div className="text-center pt-2 border-t border-luxury-cream">
            <p className="text-xs text-luxury-charcoal/60 font-sans">
              Don&apos;t have an account?{" "}
              <Link href="/register" className="text-luxury-gold hover:text-luxury-gold-dark font-bold underline">
                Register here
              </Link>
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
