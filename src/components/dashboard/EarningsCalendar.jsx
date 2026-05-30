"use client";

import React, { useState } from "react";
import { Calendar, Filter, Sparkles, AlertCircle, Cpu } from "lucide-react";
import { upcomingEarnings } from "../../shared/demoData";

export default function EarningsCalendar({ onSearchStock }) {
  const [filterSentiment, setFilterSentiment] = useState("ALL");

  const filteredEvents = upcomingEarnings.filter((event) => {
    if (filterSentiment === "ALL") return true;
    return event.sentiment === filterSentiment;
  });

  return (
    <div className="flex flex-col gap-6 font-sans">
      {/* Header and Filter */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-xl font-bold text-slate-900 tracking-tight">
            Earnings Calendar & Catalyst Schedule
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            AI-indexed corporate announcements, volatility projections, and
            earnings surprise signals.
          </p>
        </div>

        {/* Filters */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 md:pb-0">
          <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider shrink-0 mr-1.5 flex items-center gap-1">
            <Filter className="w-3.5 h-3.5" /> Sentiment Skew
          </span>
          {["ALL", "Highly Bullish", "Bullish", "Bearish"].map((category) => (
            <button
              key={category}
              onClick={() => setFilterSentiment(category)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold shrink-0 transition-all ${
                filterSentiment === category
                  ? "bg-slate-900 text-slate-100 shadow-card"
                  : "bg-white text-slate-600 hover:text-slate-900 border border-slate-150"
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Main Calendar View Table */}
      <div className="bg-white rounded-xl border border-slate-200/60 shadow-card overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-200/60 bg-slate-50/50 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4 text-slate-400" />
            <span className="text-sm font-semibold text-slate-800">
              Q2 2026 Expected Earnings Reports
            </span>
          </div>
          <span className="text-[10px] text-slate-400 font-medium">
            Showing {filteredEvents.length} Catalysts
          </span>
        </div>

        {/* Responsive Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-slate-200 text-slate-400 font-bold uppercase tracking-wider bg-slate-50/40">
                <th className="py-3 px-6">Ticker / Name</th>
                <th className="py-3 px-6">Date & Timing</th>
                <th className="py-3 px-6 text-right">EPS Forecast</th>
                <th className="py-3 px-6 text-right">Prev EPS</th>
                <th className="py-3 px-6 text-right">Est. Move (%)</th>
                <th className="py-3 px-6">Risk Profile</th>
                <th className="py-3 px-6 text-right">AI Surprise Conf.</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {filteredEvents.map((event) => (
                <tr
                  key={event.ticker}
                  className="hover:bg-slate-50/40 transition-colors"
                >
                  {/* Ticker / Name */}
                  <td className="py-4.5 px-6">
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => onSearchStock(event.ticker)}
                        className="w-10 h-10 rounded-lg border border-slate-100 bg-slate-50/60 font-bold text-slate-800 flex items-center justify-center hover:bg-slate-900 hover:text-slate-100 hover:border-slate-900 transition-all shadow-sm"
                      >
                        {event.ticker}
                      </button>
                      <div>
                        <button
                          onClick={() => onSearchStock(event.ticker)}
                          className="font-bold text-slate-900 hover:underline hover:text-slate-850"
                        >
                          {event.name}
                        </button>
                        <div className="text-[10px] text-slate-400 mt-0.5 flex items-center gap-1">
                          <Cpu className="w-3 h-3 text-gold-600" />
                          <span
                            className={
                              event.sentiment.includes("Highly")
                                ? "text-emerald-600 font-bold"
                                : event.sentiment === "Bullish"
                                  ? "text-emerald-500 font-semibold"
                                  : "text-rose-500"
                            }
                          >
                            {event.sentiment}
                          </span>
                        </div>
                      </div>
                    </div>
                  </td>

                  {/* Date & Timing */}
                  <td className="py-4.5 px-6 font-medium">
                    <div className="font-semibold text-slate-900">
                      {event.earningsDate}
                    </div>
                    <div className="text-[10px] text-slate-400 mt-1">
                      {event.earningsTime}
                    </div>
                  </td>

                  {/* EPS Forecast */}
                  <td className="py-4.5 px-6 text-right font-mono font-semibold text-slate-800">
                    ${event.epsEstimate.toFixed(2)}
                  </td>

                  {/* Prev EPS */}
                  <td className="py-4.5 px-6 text-right font-mono text-slate-500">
                    ${event.prevEps.toFixed(2)}
                  </td>

                  {/* Est Move */}
                  <td
                    className={`py-4.5 px-6 text-right font-mono font-bold ${
                      event.sentiment === "Bearish"
                        ? "text-rose-500"
                        : "text-emerald-500"
                    }`}
                  >
                    {event.sentiment === "Bearish" ? "-" : "+"}
                    {event.expectedMovePercent}%
                  </td>

                  {/* Risk Profile */}
                  <td className="py-4.5 px-6">
                    <span
                      className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        event.riskScore === "Low"
                          ? "bg-emerald-50 text-emerald-600"
                          : event.riskScore === "Medium"
                            ? "bg-amber-50 text-amber-600"
                            : "bg-rose-50 text-rose-600"
                      }`}
                    >
                      <span
                        className={`w-1.5 h-1.5 rounded-full ${
                          event.riskScore === "Low"
                            ? "bg-emerald-500"
                            : event.riskScore === "Medium"
                              ? "bg-amber-500"
                              : "bg-rose-500"
                        }`}
                      ></span>
                      {event.riskScore}
                    </span>
                  </td>

                  {/* AI Surprise Conf */}
                  <td className="py-4.5 px-6 text-right">
                    <div className="font-bold text-gold-700 font-mono flex items-center justify-end gap-1">
                      <Sparkles className="w-3.5 h-3.5 text-gold-500" />{" "}
                      {event.aiConfidence}%
                    </div>
                    <div className="text-[9px] text-slate-400 mt-1 uppercase tracking-wider">
                      CONVICTION MATCH
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Earnings Calendar Bottom Info */}
      <div className="p-4 border border-slate-100 rounded-xl bg-slate-50/50 text-[11px] text-slate-500 flex items-start gap-2.5 leading-relaxed font-sans">
        <AlertCircle className="w-4.5 h-4.5 text-slate-400 shrink-0" />
        <div>
          <span className="font-semibold text-slate-700">Methodology Note</span>
          : Est. Move represents the option-implied expected standard deviation
          move (1-sigma) derived from front-month Straddle option premium
          pricing calculations. AI Surprise Confidence indicates the historical
          machine-learning classification score for identifying positive vs
          negative standard deviation breaches.
        </div>
      </div>
    </div>
  );
}
