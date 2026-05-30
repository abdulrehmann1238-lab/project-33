"use client";

import React from "react";
import { BookOpen, Calendar, Cpu, Compass } from "lucide-react";
import { researchArticles } from "../../shared/demoData";

const macroCalendar = [
  {
    date: "June 02, 2026",
    time: "08:30 AM",
    event: "US Core CPI YoY (May)",
    impact: "High",
    previous: "3.6%",
    forecast: "3.4%",
  },
  {
    date: "June 05, 2026",
    time: "08:30 AM",
    event: "US Non-farm Payrolls (May)",
    impact: "High",
    previous: "175k",
    forecast: "185k",
  },
  {
    date: "June 10, 2026",
    time: "02:00 PM",
    event: "Fed Interest Rate Decision",
    impact: "High",
    previous: "5.50%",
    forecast: "5.50%",
  },
  {
    date: "June 12, 2026",
    time: "08:30 AM",
    event: "US PPI MoM (May)",
    impact: "Medium",
    previous: "0.5%",
    forecast: "0.2%",
  },
];

const sectorMetrics = [
  { name: "Technology & Semiconductors", change: "+3.4%", isPositive: true },
  { name: "Financial Services", change: "+1.2%", isPositive: true },
  { name: "Energy & Infrastructure", change: "-0.8%", isPositive: false },
  { name: "Healthcare & Biotech", change: "+0.5%", isPositive: true },
  { name: "Consumer Discretionary", change: "-1.4%", isPositive: false },
];

export default function ResearchHub() {
  return (
    <div className="flex flex-col gap-6 font-sans">
      {/* Header */}
      <div>
        <h1 className="text-xl font-bold text-slate-900 tracking-tight">
          Macro Investment Research Hub
        </h1>
        <p className="text-xs text-slate-500 mt-1">
          Cross-industry databases, analyst consensus briefings, and central
          macroeconomic calendars.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column Span 2: Sector Performance & Analyst write-ups */}
        <div className="lg:col-span-2 flex flex-col gap-6">
          {/* Sector momentum */}
          <div className="bg-white rounded-xl border border-slate-200/60 shadow-card p-6">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">
              Inter-Sector Momentum
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {sectorMetrics.map((sec, idx) => (
                <div
                  key={idx}
                  className="p-3.5 border border-slate-100 rounded-lg flex items-center justify-between hover:border-slate-200 transition-all"
                >
                  <div className="flex items-center gap-2">
                    <Compass
                      className={`w-4 h-4 shrink-0 ${sec.isPositive ? "text-emerald-500" : "text-slate-450"}`}
                    />
                    <span className="text-xs font-semibold text-slate-700">
                      {sec.name}
                    </span>
                  </div>
                  <span
                    className={`text-xs font-mono font-bold ${
                      sec.isPositive ? "text-emerald-600" : "text-rose-500"
                    }`}
                  >
                    {sec.change}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Analyst notes */}
          <div className="bg-white rounded-xl border border-slate-200/60 shadow-card">
            <div className="px-5 py-4 border-b border-slate-200/60 bg-slate-50/50 flex items-center gap-2">
              <BookOpen className="w-4.5 h-4.5 text-slate-400" />
              <span className="text-sm font-semibold text-slate-800">
                Advanced Research Briefings
              </span>
            </div>

            <div className="divide-y divide-slate-100">
              {researchArticles.map((art, idx) => (
                <div
                  key={idx}
                  className="p-6 flex flex-col gap-3 hover:bg-slate-50/20 transition-colors"
                >
                  <div className="flex justify-between items-start gap-4">
                    <span className="text-[9px] bg-slate-900 text-slate-100 font-mono font-bold px-2 py-0.5 rounded tracking-wider uppercase">
                      {art.category}
                    </span>
                    <span className="text-[10px] text-slate-400 font-medium">
                      {art.readTime}
                    </span>
                  </div>
                  <h4 className="text-sm font-bold text-slate-900 leading-snug">
                    {art.title}
                  </h4>
                  <p className="text-xs text-slate-500 leading-relaxed font-medium">
                    {art.snippet}
                  </p>
                  <div className="text-[10px] text-slate-400 font-semibold mt-1">
                    Advisory Node Focus: {art.author}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Macroeconomic calendar */}
        <div className="bg-white rounded-xl border border-slate-200/60 shadow-card p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-1.5 pb-3 border-b border-slate-100 mb-4">
              <Calendar className="w-4 h-4 text-slate-400" />
              <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">
                Macro Event Calendar
              </span>
            </div>

            <div className="flex flex-col gap-4">
              {macroCalendar.map((e, idx) => (
                <div
                  key={idx}
                  className="p-3 border border-slate-100 rounded-lg relative flex flex-col gap-2 hover:border-slate-200 transition-all"
                >
                  <div className="flex justify-between items-start">
                    <div className="text-[10px] text-slate-400 font-medium font-mono">
                      {e.date} // {e.time}
                    </div>
                    <span
                      className={`text-[9px] font-bold px-1.5 py-0.5 rounded ${
                        e.impact === "High"
                          ? "bg-rose-50 text-rose-600"
                          : "bg-amber-50 text-amber-600"
                      }`}
                    >
                      {e.impact} Impact
                    </span>
                  </div>
                  <div className="text-xs font-bold text-slate-800">
                    {e.event}
                  </div>
                  <div className="flex gap-4 font-mono text-[9px] text-slate-400 mt-0.5">
                    <span>
                      Prev:{" "}
                      <strong className="text-slate-600">{e.previous}</strong>
                    </span>
                    <span>
                      Forecast:{" "}
                      <strong className="text-slate-600">{e.forecast}</strong>
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-8 p-3 border border-slate-100 bg-slate-50/50 rounded-lg text-[10px] text-slate-400 leading-relaxed flex items-start gap-2">
            <Cpu className="w-4 h-4 text-slate-400 shrink-0" />
            <div>
              Macro intelligence queues are audited automatically by our macro
              agents, matching liquidity outflows to rate projections.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
