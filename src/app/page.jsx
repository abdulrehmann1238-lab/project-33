"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import {
  Compass,
  ArrowRight,
  Cpu,
  TrendingUp,
  TrendingDown,
  Calendar,
  ShieldCheck,
  BookOpen,
  Wallet,
  Sparkles,
  Server,
  Zap,
} from "lucide-react";
import Loader from "../components/shared/Loader";
import { stocks } from "../shared/demoData";

export default function LandingPage() {
  const [loading, setLoading] = useState(true);
  const [previewTicker, setPreviewTicker] = useState("AAPL");
  // Available tickers in our high-fidelity client demo
  const demoTickers = ["AAPL", "MSFT", "NVDA", "AMZN", "TSLA"];
  const previewStock = stocks[previewTicker] || stocks.AAPL;
  const isPositive = previewStock.changePercent >= 0;

  return (
    <div className="min-h-screen bg-brand-offwhite text-slate-900 font-sans relative overflow-x-hidden">
      <AnimatePresence mode="wait">
        {loading ? (
          <Loader key="loader" onComplete={() => setLoading(false)} />
        ) : (
          <motion.div
            key="content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col min-h-screen"
          >
            {/* Real-time moving tape marquee header */}
            <div className="w-full bg-slate-900 text-slate-300 py-2 border-b border-slate-800 text-[10px] tracking-wider uppercase flex items-center overflow-hidden whitespace-nowrap z-40 relative">
              <div className="animate-marquee inline-flex gap-12 px-6">
                {Object.values(stocks).map((stock) => (
                  <span
                    key={stock.ticker}
                    className="inline-flex items-center gap-1.5 font-mono"
                  >
                    <span className="font-bold text-white">{stock.ticker}</span>
                    <span className="text-slate-400">
                      ${stock.price.toFixed(2)}
                    </span>
                    <span
                      className={`font-bold flex items-center ${stock.changePercent >= 0 ? "text-emerald-400" : "text-rose-400"}`}
                    >
                      {stock.changePercent >= 0 ? "▲" : "▼"}{" "}
                      {Math.abs(stock.changePercent).toFixed(2)}%
                    </span>
                  </span>
                ))}
                {/* Repeat list for smooth loop */}
                {Object.values(stocks).map((stock) => (
                  <span
                    key={`${stock.ticker}-dup`}
                    className="inline-flex items-center gap-1.5 font-mono"
                  >
                    <span className="font-bold text-white">{stock.ticker}</span>
                    <span className="text-slate-400">
                      ${stock.price.toFixed(2)}
                    </span>
                    <span
                      className={`font-bold flex items-center ${stock.changePercent >= 0 ? "text-emerald-400" : "text-rose-400"}`}
                    >
                      {stock.changePercent >= 0 ? "▲" : "▼"}{" "}
                      {Math.abs(stock.changePercent).toFixed(2)}%
                    </span>
                  </span>
                ))}
              </div>
            </div>

            {/* Navigation Header */}
            <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-slate-200/60 transition-all">
              <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
                {/* Brand */}
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-slate-900 flex items-center justify-center shadow-premium">
                    <Compass
                      className="w-4.5 h-4.5 text-gold-500"
                      strokeWidth={2}
                    />
                  </div>
                  <span className="font-bold text-sm tracking-[0.2em] text-slate-900">
                    PREEARNING
                  </span>
                </div>

                {/* Nav items */}
                <nav className="hidden md:flex items-center gap-8 text-[11px] font-bold text-slate-500 uppercase tracking-widest">
                  <a
                    href="#solutions"
                    className="hover:text-slate-900 transition-colors"
                  >
                    Platform
                  </a>
                  <a
                    href="#terminal"
                    className="hover:text-slate-900 transition-colors"
                  >
                    Cognitive Live Preview
                  </a>
                  <a
                    href="#stats"
                    className="hover:text-slate-900 transition-colors"
                  >
                    Predictive Slices
                  </a>
                </nav>

                {/* Actions */}
                <div className="flex items-center gap-3">
                  <Link
                    href="/login"
                    className="text-xs font-bold text-slate-600 hover:text-slate-900 px-4 py-2 transition-colors uppercase tracking-wider"
                  >
                    Console Log In
                  </Link>
                  <Link
                    href="/dashboard"
                    className="bg-slate-900 hover:bg-slate-800 text-slate-100 px-4.5 py-2 rounded-lg text-xs font-bold shadow-card transition-all flex items-center gap-1.5 tracking-wider hover:-translate-y-0.5"
                  >
                    LAUNCH DIRECT SIMULATOR{" "}
                    <ArrowRight className="w-3.5 h-3.5 text-gold-500" />
                  </Link>
                </div>
              </div>
            </header>

            {/* Hero Section */}
            <section className="relative pt-20 pb-16 px-6 max-w-7xl mx-auto flex flex-col items-center text-center z-10">
              <div className="absolute inset-0 -z-10 opacity-5 bg-[radial-gradient(#000_1px,transparent_1px)] [background-size:24px_24px]"></div>

              {/* Tagline Badge */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-slate-900 text-slate-100 text-[10px] tracking-[0.25em] font-extrabold px-4 py-1.5 rounded-full uppercase shadow-premium inline-flex items-center gap-2 mb-6"
              >
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
                COGNITIVE ENGINE v8.4 ACTIVE
              </motion.div>

              {/* Title */}
              <motion.h1
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="text-4xl sm:text-5xl lg:text-6xl font-black text-slate-900 leading-[1.1] tracking-tight max-w-4xl"
              >
                Institutional AI Forecasting & <br />
                <span className="gold-gradient-text">
                  Earnings Surprise Intelligence
                </span>
              </motion.h1>

              {/* Description */}
              <motion.p
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="mt-6 text-sm sm:text-base text-slate-500 max-w-2xl leading-relaxed font-medium"
              >
                PreEarning scans real-time SEC filings, scrapes semantic
                patterns, and compiles options-implied straddles to deliver
                hyper-accurate, high-conviction volatility forecasts ahead of
                the bell.
              </motion.p>

              {/* Hero CTA buttons */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="mt-8 flex flex-col sm:flex-row gap-4"
              >
                <Link
                  href="/dashboard"
                  className="bg-slate-900 hover:bg-slate-800 text-slate-100 text-xs font-bold py-3.5 px-6 rounded-xl shadow-premium hover:shadow-premium-hover transition-all flex items-center justify-center gap-2 tracking-wider"
                >
                  ENTER SANDBOX SIMULATOR{" "}
                  <Sparkles className="w-4 h-4 text-gold-500 fill-gold-500 animate-pulse" />
                </Link>
                <Link
                  href="/register"
                  className="bg-white hover:bg-slate-50 text-slate-800 border border-slate-200 text-xs font-bold py-3.5 px-6 rounded-xl shadow-card transition-all flex items-center justify-center gap-1.5 tracking-wider"
                >
                  PROVISION TRADER LICENSE{" "}
                  <ArrowRight className="w-4 h-4 text-slate-400" />
                </Link>
              </motion.div>
            </section>

            {/* Interactive Live Preview Component */}
            <section
              id="terminal"
              className="py-12 bg-slate-50 border-y border-slate-200/50"
            >
              <div className="max-w-5xl mx-auto px-6">
                <div className="text-center mb-8">
                  <h2 className="text-xs font-bold text-slate-400 uppercase tracking-widest">
                    Cognitive Live Preview
                  </h2>
                  <p className="text-lg font-bold text-slate-800 mt-1">
                    Simulate Real-Time Neural Stock Metrics
                  </p>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Click tickers below to query our simulated Blackwell-grade
                    analytical node.
                  </p>
                </div>

                {/* Stock Selector Tabs */}
                <div className="flex justify-center gap-2.5 overflow-x-auto pb-4">
                  {demoTickers.map((ticker) => {
                    const s = stocks[ticker];
                    const isSelected = previewTicker === ticker;
                    return (
                      <button
                        key={ticker}
                        onClick={() => setPreviewTicker(ticker)}
                        className={`px-4 py-2 rounded-xl text-xs font-bold shrink-0 transition-all ${
                          isSelected
                            ? "bg-slate-900 text-slate-50 shadow-premium"
                            : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-50"
                        }`}
                      >
                        {ticker}
                        <span
                          className={`ml-2 text-[9px] font-bold ${s.changePercent >= 0 ? "text-emerald-500" : "text-rose-500"}`}
                        >
                          {s.changePercent >= 0 ? "+" : ""}
                          {s.changePercent.toFixed(1)}%
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Live Preview Console Card */}
                <motion.div
                  layout
                  className="bg-white rounded-2xl border border-slate-200/80 shadow-premium p-6 sm:p-8 max-w-3xl mx-auto relative overflow-hidden"
                >
                  {/* Decorative Security Overlay */}
                  <div className="absolute top-0 right-0 p-3 text-[9px] text-slate-400 font-bold flex items-center gap-1.5">
                    <Server className="w-3.5 h-3.5 text-gold-500" /> CLIENT_NODE
                    // LIVE
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                    {/* Left: Ticker details & price */}
                    <div className="flex flex-col gap-4">
                      <div>
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                          Selected Equities Node
                        </span>
                        <div className="flex items-baseline gap-2 mt-1">
                          <h3 className="text-3xl font-black text-slate-900 tracking-tight">
                            {previewStock.ticker}
                          </h3>
                          <span className="text-xs text-slate-400 font-semibold">
                            {previewStock.name}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-baseline gap-3">
                        <div className="text-2xl font-bold tracking-tight text-slate-800">
                          ${previewStock.price.toFixed(2)}
                        </div>
                        <div
                          className={`text-xs font-bold flex items-center gap-0.5 ${isPositive ? "text-emerald-600" : "text-rose-500"}`}
                        >
                          {isPositive ? (
                            <TrendingUp className="w-3.5 h-3.5" />
                          ) : (
                            <TrendingDown className="w-3.5 h-3.5" />
                          )}
                          <span>
                            {isPositive ? "+" : ""}
                            {previewStock.changePercent.toFixed(2)}%
                          </span>
                        </div>
                      </div>

                      <div className="flex flex-col gap-1.5 p-3 border border-slate-100 rounded-xl bg-slate-50/50">
                        <div className="flex justify-between items-center text-[10px] font-bold text-slate-400 uppercase">
                          <span>AI Volatility Score</span>
                          <span className="text-gold-600 font-extrabold">
                            {previewStock.confidenceScore}%
                          </span>
                        </div>
                        <div className="w-full h-1.5 bg-slate-150 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-gold-500"
                            style={{
                              width: `${previewStock.confidenceScore}%`,
                            }}
                          ></div>
                        </div>
                      </div>
                    </div>

                    {/* Right: AI analysis preview */}
                    <div className="flex flex-col gap-4 border-t md:border-t-0 md:border-l border-slate-100 pt-5 md:pt-0 md:pl-8">
                      <div>
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">
                          AI Conviction Recommendation
                        </span>
                        <span
                          className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-black tracking-widest mt-1.5 ${
                            previewStock.aiRecommendation === "BUY"
                              ? "bg-emerald-50 text-emerald-600"
                              : previewStock.aiRecommendation === "HOLD"
                                ? "bg-amber-50 text-amber-600"
                                : "bg-rose-50 text-rose-600"
                          }`}
                        >
                          <Cpu className="w-3.5 h-3.5 text-gold-500 shrink-0" />{" "}
                          {previewStock.aiRecommendation}
                        </span>
                      </div>

                      <div>
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">
                          Bullish Driver (Catalyst)
                        </span>
                        <p className="text-xs text-slate-500 font-medium leading-relaxed mt-1">
                          {previewStock.catalysts.bull[0]}
                        </p>
                      </div>

                      <Link
                        href="/dashboard"
                        className="text-xs font-bold text-slate-900 hover:text-slate-700 mt-2 inline-flex items-center gap-1.5"
                      >
                        Launch dashboard to view full historical metrics &rarr;
                      </Link>
                    </div>
                  </div>
                </motion.div>
              </div>
            </section>

            {/* Core Capability Modules */}
            <section id="solutions" className="py-20 px-6 max-w-7xl mx-auto">
              <div className="text-center mb-16">
                <h2 className="text-xs font-bold text-slate-400 uppercase tracking-widest">
                  Platform Capabilities
                </h2>
                <h3 className="text-3xl font-black text-slate-900 mt-1 max-w-xl mx-auto leading-tight">
                  Unparalleled intelligence mapping designed for active
                  investors
                </h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {/* Feature 1 */}
                <div className="bg-white p-6 rounded-2xl border border-slate-200/60 shadow-card flex flex-col justify-between hover:border-slate-300 transition-all">
                  <div>
                    <div className="w-10 h-10 rounded-xl bg-slate-900 flex items-center justify-center text-slate-100 mb-6">
                      <TrendingUp className="w-5 h-5 text-gold-500" />
                    </div>
                    <h4 className="text-sm font-bold text-slate-900">
                      Predictive Volatility Stream
                    </h4>
                    <p className="text-xs text-slate-500 mt-2 leading-relaxed">
                      Machine classification categorizes earnings reports and
                      isolates standard-deviation surprise events.
                    </p>
                  </div>
                </div>

                {/* Feature 2 */}
                <div className="bg-white p-6 rounded-2xl border border-slate-200/60 shadow-card flex flex-col justify-between hover:border-slate-300 transition-all">
                  <div>
                    <div className="w-10 h-10 rounded-xl bg-slate-900 flex items-center justify-center text-slate-100 mb-6">
                      <Calendar className="w-5 h-5 text-gold-500" />
                    </div>
                    <h4 className="text-sm font-bold text-slate-900">
                      Institutional Calendar
                    </h4>
                    <p className="text-xs text-slate-500 mt-2 leading-relaxed">
                      Scrapes filings, aggregates consensus expectations, and
                      parses implied straddles.
                    </p>
                  </div>
                </div>

                {/* Feature 3 */}
                <div className="bg-white p-6 rounded-2xl border border-slate-200/60 shadow-card flex flex-col justify-between hover:border-slate-300 transition-all">
                  <div>
                    <div className="w-10 h-10 rounded-xl bg-slate-900 flex items-center justify-center text-slate-100 mb-6">
                      <Wallet className="w-5 h-5 text-gold-500" />
                    </div>
                    <h4 className="text-sm font-bold text-slate-900">
                      Portfolio Sandbox
                    </h4>
                    <p className="text-xs text-slate-500 mt-2 leading-relaxed">
                      Simulate high-impact trading scenarios using advanced cash
                      allocations and risk overlays.
                    </p>
                  </div>
                </div>

                {/* Feature 4 */}
                <div className="bg-white p-6 rounded-2xl border border-slate-200/60 shadow-card flex flex-col justify-between hover:border-slate-300 transition-all">
                  <div>
                    <div className="w-10 h-10 rounded-xl bg-slate-900 flex items-center justify-center text-slate-100 mb-6">
                      <BookOpen className="w-5 h-5 text-gold-500" />
                    </div>
                    <h4 className="text-sm font-bold text-slate-900">
                      Scraping Research Hub
                    </h4>
                    <p className="text-xs text-slate-500 mt-2 leading-relaxed">
                      Synthesize financial journals, SEC Edgar databases, and
                      semantic text logs into actionable insights.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* Bottom CTA Block */}
            <section
              id="stats"
              className="bg-slate-900 text-slate-100 py-16 px-6 relative overflow-hidden"
            >
              <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#CBD5E1_1px,transparent_1px)] [background-size:20px_20px]"></div>

              <div className="max-w-4xl mx-auto text-center flex flex-col items-center relative z-10">
                <ShieldCheck className="w-12 h-12 text-gold-500 mb-4 animate-pulse" />
                <h3 className="text-2xl sm:text-3xl font-black tracking-tight">
                  Deploy Your PreEarning Sandbox Workspace Today
                </h3>
                <p className="text-xs text-slate-400 mt-3.5 max-w-lg leading-relaxed font-medium">
                  Gain immediate access to our real-time options-implied
                  analytics, high-conviction classification signals, and
                  complete portfolio simulation modules.
                </p>
                <div className="mt-8 flex flex-col sm:flex-row gap-4">
                  <Link
                    href="/dashboard"
                    className="bg-gold-500 hover:bg-gold-600 text-slate-950 font-bold px-6 py-3.5 rounded-xl text-xs tracking-wider transition-colors shadow-premium flex items-center gap-2 justify-center"
                  >
                    LAUNCH PORTFOLIO WORKSPACE{" "}
                    <Zap className="w-4 h-4 text-slate-950 fill-slate-950" />
                  </Link>
                  <Link
                    href="/register"
                    className="border border-slate-700 bg-slate-900/60 hover:bg-slate-800 text-slate-100 font-bold px-6 py-3.5 rounded-xl text-xs tracking-wider transition-all flex items-center gap-2 justify-center"
                  >
                    PROVISION VIP LICENSE KEY
                  </Link>
                </div>
              </div>
            </section>

            {/* Footer */}
            <footer className="mt-auto py-8 bg-white border-t border-slate-200/80 text-[10px] text-slate-400 font-semibold tracking-wider uppercase">
              <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row justify-between items-center gap-4">
                <div>
                  PreEarning &copy; 2026 // ALL RIGHTS RESERVED // SIMULATED
                  SAAS WORKSPACE
                </div>
                <div className="flex items-center gap-4">
                  <span>SSL_SECURED_ACTIVE</span>
                  <span>COGNITIVE_NODE_US_EAST</span>
                </div>
              </div>
            </footer>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
