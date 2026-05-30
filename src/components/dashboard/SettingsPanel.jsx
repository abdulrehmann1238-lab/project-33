"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Cpu, Coins, Lock, Key, CheckCircle2, Server } from "lucide-react";

export default function SettingsPanel() {
  // Simulated Settings State
  const [seedCapital, setSeedCapital] = useState(1245820);
  const [currency, setCurrency] = useState("USD");
  const [aiModel, setAiModel] = useState("Blackwell Deep Alpha (Medium)");
  const [minConfidence, setMinConfidence] = useState(85);
  const [licenseKey, setLicenseKey] = useState("PREEARNING-VIP-7762-8819");
  // Toggles State
  const [mfa, setMfa] = useState(true);
  const [sessionLogs, setSessionLogs] = useState(true);
  const [ipRestricted, setIpRestricted] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  const handleSave = (e) => {
    e.preventDefault();
    setSaveSuccess(true);
    setTimeout(() => {
      setSaveSuccess(false);
    }, 3000);
  };

  return (
    <div className="flex flex-col gap-6 font-sans">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-xl font-bold text-slate-900 tracking-tight">
            System Settings & Configurations
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Manage institutional sandbox allocations, cognitive classification
            filters, and telemetry endpoints.
          </p>
        </div>
        <div className="flex items-center gap-2 text-xs bg-slate-950 text-slate-100 px-3.5 py-1.5 rounded-full font-medium shadow-premium">
          <Server className="w-3.5 h-3.5 text-gold-500" /> STABLE ENCRYPTED PORT
        </div>
      </div>

      <form
        onSubmit={handleSave}
        className="grid grid-cols-1 lg:grid-cols-3 gap-6"
      >
        {/* Left 2 Columns: Config Modules */}
        <div className="lg:col-span-2 flex flex-col gap-6">
          {/* General Sandbox Parameters */}
          <div className="bg-white rounded-xl border border-slate-200/60 shadow-card p-6">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-5 flex items-center gap-2">
              <Coins className="w-4 h-4 text-gold-600" /> General Sandbox
              Parameters
            </h3>

            <div className="flex flex-col gap-6">
              {/* Seed Capital Allocation */}
              <div className="flex flex-col gap-2">
                <div className="flex justify-between items-center text-xs font-medium">
                  <span className="text-slate-500">
                    Seed Sandbox Cash Allocation
                  </span>
                  <span className="text-slate-800 font-bold font-mono">
                    ${seedCapital.toLocaleString()} USD
                  </span>
                </div>
                <input
                  type="range"
                  min="100000"
                  max="10000000"
                  step="100000"
                  value={seedCapital}
                  onChange={(e) => setSeedCapital(Number(e.target.value))}
                  className="w-full accent-slate-900 h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer"
                />

                <div className="flex justify-between text-[9px] text-slate-400 font-bold uppercase font-mono mt-0.5">
                  <span>$100K Min</span>
                  <span>$10M Max</span>
                </div>
              </div>

              {/* Currency & Consensus Source Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                    Base Currency Display
                  </label>
                  <select
                    value={currency}
                    onChange={(e) => setCurrency(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs bg-slate-50 text-slate-700 focus:outline-none focus:border-slate-350 font-medium"
                  >
                    <option value="USD">USD ($) - United States Dollar</option>
                    <option value="EUR">EUR (€) - Eurozone</option>
                    <option value="GBP">
                      GBP (£) - British Pound Sterling
                    </option>
                    <option value="JPY">JPY (¥) - Japanese Yen</option>
                  </select>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                    Options Skew Pricing Source
                  </label>
                  <select
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs bg-slate-50 text-slate-700 focus:outline-none focus:border-slate-350 font-medium"
                    defaultValue="front-straddle"
                  >
                    <option value="front-straddle">
                      Front-Month straddles (Implied 1-sigma)
                    </option>
                    <option value="historical-skew">
                      Historical 30-day volatility index (VIX overlays)
                    </option>
                    <option value="black-scholes">
                      Standard Black-Scholes classification
                    </option>
                  </select>
                </div>
              </div>
            </div>
          </div>

          {/* AI Cognitive Filters */}
          <div className="bg-white rounded-xl border border-slate-200/60 shadow-card p-6">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-5 flex items-center gap-2">
              <Cpu className="w-4 h-4 text-gold-600" /> AI Cognitive Modeling
              Filters
            </h3>

            <div className="flex flex-col gap-6">
              {/* Models selection */}
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                  Primary Cognitive Neural Model
                </label>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {[
                    {
                      id: "Blackwell Deep Alpha (Medium)",
                      desc: "Optimized speed & volatility skew parameters.",
                    },
                    {
                      id: "PreEarning LSTM",
                      desc: "Recurrent deep learning for filing semantic metrics.",
                    },
                    {
                      id: "Consensus Sentiment",
                      desc: "Crowdsourced hedge-fund sentiment classification.",
                    },
                  ].map((model) => (
                    <button
                      key={model.id}
                      type="button"
                      onClick={() => setAiModel(model.id)}
                      className={`p-3 border rounded-xl text-left transition-all ${
                        aiModel === model.id
                          ? "border-slate-900 bg-slate-50/50 shadow-sm"
                          : "border-slate-200 bg-white hover:bg-slate-50/20"
                      }`}
                    >
                      <div className="text-xs font-bold text-slate-800">
                        {model.id}
                      </div>
                      <div className="text-[10px] text-slate-450 mt-1 leading-relaxed">
                        {model.desc}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Confidence alarm threshold */}
              <div className="flex flex-col gap-2">
                <div className="flex justify-between items-center text-xs font-medium">
                  <span className="text-slate-500">
                    AI Conviction Alert Threshold Bounds
                  </span>
                  <span className="text-gold-700 font-extrabold font-mono">
                    {minConfidence}% Confidence Min
                  </span>
                </div>
                <input
                  type="range"
                  min="50"
                  max="95"
                  step="5"
                  value={minConfidence}
                  onChange={(e) => setMinConfidence(Number(e.target.value))}
                  className="w-full accent-slate-900 h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer"
                />

                <div className="flex justify-between text-[9px] text-slate-400 font-bold uppercase font-mono mt-0.5">
                  <span>50% (High Risk)</span>
                  <span>95% (Maximum Conviction Only)</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right 1 Column: Security / Key details & Save */}
        <div className="flex flex-col gap-6">
          {/* VIP License info */}
          <div className="bg-white rounded-xl border border-slate-200/60 shadow-card p-6 flex flex-col justify-between">
            <div>
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4 flex items-center gap-1.5">
                <Key className="w-4 h-4 text-gold-600" /> License Matrix
              </h3>

              <div className="flex flex-col gap-4">
                <div className="flex flex-col gap-1">
                  <div className="text-[9px] text-slate-400 font-bold uppercase">
                    Active Tier level
                  </div>
                  <div className="text-xs font-black text-slate-900 tracking-wider">
                    VIP SIMULATION ENTERPRISE
                  </div>
                </div>

                <div className="flex flex-col gap-1">
                  <div className="text-[9px] text-slate-400 font-bold uppercase">
                    Seats Provisioned
                  </div>
                  <div className="text-xs font-bold text-slate-700">
                    1 Seat (Simulated Sandbox Profile)
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-[9px] font-bold text-slate-400 uppercase">
                    Cryptographic Key
                  </label>
                  <input
                    type="text"
                    value={licenseKey}
                    onChange={(e) => setLicenseKey(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs font-semibold bg-slate-50 text-slate-750 focus:outline-none focus:border-slate-350 font-mono"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Security & Access Overlays */}
          <div className="bg-white rounded-xl border border-slate-200/60 shadow-card p-6 flex flex-col justify-between">
            <div>
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4 flex items-center gap-1.5">
                <Lock className="w-4 h-4 text-gold-600" /> Security Safeguards
              </h3>

              <div className="flex flex-col gap-4.5 text-xs font-medium">
                {/* MFA Toggle */}
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-slate-700">
                      Force Multi-Factor (MFA)
                    </span>
                    <p className="text-[9px] text-slate-400 mt-0.5">
                      Prompt secure biometric key validations
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setMfa(!mfa)}
                    className={`w-9 h-6.5 rounded-full p-1 transition-colors duration-200 ${
                      mfa ? "bg-slate-900" : "bg-slate-200"
                    }`}
                  >
                    <div
                      className={`w-4.5 h-4.5 bg-white rounded-full transition-transform duration-200 ${
                        mfa ? "translate-x-2.5" : "translate-x-0"
                      }`}
                    ></div>
                  </button>
                </div>

                {/* Session telemetry Logs Toggle */}
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-slate-700">
                      Session Logs Telemetry
                    </span>
                    <p className="text-[9px] text-slate-400 mt-0.5">
                      Stream client interactions to system logs
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSessionLogs(!sessionLogs)}
                    className={`w-9 h-6.5 rounded-full p-1 transition-colors duration-200 ${
                      sessionLogs ? "bg-slate-900" : "bg-slate-200"
                    }`}
                  >
                    <div
                      className={`w-4.5 h-4.5 bg-white rounded-full transition-transform duration-200 ${
                        sessionLogs ? "translate-x-2.5" : "translate-x-0"
                      }`}
                    ></div>
                  </button>
                </div>

                {/* IP Restrictions */}
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-slate-700">IP Tunnel Restrict</span>
                    <p className="text-[9px] text-slate-400 mt-0.5">
                      Block all access outside whitelisted subnets
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setIpRestricted(!ipRestricted)}
                    className={`w-9 h-6.5 rounded-full p-1 transition-colors duration-200 ${
                      ipRestricted ? "bg-slate-900" : "bg-slate-200"
                    }`}
                  >
                    <div
                      className={`w-4.5 h-4.5 bg-white rounded-full transition-transform duration-200 ${
                        ipRestricted ? "translate-x-2.5" : "translate-x-0"
                      }`}
                    ></div>
                  </button>
                </div>
              </div>
            </div>

            {/* Save Button & Diagnostics Alert */}
            <div className="mt-8 flex flex-col gap-2">
              <button
                type="submit"
                className="w-full bg-slate-900 hover:bg-slate-800 text-slate-100 text-xs font-bold py-3 rounded-lg shadow-card hover:shadow-premium transition-all flex items-center justify-center gap-1.5 tracking-wider"
              >
                APPLY PARAMETER SHIFTS
              </button>

              <AnimatePresence>
                {saveSuccess && (
                  <motion.div
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="flex items-center gap-1.5 text-[10px] text-emerald-600 font-bold justify-center mt-2"
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />{" "}
                    Settings updated successfully!
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}
