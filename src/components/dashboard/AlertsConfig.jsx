"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Bell,
  Mail,
  Compass,
  MessageSquare,
  Terminal,
  Play,
  CheckCircle2,
} from "lucide-react";

export default function AlertsConfig({ onTriggerGlobalAlert }) {
  const [emailActive, setEmailActive] = useState(true);
  const [telegramActive, setTelegramActive] = useState(true);
  const [discordActive, setDiscordActive] = useState(false);
  const [webActive, setWebActive] = useState(true);
  const [discordUrl, setDiscordUrl] = useState("");
  const [showTestSuccess, setShowTestSuccess] = useState(false);

  const handleTestTrigger = () => {
    onTriggerGlobalAlert(
      "[AI ALERT - HIGH CONVICTION]: NVDA Blackwell orders surpass threshold bounds! Projected beat probability spikes to 97.8%!",
    );
    setShowTestSuccess(true);
    setTimeout(() => {
      setShowTestSuccess(false);
    }, 3000);
  };

  return (
    <div className="flex flex-col gap-6 font-sans">
      {/* Header */}
      <div>
        <h1 className="text-xl font-bold text-slate-900 tracking-tight">
          AI Notification Routing Hub
        </h1>
        <p className="text-xs text-slate-500 mt-1">
          Configure automated real-time notification streams to personal
          channels and institutional chat endpoints.
        </p>
      </div>

      {/* Grid of Alert Channel cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Left Column: Notification Channels */}
        <div className="bg-white rounded-xl border border-slate-200/60 shadow-card p-6 flex flex-col justify-between">
          <div>
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-5">
              Communication Nodes
            </h3>

            <div className="flex flex-col gap-5">
              {/* Email Alerts */}
              <div className="flex items-center justify-between p-3.5 border border-slate-100 rounded-lg hover:border-slate-200 transition-all">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-slate-50 flex items-center justify-center text-slate-500">
                    <Mail className="w-4.5 h-4.5" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-slate-800">
                      Email Dispatcher
                    </div>
                    <div className="text-[10px] text-slate-400 mt-0.5">
                      john.doe@preearning.ai
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => setEmailActive(!emailActive)}
                  className={`w-10 h-6.5 rounded-full p-1 transition-colors duration-200 ${
                    emailActive ? "bg-slate-900" : "bg-slate-200"
                  }`}
                >
                  <div
                    className={`w-4.5 h-4.5 bg-white rounded-full transition-transform duration-200 ${
                      emailActive ? "translate-x-3.5" : "translate-x-0"
                    }`}
                  ></div>
                </button>
              </div>

              {/* Telegram bot */}
              <div className="flex items-center justify-between p-3.5 border border-slate-100 rounded-lg hover:border-slate-200 transition-all">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-slate-50 flex items-center justify-center text-slate-500">
                    <MessageSquare className="w-4.5 h-4.5 text-sky-600" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-slate-800">
                      Telegram Bot Integration
                    </div>
                    <div className="text-[10px] text-slate-400 mt-0.5">
                      Connected: @PreEarningSecuritiesBot
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => setTelegramActive(!telegramActive)}
                  className={`w-10 h-6.5 rounded-full p-1 transition-colors duration-200 ${
                    telegramActive ? "bg-slate-900" : "bg-slate-200"
                  }`}
                >
                  <div
                    className={`w-4.5 h-4.5 bg-white rounded-full transition-transform duration-200 ${
                      telegramActive ? "translate-x-3.5" : "translate-x-0"
                    }`}
                  ></div>
                </button>
              </div>

              {/* Discord webhook */}
              <div className="flex flex-col gap-3 p-3.5 border border-slate-100 rounded-lg hover:border-slate-200 transition-all">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-slate-50 flex items-center justify-center text-slate-500">
                      <Compass className="w-4.5 h-4.5 text-indigo-500" />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-slate-800">
                        Discord Webhook Channel
                      </div>
                      <div className="text-[10px] text-slate-400 mt-0.5">
                        Push JSON streams directly to chat servers
                      </div>
                    </div>
                  </div>
                  <button
                    onClick={() => setDiscordActive(!discordActive)}
                    className={`w-10 h-6.5 rounded-full p-1 transition-colors duration-200 ${
                      discordActive ? "bg-slate-900" : "bg-slate-200"
                    }`}
                  >
                    <div
                      className={`w-4.5 h-4.5 bg-white rounded-full transition-transform duration-200 ${
                        discordActive ? "translate-x-3.5" : "translate-x-0"
                      }`}
                    ></div>
                  </button>
                </div>

                {discordActive && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    className="pt-2"
                  >
                    <input
                      type="text"
                      placeholder="Enter Discord Webhook URL (e.g. https://discord.com/api/webhooks/...)"
                      value={discordUrl}
                      onChange={(e) => setDiscordUrl(e.target.value)}
                      className="w-full px-3 py-1.5 border border-slate-200 rounded text-[11px] bg-slate-50 text-slate-700 focus:outline-none focus:border-slate-400"
                    />
                  </motion.div>
                )}
              </div>

              {/* Web Browser Alerts */}
              <div className="flex items-center justify-between p-3.5 border border-slate-100 rounded-lg hover:border-slate-200 transition-all">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-slate-50 flex items-center justify-center text-slate-500">
                    <Bell className="w-4.5 h-4.5" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-slate-800">
                      Local Browser Push
                    </div>
                    <div className="text-[10px] text-slate-400 mt-0.5">
                      Desktop banner overlays (recommended)
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => setWebActive(!webActive)}
                  className={`w-10 h-6.5 rounded-full p-1 transition-colors duration-200 ${
                    webActive ? "bg-slate-900" : "bg-slate-200"
                  }`}
                >
                  <div
                    className={`w-4.5 h-4.5 bg-white rounded-full transition-transform duration-200 ${
                      webActive ? "translate-x-3.5" : "translate-x-0"
                    }`}
                  ></div>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Simulated Live Alert Test trigger */}
        <div className="bg-white rounded-xl border border-slate-200/60 shadow-card p-6 flex flex-col justify-between">
          <div>
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">
              Notification Dispatch Diagnostics
            </h3>
            <p className="text-xs text-slate-500 leading-relaxed mb-6 font-medium">
              We have integrated a simulated diagnostics triggers block. Click
              the button below to force-fire a critical **PreEarning
              High-Conviction Intelligence Signal Alert**.
            </p>

            <div className="bg-slate-50 p-4 border border-slate-100 rounded-lg text-[11px] leading-relaxed text-slate-600 flex flex-col gap-2 font-mono">
              <div className="flex items-center gap-1.5 text-gold-600 font-bold font-sans">
                <Terminal className="w-4 h-4 shrink-0" /> DIAGNOSTICS SCRIPT
                OUTPUT
              </div>
              <div>[SYSTEM]: Routing pipeline tests enabled.</div>
              <div>
                [CHANNELS]: Mail (Active), Bot (Active), Local Browser (Active).
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-col gap-3">
            <button
              onClick={handleTestTrigger}
              className="flex items-center justify-center gap-2 bg-slate-900 hover:bg-slate-800 text-slate-100 text-xs font-bold py-3 rounded-lg shadow-card transition-colors tracking-wider"
            >
              <Play className="w-4.5 h-4.5 text-gold-500 fill-gold-500 animate-pulse" />{" "}
              SIMULATE LIVE ALERT TRIGGER
            </button>

            <AnimatePresence>
              {showTestSuccess && (
                <motion.div
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="flex items-center gap-2 text-[10px] text-emerald-600 font-semibold justify-center font-sans mt-1.5"
                >
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />{" "}
                  Alert successfully routed to active ports!
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
