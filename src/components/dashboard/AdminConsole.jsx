"use client";

import React from "react";
import {
  Terminal,
  BarChart2,
  Users,
  HardDrive,
  DollarSign,
  Activity,
} from "lucide-react";

const auditLogs = [
  {
    timestamp: "23:14:02",
    node: "SEC-US-1",
    action: "Parsed 10-Q report filings for AMZN successfully.",
    status: "SUCCESS",
  },
  {
    timestamp: "23:12:45",
    node: "NET-SG-3",
    action: "Wafer booking records synchronized with TSMC foundries.",
    status: "SUCCESS",
  },
  {
    timestamp: "23:08:19",
    node: "SEC-EU-2",
    action: "Re-indexed Digital Markets Act compliance directives impact AAPL.",
    status: "WARNING",
  },
  {
    timestamp: "23:02:11",
    node: "CORE-US-1",
    action: "Volatility Straddle Premium pricing algorithm recalculated.",
    status: "SUCCESS",
  },
];

const registeredUsers = [
  {
    email: "portfolio.manager@blackrock.com",
    tier: "Elite Client",
    signup: "24 mins ago",
  },
  {
    email: "analyst@fidelityinvestments.com",
    tier: "Pro Client",
    signup: "1 hour ago",
  },
  {
    email: "risk.officer@goldmansachs.com",
    tier: "Elite Client",
    signup: "2 hours ago",
  },
  {
    email: "trader77@familyoffice.sg",
    tier: "Pro Client",
    signup: "4 hours ago",
  },
];

export default function AdminConsole() {
  return (
    <div className="flex flex-col gap-6 font-sans">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-xl font-bold text-slate-900 tracking-tight">
            Securities Telemetry & Admin Console
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Real-time status monitoring, API request logs, audit trails, and
            platform subscription telemetry.
          </p>
        </div>
        <div className="flex items-center gap-2 text-xs bg-emerald-50 text-emerald-600 px-3.5 py-1.5 rounded-full font-bold border border-emerald-100 shadow-sm">
          <Activity className="w-4 h-4 shrink-0 animate-pulse" /> NETWORK
          STATUS: OPTIMAL
        </div>
      </div>

      {/* Grid of operational metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        {/* MRR */}
        <div className="bg-white p-5 rounded-xl border border-slate-200/60 shadow-card flex flex-col justify-between">
          <div className="flex justify-between items-start">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
              Platform MRR
            </span>
            <DollarSign className="w-4.5 h-4.5 text-slate-400" />
          </div>
          <div className="mt-3">
            <div className="text-2xl font-black text-slate-900 tracking-tight">
              $842,500.00
            </div>
            <div className="text-[9px] text-slate-400 mt-1">
              Growth: +18.4% MoM
            </div>
          </div>
        </div>

        {/* Total Traders */}
        <div className="bg-white p-5 rounded-xl border border-slate-200/60 shadow-card flex flex-col justify-between">
          <div className="flex justify-between items-start">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
              Active Traders
            </span>
            <Users className="w-4.5 h-4.5 text-slate-400" />
          </div>
          <div className="mt-3">
            <div className="text-2xl font-black text-slate-900 tracking-tight">
              12,450
            </div>
            <div className="text-[9px] text-slate-400 mt-1">
              Retention Win Ratio: 98.2%
            </div>
          </div>
        </div>

        {/* Compute Load */}
        <div className="bg-white p-5 rounded-xl border border-slate-200/60 shadow-card flex flex-col justify-between">
          <div className="flex justify-between items-start">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
              Cognitive Server Load
            </span>
            <HardDrive className="w-4.5 h-4.5 text-slate-400" />
          </div>
          <div className="mt-3">
            <div className="text-2xl font-black text-slate-900 tracking-tight">
              14.8% Avg
            </div>
            <div className="text-[9px] text-slate-400 mt-1">
              Nodes: 12 Active clusters
            </div>
          </div>
        </div>

        {/* Telemetry frame rate */}
        <div className="bg-white p-5 rounded-xl border border-slate-200/60 shadow-card flex flex-col justify-between">
          <div className="flex justify-between items-start">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
              Telemetry Bandwidth
            </span>
            <BarChart2 className="w-4.5 h-4.5 text-slate-400" />
          </div>
          <div className="mt-3">
            <div className="text-2xl font-black text-slate-900 tracking-tight">
              60 FPS Locked
            </div>
            <div className="text-[9px] text-slate-400 mt-1">
              Latency: 2.4 ms avg
            </div>
          </div>
        </div>
      </div>

      {/* Main Grid: Server Nodes and Audit logs */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Columns: Audit log stream */}
        <div className="lg:col-span-2 flex flex-col gap-6">
          {/* Diagnostic logs */}
          <div className="bg-white rounded-xl border border-slate-200/60 shadow-card overflow-hidden">
            <div className="px-5 py-4 border-b border-slate-200/60 bg-slate-50/50 flex items-center gap-2">
              <Terminal className="w-4.5 h-4.5 text-slate-400 animate-pulse" />
              <span className="text-sm font-semibold text-slate-800">
                Operational Audit Logs
              </span>
            </div>

            <div className="divide-y divide-slate-100 font-mono text-[10.5px]">
              {auditLogs.map((log, index) => (
                <div
                  key={index}
                  className="p-4 flex flex-col md:flex-row md:items-center justify-between gap-3 hover:bg-slate-50/40 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-slate-400 font-semibold">
                      {log.timestamp}
                    </span>
                    <span className="text-gold-700 bg-gold-400/10 px-1.5 py-0.5 rounded font-bold">
                      {log.node}
                    </span>
                    <span className="text-slate-600 font-sans font-medium">
                      {log.action}
                    </span>
                  </div>
                  <span
                    className={`text-[9px] font-black px-2 py-0.5 rounded shrink-0 self-start md:self-auto ${
                      log.status === "SUCCESS"
                        ? "bg-emerald-50 text-emerald-600"
                        : "bg-amber-50 text-amber-600"
                    }`}
                  >
                    {log.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right 1 Column: Active user registrations */}
        <div className="bg-white rounded-xl border border-slate-200/60 shadow-card overflow-hidden">
          <div className="px-5 py-4 border-b border-slate-200/60 bg-slate-50/50">
            <span className="text-sm font-semibold text-slate-800">
              Recent Institutional Registrations
            </span>
          </div>

          <div className="divide-y divide-slate-100 text-xs">
            {registeredUsers.map((usr, index) => (
              <div
                key={index}
                className="p-4 flex justify-between items-center hover:bg-slate-50/40 transition-colors"
              >
                <div className="min-w-0">
                  <div className="font-bold text-slate-900 truncate">
                    {usr.email}
                  </div>
                  <div className="text-[9px] text-slate-450 mt-1 uppercase font-semibold tracking-wider font-sans">
                    {usr.tier}
                  </div>
                </div>
                <span className="text-[10px] text-slate-450 font-mono shrink-0 ml-3">
                  {usr.signup}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
