import React from 'react';

export function FrictionHeatmap({ analytics }) {
  if (!analytics) return null;

  const { friction_score, risk_level, failed_attempts, channel_switches, negative_sentiment_count } = analytics;

  const getRiskColor = (level) => {
    if (level === 'CRITICAL' || level === 'HIGH_CRITICAL') return 'bg-red-500/20 text-red-400 border-red-500';
    if (level === 'MEDIUM') return 'bg-amber-500/20 text-amber-400 border-amber-500';
    return 'bg-emerald-500/20 text-emerald-400 border-emerald-500';
  };

  return (
    <div className="bg-slate-800 p-5 rounded-xl border border-slate-700 mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Journey Friction Diagnostics</h3>
      
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className={`p-4 rounded-lg border ${getRiskColor(risk_level)} flex flex-col justify-center`}>
          <span className="text-xs font-bold uppercase tracking-wider">Friction Score</span>
          <span className="text-3xl font-extrabold mt-1">{friction_score} / 100</span>
          <span className="text-xs mt-1 font-semibold">{risk_level} RISK</span>
        </div>

        <div className="bg-slate-900 p-4 rounded-lg border border-slate-800">
          <span className="text-xs text-slate-400">Failed Actions</span>
          <span className="text-2xl font-bold block text-slate-100 mt-1">{failed_attempts}</span>
        </div>

        <div className="bg-slate-900 p-4 rounded-lg border border-slate-800">
          <span className="text-xs text-slate-400">Channel Transitions</span>
          <span className="text-2xl font-bold block text-slate-100 mt-1">{channel_switches}</span>
        </div>

        <div className="bg-slate-900 p-4 rounded-lg border border-slate-800">
          <span className="text-xs text-slate-400">Escalation Triggers</span>
          <span className="text-2xl font-bold block text-slate-100 mt-1">{negative_sentiment_count}</span>
        </div>
      </div>
    </div>
  );
}