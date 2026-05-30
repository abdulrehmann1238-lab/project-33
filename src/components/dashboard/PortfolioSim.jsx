"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Wallet,
  ArrowUpRight,
  ArrowDownRight,
  CheckCircle2,
  RotateCcw,
} from "lucide-react";
import { stocks } from "../../shared/demoData";

export default function PortfolioSim() {
  const [cash, setCash] = useState(615820);
  const [holdings, setHoldings] = useState([
    {
      ticker: "AAPL",
      name: "Apple Inc.",
      shares: 1000,
      avgCost: 175.2,
      currentPrice: 182.42,
    },
    {
      ticker: "NVDA",
      name: "NVIDIA Corporation",
      shares: 500,
      avgCost: 902.5,
      currentPrice: 948.75,
    },
  ]);

  // Form State
  const [tradeType, setTradeType] = useState("BUY");
  const [selectedTicker, setSelectedTicker] = useState("AAPL");
  const [sharesInput, setSharesInput] = useState(10);
  // Feedback States
  const [tradeSuccessMsg, setTradeSuccessMsg] = useState(null);
  const [tradeErrorMsg, setTradeErrorMsg] = useState(null);

  // Constants
  const currentStock = stocks[selectedTicker] || stocks.AAPL;
  const currentPrice = currentStock.price;
  const transactionTotal = sharesInput * currentPrice;

  // Portfolio calculations
  const holdingsValue = holdings.reduce((sum, h) => {
    const s = stocks[h.ticker] || h;
    return sum + h.shares * s.price;
  }, 0);

  const totalPortfolioValue = cash + holdingsValue;
  const totalCostBasis = holdings.reduce(
    (sum, h) => sum + h.shares * h.avgCost,
    0,
  );
  const totalGainLoss = holdingsValue - totalCostBasis;
  const totalGainLossPercent =
    totalCostBasis > 0 ? (totalGainLoss / totalCostBasis) * 100 : 0;

  const handleTrade = (e) => {
    e.preventDefault();
    setTradeSuccessMsg(null);
    setTradeErrorMsg(null);

    const shares = Number(sharesInput);
    if (isNaN(shares) || shares <= 0) {
      setTradeErrorMsg("Please specify a positive integer value of shares.");
      return;
    }

    if (tradeType === "BUY") {
      if (transactionTotal > cash) {
        setTradeErrorMsg(
          `Insufficient simulated cash. Order requires $${transactionTotal.toLocaleString(undefined, { minimumFractionDigits: 2 })} but you only have $${cash.toLocaleString(undefined, { minimumFractionDigits: 2 })}.`,
        );
        return;
      }

      // Deduct cash
      setCash((prev) => prev - transactionTotal);

      // Add or update holdings
      setHoldings((prev) => {
        const existing = prev.find((h) => h.ticker === selectedTicker);
        if (existing) {
          const totalShares = existing.shares + shares;
          const totalCost =
            existing.shares * existing.avgCost + transactionTotal;
          const avgCost = totalCost / totalShares;
          return prev.map((h) =>
            h.ticker === selectedTicker
              ? { ...h, shares: totalShares, avgCost, currentPrice }
              : h,
          );
        } else {
          return [
            ...prev,
            {
              ticker: selectedTicker,
              name: currentStock.name,
              shares,
              avgCost: currentPrice,
              currentPrice,
            },
          ];
        }
      });

      setTradeSuccessMsg(
        `Simulated BUY Order filled: Bought ${shares} shares of ${selectedTicker} at $${currentPrice.toFixed(2)}.`,
      );
    } else {
      // SELL trade
      const existing = holdings.find((h) => h.ticker === selectedTicker);
      if (!existing || existing.shares < shares) {
        setTradeErrorMsg(
          `Insufficient holding shares. You only own ${existing ? existing.shares : 0} shares of ${selectedTicker} but requested to sell ${shares}.`,
        );
        return;
      }

      // Add cash
      setCash((prev) => prev + transactionTotal);

      // Update or remove holdings
      setHoldings((prev) => {
        return prev
          .map((h) => {
            if (h.ticker === selectedTicker) {
              const remainingShares = h.shares - shares;
              return { ...h, shares: remainingShares };
            }
            return h;
          })
          .filter((h) => h.shares > 0);
      });

      setTradeSuccessMsg(
        `Simulated SELL Order filled: Sold ${shares} shares of ${selectedTicker} at $${currentPrice.toFixed(2)}.`,
      );
    }
  };

  const resetPortfolio = () => {
    if (
      window.confirm(
        "Reset portfolio to initial simulated cash balance ($1,000,000)?",
      )
    ) {
      setCash(1000000);
      setHoldings([]);
      setTradeSuccessMsg("Portfolio reset successfully.");
      setTradeErrorMsg(null);
    }
  };

  return (
    <div className="flex flex-col gap-6 font-sans">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-xl font-bold text-slate-900 tracking-tight">
            Portfolio Sandbox Simulator
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Simulated paper trading terminal for testing quantitative
            predictions and catalyst signals risk-free.
          </p>
        </div>
        <button
          onClick={resetPortfolio}
          className="flex items-center gap-1 text-[10px] bg-white text-slate-500 hover:text-slate-900 border border-slate-200 px-3 py-1.5 rounded-lg shadow-sm font-semibold transition-all"
        >
          <RotateCcw className="w-3.5 h-3.5" /> RESET PORTFOLIO
        </button>
      </div>

      {/* Stats Summary Panel */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="bg-slate-900 text-slate-100 p-5 rounded-xl border border-slate-900 shadow-card flex flex-col justify-between">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
            Total Net Worth
          </span>
          <div className="text-2xl font-black mt-3 tracking-tight">
            $
            {totalPortfolioValue.toLocaleString(undefined, {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2,
            })}
          </div>
          <span className="text-[9px] text-slate-500 mt-1 font-mono uppercase">
            CASH + ASSET LIQUIDITY
          </span>
        </div>

        <div className="bg-white p-5 rounded-xl border border-slate-200/60 shadow-card flex flex-col justify-between">
          <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest">
            Unallocated Cash
          </span>
          <div className="text-2xl font-bold text-slate-900 mt-3 tracking-tight">
            $
            {cash.toLocaleString(undefined, {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2,
            })}
          </div>
          <span className="text-[9px] text-slate-400 mt-1 font-mono uppercase">
            LIQUID FUNDS
          </span>
        </div>

        <div className="bg-white p-5 rounded-xl border border-slate-200/60 shadow-card flex flex-col justify-between">
          <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest">
            Securities Value
          </span>
          <div className="text-2xl font-bold text-slate-900 mt-3 tracking-tight">
            $
            {holdingsValue.toLocaleString(undefined, {
              minimumFractionDigits: 2,
            })}
          </div>
          <span className="text-[9px] text-slate-400 mt-1 font-mono uppercase">
            EQUITIES EXPOSURE
          </span>
        </div>

        <div className="bg-white p-5 rounded-xl border border-slate-200/60 shadow-card flex flex-col justify-between">
          <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest">
            Simulated Gain / Loss
          </span>
          <div
            className={`text-2xl font-bold mt-3 tracking-tight flex items-center gap-1.5 ${
              totalGainLoss >= 0 ? "text-emerald-600" : "text-rose-600"
            }`}
          >
            {totalGainLoss >= 0 ? (
              <ArrowUpRight className="w-6 h-6 shrink-0" />
            ) : (
              <ArrowDownRight className="w-6 h-6 shrink-0" />
            )}
            <span>
              $
              {Math.abs(totalGainLoss).toLocaleString(undefined, {
                minimumFractionDigits: 2,
              })}
            </span>
          </div>
          <span
            className={`text-[9px] font-bold uppercase ${totalGainLoss >= 0 ? "text-emerald-600" : "text-rose-500"}`}
          >
            {totalGainLoss >= 0 ? "+" : ""}
            {totalGainLossPercent.toFixed(2)}% RETURNS
          </span>
        </div>
      </div>

      {/* Trading Form and Holdings table */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Columns: Holdings List */}
        <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200/60 shadow-card overflow-hidden">
          <div className="px-5 py-4 border-b border-slate-200/60 bg-slate-50/50 flex items-center gap-2">
            <Wallet className="w-4 h-4 text-slate-400" />
            <span className="text-sm font-semibold text-slate-800">
              Current Portfolio Holdings
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-slate-200 text-slate-400 font-bold uppercase tracking-wider bg-slate-50/40">
                  <th className="py-3 px-5">Securities Focus</th>
                  <th className="py-3 px-5 text-right">Shares Owned</th>
                  <th className="py-3 px-5 text-right">Avg Cost</th>
                  <th className="py-3 px-5 text-right">Current Price</th>
                  <th className="py-3 px-5 text-right">Market Value</th>
                  <th className="py-3 px-5 text-right">Total Gain (%)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                {holdings.map((h) => {
                  const s = stocks[h.ticker] || h;
                  const currentPrice = s.price;
                  const mktVal = h.shares * currentPrice;
                  const costBasis = h.shares * h.avgCost;
                  const gain = mktVal - costBasis;
                  const gainP = costBasis > 0 ? (gain / costBasis) * 100 : 0;
                  return (
                    <tr
                      key={h.ticker}
                      className="hover:bg-slate-50/40 transition-colors"
                    >
                      <td className="py-4 px-5">
                        <div className="font-bold text-slate-900">
                          {h.ticker}
                        </div>
                        <div className="text-[10px] text-slate-400 mt-0.5">
                          {h.name}
                        </div>
                      </td>
                      <td className="py-4 px-5 text-right font-mono font-bold text-slate-800">
                        {h.shares}
                      </td>
                      <td className="py-4 px-5 text-right font-mono text-slate-500">
                        ${h.avgCost.toFixed(2)}
                      </td>
                      <td className="py-4 px-5 text-right font-mono text-slate-800">
                        ${currentPrice.toFixed(2)}
                      </td>
                      <td className="py-4 px-5 text-right font-mono font-bold text-slate-800">
                        $
                        {mktVal.toLocaleString(undefined, {
                          minimumFractionDigits: 2,
                        })}
                      </td>
                      <td
                        className={`py-4 px-5 text-right font-mono font-bold ${
                          gain >= 0 ? "text-emerald-500" : "text-rose-500"
                        }`}
                      >
                        {gain >= 0 ? "+" : ""}
                        {gain.toLocaleString(undefined, {
                          maximumFractionDigits: 0,
                        })}{" "}
                        ({gain >= 0 ? "+" : ""}
                        {gainP.toFixed(1)}%)
                      </td>
                    </tr>
                  );
                })}

                {holdings.length === 0 && (
                  <tr>
                    <td
                      colSpan={6}
                      className="py-12 text-center text-slate-400 font-medium"
                    >
                      No open positions. Use the Trade Desk panel to execute a
                      trade.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right 1 Column: Trade Desk panel */}
        <div className="bg-white rounded-xl border border-slate-200/60 shadow-card p-6 flex flex-col justify-between">
          <form onSubmit={handleTrade} className="flex flex-col gap-4">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest border-b border-slate-100 pb-2.5">
              Simulated Trade Desk
            </h3>

            {/* BUY / SELL Switcher */}
            <div className="grid grid-cols-2 gap-2 bg-slate-50 p-1 border border-slate-150 rounded-lg">
              <button
                type="button"
                onClick={() => setTradeType("BUY")}
                className={`py-1.5 text-xs font-bold rounded-md transition-all ${
                  tradeType === "BUY"
                    ? "bg-slate-900 text-slate-100 shadow-card"
                    : "text-slate-500 hover:text-slate-900"
                }`}
              >
                BUY ORDER
              </button>
              <button
                type="button"
                onClick={() => setTradeType("SELL")}
                className={`py-1.5 text-xs font-bold rounded-md transition-all ${
                  tradeType === "SELL"
                    ? "bg-slate-900 text-slate-100 shadow-card"
                    : "text-slate-500 hover:text-slate-900"
                }`}
              >
                SELL ORDER
              </button>
            </div>

            {/* Ticker Selector */}
            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] font-bold text-slate-400 uppercase">
                Asset Symbol
              </label>
              <select
                value={selectedTicker}
                onChange={(e) => setSelectedTicker(e.target.value)}
                className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs bg-white text-slate-800 font-semibold focus:outline-none focus:border-slate-400"
              >
                {Object.keys(stocks).map((ticker) => (
                  <option key={ticker} value={ticker}>
                    {ticker} - ${stocks[ticker].price.toFixed(2)}
                  </option>
                ))}
              </select>
            </div>

            {/* Shares input */}
            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] font-bold text-slate-400 uppercase">
                Number of Shares
              </label>
              <input
                type="number"
                min="1"
                value={sharesInput}
                onChange={(e) =>
                  setSharesInput(Math.max(1, parseInt(e.target.value) || 1))
                }
                className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs bg-white text-slate-800 focus:outline-none focus:border-slate-400 font-semibold font-mono"
              />
            </div>

            {/* Quote details */}
            <div className="p-3 border border-slate-100 rounded-lg bg-slate-50/50 flex flex-col gap-1.5 text-[11px]">
              <div className="flex justify-between items-center text-slate-400">
                <span>Asset Price:</span>
                <span className="font-semibold text-slate-800">
                  ${currentPrice.toFixed(2)}
                </span>
              </div>
              <div className="flex justify-between items-center text-slate-400 font-bold border-t border-slate-100 pt-1.5 mt-0.5">
                <span>Order Value:</span>
                <span className="text-slate-900 font-mono">
                  $
                  {transactionTotal.toLocaleString(undefined, {
                    minimumFractionDigits: 2,
                  })}
                </span>
              </div>
            </div>

            {/* Error messaging */}
            {tradeErrorMsg && (
              <div className="p-3 border border-rose-100 rounded-lg bg-rose-50 text-[10px] leading-relaxed text-rose-600 font-medium">
                {tradeErrorMsg}
              </div>
            )}

            {/* Submit button */}
            <button
              type="submit"
              className="w-full bg-slate-900 hover:bg-slate-800 text-slate-100 font-bold py-3 rounded-lg text-xs shadow-card transition-colors uppercase tracking-wider mt-2"
            >
              EXECUTE SIMULATED ORDER
            </button>
          </form>

          {/* Success Dialog overlay via state inside card */}
          <AnimatePresence>
            {tradeSuccessMsg && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="p-3 border border-emerald-100 rounded-lg bg-emerald-50 text-[10px] leading-relaxed text-emerald-700 font-semibold mt-4 flex items-start gap-2"
              >
                <CheckCircle2 className="w-4.5 h-4.5 text-emerald-500 shrink-0 mt-0.5" />
                <div>{tradeSuccessMsg}</div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
