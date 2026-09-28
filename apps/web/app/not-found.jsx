import React from 'react';
import Link from 'next/link';
import { Cpu, ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col items-center justify-center p-6 text-center font-sans">
      <div className="bg-slate-900 border border-slate-800 p-8 rounded-2xl max-w-md w-full shadow-2xl space-y-4">
        <div className="w-12 h-12 bg-indigo-950/80 border border-indigo-800 rounded-full flex items-center justify-center mx-auto text-indigo-400 font-mono font-bold text-lg">
          404
        </div>
        <h2 className="text-xl font-bold text-slate-100">Agent Node Not Found</h2>
        <p className="text-xs text-slate-400 leading-relaxed font-sans">
          The requested command page or agent route does not exist in AtlantidaOS.
        </p>
        <div className="pt-2">
          <Link
            href="/"
            className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-cyan-300 font-mono text-xs font-semibold rounded-xl border border-slate-700 transition-all inline-flex items-center gap-2"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Return to Command Center
          </Link>
        </div>
      </div>
    </div>
  );
}
