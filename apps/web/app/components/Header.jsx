import React from 'react';
import { Shield, Activity, Cpu, Database, Zap, Sparkles, Terminal, Rocket, CreditCard, Users, Lock, UserCheck, FileSpreadsheet, LogIn, UserPlus, LogOut, Github, Bot, Wrench } from 'lucide-react';

export default function Header({ activeTab, setActiveTab, activeAgentCount, totalAgents, systemStatus, onOpenSimulator, currentUser, onSwitchUser, onOpenPaywall, onOpenAuth, onLogout }) {
  const tabs = [
    { id: 'autonomous-company', label: 'Autonomous AI Company (20 Workers)', icon: Bot, highlight: true },
    { id: 'terminal', label: 'Interactive CLI Terminal', icon: Terminal, highlight: true },
    { id: 'acos-team', label: 'CEO Super Agent & 50 AI Workforce', icon: Rocket, highlight: true },
    { id: 'ai-engine', label: 'AI Router & 8 Core Modules', icon: Cpu, highlight: true },
    { id: 'ai-tools-registry', label: 'AI Tools Registry & Capabilities', icon: Wrench, highlight: true },
    { id: 'webgpu-local', label: 'WebGPU Local AI (In-Browser)', icon: Sparkles, highlight: true },
    { id: 'workspace-cloudsql', label: 'Google Workspace (Calendar, Docs, Drive, Gmail) & Cloud SQL', icon: FileSpreadsheet, highlight: true },
    { id: 'commerce', label: 'Commerce & Subscriptions', icon: CreditCard },
    { id: 'rbac-users', label: 'RBAC & Email Invites', icon: Users },
    { id: 'overview', label: 'Executive Overview', icon: Activity },
    { id: 'agents', label: `200 Micro-Agents (${totalAgents})`, icon: Cpu },
    { id: 'departments', label: 'Departments', icon: Shield },
    { id: 'knowledge', label: 'Knowledge & Memory Base', icon: Database },
    { id: 'roadmap', label: 'Launch Roadmap', icon: Sparkles },
    { id: 'playbook', label: 'Operational Playbook', icon: Zap },
    { id: 'operations', label: 'Ops & Security Audit', icon: Lock },
    { id: 'simulator', label: 'Mission Simulator', icon: Terminal },
  ];

  return (
    <header className="border-b border-slate-800 bg-slate-900/95 backdrop-blur-md sticky top-0 z-40 font-sans">
      {/* Top Banner Telemetry & Super Admin Indicator */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800/60 text-xs">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 font-bold text-lg tracking-wider text-slate-100 font-mono">
            <div className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
            </div>
            <span className="bg-gradient-to-r from-cyan-400 via-indigo-300 to-purple-400 bg-clip-text text-transparent font-extrabold text-xl tracking-tight">
              ATLANTIDA OS v1.0
            </span>
            <span className="px-2.5 py-0.5 text-[10px] font-mono bg-indigo-950 text-indigo-300 border border-indigo-700/50 rounded-full font-bold shadow-sm">
              AI OPERATING SYSTEM
            </span>
          </div>
        </div>

        {/* Super Admin & Live Metrics */}
        <div className="flex flex-wrap items-center gap-3 text-slate-400 font-mono text-xs">
          
          {/* Auth Action Buttons (Login / Sign Up / Google & GitHub) */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => onOpenAuth('login')}
              className="px-2.5 py-1 bg-cyan-950 hover:bg-cyan-900 text-cyan-300 border border-cyan-700/60 font-sans text-xs font-bold rounded-lg flex items-center gap-1.5 transition-all shadow-sm"
            >
              <LogIn className="w-3.5 h-3.5 text-cyan-400" />
              <span>Prijava (Login)</span>
            </button>

            <button
              onClick={() => onOpenAuth('signup')}
              className="px-2.5 py-1 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-sans text-xs font-bold rounded-lg flex items-center gap-1.5 transition-all shadow-md"
            >
              <UserPlus className="w-3.5 h-3.5" />
              <span>Registracija</span>
            </button>
          </div>

          <div className="h-3 w-px bg-slate-800 hidden sm:block"></div>

          {/* Active User / Role Switcher */}
          <div className="flex items-center gap-2 bg-slate-950 border border-slate-700/80 px-2.5 py-1 rounded-lg">
            <span className="text-[10px] text-slate-400 font-bold uppercase">Aktivni Profil:</span>
            <select
              value={currentUser?.email || 'guest'}
              onChange={(e) => {
                const val = e.target.value;
                if (val === 'emir.p.win@gmail.com') {
                  onSwitchUser({ email: 'emir.p.win@gmail.com', name: 'Emir Win (Owner)', provider: 'google', isSuperAdmin: true, isSubscribed: true, subscriptionTier: 'premium' });
                } else if (val === 'emirperla96@gmail.com') {
                  onSwitchUser({ email: 'emirperla96@gmail.com', name: 'Emir Perla (Google)', provider: 'google', isSuperAdmin: true, isSubscribed: true, subscriptionTier: 'premium' });
                } else if (val === 'emir-github') {
                  onSwitchUser({ email: 'emir.win.dev@github.com', name: 'Emir Win (GitHub)', provider: 'github', isSuperAdmin: true, isSubscribed: true, subscriptionTier: 'premium' });
                } else if (val === 'user-osnovni') {
                  onSwitchUser({ email: 'user.osnovni@client.com', name: 'Basic Client', provider: 'email', isSuperAdmin: false, isSubscribed: true, subscriptionTier: 'osnovni' });
                } else if (val === 'user-srednji') {
                  onSwitchUser({ email: 'user.srednji@client.com', name: 'Pro Client', provider: 'email', isSuperAdmin: false, isSubscribed: true, subscriptionTier: 'srednji' });
                } else if (val === 'user-premium') {
                  onSwitchUser({ email: 'user.premium@client.com', name: 'Premium Client', provider: 'email', isSuperAdmin: false, isSubscribed: true, subscriptionTier: 'premium' });
                } else if (val === 'guest') {
                  onSwitchUser({ email: 'guest@visitor.com', name: 'Guest Visitor', provider: 'guest', isSuperAdmin: false, isSubscribed: false, subscriptionTier: null });
                }
              }}
              className="bg-slate-900 border border-slate-700 rounded text-cyan-300 text-xs font-bold px-2 py-0.5 focus:outline-none"
            >
              <option value="emirperla96@gmail.com">GOOGLE: emirperla96@gmail.com</option>
              <option value="emir-github">GITHUB: emir.win.dev@github.com</option>
              <option value="emir.p.win@gmail.com">SUPER ADMIN: emir.p.win@gmail.com</option>
              <option value="user-osnovni">Korisnik: Osnovni Paket (€19/mj)</option>
              <option value="user-srednji">Korisnik: Srednji Paket (€49/mj)</option>
              <option value="user-premium">Korisnik: Premium Paket (€149/mj)</option>
              <option value="guest">Posjetitelj (Gost / Nije Registrovan)</option>
            </select>

            {currentUser && currentUser.email !== 'guest@visitor.com' ? (
              <div className="flex items-center gap-1.5 pl-1">
                <span className={`px-1.5 py-0.5 text-[9px] font-extrabold uppercase rounded ${
                  currentUser.subscriptionTier === 'premium' 
                    ? 'bg-purple-950 text-purple-300 border border-purple-700/50' 
                    : currentUser.subscriptionTier === 'srednji' 
                    ? 'bg-emerald-950 text-emerald-300 border border-emerald-700/50' 
                    : 'bg-indigo-950 text-indigo-300 border border-indigo-700/50'
                }`}>
                  {currentUser.subscriptionTier === 'premium' ? 'PREMIUM' : currentUser.subscriptionTier === 'srednji' ? 'PRO' : 'OSNOVNI'}
                </span>
                <button
                  onClick={onLogout}
                  title="Odjavi se z računa"
                  className="p-1 hover:bg-slate-800 text-red-400 hover:text-red-300 rounded transition-colors flex items-center gap-1"
                >
                  <LogOut className="w-3.5 h-3.5" />
                </button>
              </div>
            ) : (
              <span className="px-1.5 py-0.5 text-[9px] font-bold bg-amber-950/80 text-amber-300 border border-amber-700/50 rounded">
                GUEST
              </span>
            )}
          </div>

          <div className="h-3 w-px bg-slate-800 hidden sm:block"></div>

          <div className="flex items-center gap-1.5">
            <span className="text-slate-500">FLEET:</span>
            <span className="text-emerald-400 font-bold">{activeAgentCount}/{totalAgents} Active</span>
          </div>

          <div className="h-3 w-px bg-slate-800 hidden sm:block"></div>

          <button
            onClick={onOpenSimulator}
            className="ml-auto sm:ml-0 px-3 py-1 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-sans text-xs font-semibold rounded-md shadow-lg shadow-indigo-950/50 transition-all flex items-center gap-1.5"
          >
            <Terminal className="w-3.5 h-3.5 text-cyan-300" />
            Dispatch Mission
          </button>
        </div>
      </div>

      {/* Main Tab Navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 overflow-x-auto scrollbar-none">
        <nav className="flex space-x-1 py-2">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-3 py-1.5 text-xs font-medium rounded-lg whitespace-nowrap transition-all ${
                  isActive
                    ? 'bg-slate-800 text-cyan-300 border border-slate-700/80 shadow-inner font-bold'
                    : tab.highlight
                    ? 'bg-indigo-950/60 text-indigo-300 border border-indigo-800/60 hover:bg-indigo-900/80'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-cyan-400' : 'text-slate-500'}`} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
