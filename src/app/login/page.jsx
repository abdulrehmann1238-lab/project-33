"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import Link from "next/link";
import { Compass, Mail, Lock, Cpu, ArrowRight } from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email || !password) {
      alert("Please enter both email and password.");
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      // Route directly to dashboard
      router.push("/dashboard");
    }, 1200);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-brand-offwhite text-slate-900 font-sans p-6 relative overflow-hidden">
      {/* Visual background overlays */}
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#CBD5E1_1px,transparent_1px)] [background-size:20px_20px]"></div>

      <div className="w-full max-w-md relative z-10">
        {/* Brand header */}
        <div className="flex flex-col items-center mb-8 text-center">
          <Link
            href="/"
            className="w-10 h-10 rounded-full bg-slate-900 flex items-center justify-center shadow-premium hover:scale-105 transition-all"
          >
            <Compass className="w-5 h-5 text-gold-500" strokeWidth={2} />
          </Link>
          <h2 className="mt-4 text-xl font-black uppercase tracking-[0.25em] text-slate-900">
            PREEARNING
          </h2>
          <p className="text-[10px] text-slate-450 uppercase tracking-widest font-semibold mt-1">
            SaaS Intelligence Console
          </p>
        </div>

        {/* Card wrapper */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="bg-white rounded-2xl border border-slate-200/60 shadow-premium p-8 relative"
        >
          <div className="absolute top-0 right-0 p-3 text-[9px] text-gold-600 font-bold flex items-center gap-1">
            <Cpu className="w-3.5 h-3.5 text-gold-500 animate-pulse" />{" "}
            SECURITY_MODE_ACTIVE
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            <div className="text-center md:text-left">
              <h3 className="text-base font-bold text-slate-900 tracking-tight">
                Access Your Console
              </h3>
              <p className="text-[11px] text-slate-500 mt-0.5">
                Enter credentials below for secure analytical mainframe loading.
              </p>
            </div>

            {/* Email field */}
            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                Email Address
              </label>
              <div className="relative">
                <input
                  type="email"
                  placeholder="name@company.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-9 pr-4 py-2.5 border border-slate-200 rounded-lg text-xs bg-slate-50 text-slate-800 focus:outline-none focus:bg-white focus:border-slate-350 transition-all font-medium"
                />

                <Mail className="w-4 h-4 text-slate-450 absolute left-3 top-1/2 translate-y-[-50%]" />
              </div>
            </div>

            {/* Password field */}
            <div className="flex flex-col gap-1.5">
              <div className="flex justify-between items-center">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                  Password
                </label>
                <Link
                  href="/forgot-password"
                  className="text-[10px] text-slate-500 hover:text-slate-900 font-medium"
                >
                  Forgot Password?
                </Link>
              </div>
              <div className="relative">
                <input
                  type="password"
                  placeholder="Enter secure password..."
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-9 pr-4 py-2.5 border border-slate-200 rounded-lg text-xs bg-slate-50 text-slate-800 focus:outline-none focus:bg-white focus:border-slate-350 transition-all font-medium"
                />

                <Lock className="w-4 h-4 text-slate-450 absolute left-3 top-1/2 translate-y-[-50%]" />
              </div>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-slate-900 hover:bg-slate-800 disabled:bg-slate-400 text-slate-100 font-bold py-3 rounded-lg text-xs tracking-wider shadow-card hover:shadow-premium-hover transition-all flex items-center justify-center gap-1.5 mt-2"
            >
              {loading ? (
                "INITIALIZING SESSION..."
              ) : (
                <>
                  INITIALIZE SESSION{" "}
                  <ArrowRight className="w-4 h-4 text-gold-500" />
                </>
              )}
            </button>
          </form>

          {/* Create account suggestion */}
          <div className="mt-6 pt-5 border-t border-slate-100 text-center text-xs text-slate-500 font-medium">
            Don't have an active license?{" "}
            <Link
              href="/register"
              className="text-slate-900 font-bold hover:underline"
            >
              Register Account
            </Link>
          </div>
        </motion.div>

        {/* Footer info */}
        <div className="mt-6 text-center text-[10px] text-slate-400 font-semibold tracking-wider uppercase">
          PreEarning &copy; 2026 // ALL RIGHTS RESERVED
        </div>
      </div>
    </div>
  );
}
