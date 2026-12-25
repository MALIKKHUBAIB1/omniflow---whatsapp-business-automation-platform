'use client';

import React from 'react';

interface EmptyStateProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  action?: {
    label: string;
    onClick: () => void;
  };
}

export const EmptyState: React.FC<EmptyStateProps> = ({ icon, title, description, action }) => {
  return (
    <div className="flex flex-col items-center justify-center p-8 sm:p-12 text-center rounded-2xl border border-dashed border-neutral-200 dark:border-neutral-800 bg-neutral-50/50 dark:bg-neutral-900/30">
      <div className="p-3 bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700/60 rounded-2xl text-neutral-500 dark:text-neutral-400 shadow-xs mb-3">
        {icon}
      </div>
      <h3 className="text-sm font-semibold text-neutral-900 dark:text-neutral-100">{title}</h3>
      <p className="mt-1 text-xs text-neutral-500 dark:text-neutral-400 max-w-sm leading-relaxed">
        {description}
      </p>
      {action && (
        <button
          onClick={action.onClick}
          className="mt-4 px-3.5 py-1.5 text-xs font-medium text-white bg-emerald-600 hover:bg-emerald-700 rounded-lg shadow-xs transition-colors"
        >
          {action.label}
        </button>
      )}
    </div>
  );
};

export const TableSkeleton: React.FC<{ rows?: number }> = ({ rows = 5 }) => {
  return (
    <div className="w-full space-y-3 p-4 animate-pulse">
      <div className="h-9 bg-neutral-200 dark:bg-neutral-800 rounded-lg w-full mb-4" />
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="flex items-center gap-4 py-2 border-b border-neutral-100 dark:border-neutral-800/60">
          <div className="w-4 h-4 bg-neutral-200 dark:bg-neutral-800 rounded" />
          <div className="w-32 h-4 bg-neutral-200 dark:bg-neutral-800 rounded" />
          <div className="flex-1 h-4 bg-neutral-100 dark:bg-neutral-800/50 rounded" />
          <div className="w-20 h-4 bg-neutral-200 dark:bg-neutral-800 rounded" />
          <div className="w-16 h-4 bg-neutral-100 dark:bg-neutral-800/50 rounded" />
        </div>
      ))}
    </div>
  );
};