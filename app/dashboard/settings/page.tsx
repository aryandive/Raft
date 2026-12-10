"use client";

import React from 'react';
import { Settings, Shield, User, Bell, Key, LogOut } from 'lucide-react';
import { useAuthStore } from '@/store/useAuthStore';
import { createClient } from '@/utils/supabase/client';
import { useRouter } from 'next/navigation';

export default function SettingsPage() {
  const { session } = useAuthStore();
  const router = useRouter();
  
  const userEmail = session?.user?.email || "user@raft.app";
  const userName = userEmail.split("@")[0] || "User";

  const handleSignOut = async () => {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/");
  };

  return (
    <div className="flex-1 overflow-y-auto pb-24 md:pb-8 h-screen scrollbar-hide p-6 md:p-10 max-w-4xl mx-auto space-y-8">
      <header className="mb-8">
        <h1 className="text-2xl md:text-3xl font-bold text-white tracking-tight">Settings</h1>
        <p className="text-sm md:text-base text-slate-400 mt-2">Manage your account preferences, notifications, and vault security.</p>
      </header>
      
      <div className="space-y-6">
        {/* Profile Settings */}
        <div className="bg-slate-900/40 border border-slate-800/60 p-6 md:p-8 rounded-3xl shadow-lg flex flex-col md:flex-row items-start gap-6">
          <div className="p-4 bg-indigo-500/10 text-indigo-400 rounded-2xl shrink-0">
            <User size={24} />
          </div>
          <div className="flex-1">
            <h2 className="text-xl font-semibold text-white mb-2">Profile Information</h2>
            <p className="text-sm text-slate-400 mb-6 max-w-lg">Update your display name and personal information associated with your account.</p>
            
            <div className="space-y-4 max-w-md">
              <div>
                <label className="block text-xs font-medium text-slate-500 uppercase tracking-wider mb-2">Email Address</label>
                <input type="text" disabled value={userEmail} className="w-full bg-slate-900/50 border border-slate-700/50 rounded-xl px-4 py-3 text-sm text-slate-400 cursor-not-allowed" />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-500 uppercase tracking-wider mb-2">Display Name</label>
                <input type="text" defaultValue={userName} className="w-full bg-slate-900/50 border border-slate-700/50 rounded-xl px-4 py-3 text-sm text-slate-200 focus:outline-none focus:border-indigo-500/50 transition-colors" />
              </div>
              <button className="px-6 py-2.5 bg-indigo-500/10 hover:bg-indigo-500/20 text-indigo-400 text-sm font-medium rounded-xl transition-colors border border-indigo-500/20 mt-2">Save Changes</button>
            </div>
          </div>
        </div>

        {/* Security Settings */}
        <div className="bg-slate-900/40 border border-slate-800/60 p-6 md:p-8 rounded-3xl shadow-lg flex flex-col md:flex-row items-start gap-6 relative overflow-hidden group">
          <div className="absolute -right-6 -top-6 w-32 h-32 bg-emerald-500/5 rounded-full blur-2xl group-hover:bg-emerald-500/10 transition-colors pointer-events-none"></div>
          
          <div className="p-4 bg-emerald-500/10 text-emerald-400 rounded-2xl shrink-0">
            <Shield size={24} />
          </div>
          <div className="flex-1">
            <h2 className="text-xl font-semibold text-white mb-2">Security & Vault</h2>
            <p className="text-sm text-slate-400 mb-6 max-w-lg">Manage your end-to-end encryption master key. Remember, we cannot recover your data if you lose your key.</p>
            
            <div className="flex flex-wrap gap-4">
               <button className="px-6 py-2.5 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 text-sm font-medium rounded-xl transition-colors border border-emerald-500/20 flex items-center gap-2">
                 <Key size={16} />
                 Export Recovery Key
               </button>
            </div>
          </div>
        </div>

        {/* Sign Out */}
        <div className="bg-slate-900/40 border border-slate-800/60 p-6 rounded-3xl shadow-lg flex items-center justify-between">
           <div>
             <h2 className="text-lg font-semibold text-white mb-1">Account Actions</h2>
             <p className="text-sm text-slate-400">Sign out of your current session on this device.</p>
           </div>
           <button onClick={handleSignOut} className="px-6 py-2.5 bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 text-sm font-medium rounded-xl transition-colors border border-rose-500/20 flex items-center gap-2">
             <LogOut size={16} />
             Sign Out
           </button>
        </div>
      </div>
    </div>
  );
}
