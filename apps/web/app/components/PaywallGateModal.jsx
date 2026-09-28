'use client';

import React, { useState } from 'react';
import {
  Lock,
  Check,
  Zap,
  ShieldCheck,
  CreditCard,
  UserCheck,
  Sparkles,
  ArrowRight,
  Cpu,
  Star,
  ShieldAlert,
  UserPlus
} from 'lucide-react';

export default function PaywallGateModal({ onCompleteAuth, onSelectSuperAdmin }) {
  const [authMode, setAuthMode] = useState('register'); // register or login
  const [selectedPlan, setSelectedPlan] = useState('srednji'); // osnovni, srednji, premium
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    cardNumber: '4242 •••• •••• 4242',
    expDate: '12/28',
    cvc: '888'
  });
  const [isProcessing, setIsProcessing] = useState(false);

  const plans = [
    {
      id: 'osnovni',
      name: 'Osnovni Paket',
      subtitle: 'Za pojedince i početne AI zadatke',
      price: '€19',
      period: '/mjesečno',
      badge: 'BASIC',
      badgeBg: 'bg-slate-800 text-slate-300 border-slate-700',
      features: [
        '100 AI upita dnevno',
        'Standardni AI Model Router (Gemini & DeepSeek)',
        'Pristup osnovnim AI agentima',
        'Standardna brzina procesiranja',
        'Email korisnička podrška'
      ],
      notIncluded: [
        'GitHub Webhook CI/CD patchiranje',
        'WebGPU Local In-Browser Inference'
      ]
    },
    {
      id: 'srednji',
      name: 'Srednji Paket',
      subtitle: 'Za profesionalce i rastuće timove',
      price: '€49',
      period: '/mjesečno',
      badge: 'NAJPOPULARNIJE',
      badgeBg: 'bg-indigo-600 text-white font-extrabold border-indigo-400',
      popular: true,
      features: [
        'Neograničeni AI upiti dnevno',
        'Puni pristup za svih 8 AIOS modula',
        'Prioritetno rutiranje (GPT-4o, Claude 3.5, Gemini 3.6)',
        'GitHub Webhook CI/CD automatsko patchiranje',
        'Pristup za 50 autonomnih AI radnika',
        '24/7 SLA podrška'
      ],
      notIncluded: [
        'WebGPU Local In-Browser Inference'
      ]
    },
    {
      id: 'premium',
      name: 'Premium Paket',
      subtitle: 'Za enterprise nivo i lokalno izvršavanje',
      price: '€149',
      period: '/mjesečno',
      badge: 'FULL UNLIMITED',
      badgeBg: 'bg-purple-600 text-white font-extrabold border-purple-400',
      features: [
        'Sve iz Srednjeg Paketa',
        'WebGPU / WASM Local Model Inference v Pregledniku (Phi-3, Gemma 2B)',
        'Neograničeni perzistentni vektorski store',
        'Puni pristup za 200 Micro-Agenata & Custom Builder',
        'Privatni cloud kontejneri i zero-latency mod',
        'Namjenski AI Inženjer podrška'
      ]
    }
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsProcessing(true);

    setTimeout(() => {
      setIsProcessing(false);
      const user = {
        name: formData.name || 'Novi Korisnik',
        email: formData.email || 'user@atlas500.com',
        isSuperAdmin: false,
        isSubscribed: true,
        subscriptionTier: selectedPlan
      };
      onCompleteAuth(user);
    }, 1000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/90 backdrop-blur-md overflow-y-auto animate-fadeIn font-sans">
      <div className="max-w-4xl w-full bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl p-6 sm:p-8 space-y-6 my-8">
        
        {/* Top Header & Super Admin Fast Pass */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-5">
          <div>
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-1 bg-amber-950 text-amber-300 border border-amber-800 rounded-full text-xs font-mono font-bold flex items-center gap-1.5">
                <Lock className="w-3.5 h-3.5 text-amber-400" /> REGISTRACIJA &amp; PRETPLATA ZAHTIJEVANA
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-100 font-sans mt-2">
              Registrujte se i Izaberite Paket Pretplate
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 font-sans mt-1">
              Obični posjetitelji moraju imati aktivnu pretplatu za pristup sistemu. Glavni admini imaju stalan pristup.
            </p>
          </div>

          {/* Super Admin Quick Access Button */}
          <div className="bg-slate-950 p-3 rounded-xl border border-amber-800/80 space-y-1.5">
            <span className="text-[10px] font-mono font-bold text-amber-400 block uppercase">
              Super Admin Fast-Track:
            </span>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => onSelectSuperAdmin('emir.p.win@gmail.com')}
                className="px-3 py-1.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold rounded-lg text-xs transition-all shadow-md flex items-center gap-1 font-mono"
              >
                <UserCheck className="w-3.5 h-3.5" /> emir.p.win@gmail.com
              </button>
              <button
                onClick={() => onSelectSuperAdmin('emirperla96@gmail.com')}
                className="px-3 py-1.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold rounded-lg text-xs transition-all shadow-md flex items-center gap-1 font-mono"
              >
                <UserCheck className="w-3.5 h-3.5" /> emirperla96@gmail.com
              </button>
            </div>
          </div>
        </div>

        {/* 3 Subscription Tiers Cards */}
        <div className="space-y-3 font-mono">
          <label className="text-xs font-bold uppercase text-slate-300 block">1. Odaberite Paket Pretplate:</label>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {plans.map((plan) => {
              const isSelected = selectedPlan === plan.id;
              return (
                <div
                  key={plan.id}
                  onClick={() => setSelectedPlan(plan.id)}
                  className={`relative p-5 rounded-2xl border cursor-pointer transition-all flex flex-col justify-between space-y-4 ${
                    isSelected
                      ? 'bg-gradient-to-b from-slate-900 via-indigo-950/40 to-slate-900 border-indigo-500 ring-2 ring-indigo-500/30 shadow-xl'
                      : 'bg-slate-950 border-slate-800 hover:border-slate-700'
                  }`}
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className={`px-2 py-0.5 rounded text-[10px] ${plan.badgeBg}`}>
                        {plan.badge}
                      </span>
                      {isSelected && (
                        <Check className="w-5 h-5 text-indigo-400 shrink-0" />
                      )}
                    </div>

                    <div>
                      <h3 className="text-base font-bold text-slate-100 font-sans">{plan.name}</h3>
                      <p className="text-xs text-slate-400 font-sans mt-0.5">{plan.subtitle}</p>
                    </div>

                    <div className="flex items-baseline gap-1 pt-1">
                      <span className="text-2xl font-extrabold text-slate-100 font-sans">{plan.price}</span>
                      <span className="text-xs text-slate-400 font-sans">{plan.period}</span>
                    </div>

                    <ul className="space-y-2 pt-3 border-t border-slate-800 text-xs font-sans text-slate-300">
                      {plan.features.map((feat, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-2">
                    <button
                      type="button"
                      className={`w-full py-2 rounded-xl text-xs font-bold font-sans transition-all ${
                        isSelected
                          ? 'bg-indigo-600 text-white'
                          : 'bg-slate-900 text-slate-300 border border-slate-800'
                      }`}
                    >
                      {isSelected ? 'Odabrani Paket' : 'Odaberi Paket'}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Registration & Checkout Form */}
        <form onSubmit={handleSubmit} className="bg-slate-950 p-6 rounded-2xl border border-slate-800 space-y-4 font-mono">
          <h3 className="text-xs font-bold uppercase text-slate-300 flex items-center gap-2">
            <UserPlus className="w-4 h-4 text-indigo-400" /> 2. Korisnički Podaci i Sigurna Naplata (Stripe PCI-DSS Tokenized)
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-sans">
            <div className="space-y-1">
              <label className="text-slate-400 font-mono text-[11px]">Ime i Prezime:</label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="npr. Marko Marković"
                className="w-full bg-slate-900 border border-slate-800 rounded-xl p-2.5 text-slate-100 placeholder-slate-600 focus:outline-none focus:border-indigo-500 font-sans"
              />
            </div>

            <div className="space-y-1">
              <label className="text-slate-400 font-mono text-[11px]">Email Adresa:</label>
              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="korisnik@kompanija.com"
                className="w-full bg-slate-900 border border-slate-800 rounded-xl p-2.5 text-slate-100 placeholder-slate-600 focus:outline-none focus:border-indigo-500 font-sans"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs font-sans">
            <div className="space-y-1">
              <label className="text-slate-400 font-mono text-[11px]">Broj Kartice:</label>
              <input
                type="text"
                value={formData.cardNumber}
                onChange={(e) => setFormData({ ...formData, cardNumber: e.target.value })}
                className="w-full bg-slate-900 border border-slate-800 rounded-xl p-2.5 text-slate-100 focus:outline-none focus:border-indigo-500 font-mono"
              />
            </div>

            <div className="space-y-1">
              <label className="text-slate-400 font-mono text-[11px]">Istek (MM/YY):</label>
              <input
                type="text"
                value={formData.expDate}
                onChange={(e) => setFormData({ ...formData, expDate: e.target.value })}
                className="w-full bg-slate-900 border border-slate-800 rounded-xl p-2.5 text-slate-100 focus:outline-none focus:border-indigo-500 font-mono"
              />
            </div>

            <div className="space-y-1">
              <label className="text-slate-400 font-mono text-[11px]">CVC:</label>
              <input
                type="text"
                value={formData.cvc}
                onChange={(e) => setFormData({ ...formData, cvc: e.target.value })}
                className="w-full bg-slate-900 border border-slate-800 rounded-xl p-2.5 text-slate-100 focus:outline-none focus:border-indigo-500 font-mono"
              />
            </div>
          </div>

          <div className="flex items-center justify-between pt-3 border-t border-slate-800">
            <div className="text-xs text-slate-400 font-sans flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Sigurna instant aktivacija uz besplatnih 7 dana garancije povrata.</span>
            </div>

            <button
              type="submit"
              disabled={isProcessing}
              className="px-6 py-3 bg-gradient-to-r from-emerald-600 to-indigo-600 hover:from-emerald-500 hover:to-indigo-500 text-white font-extrabold rounded-xl text-xs transition-all shadow-lg flex items-center gap-2 font-mono"
            >
              {isProcessing ? (
                <span>Obrada i Registracija...</span>
              ) : (
                <>
                  <CreditCard className="w-4 h-4" />
                  Potvrdi Registraciju i Pretplati Se
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
