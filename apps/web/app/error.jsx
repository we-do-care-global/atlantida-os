'use client';

import React, { useEffect } from 'react';
import { AlertTriangle, RefreshCw } from 'lucide-react';

export default function Error({ error, reset }) {
  useEffect(() => {
    console.error('AtlantidaOS App Error:', error);
  }, [error]);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col items-center justify-center p-6 text-center font-sans">
      <div className="bg-slate-900 border border-slate-800 p-8 rounded-2xl max-w-md w-full shadow-2xl space-y-4">
        <div className="w-12 h-12 bg-rose-950/80 border border-rose-800 rounded-full flex items-center justify-center mx-auto text-rose-400">
          <AlertTriangle className="w-6 h-6" />
        </div>
        <h2 className="text-xl font-bold text-slate-100">Telemetry Stream Error</h2>
        <p className="text-xs text-slate-400 leading-relaxed font-sans">
          An unexpected error occurred in the active agent orchestration view.
        </p>
        <div className="pt-2">
          <button
            onClick={() => reset()}
            className="px-4 py-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-mono text-xs font-semibold rounded-xl shadow-md transition-all flex items-center justify-center gap-2 mx-auto"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            Reload Telemetry View
          </button>
        </div>
      </div>
    </div>
  );
}
