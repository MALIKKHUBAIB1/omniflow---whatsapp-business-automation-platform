'use client';

import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Sliders, ShieldCheck, Key, RefreshCw, Eye, EyeOff } from 'lucide-react';

export const AdminSettings: React.FC = () => {
  const { addToast } = useApp();

  const [metaAppId, setMetaAppId] = useState('991204810294129');
  const [metaSystemUserToken, setMetaSystemUserToken] = useState('EAAG...permanent_system_user_token_meta');
  const [showToken, setShowToken] = useState(false);
  const [globalRateLimit, setGlobalRateLimit] = useState(2500);
  const [maintenanceMode, setMaintenanceMode] = useState(false);

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div className="pb-2 border-b border-neutral-800">
        <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-white flex items-center gap-2">
          <Sliders className="w-6 h-6 text-emerald-400" />
          Global Platform & Meta API Settings
        </h1>
        <p className="text-xs text-neutral-400 mt-1">
          Root configuration for Meta App ID, System User Tokens, global webhook ingress, and rate limiters.
        </p>
      </div>

      <div className="bg-neutral-950 border border-neutral-800 rounded-3xl p-6 space-y-5 text-xs text-neutral-300">
        <div>
          <label className="font-semibold text-white block mb-1">
            Meta Developer App ID
          </label>
          <input
            type="text"
            value={metaAppId}
            onChange={e => setMetaAppId(e.target.value)}
            className="w-full px-3 py-2 bg-neutral-900 border border-neutral-800 rounded-xl outline-none font-mono text-white"
          />
        </div>

        <div>
          <label className="font-semibold text-white block mb-1">
            Meta System User Permanent Token
          </label>
          <div className="flex items-center gap-2">
            <input
              type={showToken ? 'text' : 'password'}
              value={metaSystemUserToken}
              onChange={e => setMetaSystemUserToken(e.target.value)}
              className="flex-1 px-3 py-2 bg-neutral-900 border border-neutral-800 rounded-xl outline-none font-mono text-white"
            />
            <button
              type="button"
              onClick={() => setShowToken(!showToken)}
              className="p-2 text-neutral-400 hover:text-white bg-neutral-900 rounded-xl border border-neutral-800"
            >
              {showToken ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
          <p className="text-[10px] text-neutral-500 mt-1">
            Permitted scopes: `whatsapp_business_messaging`, `whatsapp_business_management`, `business_management`.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="font-semibold text-white block mb-1">
              Global Ingress Rate Limit (Req/sec)
            </label>
            <input
              type="number"
              value={globalRateLimit}
              onChange={e => setGlobalRateLimit(Number(e.target.value))}
              className="w-full px-3 py-2 bg-neutral-900 border border-neutral-800 rounded-xl outline-none font-mono text-white"
            />
          </div>

          <div className="flex items-center justify-between p-3.5 bg-neutral-900 rounded-2xl border border-neutral-800">
            <div>
              <p className="font-semibold text-white">Maintenance Mode</p>
              <p className="text-[10px] text-neutral-500 mt-0.5">Pause campaign launches</p>
            </div>
            <input
              type="checkbox"
              checked={maintenanceMode}
              onChange={e => {
                setMaintenanceMode(e.target.checked);
                addToast(e.target.checked ? 'Maintenance mode enabled' : 'Platform active', undefined, e.target.checked ? 'warning' : 'info');
              }}
              className="w-4 h-4 text-emerald-500 rounded"
            />
          </div>
        </div>

        <div className="pt-4 border-t border-neutral-800 flex justify-end">
          <button
            onClick={() => addToast('Global platform configurations saved to Redis cluster')}
            className="px-5 py-2 font-bold text-white bg-emerald-600 hover:bg-emerald-700 rounded-xl transition-colors shadow-xs"
          >
            Save Global Settings
          </button>
        </div>
      </div>
    </div>
  );
};