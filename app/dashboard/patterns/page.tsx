"use client";

import React from 'react';
import { BrainCircuit } from 'lucide-react';

export default function PatternsPage() {
  return (
    <div className="flex-1 overflow-y-auto pb-24 md:pb-8 h-screen scrollbar-hide flex items-center justify-center p-6 text-slate-300">
      <div className="bg-slate-900/40 border border-slate-800/60 p-10 rounded-3xl flex flex-col items-center max-w-lg text-center shadow-lg group">
        <div className="w-20 h-20 rounded-2xl bg-purple-500/10 flex items-center justify-center text-purple-400 mb-6 group-hover:scale-110 transition-transform shadow-[0_0_20px_rgba(168,85,247,0.15)] relative">
           <div className="absolute inset-0 bg-purple-500/20 blur-xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></div>
           <BrainCircuit size={40} className="relative z-10" />
        </div>
        <h1 className="text-3xl font-bold text-white mb-4 tracking-tight">Pattern Recognition</h1>
        <p className="text-slate-400 text-base leading-relaxed mb-8">
          Advanced analytics and behavioral pattern recognition are currently under development. Our models are continually being trained on anonymized, encrypted on-device data to provide deep insights into your mental well-being.
        </p>
        <button className="px-8 py-3 bg-purple-500/10 hover:bg-purple-500/20 text-purple-400 font-medium rounded-xl transition-all border border-purple-500/20 hover:border-purple-500/40 shadow-sm">
          Notify When Available
        </button>
      </div>
    </div>
  );
}
