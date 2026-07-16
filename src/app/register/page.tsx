"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { useAuth } from "@/context/AuthContext";
import { LuxuryButton, LuxuryInput } from "@/components/ui/LuxuryUI";
import { ShieldCheck, Landmark } from "lucide-react";

export default function RegisterPage() {
  const { registerUser, user } = useAuth();
  const router = useRouter();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [gstin, setGstin] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Redirect if user is already logged in
  useEffect(() => {
    if (user) {
      router.push("/my-account");
    }
  }, [user, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !phone || !password) return;

    setError(null);
    setLoading(true);

    try {
      const success = await registerUser(name, email, phone, companyName || undefined, gstin || undefined);
      if (success) {
        router.push("/my-account");
      } else {
        setError("Failed to register. Please check details.");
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
        <div className="w-full max-w-xl space-y-8 bg-luxury-beige border border-luxury-gold/15 p-6 sm:p-10 shadow-2xl">
          <div className="text-center space-y-2">
            <span className="text-[9px] uppercase tracking-[0.3em] text-luxury-gold font-bold block">
              Join LWF Network
            </span>
            <h1 className="font-serif text-3xl font-bold tracking-wide text-luxury-black">
              Register Customer Account
            </h1>
            <p className="text-xs text-luxury-charcoal/50 font-sans">
              Create an account for quick checkouts and GST invoicing offsets.
            </p>
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-800 text-xs p-3.5 flex items-start gap-2.5 font-sans">
              <ShieldCheck className="h-4.5 w-4.5 shrink-0 text-red-600" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <LuxuryInput
                label="Full Name"
                placeholder="Enter name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
              <LuxuryInput
                label="Email Address"
                placeholder="name@email.com"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <LuxuryInput
                label="Phone Number"
                placeholder="+91 99999-99999"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
              />
              <LuxuryInput
                label="Select Password"
                placeholder="••••••••"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            {/* B2B details optional block */}
            <div className="bg-luxury-gold/5 border border-luxury-gold/20 p-4 space-y-4">
              <div className="flex items-center gap-2 text-luxury-gold-dark font-bold text-[10px] uppercase tracking-wider">
                <Landmark className="h-3.5 w-3.5" /> B2B Business properties (Optional)
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <LuxuryInput
                  label="Company Name"
                  placeholder="e.g. Garment Boutique Inc"
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                />
                <LuxuryInput
                  label="Company GSTIN"
                  placeholder="e.g. 07AAAAA1111A1Z1"
                  value={gstin}
                  onChange={(e) => setGstin(e.target.value)}
                />
              </div>
              {gstin && (
                <p className="text-[10px] text-luxury-gold-dark font-medium italic">
                  * Valid GSTIN. We will generate formal business-to-business tax invoices.
                </p>
              )}
            </div>

            <LuxuryButton type="submit" variant="primary" className="w-full h-12" isLoading={loading}>
              Create Customer Profile
            </LuxuryButton>
          </form>

          <div className="text-center pt-2 border-t border-luxury-cream">
            <p className="text-xs text-luxury-charcoal/60 font-sans">
              Already have an account?{" "}
              <Link href="/login" className="text-luxury-gold hover:text-luxury-gold-dark font-bold underline">
                Sign in here
              </Link>
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
