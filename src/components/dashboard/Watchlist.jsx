"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Eye,
  Plus,
  Trash2,
  ArrowUpRight,
  ArrowDownRight,
  Cpu,
} from "lucide-react";
import { stocks } from "../../shared/demoData";

export default function Watchlist({ onSearchStock }) {
  const [watchlist, setWatchlist] = useState([
    {
      ticker: "AAPL",
      name: "Apple Inc.",
      price: 182.42,
      changePercent: 1.02,
      aiRecommendation: "BUY",
      confidence: 94.2,
    },
    {
      ticker: "NVDA",
      name: "NVIDIA Corporation",
      price: 948.75,
      changePercent: 2.42,
      aiRecommendation: "BUY",
      confidence: 97.8,
    },
    {
      ticker: "MSFT",
      name: "Microsoft Corp.",
      price: 415.6,
      changePercent: -0.56,
      aiRecommendation: "BUY",
      confidence: 96.5,
    },
    {
      ticker: "TSLA",
      name: "Tesla, Inc.",
      price: 179.25,
      changePercent: -2.92,
      aiRecommendation: "SELL",
      confidence: 78.5,
    },
  ]);
  const [newTicker, setNewTicker] = useState("");

  const handleAdd = (e) => {
    e.preventDefault();
    const query = newTicker.toUpperCase().trim();
    if (!query) return;

    if (watchlist.some((item) => item.ticker === query)) {
      alert("Asset is already on your watchlist!");
      setNewTicker("");
      return;
    }

    if (stocks[query]) {
      const stock = stocks[query];
      setWatchlist((prev) => [
        ...prev,
        {
          ticker: stock.ticker,
          name: stock.name,
          price: stock.price,
          changePercent: stock.changePercent,
          aiRecommendation: stock.aiRecommendation,
          confidence: stock.confidenceScore,
        },
      ]);
      setNewTicker("");
    } else {
      alert(
        `Asset "${query}" is not supported in this client demo. Available tickers: AAPL, MSFT, NVDA, AMZN, META, GOOGL, TSLA`,
      );
    }
  };

  const handleRemove = (ticker) => {
    setWatchlist((prev) => prev.filter((item) => item.ticker !== ticker));
  };

  return (
    <div className="flex flex-col gap-6 font-sans">
      {/* Header and Add form */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-xl font-bold text-slate-900 tracking-tight">
            Active Watchlists & Monitors
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Real-time alert monitoring queue for designated equities and
            derivatives.
          </p>
        </div>

        {/* Add Ticker Form */}
        <form onSubmit={handleAdd} className="flex gap-2 w-full md:w-auto">
          <input
            type="text"
            placeholder="Add symbol (e.g. AMZN)..."
            value={newTicker}
            onChange={(e) => setNewTicker(e.target.value)}
            className="px-3.5 py-1.5 border border-slate-200 rounded-lg text-xs bg-white text-slate-800 placeholder-slate-400 focus:outline-none focus:border-slate-400 transition-all shadow-sm w-full md:w-44"
          />

          <button
            type="submit"
            className="bg-slate-900 hover:bg-slate-800 text-slate-100 px-3.5 py-1.5 rounded-lg text-xs font-bold shadow-sm shrink-0 flex items-center gap-1.5 transition-colors"
          >
            <Plus className="w-3.5 h-3.5" /> Add Symbol
          </button>
        </form>
      </div>

      {/* Grid of Watchlist Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        <AnimatePresence>
          {watchlist.map((item) => {
            const isGain = item.changePercent >= 0;
            return (
              <motion.div
                key={item.ticker}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.2 }}
                whileHover={{ y: -3 }}
                className="bg-white p-5 rounded-xl border border-slate-200/60 shadow-card flex flex-col justify-between relative group"
              >
                {/* Delete button absolute */}
                <button
                  onClick={() => handleRemove(item.ticker)}
                  className="absolute top-4 right-4 p-1.5 rounded-md hover:bg-rose-50 text-slate-350 hover:text-rose-600 transition-all opacity-0 group-hover:opacity-100"
                  title="Remove from watchlist"
                >
                  <Trash2 className="w-4 h-4" />
                </button>

                <div>
                  <div className="flex justify-between items-start">
                    <button
                      onClick={() => onSearchStock(item.ticker)}
                      className="font-extrabold text-slate-900 text-lg hover:underline"
                    >
                      {item.ticker}
                    </button>
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                        item.aiRecommendation === "BUY"
                          ? "bg-emerald-50 text-emerald-600"
                          : item.aiRecommendation === "HOLD"
                            ? "bg-amber-50 text-amber-600"
                            : "bg-rose-50 text-rose-600"
                      }`}
                    >
                      {item.aiRecommendation}
                    </span>
                  </div>

                  <div className="text-[10px] text-slate-400 mt-0.5 font-medium">
                    {item.name}
                  </div>

                  {/* Price info */}
                  <div className="mt-4 flex justify-between items-baseline">
                    <div className="text-xl font-bold text-slate-800 tracking-tight">
                      ${item.price.toFixed(2)}
                    </div>
                    <div
                      className={`text-[11px] font-bold flex items-center gap-0.5 ${
                        isGain ? "text-emerald-600" : "text-rose-500"
                      }`}
                    >
                      {isGain ? (
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      ) : (
                        <ArrowDownRight className="w-3.5 h-3.5" />
                      )}
                      <span>
                        {isGain ? "+" : ""}
                        {item.changePercent.toFixed(2)}%
                      </span>
                    </div>
                  </div>
                </div>

                {/* Accuracy rating info at bottom */}
                <div className="mt-5 pt-3.5 border-t border-slate-100 flex items-center justify-between text-[10px] text-slate-400">
                  <span className="flex items-center gap-1">
                    <Cpu className="w-3 h-3 text-gold-600" /> AI Confidence
                  </span>
                  <span className="font-bold text-gold-700 font-mono">
                    {item.confidence}%
                  </span>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>

        {watchlist.length === 0 && (
          <div className="col-span-full py-16 bg-slate-50 rounded-xl border border-slate-200/50 flex flex-col items-center justify-center text-center px-6">
            <Eye className="w-8 h-8 text-slate-300 mb-3" />
            <div className="text-xs font-bold text-slate-700">
              Watchlist is currently empty
            </div>
            <div className="text-[10px] text-slate-400 mt-1.5">
              Add a ticker using the form at the top right to start tracking.
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
