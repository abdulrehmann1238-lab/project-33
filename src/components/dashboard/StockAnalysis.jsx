"use client";

import React, { useState } from "react";
import {
  Search,
  TrendingUp,
  TrendingDown,
  Cpu,
  ArrowUpRight,
  Compass,
} from "lucide-react";
import { stocks } from "../../shared/demoData";
import ChartView from "../shared/ChartView";

export default function StockAnalysis({
  initialTicker = "AAPL",
  onNavigateTab,
}) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedStock, setSelectedStock] = useState(
    stocks[initialTicker] || stocks.AAPL,
  );

  // Syncing with initialTicker changes
  React.useEffect(() => {
    if (stocks[initialTicker]) {
      setSelectedStock(stocks[initialTicker]);
    }
  }, [initialTicker]);

  const handleSearch = (e) => {
    e.preventDefault();
    const query = searchQuery.toUpperCase().trim();
    if (stocks[query]) {
      setSelectedStock(stocks[query]);
      setSearchQuery("");
    } else {
      alert(
        `Asset "${query}" is not loaded in this high-fidelity client demo. Available tickers: AAPL, MSFT, NVDA, AMZN, META, GOOGL, TSLA`,
      );
    }
  };

  const selectStock = (ticker) => {
    setSelectedStock(stocks[ticker]);
  };

  const isPositive = selectedStock.changePercent >= 0;

  return (
    <div className="flex flex-col gap-6 font-sans">
      {/* Header and Search */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-xl font-bold text-slate-900 tracking-tight">
            Financial Terminal & Analysis
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Institutional data overlays and quantitative modeling parameters.
          </p>
        </div>

        {/* Search Input */}
        <form
          onSubmit={handleSearch}
          className="relative w-full md:w-80 shrink-0"
        >
          <input
            type="text"
            placeholder="Search stock ticker (e.g. NVDA, MSFT)..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2 border border-slate-200 rounded-lg text-xs bg-white text-slate-800 placeholder-slate-400 focus:outline-none focus:border-slate-400 focus:ring-1 focus:ring-slate-400 transition-all shadow-card"
          />

          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 translate-y-[-50%]" />
        </form>
      </div>

      {/* Asset Quick Selector Tape */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1.5 border-b border-slate-200/50">
        {Object.keys(stocks).map((ticker) => {
          const s = stocks[ticker];
          const isSelected = selectedStock.ticker === ticker;
          return (
            <button
              key={ticker}
              onClick={() => selectStock(ticker)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold shrink-0 transition-all ${
                isSelected
                  ? "bg-slate-900 text-slate-100 shadow-card"
                  : "bg-white text-slate-600 hover:text-slate-900 border border-slate-150 hover:bg-slate-50"
              }`}
            >
              {ticker}
              <span
                className={`ml-1.5 text-[9px] font-bold ${
                  s.changePercent >= 0 ? "text-emerald-500" : "text-rose-500"
                }`}
              >
                {s.changePercent >= 0 ? "+" : ""}
                {s.changePercent.toFixed(1)}%
              </span>
            </button>
          );
        })}
      </div>

      {/* Main Analysis Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Columns: Financial Chart & Asset Summary */}
        <div className="lg:col-span-2 flex flex-col gap-6">
          {/* Key Metrics Banner */}
          <div className="bg-white rounded-xl border border-slate-200/60 shadow-card p-6">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 pb-5 border-b border-slate-100">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-slate-900 text-slate-100 flex items-center justify-center font-bold text-lg shadow-card shrink-0">
                  {selectedStock.ticker.slice(0, 2)}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-slate-900 text-lg">
                      {selectedStock.ticker}
                    </span>
                    <span className="text-xs text-slate-400 font-medium">
                      | {selectedStock.name}
                    </span>
                  </div>
                  <div className="flex items-center gap-2.5 mt-1">
                    <span className="text-xs font-medium text-slate-500">
                      NasdaqGS - Real-Time USD
                    </span>
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-0.5 ${
                        selectedStock.aiRecommendation === "BUY"
                          ? "bg-emerald-50 text-emerald-600"
                          : selectedStock.aiRecommendation === "HOLD"
                            ? "bg-amber-50 text-amber-600"
                            : "bg-rose-50 text-rose-600"
                      }`}
                    >
                      <Cpu className="w-3 h-3 text-gold-600" /> AI REC:{" "}
                      {selectedStock.aiRecommendation}
                    </span>
                  </div>
                </div>
              </div>

              <div className="text-left md:text-right shrink-0">
                <div className="text-3xl font-bold tracking-tight text-slate-900">
                  ${selectedStock.price.toFixed(2)}
                </div>
                <div
                  className={`text-xs font-bold mt-1 flex items-center justify-start md:justify-end gap-1 ${
                    isPositive ? "text-emerald-600" : "text-rose-600"
                  }`}
                >
                  {isPositive ? (
                    <TrendingUp className="w-3.5 h-3.5" />
                  ) : (
                    <TrendingDown className="w-3.5 h-3.5" />
                  )}
                  <span>
                    {isPositive ? "+" : ""}
                    {selectedStock.change.toFixed(2)} ({isPositive ? "+" : ""}
                    {selectedStock.changePercent.toFixed(2)}%)
                  </span>
                </div>
              </div>
            </div>

            {/* TradingView styled chart container */}
            <div className="mt-6">
              <div className="flex justify-between items-center mb-4">
                <span className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">
                  Volatility Analytics Map
                </span>
                <div className="flex gap-2">
                  <span className="text-[10px] bg-slate-100 text-slate-600 px-2 py-0.5 rounded font-semibold font-mono">
                    1D Range
                  </span>
                  <span className="text-[10px] bg-gold-400/20 text-gold-700 px-2 py-0.5 rounded font-bold font-mono">
                    AI Forecast Range
                  </span>
                </div>
              </div>
              <ChartView
                data={selectedStock.chartData}
                ticker={selectedStock.ticker}
                isPositive={isPositive}
              />
            </div>
          </div>

          {/* Quick Metrics Data Grid */}
          <div className="bg-white rounded-xl border border-slate-200/60 shadow-card p-6 grid grid-cols-2 sm:grid-cols-4 gap-6">
            <div>
              <div className="text-[10px] font-medium text-slate-400 uppercase tracking-wider">
                Market Cap
              </div>
              <div className="text-sm font-bold text-slate-800 mt-1">
                {selectedStock.marketCap}
              </div>
            </div>
            <div>
              <div className="text-[10px] font-medium text-slate-400 uppercase tracking-wider">
                P/E Ratio
              </div>
              <div className="text-sm font-bold text-slate-800 mt-1">
                {selectedStock.peRatio}
              </div>
            </div>
            <div>
              <div className="text-[10px] font-medium text-slate-400 uppercase tracking-wider">
                Dividend Yield
              </div>
              <div className="text-sm font-bold text-slate-800 mt-1">
                {selectedStock.dividendYield}
              </div>
            </div>
            <div>
              <div className="text-[10px] font-medium text-slate-400 uppercase tracking-wider">
                24h Volume
              </div>
              <div className="text-sm font-bold text-slate-800 mt-1">
                {selectedStock.volume}
              </div>
            </div>
            <div>
              <div className="text-[10px] font-medium text-slate-400 uppercase tracking-wider">
                Support Floor
              </div>
              <div className="text-sm font-bold text-emerald-600 mt-1">
                ${selectedStock.supportLevel.toFixed(2)}
              </div>
            </div>
            <div>
              <div className="text-[10px] font-medium text-slate-400 uppercase tracking-wider">
                Resistance Ceiling
              </div>
              <div className="text-sm font-bold text-rose-600 mt-1">
                ${selectedStock.resistanceLevel.toFixed(2)}
              </div>
            </div>
            <div>
              <div className="text-[10px] font-medium text-slate-400 uppercase tracking-wider">
                Analyst Target
              </div>
              <div className="text-sm font-bold text-slate-800 mt-1">
                ${selectedStock.targetPrice.toFixed(2)}
              </div>
            </div>
            <div>
              <div className="text-[10px] font-medium text-slate-400 uppercase tracking-wider">
                Analyst Consensus
              </div>
              <div className="text-sm font-bold text-slate-800 mt-1">
                {selectedStock.analystRating}
              </div>
            </div>
          </div>
        </div>

        {/* Right 1 Column: Sentiment Guages & Catalyst details */}
        <div className="flex flex-col gap-6">
          {/* AI Score Engine Card */}
          <div className="bg-white rounded-xl border border-slate-200/60 shadow-card p-6">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">
              Neural Scoring Indicators
            </h3>

            <div className="flex flex-col gap-4">
              {/* Confidence Gauge */}
              <div className="p-3 border border-slate-100 rounded-lg">
                <div className="flex justify-between items-center text-xs mb-1.5 font-medium">
                  <span className="text-slate-500">AI Confidence Score</span>
                  <span className="text-gold-600 font-bold">
                    {selectedStock.confidenceScore}%
                  </span>
                </div>
                <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gold-500"
                    style={{ width: `${selectedStock.confidenceScore}%` }}
                  ></div>
                </div>
              </div>

              {/* Sentiment Index Skew */}
              <div className="p-3 border border-slate-100 rounded-lg">
                <div className="flex justify-between items-center text-xs mb-1">
                  <span className="text-slate-500 font-medium font-sans">
                    Institutional Sentiment
                  </span>
                  <span className="text-slate-800 font-bold">
                    {selectedStock.institutionalSentiment}
                  </span>
                </div>
                <div className="flex items-center gap-1.5 mt-2">
                  <span className="text-[10px] font-bold text-emerald-600">
                    Bullish Ratio: {selectedStock.bullScore}%
                  </span>
                  <span className="text-[10px] font-medium text-slate-300">
                    /
                  </span>
                  <span className="text-[10px] font-semibold text-rose-500">
                    Bearish: {selectedStock.bearScore}%
                  </span>
                </div>
              </div>

              {/* Risk Level Badge */}
              <div className="p-3 border border-slate-100 rounded-lg flex items-center justify-between">
                <div>
                  <div className="text-[10px] text-slate-400 uppercase tracking-wider">
                    Risk Level Profile
                  </div>
                  <div className="text-xs font-bold text-slate-800 mt-1">
                    {selectedStock.riskScore} Volatility
                  </div>
                </div>
                <span
                  className={`w-3.5 h-3.5 rounded-full ${
                    selectedStock.riskScore === "Low"
                      ? "bg-emerald-500"
                      : selectedStock.riskScore === "Medium"
                        ? "bg-amber-500"
                        : "bg-rose-600"
                  } animate-pulse`}
                ></span>
              </div>
            </div>
          </div>

          {/* Strategic Catalyst Bulletin */}
          <div className="bg-white rounded-xl border border-slate-200/60 shadow-card p-6">
            <div className="flex items-center gap-1.5 pb-3 border-b border-slate-100">
              <Compass className="w-4 h-4 text-gold-600" />
              <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">
                Bull & Bear Catalysts
              </span>
            </div>

            <div className="mt-4 flex flex-col gap-5 text-xs">
              {/* Bull Catalysts */}
              <div>
                <div className="font-semibold text-emerald-600 mb-2 flex items-center gap-1">
                  <ArrowUpRight className="w-3.5 h-3.5" /> Core Drivers
                  (Bullish)
                </div>
                <ul className="list-disc list-inside text-slate-500 pl-1 leading-relaxed flex flex-col gap-1.5">
                  {selectedStock.catalysts.bull.map((cat, idx) => (
                    <li key={idx}>{cat}</li>
                  ))}
                </ul>
              </div>

              {/* Bear Catalysts */}
              <div>
                <div className="font-semibold text-rose-600 mb-2 flex items-center gap-1">
                  <TrendingDown className="w-3.5 h-3.5" /> High Risk Barriers
                  (Bearish)
                </div>
                <ul className="list-disc list-inside text-slate-500 pl-1 leading-relaxed flex flex-col gap-1.5">
                  {selectedStock.catalysts.bear.map((cat, idx) => (
                    <li key={idx}>{cat}</li>
                  ))}
                </ul>
              </div>
            </div>

            {/* AI Advisor link */}
            <div className="mt-6 pt-4 border-t border-slate-100 flex justify-end">
              <button
                onClick={() => onNavigateTab("reports")}
                className="text-[11px] font-bold text-slate-800 hover:text-slate-950 transition-colors hover:underline"
              >
                Access Detailed AI Stock Report &rarr;
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
