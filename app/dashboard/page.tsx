"use client";

import React, { useEffect, useState } from 'react';
import { useAuthStore } from '@/store/useAuthStore';
import { MoodMatrix } from '@/components/dashboard/MoodMatrix';
import { GrowthMatrix } from '@/components/dashboard/GrowthMatrix';
import { WeeklyReport } from '@/components/dashboard/WeeklyReport';
import { Bell, Search, BrainCircuit, Activity, CalendarDays, Zap, TrendingUp, FileText } from 'lucide-react';
import Link from 'next/link';

export default function DashboardPage() {
  const { session } = useAuthStore();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="flex-1 h-screen flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-8 h-8 rounded-full border-2 border-indigo-500/30 border-t-indigo-500 animate-spin"></div>
          <p className="text-sm text-slate-500 font-medium">Loading Dashboard...</p>
        </div>
      </div>
    );
  }

  const userEmail = session?.user?.email || 'user@raft.app';
  const userName = userEmail.split('@')[0] || 'User';

  const currentDate = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  });

  return (
    <div className="flex-1 overflow-y-auto pb-24 md:pb-8 h-screen scrollbar-hide">
      {/* Top Header */}
      <header className="sticky top-0 z-40 bg-[#0b1120]/80 backdrop-blur-xl border-b border-slate-800/60 px-6 md:px-10 py-5 flex items-center justify-between">
        <div>
          <h1 className="text-xl md:text-2xl font-bold text-white capitalize tracking-tight">Welcome back, {userName}</h1>
          <p className="text-sm text-slate-400 mt-1">{currentDate}</p>
        </div>
        
        <div className="hidden md:flex items-center gap-5">
          <div className="relative group">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-indigo-400 transition-colors" size={16} />
            <input 
              type="text" 
              placeholder="Search vault..." 
              className="bg-slate-900/50 border border-slate-700/50 rounded-full pl-10 pr-4 py-2.5 text-sm text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500/50 w-72 placeholder:text-slate-500 transition-all shadow-inner"
            />
          </div>
          <button className="relative p-2.5 rounded-full bg-slate-900/50 border border-slate-700/50 text-slate-400 hover:text-slate-200 hover:bg-slate-800 transition-all shadow-sm">
            <Bell size={18} />
            <span className="absolute top-2 right-2 w-2 h-2 bg-rose-500 rounded-full border-2 border-slate-900"></span>
          </button>
        </div>
      </header>

      <div className="p-6 md:p-10 max-w-7xl mx-auto space-y-8">
        
        {/* Quick Stats / Highlights */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Stat Card 1 */}
          <div className="bg-slate-900/40 border border-slate-800/60 p-6 rounded-3xl flex flex-col gap-4 relative overflow-hidden group hover:border-orange-500/30 transition-colors shadow-lg">
            <div className="absolute -right-6 -top-6 w-32 h-32 bg-orange-500/10 rounded-full blur-2xl group-hover:bg-orange-500/20 transition-colors"></div>
            <div className="flex items-center justify-between relative z-10">
              <span className="text-slate-400 text-sm font-medium">Daily Streak</span>
              <div className="w-10 h-10 rounded-xl bg-orange-500/10 flex items-center justify-center text-orange-400 border border-orange-500/20 shadow-[0_0_15px_rgba(249,115,22,0.15)]">
                <Zap size={18} />
              </div>
            </div>
            <div className="relative z-10">
              <span className="text-3xl font-bold text-white tracking-tight">4 Days</span>
              <p className="text-xs text-emerald-400 mt-2 flex items-center gap-1 font-medium bg-emerald-400/10 w-fit px-2 py-1 rounded-md">
                +1 from last week
              </p>
            </div>
          </div>

          {/* Stat Card 2 */}
          <div className="bg-slate-900/40 border border-slate-800/60 p-6 rounded-3xl flex flex-col gap-4 relative overflow-hidden group hover:border-emerald-500/30 transition-colors shadow-lg">
            <div className="absolute -right-6 -top-6 w-32 h-32 bg-emerald-500/10 rounded-full blur-2xl group-hover:bg-emerald-500/20 transition-colors"></div>
            <div className="flex items-center justify-between relative z-10">
              <span className="text-slate-400 text-sm font-medium">Vault Entries</span>
              <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-400 border border-emerald-500/20 shadow-[0_0_15px_rgba(16,185,129,0.15)]">
                <CalendarDays size={18} />
              </div>
            </div>
            <div className="relative z-10">
              <span className="text-3xl font-bold text-white tracking-tight">24</span>
              <p className="text-xs text-slate-500 mt-2 font-medium bg-slate-800/50 w-fit px-2 py-1 rounded-md">
                Securely encrypted
              </p>
            </div>
          </div>

          {/* Stat Card 3 (AI Pattern) */}
          <div className="bg-slate-900/40 border border-slate-800/60 p-6 rounded-3xl flex flex-col gap-4 relative overflow-hidden group hover:border-purple-500/30 transition-colors shadow-lg lg:col-span-2">
            <div className="absolute -right-8 -top-8 w-40 h-40 bg-purple-500/10 rounded-full blur-3xl group-hover:bg-purple-500/20 transition-colors"></div>
            <div className="absolute -left-8 -bottom-8 w-40 h-40 bg-indigo-500/10 rounded-full blur-3xl group-hover:bg-indigo-500/20 transition-colors"></div>
            
            <div className="flex items-center justify-between relative z-10">
              <span className="text-purple-300/80 text-sm font-semibold uppercase tracking-wider flex items-center gap-2">
                <BrainCircuit size={16} className="text-purple-400" />
                Pattern Recognition AI
              </span>
              <span className="px-2.5 py-1 bg-purple-500/20 border border-purple-500/30 text-purple-300 text-[10px] rounded-full font-bold tracking-widest uppercase animate-pulse">
                Active
              </span>
            </div>
            <div className="flex-1 flex flex-col justify-end relative z-10 mt-2">
              <span className="text-xl font-semibold text-white">Elevated cognitive load detected</span>
              <p className="text-sm text-slate-400 mt-2 leading-relaxed max-w-lg">
                Your recent telemetry suggests increased stress in the evening. Recommended action: 5-minute Grounding session to reset autonomic nervous system.
              </p>
            </div>
          </div>
        </div>

        {/* Matrices Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-slate-900/40 border border-slate-800/60 rounded-3xl p-2 shadow-xl hover:border-slate-700/50 transition-colors group">
            <div className="px-6 pt-5 pb-3 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-white flex items-center gap-2">
                <Activity size={20} className="text-indigo-400 group-hover:scale-110 transition-transform" />
                Mood Matrix
              </h2>
              <Link href="/dashboard/telemetry" className="text-xs text-indigo-400 hover:text-indigo-300 font-semibold bg-indigo-500/10 hover:bg-indigo-500/20 px-3 py-1.5 rounded-lg transition-all">View Details</Link>
            </div>
            <div className="p-4 rounded-2xl overflow-hidden">
              <MoodMatrix />
            </div>
          </div>
          
          <div className="bg-slate-900/40 border border-slate-800/60 rounded-3xl p-2 shadow-xl hover:border-slate-700/50 transition-colors group">
            <div className="px-6 pt-5 pb-3 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-white flex items-center gap-2">
                <TrendingUp size={20} className="text-emerald-400 group-hover:scale-110 transition-transform" />
                Growth Matrix
              </h2>
              <Link href="/dashboard/growth-matrix" className="text-xs text-emerald-400 hover:text-emerald-300 font-semibold bg-emerald-500/10 hover:bg-emerald-500/20 px-3 py-1.5 rounded-lg transition-all">View Details</Link>
            </div>
            <div className="p-4 rounded-2xl overflow-hidden">
              <GrowthMatrix />
            </div>
          </div>
        </div>

        {/* Weekly Report */}
        <div className="bg-slate-900/40 border border-slate-800/60 rounded-3xl p-2 shadow-xl hover:border-slate-700/50 transition-colors">
          <div className="px-6 pt-5 pb-3 flex items-center justify-between">
            <h2 className="text-lg font-semibold text-white flex items-center gap-2">
              <FileText size={20} className="text-blue-400" />
              Weekly Synthesis
            </h2>
          </div>
          <div className="p-4 rounded-2xl overflow-hidden">
            <WeeklyReport />
          </div>
        </div>
        
      </div>
    </div>
  );
}
