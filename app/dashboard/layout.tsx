"use client";

import { 
  Home, Wind, Shield, Activity, BookOpen, TrendingUp, 
  FileText, Settings, LogOut, AlertTriangle, BrainCircuit 
} from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { createClient } from "@/utils/supabase/client";
import { useAuthStore } from "@/store/useAuthStore";
import { useState, useEffect } from "react";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { session } = useAuthStore();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleSignOut = async () => {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/");
  };

  const navItems = [
    { label: "Overview", href: "/dashboard", icon: <Home size={18} /> },
    { label: "Grounding", href: "/dashboard/grounding", icon: <Wind size={18} /> },
    { label: "The Vault", href: "/dashboard/vault", icon: <Shield size={18} /> },
    { label: "Curriculum", href: "/dashboard/curriculum", icon: <BookOpen size={18} /> },
  ];

  const analyticsItems = [
    { label: "Telemetry", href: "/dashboard/telemetry", icon: <Activity size={18} /> },
    { label: "Growth Matrix", href: "/dashboard/growth-matrix", icon: <TrendingUp size={18} /> },
    { label: "Patterns", href: "/dashboard/patterns", icon: <BrainCircuit size={18} /> },
    { label: "Reports", href: "/dashboard/report", icon: <FileText size={18} /> },
  ];

  const userEmail = session?.user?.email || "user@raft.app";
  const userName = userEmail.split("@")[0] || "User";

  return (
    <div className="h-screen bg-[#0b1120] text-slate-300 font-sans selection:bg-indigo-500/30 flex overflow-hidden">
      {/* Sidebar Desktop */}
      <aside className="hidden md:flex flex-col w-64 h-screen border-r border-slate-800/60 bg-[#0f172a] z-50">
        
        {/* Logo */}
        <div className="p-6 flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-indigo-500/20 flex items-center justify-center text-indigo-400 border border-indigo-500/30 shadow-[0_0_15px_rgba(99,102,241,0.2)]">
            <Wind size={18} strokeWidth={2.5} />
          </div>
          <span className="text-xl font-bold tracking-tight text-white">Raft</span>
        </div>

        {/* Navigation */}
        <div className="flex-1 overflow-y-auto px-4 py-2 space-y-8 scrollbar-hide">
          
          <div>
            <p className="px-3 mb-2 text-xs font-semibold uppercase tracking-wider text-slate-500">Main</p>
            <nav className="space-y-1">
              {navItems.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <Link 
                    key={item.href} 
                    href={item.href}
                    className={`flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all text-sm font-medium ${
                      isActive 
                        ? "bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 shadow-sm" 
                        : "text-slate-400 hover:bg-slate-800/50 hover:text-slate-200 border border-transparent"
                    }`}
                  >
                    {item.icon}
                    {item.label}
                  </Link>
                );
              })}
            </nav>
          </div>

          <div>
            <p className="px-3 mb-2 text-xs font-semibold uppercase tracking-wider text-slate-500">Analytics</p>
            <nav className="space-y-1">
              {analyticsItems.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <Link 
                    key={item.href} 
                    href={item.href}
                    className={`flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all text-sm font-medium ${
                      isActive 
                        ? "bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 shadow-sm" 
                        : "text-slate-400 hover:bg-slate-800/50 hover:text-slate-200 border border-transparent"
                    }`}
                  >
                    {item.icon}
                    {item.label}
                  </Link>
                );
              })}
            </nav>
          </div>
        </div>

        {/* Emergency Override & Settings */}
        <div className="p-4 border-t border-slate-800/60 space-y-1">
           <Link
            href="/dashboard/grounding"
            className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-rose-400 hover:bg-rose-400/10 transition-colors text-sm font-medium group border border-transparent hover:border-rose-400/20"
          >
            <AlertTriangle size={18} className="group-hover:animate-pulse" />
            SOS Override
          </Link>
          <Link
            href="/dashboard/settings"
            className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-slate-400 hover:bg-slate-800/50 hover:text-slate-200 transition-colors text-sm font-medium border border-transparent"
          >
            <Settings size={18} />
            Settings
          </Link>
        </div>

        {/* User Profile */}
        <div className="p-4 border-t border-slate-800/60 bg-slate-900/50">
          {mounted ? (
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3 overflow-hidden">
                <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center text-white font-semibold shadow-lg shrink-0">
                  {userName.charAt(0).toUpperCase()}
                </div>
                <div className="flex flex-col min-w-0">
                  <span className="text-sm font-medium text-slate-200 truncate capitalize">{userName}</span>
                  <span className="text-xs text-slate-500 truncate">{userEmail}</span>
                </div>
              </div>
              <button 
                onClick={handleSignOut}
                className="p-2 text-slate-500 hover:text-rose-400 hover:bg-rose-400/10 rounded-xl transition-all"
                title="Sign Out"
              >
                <LogOut size={16} />
              </button>
            </div>
          ) : (
             <div className="h-10 animate-pulse bg-slate-800/50 rounded-xl w-full"></div>
          )}
        </div>
      </aside>

      {/* Mobile Nav (Bottom) */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-[#0f172a]/90 backdrop-blur-xl border-t border-slate-800/60 z-50 flex justify-around p-3 pb-6 shadow-[0_-10px_40px_rgba(0,0,0,0.3)]">
        {[...navItems.slice(0, 3), { label: "Menu", href: "/dashboard/menu", icon: <Settings size={20} /> }].map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link 
              key={item.href} 
              href={item.href}
              className={`flex flex-col items-center gap-1.5 p-2 rounded-xl transition-all ${
                isActive ? "text-indigo-400 bg-indigo-500/10" : "text-slate-500 hover:text-slate-300"
              }`}
            >
              {item.icon}
              <span className="text-[10px] font-medium">{item.label}</span>
            </Link>
          );
        })}
      </nav>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden relative">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-indigo-500/5 blur-[120px] pointer-events-none rounded-full"></div>
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-purple-500/5 blur-[100px] pointer-events-none rounded-full"></div>
        {children}
      </main>
    </div>
  );
}
