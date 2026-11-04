"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ShieldCheck, Lock, Mail, ArrowRight, UserCheck } from "lucide-react";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const roleProfiles = [
    {
      role: "Super Admin",
      email: "admin@groptofoundation.org",
      desc: "Full system, users, settings & audit logs",
    },
    {
      role: "Operations Admin",
      email: "operations@groptofoundation.org",
      desc: "Programmes, events, impact indicators",
    },
    {
      role: "Content & Web Manager",
      email: "content@groptofoundation.org",
      desc: "CMS, blogs, gallery (zero payment access)",
    },
    {
      role: "Fundraising & Finance",
      email: "finance@groptofoundation.org",
      desc: "Campaigns, offline donations, refunds",
    },
    {
      role: "CRM, Volunteer & CSR",
      email: "crm@groptofoundation.org",
      desc: "Enquiries, leads, volunteer certificates",
    },
  ];

  const handleQuickFill = (presetEmail: string) => {
    setEmail(presetEmail);
    setPassword("GroptoAdmin@2026");
    setErrorMsg("");
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg("");

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Login failed");
      }

      router.push("/admin");
      router.refresh();
    } catch (err: any) {
      setErrorMsg(err.message || "Invalid credentials");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col justify-center items-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        {/* Logo & Header */}
        <div className="text-center">
          <Link href="/" className="inline-flex items-center gap-2.5">
            <div className="w-12 h-12 rounded-2xl bg-brand-500 flex items-center justify-center text-white font-black text-2xl shadow-xl shadow-brand-500/30">
              G
            </div>
            <div className="text-left">
              <span className="font-extrabold text-2xl text-white tracking-tight leading-none block">
                gropto<span className="text-brand-500">.</span>
              </span>
              <span className="text-[10px] font-bold uppercase tracking-widest text-brand-400">
                Foundation Portal
              </span>
            </div>
          </Link>

          <h2 className="mt-6 text-2xl sm:text-3xl font-extrabold text-white">
            Staff & Trustee Login
          </h2>
          <p className="mt-1 text-xs text-slate-400">
            Role-Based Access Control • Section 15 Launch Configuration
          </p>
        </div>

        {/* Login Form */}
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 shadow-2xl space-y-6">
          {errorMsg && (
            <div className="p-3.5 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-xs">
              {errorMsg}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">
                Official Email Address
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@groptofoundation.org"
                  className="w-full rounded-xl bg-slate-950 border border-slate-800 pl-10 pr-4 py-2.5 text-sm text-white focus:border-brand-500 focus:ring-brand-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">
                Password
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full rounded-xl bg-slate-950 border border-slate-800 pl-10 pr-4 py-2.5 text-sm text-white focus:border-brand-500 focus:ring-brand-500"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-brand-500 hover:bg-brand-600 active:bg-brand-700 text-white font-bold text-sm py-3 rounded-xl shadow-lg shadow-brand-500/25 transition-all flex items-center justify-center gap-2 mt-2"
            >
              {loading ? "Authenticating..." : "Sign In to Admin"}
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          {/* Quick-Test Role Picker */}
          <div className="pt-4 border-t border-slate-800 space-y-3">
            <div className="flex items-center gap-1.5 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
              <UserCheck className="w-3.5 h-3.5 text-brand-400" />
              <span>Quick Test Role Selector (5 Profiles)</span>
            </div>

            <div className="space-y-1.5">
              {roleProfiles.map((p) => (
                <button
                  key={p.email}
                  type="button"
                  onClick={() => handleQuickFill(p.email)}
                  className="w-full text-left p-2.5 rounded-xl bg-slate-950 hover:bg-slate-800/80 border border-slate-800/70 hover:border-brand-500/40 transition-colors flex items-center justify-between"
                >
                  <div>
                    <div className="text-xs font-bold text-slate-200">{p.role}</div>
                    <div className="text-[10px] text-slate-400">{p.email}</div>
                  </div>
                  <span className="text-[10px] font-semibold text-brand-400 bg-brand-500/10 px-2 py-0.5 rounded-md">
                    Select
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="text-center text-xs text-slate-500">
          <Link href="/" className="hover:text-slate-300 transition-colors">
            ← Return to Public Website
          </Link>
        </div>
      </div>
    </div>
  );
}

