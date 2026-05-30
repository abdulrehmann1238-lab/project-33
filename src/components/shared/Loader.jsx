"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShieldCheck, Cpu, Terminal, Compass } from "lucide-react";

export default function Loader({ onComplete }) {
  const [phase, setPhase] = useState(1);
  const [telemetry, setTelemetry] = useState([]);
  const [confidence, setConfidence] = useState(0);

  // Sequence timings
  useEffect(() => {
    const timer1 = setTimeout(() => setPhase(2), 600);
    const timer2 = setTimeout(() => setPhase(3), 1100);
    const timer3 = setTimeout(() => setPhase(4), 1600);
    const timer4 = setTimeout(() => setPhase(5), 2200);
    const timer5 = setTimeout(() => setPhase(6), 2800);
    const timer6 = setTimeout(() => {
      onComplete();
    }, 3500);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
      clearTimeout(timer4);
      clearTimeout(timer5);
      clearTimeout(timer6);
    };
  }, [onComplete]);

  // Telemetry stream logs
  useEffect(() => {
    if (phase >= 2) {
      const logs = [
        "INITIALIZING TELEMETRY STREAMS...",
        "CONNECTING SEC EDGAR DB ROUTERS...",
        "PULLING 10-K / 10-Q SEMANTIC NODES...",
        "SCANNING AAPL SENTIMENT GRADIENTS...",
        "COMPUTING BLACKWELL ORDERS SKEW...",
        "COMPILING VOLATILITY EXPECTED SHIFTS...",
        "SYNCHRONIZING PORTFOLIO LIQUIDITY...",
        "YIELDING PREDICTION SIGNALS FOR J-Q6...",
      ];

      const interval = setInterval(() => {
        setTelemetry((prev) => {
          if (prev.length >= 6) {
            return [
              ...prev.slice(1),
              logs[Math.floor(Math.random() * logs.length)],
            ];
          }
          return [...prev, logs[prev.length]];
        });
      }, 250);

      return () => clearInterval(interval);
    }
  }, [phase]);

  // Confidence counter animation
  useEffect(() => {
    if (phase >= 4) {
      const interval = setInterval(() => {
        setConfidence((prev) => {
          if (prev >= 98.4) {
            clearInterval(interval);
            return 98.4;
          }
          return Math.min(
            98.4,
            Number((prev + Math.random() * 8 + 3).toFixed(1)),
          );
        });
      }, 50);
      return () => clearInterval(interval);
    }
  }, [phase]);

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-navy-950 text-slate-100 font-mono select-none overflow-hidden">
      {/* Background visual texture */}
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#CBD5E1_1px,transparent_1px)] [background-size:16px_16px]"></div>
      <div className="absolute inset-0 w-full h-full bg-gradient-to-b from-transparent via-navy-900/40 to-navy-950"></div>

      {/* Telemetry stream running very fast on top and bottom */}
      <div className="absolute top-0 left-0 right-0 h-10 border-b border-navy-800/60 bg-navy-950/80 flex items-center overflow-hidden whitespace-nowrap text-[10px] text-slate-500 tracking-wider">
        <div className="animate-marquee inline-flex gap-8 px-4">
          <span>
            AAPL +1.02% (2.84T) // NVDA +2.42% (2.37T) // MSFT -0.56% (3.09T) //
            AMZN +0.48% (1.85T) // TSLA -2.92% (571.2B) // META -1.75% (1.21T)
            // GOOGL +0.67% (2.14T)
          </span>
          <span>
            AAPL +1.02% (2.84T) // NVDA +2.42% (2.37T) // MSFT -0.56% (3.09T) //
            AMZN +0.48% (1.85T) // TSLA -2.92% (571.2B) // META -1.75% (1.21T)
            // GOOGL +0.67% (2.14T)
          </span>
        </div>
      </div>

      <div className="w-full max-w-xl px-8 flex flex-col items-center relative">
        {/* Phase 1: Minimalist Monogram Logo */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="relative mb-12"
        >
          <div className="relative w-20 h-20 rounded-full border border-gold-500/30 flex items-center justify-center bg-navy-900/60 shadow-premium">
            {/* Pulsing Outer Ring */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 15, ease: "linear" }}
              className="absolute inset-[-4px] rounded-full border-t-2 border-gold-500/50 border-r-2 border-transparent"
            ></motion.div>
            <Compass className="w-9 h-9 text-gold-500" strokeWidth={1.5} />
          </div>
          <motion.div
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="absolute left-1/2 translate-x-[-50%] mt-3 font-semibold text-xs tracking-[0.4em] text-gold-500 text-center"
          >
            PREEARNING
          </motion.div>
        </motion.div>

        {/* Console logging */}
        <div className="w-full h-36 border border-navy-800/60 rounded bg-navy-900/30 backdrop-blur-md p-4 overflow-hidden relative flex flex-col justify-end text-[11px] leading-relaxed text-slate-400">
          <div className="absolute top-0 right-0 p-2 text-[9px] text-navy-700 font-bold flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-gold-500 animate-pulse"></span>{" "}
            SEC_FEED_LIVE
          </div>

          <div className="flex flex-col gap-1 items-start text-left overflow-y-hidden">
            {telemetry.map((log, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                className="flex items-center gap-2"
              >
                <Terminal className="w-3.5 h-3.5 text-gold-500 shrink-0" />
                <span
                  className={
                    log.includes("INITIALIZING")
                      ? "text-gold-500 font-semibold"
                      : ""
                  }
                >
                  {log}
                </span>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Phase 4: Confidence Score and Progress Bar */}
        <AnimatePresence>
          {phase >= 4 && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="w-full mt-8 flex flex-col items-center"
            >
              <div className="w-full flex justify-between items-end mb-2 text-xs tracking-wider">
                <span className="text-slate-500 flex items-center gap-1.5 font-sans">
                  <Cpu className="w-3.5 h-3.5 text-gold-500 shrink-0" />{" "}
                  COGNITIVE ENGINE SKEW
                </span>
                <span className="text-gold-500 font-bold font-sans text-sm">
                  {confidence}% CONFIDENCE
                </span>
              </div>
              <div className="w-full h-1.5 bg-navy-900 rounded-full overflow-hidden border border-navy-800/50">
                <motion.div
                  initial={{ width: "0%" }}
                  animate={{ width: `${confidence}%` }}
                  transition={{ ease: "easeOut", duration: 0.8 }}
                  className="h-full bg-gradient-to-r from-gold-700 to-gold-500"
                ></motion.div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Phase 5: Stock Prediction Engine Ready */}
        <AnimatePresence>
          {phase >= 5 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="mt-6 flex items-center gap-2 text-[10px] text-emerald-500 tracking-widest font-semibold"
            >
              <ShieldCheck className="w-4 h-4 text-emerald-500 shrink-0 animate-pulse" />{" "}
              PREDICTION SYSTEM SECURED & ACTIVE
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Telemetry stream running very fast on bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-10 border-t border-navy-800/60 bg-navy-950/80 flex items-center overflow-hidden whitespace-nowrap text-[10px] text-slate-500 tracking-wider">
        <div
          className="animate-marquee inline-flex gap-8 px-4"
          style={{ animationDirection: "reverse" }}
        >
          <span>
            SYSTEM // OK // TELEMETRY: 60FPS // ENGINE_PORT_STABLE_443 //
            SSL_SECURED_ACTIVE // DATASET: V8.4.2 // COMPILING REPORT CACHE...
          </span>
          <span>
            SYSTEM // OK // TELEMETRY: 60FPS // ENGINE_PORT_STABLE_443 //
            SSL_SECURED_ACTIVE // DATASET: V8.4.2 // COMPILING REPORT CACHE...
          </span>
        </div>
      </div>
    </div>
  );
}
