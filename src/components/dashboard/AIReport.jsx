"use client";

import React, { useState } from "react";
import {
  FileText,
  Cpu,
  Compass,
  Download,
  ShieldAlert,
  Sparkles,
  ArrowUpRight,
} from "lucide-react";
import { stocks } from "../../shared/demoData";

export default function AIReport() {
  const [selectedTicker, setSelectedTicker] = useState("AAPL");
  const [isExporting, setIsExporting] = useState(false);

  const currentStock = stocks[selectedTicker] || stocks.AAPL;

  const handleExport = () => {
    setIsExporting(true);
    setTimeout(() => {
      setIsExporting(false);
      alert(
        `Research PDF Report for ${selectedTicker} has been prepared and downloaded successfully in this high-fidelity client simulation!`,
      );
    }, 1500);
  };

  return (
    <div className="flex flex-col gap-6 font-sans">
      {/* Header and selector */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-xl font-bold text-slate-900 tracking-tight">
            Institutional Research Center
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Automated securities reports compiled by PreEarning's advanced
            multi-agent quantitative models.
          </p>
        </div>

        {/* Dropdown Ticker Selector */}
        <div className="flex items-center gap-2.5 w-full md:w-auto">
          <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider shrink-0">
            Securities Focus:
          </span>
          <select
            value={selectedTicker}
            onChange={(e) => setSelectedTicker(e.target.value)}
            className="px-3.5 py-1.5 border border-slate-200 rounded-lg text-xs bg-white text-slate-800 font-semibold focus:outline-none focus:border-slate-400 transition-all shadow-sm"
          >
            {Object.keys(stocks).map((ticker) => (
              <option key={ticker} value={ticker}>
                {ticker} - {stocks[ticker].name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Report Document Sheet */}
      <div className="bg-white rounded-xl border border-slate-200/60 shadow-premium p-6 md:p-10 relative overflow-hidden">
        {/* Decorative Watermark background */}
        <div className="absolute top-1/2 left-1/2 translate-x-[-50%] translate-y-[-50%] opacity-2 pointer-events-none select-none text-[12vw] font-extrabold font-sans text-slate-900 tracking-widest uppercase">
          PREEARNING
        </div>

        {/* Top Header of Document */}
        <div className="flex flex-col md:flex-row justify-between items-start pb-6 border-b-2 border-slate-900 gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-gold-700 tracking-[0.3em] uppercase">
                PreEarning Research Core
              </span>
              <span className="text-[9px] bg-slate-900 text-slate-100 px-1.5 py-0.5 font-mono rounded">
                MEMBERS ONLY
              </span>
            </div>
            <h2 className="text-2xl font-black text-slate-900 mt-1.5 uppercase tracking-tight">
              Equity Research Report: {currentStock.name} ({currentStock.ticker}
              )
            </h2>
            <div className="text-[10px] text-slate-400 font-mono mt-1 uppercase tracking-wider">
              Published: June 01, 2026 // Classification: Institutional Advisory
            </div>
          </div>

          {/* Action PDF Export Button */}
          <button
            onClick={handleExport}
            disabled={isExporting}
            className="flex items-center gap-2 bg-slate-900 text-slate-100 hover:bg-slate-800 disabled:bg-slate-400 text-xs font-semibold px-4 py-2.5 rounded-lg shadow-card transition-colors tracking-wider w-full md:w-auto justify-center"
          >
            <Download className="w-4 h-4" />
            {isExporting ? "COMPILING REPORT..." : "EXPORT RESEARCH PDF"}
          </button>
        </div>

        {/* Recommendation Conviction Overview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 py-6 border-b border-slate-100 bg-slate-50/30 -mx-6 md:-mx-10 px-6 md:px-10">
          <div>
            <div className="text-[10px] text-slate-400 uppercase tracking-widest font-semibold">
              AI Recommendation Skew
            </div>
            <div className="flex items-center gap-2 mt-2">
              <span
                className={`text-lg font-black uppercase tracking-tight px-3 py-1 rounded-lg ${
                  currentStock.aiRecommendation === "BUY"
                    ? "bg-emerald-100 text-emerald-800"
                    : currentStock.aiRecommendation === "HOLD"
                      ? "bg-amber-100 text-amber-800"
                      : "bg-rose-100 text-rose-800"
                }`}
              >
                CONVICTION {currentStock.aiRecommendation}
              </span>
            </div>
          </div>
          <div>
            <div className="text-[10px] text-slate-400 uppercase tracking-widest font-semibold">
              Cognitive Score Skew
            </div>
            <div className="text-xl font-black text-gold-700 mt-2 font-mono flex items-center gap-1.5">
              <Cpu className="w-5 h-5 text-gold-500" />{" "}
              {currentStock.confidenceScore}% ACCURACY RATIO
            </div>
          </div>
          <div>
            <div className="text-[10px] text-slate-400 uppercase tracking-widest font-semibold">
              Institutional Outlook
            </div>
            <div className="text-xl font-bold text-slate-800 mt-2 flex items-center gap-1">
              <Sparkles className="w-4.5 h-4.5 text-gold-500 animate-pulse" />{" "}
              {currentStock.institutionalSentiment}
            </div>
          </div>
        </div>

        {/* Structured Body Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 pt-8">
          {/* Left Column Span 2: Core Analytical Thesis */}
          <div className="lg:col-span-2 flex flex-col gap-6">
            <div>
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest border-b border-slate-100 pb-2">
                Executive Summary
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed mt-3.5 font-medium">
                {currentStock.reasoning}
              </p>
              <p className="text-xs text-slate-500 leading-relaxed mt-2">
                Quantitative tracking of supply networks and advanced structural
                NLP analysis of corporate transcripts reveal a substantial shift
                in operational momentum. We anticipate these trends will drive
                outsized revenue acceleration relative to consensus expectations
                in the coming quarter.
              </p>
            </div>

            <div>
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest border-b border-slate-100 pb-2">
                Structural Catalysts Bulletins
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
                {/* Bull Drivers */}
                <div className="p-4 border border-slate-100 rounded-lg">
                  <div className="font-bold text-emerald-600 flex items-center gap-1.5 text-xs mb-2.5">
                    <ArrowUpRight className="w-4 h-4" /> Core Growth Vectors
                  </div>
                  <ul className="list-disc list-inside text-[11px] text-slate-500 pl-0.5 flex flex-col gap-2 leading-relaxed">
                    {currentStock.catalysts.bull.map((cat, idx) => (
                      <li key={idx}>{cat}</li>
                    ))}
                  </ul>
                </div>

                {/* Bear Risks */}
                <div className="p-4 border border-slate-100 rounded-lg">
                  <div className="font-bold text-rose-600 flex items-center gap-1.5 text-xs mb-2.5">
                    <ShieldAlert className="w-4 h-4" /> Material Risk Barriers
                  </div>
                  <ul className="list-disc list-inside text-[11px] text-slate-500 pl-0.5 flex flex-col gap-2 leading-relaxed">
                    {currentStock.catalysts.bear.map((cat, idx) => (
                      <li key={idx}>{cat}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Quantitative Parameter Bounds */}
          <div className="flex flex-col gap-6">
            <div>
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest border-b border-slate-100 pb-2">
                Quantitative Bounds
              </h3>
              <div className="mt-4 flex flex-col gap-3 font-mono text-[11px]">
                <div className="flex justify-between items-center p-2.5 bg-slate-50 rounded border border-slate-100">
                  <span className="text-slate-400">Current Reference:</span>
                  <span className="font-bold text-slate-900">
                    ${currentStock.price.toFixed(2)}
                  </span>
                </div>
                <div className="flex justify-between items-center p-2.5 bg-slate-50 rounded border border-slate-100">
                  <span className="text-slate-400">Consensus Ceiling:</span>
                  <span className="font-bold text-slate-900">
                    ${currentStock.targetPrice.toFixed(2)}
                  </span>
                </div>
                <div className="flex justify-between items-center p-2.5 bg-slate-50 rounded border border-slate-100">
                  <span className="text-slate-400">Support Floor:</span>
                  <span className="font-bold text-emerald-600">
                    ${currentStock.supportLevel.toFixed(2)}
                  </span>
                </div>
                <div className="flex justify-between items-center p-2.5 bg-slate-50 rounded border border-slate-100">
                  <span className="text-slate-400">Resistance Ceiling:</span>
                  <span className="font-bold text-rose-600">
                    ${currentStock.resistanceLevel.toFixed(2)}
                  </span>
                </div>
              </div>
            </div>

            <div className="p-4 border border-slate-100 rounded-lg bg-slate-50/50">
              <h4 className="text-xs font-bold text-slate-700 flex items-center gap-1.5 mb-2 uppercase">
                <FileText className="w-4 h-4 text-gold-600" /> Historical
                Earnings Behavior
              </h4>
              <p className="text-[11px] text-slate-500 leading-relaxed">
                {currentStock.historicalEarningsBehavior}
              </p>
            </div>

            <div className="p-4 border border-slate-150 rounded-lg bg-gold-400/5 text-slate-800">
              <div className="text-[10px] font-bold text-gold-700 uppercase tracking-widest mb-1.5 flex items-center gap-1">
                <Compass className="w-3.5 h-3.5 animate-pulse" /> Advisor Action
                Index
              </div>
              <p className="text-[11px] leading-relaxed text-slate-600">
                Positioning suggests standard options volatility pricing
                undervalues the core product catalyst. Pre-earnings accumulation
                inside the current support corridor is recommended.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
