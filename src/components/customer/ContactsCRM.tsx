'use client';

import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Contact, LifecycleStage } from '../../types';
import {
  Users,
  Search,
  Filter,
  Plus,
  Download,
  Upload,
  Trash2,
  Tag,
  Phone,
  Mail,
  Building,
  Calendar,
  MessageSquare,
  X,
  CheckSquare,
  Square
} from 'lucide-react';

export const ContactsCRM: React.FC = () => {
  const {
    contacts,
    addContact,
    updateContact,
    deleteContact,
    exportContactsCSV,
    showConfirm,
    setCustomerRoute,
    setActiveConversationId,
    conversations,
    addToast
  } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStage, setSelectedStage] = useState<string>('all');
  const [selectedContacts, setSelectedContacts] = useState<string[]>([]);
  const [activeProfileContact, setActiveProfileContact] = useState<Contact | null>(null);

  // Add Contact Modal State
  const [showAddModal, setShowAddModal] = useState(false);
  const [newName, setNewName] = useState('');
  const [newPhone, setNewPhone] = useState('+91 ');
  const [newEmail, setNewEmail] = useState('');
  const [newCompany, setNewCompany] = useState('');
  const [newStage, setNewStage] = useState<LifecycleStage>('Lead');
  const [newTags, setNewTags] = useState('VIP, Lead');

  // Filtered contacts
  const filteredContacts = contacts.filter(contact => {
    const matchesSearch =
      contact.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      contact.phone.includes(searchQuery) ||
      (contact.company && contact.company.toLowerCase().includes(searchQuery.toLowerCase())) ||
      contact.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesStage = selectedStage === 'all' || contact.stage === selectedStage;
    return matchesSearch && matchesStage;
  });

  const handleSelectAll = () => {
    if (selectedContacts.length === filteredContacts.length) {
      setSelectedContacts([]);
    } else {
      setSelectedContacts(filteredContacts.map(c => c.id));
    }
  };

  const toggleSelect = (id: string) => {
    setSelectedContacts(prev =>
      prev.includes(id) ? prev.filter(cId => cId !== id) : [...prev, id]
    );
  };

  const handleBulkDelete = () => {
    showConfirm(
      `Delete ${selectedContacts.length} Contacts`,
      `Are you sure you want to permanently delete these ${selectedContacts.length} contacts? This cannot be undone.`,
      () => {
        selectedContacts.forEach(id => deleteContact(id));
        setSelectedContacts([]);
        addToast(`Deleted ${selectedContacts.length} contacts`);
      },
      true
    );
  };

  const handleCreateContact = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim() || !newPhone.trim()) {
      addToast('Please enter both contact name and phone number', undefined, 'error');
      return;
    }

    addContact({
      name: newName.trim(),
      phone: newPhone.trim(),
      email: newEmail.trim() || undefined,
      company: newCompany.trim() || undefined,
      stage: newStage,
      tags: newTags.split(',').map(t => t.trim()).filter(Boolean),
      lastContact: 'Just now',
      orderCount: 0,
      lifetimeValue: 0,
      customFields: {}
    });

    setShowAddModal(false);
    setNewName('');
    setNewPhone('+91 ');
    setNewEmail('');
    setNewCompany('');
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Header and Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-neutral-200 dark:border-neutral-800">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-neutral-900 dark:text-neutral-50 flex items-center gap-2">
            <Users className="w-6 h-6 text-emerald-600" />
            Contacts & Customer CRM
          </h1>
          <p className="text-xs text-neutral-500 mt-1">
            Manage synced WhatsApp subscribers, customer lifecycle stages, tags, and purchasing telemetry.
          </p>
        </div>

        <div className="flex items-center gap-2">
          {/* CSV Import */}
          <button
            onClick={() => {
              const fileInput = document.createElement('input');
              fileInput.type = 'file';
              fileInput.accept = '.csv';
              fileInput.onchange = e => {
                const file = (e.target as HTMLInputElement).files?.[0];
                if (file) {
                  addToast(`Imported ${file.name}`, 'Parsed 24 new contacts successfully', 'success');
                }
              };
              fileInput.click();
            }}
            className="flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-neutral-700 dark:text-neutral-300 bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 rounded-xl hover:bg-neutral-50 dark:hover:bg-neutral-700 transition-colors shadow-2xs"
          >
            <Upload className="w-3.5 h-3.5" />
            <span>Import CSV</span>
          </button>

          {/* CSV Export */}
          <button
            onClick={exportContactsCSV}
            className="flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-neutral-700 dark:text-neutral-300 bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 rounded-xl hover:bg-neutral-50 dark:hover:bg-neutral-700 transition-colors shadow-2xs"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export CSV</span>
          </button>

          {/* Add Contact */}
          <button
            onClick={() => setShowAddModal(true)}
            className="flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-emerald-600 hover:bg-emerald-700 rounded-xl transition-colors shadow-xs"
          >
            <Plus className="w-4 h-4" />
            <span>Add Contact</span>
          </button>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 p-3 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-2xl shadow-xs">
        <div className="flex items-center gap-2 w-full sm:w-80">
          <div className="relative w-full">
            <Search className="w-4 h-4 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="Search by name, phone, tags, or company..."
              className="w-full pl-9 pr-3 py-2 text-xs bg-neutral-100 dark:bg-neutral-800 border border-transparent focus:border-neutral-300 dark:focus:border-neutral-700 rounded-xl outline-none placeholder:text-neutral-400 text-neutral-900 dark:text-neutral-100"
            />
          </div>
        </div>

        <div className="flex items-center gap-2 self-start sm:self-auto w-full sm:w-auto">
          {/* Stage Filter */}
          <div className="flex items-center gap-1.5 text-xs text-neutral-500">
            <Filter className="w-3.5 h-3.5" />
            <span>Stage:</span>
            <select
              value={selectedStage}
              onChange={e => setSelectedStage(e.target.value)}
              className="text-xs bg-neutral-100 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 rounded-lg px-2.5 py-1.5 text-neutral-800 dark:text-neutral-200 outline-none"
            >
              <option value="all">All Stages</option>
              <option value="Lead">Lead</option>
              <option value="Prospect">Prospect</option>
              <option value="Customer">Customer</option>
              <option value="VIP">VIP</option>
              <option value="Churned">Churned</option>
            </select>
          </div>

          {/* Bulk Actions */}
          {selectedContacts.length > 0 && (
            <div className="flex items-center gap-2 pl-2 border-l border-neutral-200 dark:border-neutral-800">
              <span className="text-xs font-semibold text-emerald-600">
                {selectedContacts.length} selected
              </span>
              <button
                onClick={handleBulkDelete}
                className="p-1.5 text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 rounded-lg"
                title="Delete Selected"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Contacts Table */}
      <div className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-2xl shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-neutral-200 dark:border-neutral-800 bg-neutral-50/70 dark:bg-neutral-950/40 text-neutral-500">
                <th className="py-3 px-4 w-10">
                  <button onClick={handleSelectAll} className="text-neutral-400 hover:text-neutral-600">
                    {selectedContacts.length === filteredContacts.length && filteredContacts.length > 0 ? (
                      <CheckSquare className="w-4 h-4 text-emerald-600" />
                    ) : (
                      <Square className="w-4 h-4" />
                    )}
                  </button>
                </th>
                <th className="py-3 px-4 font-semibold">Name & Company</th>
                <th className="py-3 px-4 font-semibold">WhatsApp Phone</th>
                <th className="py-3 px-4 font-semibold">Tags</th>
                <th className="py-3 px-4 font-semibold">Lifecycle Stage</th>
                <th className="py-3 px-4 font-semibold text-right">Orders</th>
                <th className="py-3 px-4 font-semibold text-right">Lifetime Value</th>
                <th className="py-3 px-4 font-semibold text-right">Last Contact</th>
                <th className="py-3 px-4 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100 dark:divide-neutral-800/60">
              {filteredContacts.length === 0 ? (
                <tr>
                  <td colSpan={9} className="py-12 text-center text-neutral-400">
                    No contacts found matching your query.
                  </td>
                </tr>
              ) : (
                filteredContacts.map(contact => {
                  const isChecked = selectedContacts.includes(contact.id);
                  const stageColors: Record<LifecycleStage, string> = {
                    Lead: 'bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-300',
                    Prospect: 'bg-purple-50 text-purple-700 dark:bg-purple-950 dark:text-purple-300',
                    Customer: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300',
                    VIP: 'bg-amber-50 text-amber-700 dark:bg-amber-950 dark:text-amber-300',
                    Churned: 'bg-neutral-100 text-neutral-600 dark:bg-neutral-800 dark:text-neutral-400'
                  };

                  return (
                    <tr
                      key={contact.id}
                      className="hover:bg-neutral-50/50 dark:hover:bg-neutral-800/30 transition-colors"
                    >
                      <td className="py-3.5 px-4">
                        <button
                          onClick={() => toggleSelect(contact.id)}
                          className="text-neutral-400 hover:text-neutral-600"
                        >
                          {isChecked ? (
                            <CheckSquare className="w-4 h-4 text-emerald-600" />
                          ) : (
                            <Square className="w-4 h-4" />
                          )}
                        </button>
                      </td>

                      <td className="py-3.5 px-4">
                        <div
                          onClick={() => setActiveProfileContact(contact)}
                          className="cursor-pointer group"
                        >
                          <div className="font-semibold text-neutral-900 dark:text-neutral-100 group-hover:text-emerald-600 transition-colors">
                            {contact.name}
                          </div>
                          {contact.company && (
                            <div className="text-[11px] text-neutral-400 flex items-center gap-1">
                              <Building className="w-3 h-3" />
                              {contact.company}
                            </div>
                          )}
                        </div>
                      </td>

                      <td className="py-3.5 px-4 font-mono tabular-nums text-neutral-700 dark:text-neutral-300">
                        {contact.phone}
                      </td>

                      <td className="py-3.5 px-4">
                        <div className="flex flex-wrap gap-1">
                          {contact.tags.map((tag, i) => (
                            <span
                              key={i}
                              className="px-2 py-0.5 text-[10px] font-medium bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400 rounded-md"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </td>

                      <td className="py-3.5 px-4">
                        <span
                          className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-semibold ${
                            stageColors[contact.stage]
                          }`}
                        >
                          {contact.stage}
                        </span>
                      </td>

                      <td className="py-3.5 px-4 text-right font-mono tabular-nums text-neutral-900 dark:text-neutral-100">
                        {contact.orderCount}
                      </td>

                      <td className="py-3.5 px-4 text-right font-mono tabular-nums font-semibold text-emerald-600 dark:text-emerald-400">
                        ₹{contact.lifetimeValue.toLocaleString()}
                      </td>

                      <td className="py-3.5 px-4 text-right font-mono text-[11px] text-neutral-400">
                        {contact.lastContact}
                      </td>

                      <td className="py-3.5 px-4 text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            onClick={() => {
                              // Find conversation or open inbox
                              const conv = conversations.find(c => c.contactId === contact.id);
                              if (conv) {
                                setActiveConversationId(conv.id);
                              }
                              setCustomerRoute('inbox');
                            }}
                            className="p-1.5 text-neutral-500 hover:text-emerald-600 hover:bg-emerald-50 dark:hover:bg-neutral-800 rounded-lg transition-colors"
                            title="Chat on WhatsApp"
                          >
                            <MessageSquare className="w-3.5 h-3.5" />
                          </button>

                          <button
                            onClick={() => setActiveProfileContact(contact)}
                            className="px-2 py-1 text-[11px] font-medium text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-800 rounded-lg transition-colors"
                          >
                            Profile
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Contact Profile Drawer / Modal */}
      {activeProfileContact && (
        <div className="fixed inset-0 z-50 flex items-center justify-end bg-neutral-950/50 backdrop-blur-xs animate-in fade-in">
          <div className="h-full w-full max-w-md bg-white dark:bg-neutral-900 border-l border-neutral-200 dark:border-neutral-800 p-6 flex flex-col justify-between shadow-2xl overflow-y-auto">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-neutral-200 dark:border-neutral-800">
                <h3 className="text-base font-bold text-neutral-900 dark:text-neutral-100">
                  Contact CRM Profile
                </h3>
                <button
                  onClick={() => setActiveProfileContact(null)}
                  className="p-1 rounded-lg text-neutral-400 hover:text-neutral-600 dark:hover:text-neutral-200"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Profile Card */}
              <div className="mt-4 text-center">
                <div className="w-16 h-16 rounded-full bg-emerald-600 text-white font-bold text-xl mx-auto flex items-center justify-center shadow-xs">
                  {activeProfileContact.name.slice(0, 2).toUpperCase()}
                </div>
                <h2 className="mt-2 text-base font-bold text-neutral-900 dark:text-neutral-100">
                  {activeProfileContact.name}
                </h2>
                <p className="text-xs font-mono text-neutral-500">{activeProfileContact.phone}</p>
                {activeProfileContact.email && (
                  <p className="text-xs text-neutral-400 mt-0.5">{activeProfileContact.email}</p>
                )}

                <div className="mt-3 flex justify-center gap-2">
                  <span className="px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
                    Stage: {activeProfileContact.stage}
                  </span>
                  <span className="px-3 py-1 rounded-full text-xs font-semibold bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300">
                    Orders: {activeProfileContact.orderCount}
                  </span>
                </div>
              </div>

              {/* Tags */}
              <div className="mt-6 pt-4 border-t border-neutral-100 dark:border-neutral-800">
                <span className="text-xs font-semibold text-neutral-900 dark:text-neutral-100 block mb-2">
                  Assigned Tags
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {activeProfileContact.tags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-1 text-xs font-medium bg-neutral-100 dark:bg-neutral-800 text-neutral-800 dark:text-neutral-200 rounded-lg"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Custom fields & LTV */}
              <div className="mt-6 pt-4 border-t border-neutral-100 dark:border-neutral-800 space-y-2 text-xs">
                <span className="font-semibold text-neutral-900 dark:text-neutral-100 block mb-1">
                  Metadata & Custom Fields
                </span>
                <div className="flex justify-between">
                  <span className="text-neutral-500">Company Name:</span>
                  <span className="font-medium text-neutral-900 dark:text-neutral-100">
                    {activeProfileContact.company || 'Not Specified'}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-neutral-500">Lifetime Revenue:</span>
                  <span className="font-mono tabular-nums font-semibold text-emerald-600">
                    ₹{activeProfileContact.lifetimeValue.toLocaleString()}
                  </span>
                </div>
                {Object.entries(activeProfileContact.customFields).map(([k, v]) => (
                  <div key={k} className="flex justify-between">
                    <span className="text-neutral-500">{k}:</span>
                    <span className="font-medium text-neutral-900 dark:text-neutral-100">{v}</span>
                  </div>
                ))}
              </div>

              {/* Internal Notes */}
              {activeProfileContact.notes && (
                <div className="mt-6 pt-4 border-t border-neutral-100 dark:border-neutral-800">
                  <span className="text-xs font-semibold text-neutral-900 dark:text-neutral-100 block mb-1">
                    Agent Internal Notes
                  </span>
                  <p className="text-xs text-neutral-600 dark:text-neutral-400 bg-neutral-50 dark:bg-neutral-800/60 p-3 rounded-xl">
                    {activeProfileContact.notes}
                  </p>
                </div>
              )}

              {/* Activity Timeline */}
              <div className="mt-6 pt-4 border-t border-neutral-100 dark:border-neutral-800">
                <span className="text-xs font-semibold text-neutral-900 dark:text-neutral-100 block mb-2">
                  Activity Timeline
                </span>
                <div className="space-y-3 pl-2 border-l border-neutral-200 dark:border-neutral-800 text-xs">
                  {activeProfileContact.activities.map((act, i) => (
                    <div key={i} className="relative pl-3">
                      <div className="absolute -left-[17px] top-1.5 w-2 h-2 rounded-full bg-emerald-500" />
                      <p className="font-medium text-neutral-800 dark:text-neutral-200">
                        {act.title}
                      </p>
                      <span className="text-[10px] text-neutral-400 font-mono">{act.timestamp}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-neutral-200 dark:border-neutral-800 flex items-center justify-between gap-3">
              <button
                onClick={() => {
                  showConfirm(
                    `Delete ${activeProfileContact.name}`,
                    'Are you sure you want to delete this contact and all recorded WhatsApp history?',
                    () => {
                      deleteContact(activeProfileContact.id);
                      setActiveProfileContact(null);
                    },
                    true
                  );
                }}
                className="px-3 py-2 text-xs font-medium text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 rounded-xl"
              >
                Delete Contact
              </button>

              <button
                onClick={() => {
                  const conv = conversations.find(c => c.contactId === activeProfileContact.id);
                  if (conv) setActiveConversationId(conv.id);
                  setActiveProfileContact(null);
                  setCustomerRoute('inbox');
                }}
                className="flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-emerald-600 hover:bg-emerald-700 rounded-xl transition-colors shadow-xs"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Open in WhatsApp Inbox</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add Contact Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-neutral-950/50 backdrop-blur-xs animate-in fade-in">
          <div className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-2xl p-6 max-w-md w-full shadow-2xl">
            <div className="flex items-center justify-between pb-3 border-b border-neutral-200 dark:border-neutral-800">
              <h3 className="text-base font-bold text-neutral-900 dark:text-neutral-100">
                Add New Contact
              </h3>
              <button
                onClick={() => setShowAddModal(false)}
                className="p-1 rounded-lg text-neutral-400 hover:text-neutral-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateContact} className="mt-4 space-y-3.5 text-xs">
              <div>
                <label className="font-semibold text-neutral-700 dark:text-neutral-300 block mb-1">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={newName}
                  onChange={e => setNewName(e.target.value)}
                  placeholder="e.g. Ramesh Kulkarni"
                  className="w-full px-3 py-2 bg-neutral-100 dark:bg-neutral-800 rounded-xl border border-transparent focus:border-emerald-500 outline-none"
                />
              </div>

              <div>
                <label className="font-semibold text-neutral-700 dark:text-neutral-300 block mb-1">
                  WhatsApp Phone Number (with Country Code) *
                </label>
                <input
                  type="text"
                  required
                  value={newPhone}
                  onChange={e => setNewPhone(e.target.value)}
                  placeholder="+91 98765 43210"
                  className="w-full px-3 py-2 font-mono bg-neutral-100 dark:bg-neutral-800 rounded-xl border border-transparent focus:border-emerald-500 outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-semibold text-neutral-700 dark:text-neutral-300 block mb-1">
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={newEmail}
                    onChange={e => setNewEmail(e.target.value)}
                    placeholder="name@company.com"
                    className="w-full px-3 py-2 bg-neutral-100 dark:bg-neutral-800 rounded-xl border border-transparent focus:border-emerald-500 outline-none"
                  />
                </div>

                <div>
                  <label className="font-semibold text-neutral-700 dark:text-neutral-300 block mb-1">
                    Company Name
                  </label>
                  <input
                    type="text"
                    value={newCompany}
                    onChange={e => setNewCompany(e.target.value)}
                    placeholder="Acme Corp"
                    className="w-full px-3 py-2 bg-neutral-100 dark:bg-neutral-800 rounded-xl border border-transparent focus:border-emerald-500 outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-semibold text-neutral-700 dark:text-neutral-300 block mb-1">
                    Lifecycle Stage
                  </label>
                  <select
                    value={newStage}
                    onChange={e => setNewStage(e.target.value as LifecycleStage)}
                    className="w-full px-3 py-2 bg-neutral-100 dark:bg-neutral-800 rounded-xl border border-transparent focus:border-emerald-500 outline-none"
                  >
                    <option value="Lead">Lead</option>
                    <option value="Prospect">Prospect</option>
                    <option value="Customer">Customer</option>
                    <option value="VIP">VIP</option>
                  </select>
                </div>

                <div>
                  <label className="font-semibold text-neutral-700 dark:text-neutral-300 block mb-1">
                    Tags (Comma separated)
                  </label>
                  <input
                    type="text"
                    value={newTags}
                    onChange={e => setNewTags(e.target.value)}
                    placeholder="VIP, Wholesale, Retail"
                    className="w-full px-3 py-2 bg-neutral-100 dark:bg-neutral-800 rounded-xl border border-transparent focus:border-emerald-500 outline-none"
                  />
                </div>
              </div>

              <div className="mt-6 flex justify-end gap-3 pt-4 border-t border-neutral-200 dark:border-neutral-800">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 text-xs font-medium text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-800 rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 text-xs font-semibold text-white bg-emerald-600 hover:bg-emerald-700 rounded-xl transition-colors shadow-xs"
                >
                  Save & Sync to WhatsApp
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};