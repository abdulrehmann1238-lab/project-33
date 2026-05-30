"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Flame, Compass } from "lucide-react";
import { stocks, upcomingEarnings, liveSignals } from "../../shared/demoData";

export default function DashboardHome({ onSearchStock, onNavigateTab }) {
  // Let's calculate some simple metrics
  const upcomingCount = upcomingEarnings.length;
  const topGainers = Object.values(stocks)
    .sort((a, b) => b.changePercent - a.changePercent)
    .slice(0, 3);

  return (
    <div className="flex flex-col gap-8 font-sans">
      {/* Welcome banner & Top Level Stats */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
        <div>
          <h1 className="text-xl font-bold text-slate-900 tracking-tight">
            Intelligence Dashboard
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Real-time earnings intelligence and predictive analytics feed.
          </p>
        </div>
        <div className="flex items-center gap-2 text-xs bg-slate-900 text-slate-100 px-3.5 py-1.5 rounded-full font-medium shadow-premium">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping"></span>
          COGNITIVE NODE ACTIVE (US-EAST)
        </div>
      </div>

      {/* Hero Stats Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        {/* Net Asset Value */}
        <motion.div
          whileHover={{ y: -2 }}
          className="bg-white p-5 rounded-xl border border-slate-200/60 shadow-card flex flex-col justify-between"
        >
          <div className="flex justify-between items-start">
            <span className="text-xs font-medium text-slate-500 uppercase tracking-wider">
              Simulated Portfolio
            </span>
            <span className="text-[10px] bg-emerald-50 text-emerald-600 font-bold px-2 py-0.5 rounded-full flex items-center gap-0.5">
              <ArrowUpRight className="w-3 h-3" /> +14.2%
            </span>
          </div>
          <div className="mt-4">
            <div className="text-2xl font-bold text-slate-900 tracking-tight">
              $1,245,820.00
            </div>
            <div className="text-[10px] text-slate-400 mt-1">
              Initial Cash Balance: $1,000,000
            </div>
          </div>
        </motion.div>

        {/* AI Model Success Rate */}
        <motion.div
          whileHover={{ y: -2 }}
          className="bg-white p-5 rounded-xl border border-slate-200/60 shadow-card flex flex-col justify-between"
        >
          <div className="flex justify-between items-start">
            <span className="text-xs font-medium text-slate-500 uppercase tracking-wider">
              AI Accuracy Rate
            </span>
            <span className="text-[10px] bg-gold-400/20 text-gold-700 font-bold px-2 py-0.5 rounded-full">
              Quarter Target
            </span>
          </div>
          <div className="mt-4">
            <div className="text-2xl font-bold text-slate-900 tracking-tight">
              87.2%
            </div>
            <div className="text-[10px] text-slate-400 mt-1">
              Wall Street Consensus: 54.1% Avg
            </div>
          </div>
        </motion.div>

        {/* Signals Generated */}
        <motion.div
          whileHover={{ y: -2 }}
          className="bg-white p-5 rounded-xl border border-slate-200/60 shadow-card flex flex-col justify-between"
        >
          <div className="flex justify-between items-start">
            <span className="text-xs font-medium text-slate-500 uppercase tracking-wider">
              High Conviction Alerts
            </span>
            <span className="text-[10px] bg-slate-100 text-slate-600 font-bold px-2 py-0.5 rounded-full flex items-center gap-0.5">
              <Flame className="w-3 h-3 text-gold-600 animate-pulse" /> Live
            </span>
          </div>
          <div className="mt-4">
            <div className="text-2xl font-bold text-slate-900 tracking-tight">
              186 Signals
            </div>
            <div className="text-[10px] text-slate-400 mt-1">
              Win Ratio: 7.2 : 1 Ratio
            </div>
          </div>
        </motion.div>

        {/* Global Market Skew */}
        <motion.div
          whileHover={{ y: -2 }}
          className="bg-white p-5 rounded-xl border border-slate-200/60 shadow-card flex flex-col justify-between"
        >
          <div className="flex justify-between items-start">
            <span className="text-xs font-medium text-slate-500 uppercase tracking-wider">
              Market Sentiment Skew
            </span>
            <span className="text-[10px] bg-emerald-50 text-emerald-600 font-bold px-2 py-0.5 rounded-full">
              Bullish
            </span>
          </div>
          <div className="mt-4">
            <div className="text-2xl font-bold text-slate-900 tracking-tight">
              76.4 / 100
            </div>
            <div className="text-[10px] text-slate-400 mt-1">
              Neutral thresholds breached
            </div>
          </div>
        </motion.div>
      </div>

      {/* Main Grid: Signals & Top Performers */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Columns: Live Signal Ticker & Heat Map info */}
        <div className="lg:col-span-2 flex flex-col gap-6">
          {/* Live AI Prediction Stream */}
          <div className="bg-white rounded-xl border border-slate-200/60 shadow-card overflow-hidden">
            <div className="px-5 py-4 border-b border-slate-200/60 flex justify-between items-center bg-slate-50/50">
              <div className="flex items-center gap-2">
                <Compass
                  className="w-4.5 h-4.5 text-gold-600 animate-spin"
                  style={{ animationDuration: "4s" }}
                />
                <span className="text-sm font-semibold text-slate-800">
                  Live AI Predictions Stream
                </span>
              </div>
              <button
                onClick={() => onNavigateTab("predictions")}
                className="text-[11px] font-medium text-slate-500 hover:text-slate-900 transition-colors"
              >
                View all predictions &rarr;
              </button>
            </div>

            <div className="divide-y divide-slate-100">
              {liveSignals.map((signal) => (
                <div
                  key={signal.id}
                  className="p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-slate-50/40 transition-colors"
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => onSearchStock(signal.ticker)}
                        className="font-bold text-slate-900 hover:underline"
                      >
                        {signal.ticker}
                      </button>
                      <span
                        className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                          signal.type === "BULLISH SURPRISE"
                            ? "bg-emerald-50 text-emerald-600"
                            : "bg-rose-50 text-rose-600"
                        }`}
                      >
                        {signal.type}
                      </span>
                      <span className="text-[10px] text-slate-400">
                        {signal.timestamp}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 mt-2 font-medium leading-relaxed">
                      {signal.reasoning}
                    </p>
                  </div>

                  <div className="flex items-center gap-6 shrink-0 md:text-right">
                    <div>
                      <div className="text-[10px] text-slate-400 uppercase tracking-wider">
                        AI Confidence
                      </div>
                      <div className="text-xs font-bold text-gold-600 font-mono mt-0.5">
                        {signal.confidence}%
                      </div>
                    </div>
                    <div>
                      <div className="text-[10px] text-slate-400 uppercase tracking-wider">
                        Est. Move
                      </div>
                      <div
                        className={`text-xs font-bold font-mono mt-0.5 ${
                          signal.type === "BULLISH SURPRISE"
                            ? "text-emerald-600"
                            : "text-rose-600"
                        }`}
                      >
                        {signal.targetMovement}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right 1 Column: Upcoming Earnings & Top Gainers */}
        <div className="flex flex-col gap-6">
          {/* Upcoming High-Confidence Catalysts */}
          <div className="bg-white rounded-xl border border-slate-200/60 shadow-card">
            <div className="px-5 py-4 border-b border-slate-200/60 flex justify-between items-center bg-slate-50/50">
              <span className="text-sm font-semibold text-slate-800">
                High-Impact Earnings
              </span>
              <button
                onClick={() => onNavigateTab("calendar")}
                className="text-[11px] font-medium text-slate-500 hover:text-slate-950"
              >
                Calendar
              </button>
            </div>

            <div className="p-4 flex flex-col gap-3">
              {upcomingEarnings.slice(0, 4).map((event) => (
                <div
                  key={event.ticker}
                  className="p-3 border border-slate-100 rounded-lg flex items-center justify-between hover:border-slate-200 transition-all"
                >
                  <div>
                    <button
                      onClick={() => onSearchStock(event.ticker)}
                      className="font-bold text-slate-800 text-xs hover:underline"
                    >
                      {event.ticker}
                    </button>
                    <div className="text-[10px] text-slate-400 mt-0.5">
                      {event.earningsDate}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-[10px] font-bold text-gold-600">
                      {event.aiConfidence}% AI Conf.
                    </div>
                    <div className="text-[9px] text-slate-400 mt-0.5">
                      {event.earningsTime}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* AI-Flagged Outperformers */}
          <div className="bg-white rounded-xl border border-slate-200/60 shadow-card">
            <div className="px-5 py-4 border-b border-slate-200/60 bg-slate-50/50">
              <span className="text-sm font-semibold text-slate-800">
                Top AI Momentum Assets
              </span>
            </div>

            <div className="p-4 flex flex-col gap-3">
              {topGainers.map((stock) => (
                <div
                  key={stock.ticker}
                  className="flex justify-between items-center p-2.5 hover:bg-slate-50 rounded-lg transition-colors cursor-pointer"
                  onClick={() => onSearchStock(stock.ticker)}
                >
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-lg border border-slate-100 bg-slate-50/40 flex items-center justify-center font-bold text-xs text-slate-700">
                      {stock.ticker.slice(0, 2)}
                    </div>
                    <div>
                      <div className="text-xs font-bold text-slate-800">
                        {stock.ticker}
                      </div>
                      <div className="text-[10px] text-slate-400">
                        {stock.name}
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-xs font-bold text-slate-800">
                      ${stock.price.toFixed(2)}
                    </div>
                    <div className="text-[10px] font-bold text-emerald-600 flex items-center gap-0.5 mt-0.5 justify-end">
                      <ArrowUpRight className="w-3 h-3" /> +
                      {stock.changePercent.toFixed(2)}%
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
