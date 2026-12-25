'use client';

import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { ScrollText, Search, ShieldAlert, AlertTriangle, Info, Download } from 'lucide-react';

export const AdminAuditLogs: React.FC = () => {
  const { auditLogs, addToast } = useApp();
  const [search, setSearch] = useState('');

  const filteredLogs = auditLogs.filter(
    l =>
      l.action.toLowerCase().includes(search.toLowerCase()) ||
      l.targetBusiness.toLowerCase().includes(search.toLowerCase()) ||
      l.details.toLowerCase().includes(search.toLowerCase()) ||
      l.ipAddress.includes(search)
  );

  const handleExportAudit = () => {
    const csv =
      'data:text/csv;charset=utf-8,Timestamp,Admin,Action,Target Business,IP Address,Details\n' +
      auditLogs
        .map(
          l =>
            `"${l.timestamp}","${l.adminName}","${l.action}","${l.targetBusiness}","${l.ipAddress}","${l.details}"`
        )
        .join('\n');
    const encodedUri = encodeURI(csv);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `platform_audit_trail_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    addToast('Audit log export generated');
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-neutral-800">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-white flex items-center gap-2">
            <ScrollText className="w-6 h-6 text-emerald-400" />
            Security & Operational Audit Trails
          </h1>
          <p className="text-xs text-neutral-400 mt-1">
            Immutable logs of all sensitive admin interventions, tenant account status changes, token rotations, and billing events.
          </p>
        </div>

        <button
          onClick={handleExportAudit}
          className="flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold text-white bg-neutral-800 hover:bg-neutral-700 rounded-xl transition-colors shrink-0"
        >
          <Download className="w-3.5 h-3.5" />
          <span>Export Audit Log</span>
        </button>
      </div>

      <div className="p-3 bg-neutral-950 border border-neutral-800 rounded-2xl flex items-center gap-2 text-xs">
        <Search className="w-3.5 h-3.5 text-neutral-400" />
        <input
          type="text"
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Search by action, business, IP address, or details..."
          className="w-full bg-transparent outline-none text-white placeholder:text-neutral-500"
        />
      </div>

      <div className="bg-neutral-950 border border-neutral-800 rounded-2xl overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs font-mono">
            <thead>
              <tr className="border-b border-neutral-800 bg-neutral-900/60 text-neutral-400 font-sans font-semibold">
                <th className="py-3 px-4">Timestamp</th>
                <th className="py-3 px-4">Admin Actor</th>
                <th className="py-3 px-4">Event Action</th>
                <th className="py-3 px-4">Target Business</th>
                <th className="py-3 px-4">IP Address</th>
                <th className="py-3 px-4">Details</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-800/80">
              {filteredLogs.map(log => {
                const levelBadge = {
                  info: 'text-blue-400',
                  warning: 'text-amber-400',
                  critical: 'text-rose-400 font-bold'
                }[log.level];

                return (
                  <tr key={log.id} className="hover:bg-neutral-900/40 transition-colors">
                    <td className="py-3.5 px-4 text-neutral-400 tabular-nums">
                      {log.timestamp}
                    </td>
                    <td className="py-3.5 px-4 font-sans text-neutral-300 font-medium">
                      {log.adminName}
                    </td>
                    <td className={`py-3.5 px-4 ${levelBadge}`}>
                      {log.action}
                    </td>
                    <td className="py-3.5 px-4 font-sans text-white font-medium">
                      {log.targetBusiness}
                    </td>
                    <td className="py-3.5 px-4 text-neutral-400">
                      {log.ipAddress}
                    </td>
                    <td className="py-3.5 px-4 font-sans text-neutral-300 max-w-sm">
                      {log.details}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};