"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Lock, Mail, ArrowRight } from "lucide-react";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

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
    <div className="min-h-screen bg-gray-50 flex flex-col justify-center items-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        {/* Logo & Header */}
        <div className="text-center">
          <Link href="/" className="inline-flex items-center justify-center">
            <img
              src="/logo.png"
              alt="Gropto Foundation"
              className="h-12 w-auto object-contain"
            />
          </Link>

          <h2 className="mt-6 text-2xl sm:text-3xl font-extrabold text-gray-900">
            Staff & Trustee Login
          </h2>
          <p className="mt-1 text-xs text-gray-500">
            Authorized Personnel Only • Role-Based Access Control
          </p>
        </div>

        {/* Login Form */}
        <div className="bg-white border border-gray-200 rounded-3xl p-8 shadow-xl space-y-6">
          {errorMsg && (
            <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-semibold">
              {errorMsg}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">
                Official Email Address
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@groptofoundation.org"
                  className="w-full rounded-xl bg-white border border-gray-200 pl-10 pr-4 py-2.5 text-sm text-gray-900 focus:border-[#EB5425] focus:ring-[#EB5425]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">
                Password
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full rounded-xl bg-white border border-gray-200 pl-10 pr-4 py-2.5 text-sm text-gray-900 focus:border-[#EB5425] focus:ring-[#EB5425]"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#EB5425] hover:bg-[#d44317] active:bg-[#c33a10] text-white font-bold text-sm py-3 rounded-xl shadow-md transition-all flex items-center justify-center gap-2 mt-2"
            >
              {loading ? "Authenticating..." : "Sign In to Admin"}
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        </div>

        <div className="text-center text-xs text-gray-500">
          <Link href="/" className="hover:text-gray-900 transition-colors">
            ← Return to Public Website
          </Link>
        </div>
      </div>
    </div>
  );
}
