'use client';

import React, { useState, useMemo, Suspense } from 'react';
import Header from './components/Header';
import OverviewTab from './components/OverviewTab';
import AgentsDirectoryTab from './components/AgentsDirectoryTab';
import DepartmentCommandTab from './components/DepartmentCommandTab';
import RoadmapTab from './components/RoadmapTab';
import MemoryLearningTab from './components/MemoryLearningTab';
import PlaybookTab from './components/PlaybookTab';
import MissionSimulatorTab from './components/MissionSimulatorTab';
import AgentModal from './components/AgentModal';
import LiveTelemetryStream from './components/LiveTelemetryStream';

import TerminalInterfaceTab from './components/TerminalInterfaceTab';
import FloatingTerminalWidget from './components/FloatingTerminalWidget';

import ACOSAiTeamTab from './components/ACOSAiTeamTab';
import AutonomousAiCompanyTab from './components/AutonomousAiCompanyTab';
import AiEngineRouterTab from './components/AiEngineRouterTab';
import AiToolsRegistryTab from './components/AiToolsRegistryTab';
import WebGpuLocalModelTab from './components/WebGpuLocalModelTab';
import GoogleWorkspaceCloudSqlTab from './components/GoogleWorkspaceCloudSqlTab';
import CommerceSubscriptionTab from './components/CommerceSubscriptionTab';
import RbacUserInviteTab from './components/RbacUserInviteTab';
import KnowledgeMemoryTab from './components/KnowledgeMemoryTab';
import OperationsSecurityTab from './components/OperationsSecurityTab';
import PaywallGateModal from './components/PaywallGateModal';
import AuthModal from './components/AuthModal';
import { auth, onAuthStateChanged } from './lib/firebase';

import { getAllAgents, getDepartments, masterData, roadmapData, playbookData, learningData, memoryData } from './lib/atlasData';

export default function AtlasOSApp() {
  const [activeTab, setActiveTab] = useState('autonomous-company');
  const [selectedAgent, setSelectedAgent] = useState(null);
  const [selectedDepartment, setSelectedDepartment] = useState(null);
  const [mounted, setMounted] = useState(false);

  // User & Subscription Auth State
  const [currentUser, setCurrentUser] = useState({
    email: 'emirperla96@gmail.com',
    name: 'Emir Perla (Owner)',
    provider: 'google',
    isSuperAdmin: true,
    isSubscribed: true,
    subscriptionTier: 'premium'
  });
  const [showPaywallModal, setShowPaywallModal] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [authMode, setAuthMode] = useState('login');

  React.useEffect(() => {
    setMounted(true);
    // Restore user from localStorage if saved
    try {
      const savedUser = localStorage.getItem('atlantida_os_user');
      if (savedUser) {
        setCurrentUser(JSON.parse(savedUser));
      }
    } catch (e) {
      console.error('Failed to load saved user session:', e);
    }

    // Firebase Auth listener
    let unsubscribe = () => {};
    if (auth) {
      unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
        if (firebaseUser) {
          const isSuper = firebaseUser.email?.includes('emirperla') || firebaseUser.email?.includes('emir.p.win');
          const userObj = {
            uid: firebaseUser.uid,
            email: firebaseUser.email,
            name: firebaseUser.displayName || firebaseUser.email?.split('@')[0],
            photoURL: firebaseUser.photoURL,
            provider: firebaseUser.providerData[0]?.providerId.includes('google') ? 'google' : firebaseUser.providerData[0]?.providerId.includes('github') ? 'github' : 'email',
            isSuperAdmin: isSuper,
            isSubscribed: true,
            subscriptionTier: 'premium'
          };
          setCurrentUser(userObj);
        }
      });
    }

    return () => unsubscribe();
  }, []);

  const agents = useMemo(() => getAllAgents(), []);
  const departments = useMemo(() => getDepartments(), []);

  const handleSelectDepartment = (dept) => {
    setSelectedDepartment(dept);
    setActiveTab('departments');
  };

  const handleSelectSuperAdmin = (email) => {
    setCurrentUser({
      email: email,
      name: email === 'emir.p.win@gmail.com' ? 'Emir Win (Owner)' : 'Emir Perla (Owner)',
      isSuperAdmin: true,
      isSubscribed: true,
      subscriptionTier: 'premium'
    });
    setShowPaywallModal(false);
  };

  const activeAgentCount = agents.filter(a => a.status === 'active').length;

  // Paywall Condition Check: If non-admin and not subscribed
  const isLockedForVisitor = !currentUser.isSuperAdmin && !currentUser.isSubscribed;

  if (!mounted) {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center font-mono text-xs">
        <div className="flex items-center gap-3">
          <div className="w-4 h-4 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>
          <span>Loading CEO Super Agent & AI Operating System...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-indigo-500 selection:text-white">
      {/* Header Bar */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        activeAgentCount={activeAgentCount}
        totalAgents={agents.length}
        systemStatus="AUTONOMOUS_ONLINE"
        onOpenSimulator={() => setActiveTab('simulator')}
        currentUser={currentUser}
        onOpenAuth={(mode) => {
          setAuthMode(mode);
          setShowAuthModal(true);
        }}
        onLogout={() => {
          try {
            localStorage.removeItem('atlantida_os_user');
          } catch (e) {}
          setCurrentUser({
            email: 'guest@visitor.com',
            name: 'Guest Visitor',
            provider: 'guest',
            isSuperAdmin: false,
            isSubscribed: false,
            subscriptionTier: null
          });
        }}
        onSwitchUser={(usr) => {
          setCurrentUser(usr);
          try {
            localStorage.setItem('atlantida_os_user', JSON.stringify(usr));
          } catch (e) {}
          if (!usr.isSubscribed && !usr.isSuperAdmin) {
            setShowPaywallModal(true);
          }
        }}
        onOpenPaywall={() => setShowPaywallModal(true)}
      />

      {/* Main View Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {isLockedForVisitor ? (
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 sm:p-12 text-center space-y-6 my-8 font-mono shadow-2xl">
            <div className="w-16 h-16 bg-amber-950 border border-amber-800 rounded-2xl flex items-center justify-center text-amber-400 mx-auto">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
            </div>

            <div className="max-w-xl mx-auto space-y-2">
              <h2 className="text-2xl font-extrabold text-slate-100 font-sans">
                Pristup Ograničen za Neregistrovane Posjetitelje
              </h2>
              <p className="text-xs sm:text-sm text-slate-400 font-sans leading-relaxed">
                AtlantidaOS zahtijeva registraciju i odabir jednog od 3 paketa pretplate (Osnovni, Srednji ili Premium). Super Admini imaju stalan pristup bez pretplate.
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3 pt-4">
              <button
                onClick={() => setShowPaywallModal(true)}
                className="px-6 py-3 bg-gradient-to-r from-emerald-600 to-indigo-600 hover:from-emerald-500 hover:to-indigo-500 text-white font-extrabold rounded-xl text-xs transition-all shadow-xl"
              >
                Registruj Se i Odaberi Paket
              </button>
              <button
                onClick={() => handleSelectSuperAdmin('emir.p.win@gmail.com')}
                className="px-4 py-3 bg-slate-950 hover:bg-slate-800 border border-amber-800 text-amber-300 font-bold rounded-xl text-xs transition-all"
              >
                Prijavi Se kao Super Admin (emir.p.win@gmail.com)
              </button>
            </div>
          </div>
        ) : (
          <>
            {activeTab === 'autonomous-company' && (
              <AutonomousAiCompanyTab currentUser={currentUser} />
            )}

            {activeTab === 'terminal' && (
              <TerminalInterfaceTab
                agents={agents}
                departments={departments}
                currentUser={currentUser}
                onNavigateTab={setActiveTab}
              />
            )}

            {activeTab === 'acos-team' && (
              <ACOSAiTeamTab onSelectAgent={setSelectedAgent} />
            )}

            {activeTab === 'ai-engine' && (
              <AiEngineRouterTab />
            )}

            {activeTab === 'ai-tools-registry' && (
              <AiToolsRegistryTab />
            )}

            {activeTab === 'webgpu-local' && (
              <WebGpuLocalModelTab currentUser={currentUser} />
            )}

            {activeTab === 'workspace-cloudsql' && (
              <GoogleWorkspaceCloudSqlTab currentUser={currentUser} />
            )}

            {activeTab === 'commerce' && (
              <CommerceSubscriptionTab />
            )}

            {activeTab === 'rbac-users' && (
              <RbacUserInviteTab />
            )}

            {activeTab === 'overview' && (
              <OverviewTab
                agents={agents}
                departments={departments}
                onSelectAgent={setSelectedAgent}
                onSelectDept={handleSelectDepartment}
                onNavigateTab={setActiveTab}
              />
            )}

            {activeTab === 'agents' && (
              <AgentsDirectoryTab
                agents={agents}
                departments={departments}
                onSelectAgent={setSelectedAgent}
              />
            )}

            {activeTab === 'departments' && (
              <DepartmentCommandTab
                departments={departments}
                agents={agents}
                onSelectAgent={setSelectedAgent}
              />
            )}

            {activeTab === 'knowledge' && (
              <KnowledgeMemoryTab />
            )}

            {activeTab === 'roadmap' && (
              <RoadmapTab
                roadmapData={roadmapData}
              />
            )}

            {activeTab === 'learning' && (
              <MemoryLearningTab
                memoryData={memoryData}
                learningData={learningData}
              />
            )}

            {activeTab === 'playbook' && (
              <PlaybookTab
                playbookData={playbookData}
              />
            )}

            {activeTab === 'operations' && (
              <OperationsSecurityTab />
            )}

            {activeTab === 'simulator' && (
              <MissionSimulatorTab
                agents={agents}
                departments={departments}
                onSelectAgent={setSelectedAgent}
              />
            )}
          </>
        )}
      </main>

      {/* Paywall & Registration Modal */}
      {showPaywallModal && (
        <PaywallGateModal
          onCompleteAuth={(user) => {
            setCurrentUser(user);
            try {
              localStorage.setItem('atlantida_os_user', JSON.stringify(user));
            } catch (e) {}
            setShowPaywallModal(false);
          }}
          onSelectSuperAdmin={handleSelectSuperAdmin}
        />
      )}

      {/* Login & Sign Up Modal with Google & GitHub Auth */}
      <AuthModal
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
        initialMode={authMode}
        onAuthSuccess={(user) => {
          setCurrentUser(user);
          try {
            localStorage.setItem('atlantida_os_user', JSON.stringify(user));
          } catch (e) {}
          setShowAuthModal(false);
        }}
      />

      {/* Live Telemetry Activity Stream Ticker */}
      <LiveTelemetryStream agents={agents} onSelectAgent={setSelectedAgent} />

      {/* Footer */}
      <footer className="border-t border-slate-900 bg-slate-950 py-6 text-center text-xs text-slate-500 font-mono">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <div>
            AtlantidaOS v1.0 • Autonomous Multi-Agent SaaS Platform &amp; AI Operating System
          </div>
          <div className="flex items-center gap-4 text-slate-400">
            <span>Owner: emir.p.win@gmail.com</span>
            <span>•</span>
            <span>SUPER_ADMIN (*) Access</span>
            <span>•</span>
            <span>PCI-DSS Tokenized</span>
          </div>
        </div>
      </footer>

      {/* Floating Quick Terminal Drawer for Visitors */}
      <FloatingTerminalWidget
        agents={agents}
        departments={departments}
        currentUser={currentUser}
      />

      {/* Micro-Agent Inspector Modal */}
      {selectedAgent && (
        <AgentModal
          agent={selectedAgent}
          onClose={() => setSelectedAgent(null)}
        />
      )}
    </div>
  );
}
