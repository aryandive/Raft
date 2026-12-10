"use client";

import React from 'react';
import Link from 'next/link';
import { Home, Wind, Shield, BookOpen, Activity, TrendingUp, BrainCircuit, FileText, Settings, AlertTriangle, ChevronRight } from 'lucide-react';
import { useAuthStore } from '@/store/useAuthStore';

export default function MenuPage() {
  const { session } = useAuthStore();
  const userEmail = session?.user?.email || "user@raft.app";
  const userName = userEmail.split("@")[0] || "User";

  const mainItems = [
    { label: "Overview", href: "/dashboard", icon: <Home size={20} />, color: "text-indigo-400", bg: "bg-indigo-500/10" },
    { label: "Grounding", href: "/dashboard/grounding", icon: <Wind size={20} />, color: "text-sky-400", bg: "bg-sky-500/10" },
    { label: "The Vault", href: "/dashboard/vault", icon: <Shield size={20} />, color: "text-emerald-400", bg: "bg-emerald-500/10" },
    { label: "Curriculum", href: "/dashboard/curriculum", icon: <BookOpen size={20} />, color: "text-amber-400", bg: "bg-amber-500/10" },
  ];

  const analyticsItems = [
    { label: "Telemetry", href: "/dashboard/telemetry", icon: <Activity size={20} />, color: "text-blue-400", bg: "bg-blue-500/10" },
    { label: "Growth Matrix", href: "/dashboard/growth-matrix", icon: <TrendingUp size={20} />, color: "text-emerald-400", bg: "bg-emerald-500/10" },
    { label: "Patterns", href: "/dashboard/patterns", icon: <BrainCircuit size={20} />, color: "text-purple-400", bg: "bg-purple-500/10" },
    { label: "Reports", href: "/dashboard/report", icon: <FileText size={20} />, color: "text-slate-400", bg: "bg-slate-500/10" },
  ];

  return (
    <div className="flex-1 overflow-y-auto pb-24 h-screen p-6 md:hidden">
      {/* Profile Header */}
      <div className="flex items-center gap-4 mb-8 bg-slate-900/40 p-4 rounded-3xl border border-slate-800/60">
        <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center text-white font-bold text-lg shadow-lg shrink-0">
          {userName.charAt(0).toUpperCase()}
        </div>
        <div className="flex flex-col min-w-0 flex-1">
          <span className="text-base font-semibold text-white truncate capitalize">{userName}</span>
          <span className="text-xs text-slate-500 truncate">{userEmail}</span>
        </div>
        <Link href="/dashboard/settings" className="p-3 bg-slate-800/50 hover:bg-slate-700/50 rounded-2xl text-slate-400 transition-colors">
           <Settings size={20} />
        </Link>
      </div>

      <div className="space-y-6">
        <div>
          <h2 className="text-xs font-semibold uppercase tracking-widest text-slate-500 mb-3 px-2">Main Menu</h2>
          <div className="grid grid-cols-2 gap-3">
            {mainItems.map(item => (
              <Link key={item.href} href={item.href} className="bg-slate-900/40 border border-slate-800/60 p-4 rounded-3xl flex flex-col items-center justify-center gap-3 hover:bg-slate-800 transition-all shadow-sm">
                <div className={`p-3 rounded-2xl ${item.bg} ${item.color}`}>
                  {item.icon}
                </div>
                <span className="text-sm font-medium text-slate-300">{item.label}</span>
              </Link>
            ))}
          </div>
        </div>

        <div>
          <h2 className="text-xs font-semibold uppercase tracking-widest text-slate-500 mb-3 px-2">Analytics</h2>
          <div className="space-y-2">
            {analyticsItems.map(item => (
              <Link key={item.href} href={item.href} className="flex items-center justify-between p-4 bg-slate-900/40 border border-slate-800/60 rounded-2xl hover:bg-slate-800 transition-all">
                 <div className="flex items-center gap-4">
                   <div className={`p-2.5 rounded-xl ${item.bg} ${item.color}`}>
                     {item.icon}
                   </div>
                   <span className="text-sm font-medium text-slate-300">{item.label}</span>
                 </div>
                 <ChevronRight size={18} className="text-slate-600" />
              </Link>
            ))}
          </div>
        </div>

        {/* SOS Action */}
        <div className="pt-4">
          <Link href="/dashboard/grounding" className="flex items-center justify-between p-5 bg-rose-500/10 border border-rose-500/20 rounded-3xl hover:bg-rose-500/20 transition-all group">
             <div className="flex items-center gap-4">
               <div className="p-2.5 rounded-xl bg-rose-500/20 text-rose-400">
                 <AlertTriangle size={24} className="group-hover:animate-pulse" />
               </div>
               <div className="flex flex-col">
                 <span className="text-base font-semibold text-rose-400">SOS Override</span>
                 <span className="text-xs text-rose-500/80">Immediate grounding sequence</span>
               </div>
             </div>
             <ChevronRight size={20} className="text-rose-500/50" />
          </Link>
        </div>
      </div>
    </div>
  );
}
