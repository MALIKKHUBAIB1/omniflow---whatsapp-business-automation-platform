'use client';

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { CustomerLayout } from './components/layout/CustomerLayout';
import { AdminLayout } from './components/layout/AdminLayout';
import { ToastContainer } from './components/common/ToastContainer';
import { ConfirmDialog } from './components/common/ConfirmDialog';

// Customer Views
import { DashboardHome } from './components/customer/DashboardHome';
import { SharedInbox } from './components/customer/SharedInbox';
import { ContactsCRM } from './components/customer/ContactsCRM';
import { CampaignsView } from './components/customer/CampaignsView';
import { ChatbotBuilder } from './components/customer/ChatbotBuilder';
import { AIAgentView } from './components/customer/AIAgentView';
import { TemplatesView } from './components/customer/TemplatesView';
import { CatalogView } from './components/customer/CatalogView';
import { IntegrationsView } from './components/customer/IntegrationsView';
import { AnalyticsView } from './components/customer/AnalyticsView';
import { TeamView } from './components/customer/TeamView';
import { BillingView } from './components/customer/BillingView';
import { SettingsView } from './components/customer/SettingsView';

// Super Admin Views
import { AdminOverview } from './components/admin/AdminOverview';
import { AdminBusinesses } from './components/admin/AdminBusinesses';
import { AdminWhatsApp } from './components/admin/AdminWhatsApp';
import { AdminSubscriptions } from './components/admin/AdminSubscriptions';
import { AdminUsage } from './components/admin/AdminUsage';
import { AdminAIUsage } from './components/admin/AdminAIUsage';
import { AdminSystemHealth } from './components/admin/AdminSystemHealth';
import { AdminAuditLogs } from './components/admin/AdminAuditLogs';
import { AdminSettings } from './components/admin/AdminSettings';

const AppContent: React.FC = () => {
  const { viewMode, customerRoute, adminRoute } = useApp();

  if (viewMode === 'admin') {
    return (
      <AdminLayout>
        {adminRoute === 'admin-overview' && <AdminOverview />}
        {adminRoute === 'admin-businesses' && <AdminBusinesses />}
        {adminRoute === 'admin-whatsapp' && <AdminWhatsApp />}
        {adminRoute === 'admin-subscriptions' && <AdminSubscriptions />}
        {adminRoute === 'admin-usage' && <AdminUsage />}
        {adminRoute === 'admin-ai-usage' && <AdminAIUsage />}
        {adminRoute === 'admin-system-health' && <AdminSystemHealth />}
        {adminRoute === 'admin-audit-logs' && <AdminAuditLogs />}
        {adminRoute === 'admin-settings' && <AdminSettings />}
      </AdminLayout>
    );
  }

  return (
    <CustomerLayout>
      {customerRoute === 'dashboard' && <DashboardHome />}
      {customerRoute === 'inbox' && <SharedInbox />}
      {customerRoute === 'contacts' && <ContactsCRM />}
      {customerRoute === 'campaigns' && <CampaignsView />}
      {customerRoute === 'chatbots' && <ChatbotBuilder />}
      {customerRoute === 'ai-agent' && <AIAgentView />}
      {customerRoute === 'templates' && <TemplatesView />}
      {customerRoute === 'catalog' && <CatalogView />}
      {customerRoute === 'integrations' && <IntegrationsView />}
      {customerRoute === 'analytics' && <AnalyticsView />}
      {customerRoute === 'team' && <TeamView />}
      {customerRoute === 'billing' && <BillingView />}
      {customerRoute === 'settings' && <SettingsView />}
    </CustomerLayout>
  );
};

export default function App() {
  return (
    <AppProvider>
      <AppContent />
      <ToastContainer />
      <ConfirmDialog />
    </AppProvider>
  );
}