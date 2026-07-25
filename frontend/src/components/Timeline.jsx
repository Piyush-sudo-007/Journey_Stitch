import React from 'react';
import { Smartphone, Globe, PhoneCall, Building2, AlertCircle } from 'lucide-react';

const channelIcons = {
  WEB: <Globe className="w-5 h-5 text-blue-400" />,
  MOBILE_APP: <Smartphone className="w-5 h-5 text-green-400" />,
  CALL_CENTER: <PhoneCall className="w-5 h-5 text-amber-400" />,
  IN_PERSON: <Building2 className="w-5 h-5 text-purple-400" />
};

export function Timeline({ events }) {
  return (
    <div className="relative border-l-2 border-slate-700 ml-4 space-y-6 my-4">
      {events.map((evt, idx) => {
        const isError = evt.event_details?.action === 'SubmitError';
        const isNegativeSentiment = evt.event_details?.sentiment_score < -0.4;

        return (
          <div key={idx} className="relative pl-6 group">
            {/* Timeline Dot */}
            <div className={`absolute -left-[13px] top-1 w-6 h-6 rounded-full flex items-center justify-center border-2 ${
              isError || isNegativeSentiment ? 'bg-red-900 border-red-500' : 'bg-slate-800 border-slate-600'
            }`}>
              {channelIcons[evt.channel] || <Globe className="w-3 h-3 text-gray-300" />}
            </div>

            {/* Event Box */}
            <div className="bg-slate-800 p-4 rounded-lg border border-slate-700 shadow-md hover:border-slate-500 transition-all">
              <div className="flex justify-between items-center mb-1">
                <span className="text-xs font-semibold px-2 py-0.5 rounded bg-slate-700 text-slate-300">
                  {evt.channel}
                </span>
                <span className="text-xs text-slate-400">{new Date(evt.timestamp).toLocaleString()}</span>
              </div>

              <h4 className="font-semibold text-slate-200 text-sm">{evt.event_type}</h4>

              <div className="text-xs text-slate-400 mt-2 space-y-1">
                {Object.entries(evt.event_details).map(([k, v]) => (
                  <p key={k}><strong className="capitalize">{k.replace('_', ' ')}:</strong> {String(v)}</p>
                ))}
              </div>

              {(isError || isNegativeSentiment) && (
                <div className="mt-3 flex items-center gap-1.0 text-red-400 text-xs font-medium">
                  <AlertCircle className="w-4 h-4" />
                  <span>Friction Detected: {isError ? 'Action Failure' : 'Negative Customer Sentiment'}</span>
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}