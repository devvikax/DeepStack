'use client';

import React, { useState, useTransition } from 'react';
import { updateLeadStatus, updateLeadNotes, deleteLead } from '@/app/actions/leads';
import { 
  Search, 
  Trash2, 
  FileSpreadsheet, 
  MessageSquare, 
  ChevronDown, 
  ChevronUp, 
  Clock, 
  Calendar,
  Save,
  CheckCircle,
  Building,
  DollarSign
} from 'lucide-react';

interface Lead {
  id: string;
  name: string;
  email: string;
  company: string | null;
  interest: string;
  budget: string;
  message: string;
  status: string;
  notes: string | null;
  createdAt: Date;
  updatedAt: Date;
}

interface LeadsDashboardClientProps {
  initialLeads: Lead[];
}

export default function LeadsDashboardClient({ initialLeads }: LeadsDashboardClientProps) {
  const [leads, setLeads] = useState<Lead[]>(initialLeads);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [expandedLeadId, setExpandedLeadId] = useState<string | null>(null);
  const [editingNotes, setEditingNotes] = useState<{ [key: string]: string }>({});
  const [isPending, startTransition] = useTransition();

  // Handle status update
  const handleStatusChange = async (id: string, newStatus: string) => {
    startTransition(async () => {
      const res = await updateLeadStatus(id, newStatus);
      if (res.success) {
        setLeads(prev => prev.map(l => l.id === id ? { ...l, status: newStatus } : l));
      } else {
        alert('Failed to update status');
      }
    });
  };

  // Handle notes input change
  const handleNotesChange = (id: string, text: string) => {
    setEditingNotes(prev => ({ ...prev, [id]: text }));
  };

  // Save notes to DB
  const handleSaveNotes = async (id: string) => {
    const text = editingNotes[id];
    if (text === undefined) return;
    
    startTransition(async () => {
      const res = await updateLeadNotes(id, text);
      if (res.success) {
        setLeads(prev => prev.map(l => l.id === id ? { ...l, notes: text } : l));
        // Clear edit state tracker
        const updatedEditing = { ...editingNotes };
        delete updatedEditing[id];
        setEditingNotes(updatedEditing);
      } else {
        alert('Failed to save notes');
      }
    });
  };

  // Delete lead
  const handleDeleteLead = async (id: string) => {
    if (!confirm('Are you sure you want to permanently delete this lead? This cannot be undone.')) {
      return;
    }
    startTransition(async () => {
      const res = await deleteLead(id);
      if (res.success) {
        setLeads(prev => prev.filter(l => l.id !== id));
      } else {
        alert('Failed to delete lead');
      }
    });
  };

  // Filter and Search Logic
  const filteredLeads = leads.filter(lead => {
    const matchesSearch = 
      lead.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      lead.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (lead.company || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
      lead.message.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === 'ALL' || lead.status === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

  // Export to CSV
  const exportToCSV = () => {
    const headers = ['Date', 'Name', 'Email', 'Company', 'Service Interest', 'Budget', 'Status', 'Notes', 'Message'];
    const rows = filteredLeads.map(lead => [
      new Date(lead.createdAt).toLocaleDateString(),
      lead.name,
      lead.email,
      lead.company || 'N/A',
      lead.interest,
      lead.budget,
      lead.status,
      lead.notes || '',
      lead.message.replace(/"/g, '""') // Escape double quotes
    ]);

    const csvContent = 
      "data:text/csv;charset=utf-8," + 
      [headers.join(','), ...rows.map(e => e.map(val => `"${val}"`).join(','))].join('\n');
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `deepstack_leads_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Lifecycle status badge helper
  const getStatusBadgeClass = (status: string) => {
    switch (status) {
      case 'NEW':
        return 'bg-blue-500/10 text-blue-400 border border-blue-500/20';
      case 'CONTACTED':
        return 'bg-amber-500/10 text-amber-400 border border-amber-500/20';
      case 'PROPOSAL_SENT':
        return 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/20';
      case 'WON':
        return 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20';
      case 'LOST':
        return 'bg-rose-500/10 text-rose-400 border border-rose-500/20';
      default:
        return 'bg-gray-500/10 text-gray-400 border border-gray-500/20';
    }
  };

  return (
    <div className="space-y-6">
      {/* Top action section */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white font-sans">
            Inbound Leads Inbox
          </h1>
          <p className="text-gray-400 text-sm font-sans mt-1">
            Persisted contacts, project inquiries, and sales lifecycle tracking.
          </p>
        </div>
        <button
          onClick={exportToCSV}
          disabled={filteredLeads.length === 0}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-emerald-500/20 bg-emerald-500/5 hover:bg-emerald-500/10 text-emerald-400 text-xs font-semibold cursor-pointer transition-all disabled:opacity-50"
        >
          <FileSpreadsheet className="w-4 h-4" />
          <span>Export CSV</span>
        </button>
      </div>

      {/* Filters & Search */}
      <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 bg-[#0d1527]/50 border border-white/5 p-4 rounded-2xl backdrop-blur-md">
        {/* Search */}
        <div className="sm:col-span-8 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
          <input
            type="text"
            placeholder="Search by name, email, company, or details..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-[#070b16] border border-white/10 rounded-xl text-white placeholder-gray-500 text-xs focus:outline-none focus:border-violet-500 transition-all font-sans"
          />
        </div>

        {/* Status Filter */}
        <div className="sm:col-span-4">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="w-full px-4 py-2.5 bg-[#070b16] border border-white/10 rounded-xl text-white text-xs focus:outline-none focus:border-violet-500 transition-all font-sans"
          >
            <option value="ALL">All Statuses</option>
            <option value="NEW">New Inquiries</option>
            <option value="CONTACTED">Contacted</option>
            <option value="PROPOSAL_SENT">Proposal Sent</option>
            <option value="WON">Won (Client)</option>
            <option value="LOST">Lost / Archived</option>
          </select>
        </div>
      </div>

      {/* Table Card */}
      <div className="bg-[#0d1527]/40 border border-white/5 rounded-2xl overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/5 bg-[#070b16]/40 text-gray-400 text-[10px] uppercase font-bold tracking-wider font-mono">
                <th className="py-4 px-6">Source Date</th>
                <th className="py-4 px-6">Prospect</th>
                <th className="py-4 px-6">Service & Budget</th>
                <th className="py-4 px-6">Status Lifecycle</th>
                <th className="py-4 px-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 font-sans text-xs">
              {filteredLeads.length === 0 ? (
                <tr>
                  <td colSpan={5} className="py-12 text-center text-gray-500 font-sans">
                    No leads found matching your criteria.
                  </td>
                </tr>
              ) : (
                filteredLeads.map((lead) => {
                  const isExpanded = expandedLeadId === lead.id;
                  const currentNotes = editingNotes[lead.id] !== undefined ? editingNotes[lead.id] : (lead.notes || '');
                  const hasUnsavedNotes = editingNotes[lead.id] !== undefined;

                  return (
                    <React.Fragment key={lead.id}>
                      {/* Main Lead Row */}
                      <tr className="hover:bg-white/5 transition-colors group">
                        <td className="py-4 px-6 text-gray-400">
                          <div className="flex items-center gap-1.5 font-mono text-[11px]">
                            <Calendar className="w-3.5 h-3.5 text-gray-500" />
                            <span>{new Date(lead.createdAt).toLocaleDateString()}</span>
                          </div>
                        </td>
                        <td className="py-4 px-6">
                          <div className="font-bold text-white text-sm">{lead.name}</div>
                          <div className="text-gray-400 font-mono text-[11px] mt-0.5">{lead.email}</div>
                          {lead.company && (
                            <div className="flex items-center gap-1 text-[10px] text-violet-400 mt-1 font-semibold">
                              <Building className="w-3 h-3" />
                              <span>{lead.company}</span>
                            </div>
                          )}
                        </td>
                        <td className="py-4 px-6">
                          <div className="text-gray-200 font-semibold">{lead.interest}</div>
                          <div className="flex items-center gap-0.5 text-emerald-400 mt-1 font-semibold">
                            <DollarSign className="w-3.5 h-3.5" />
                            <span>{lead.budget}</span>
                          </div>
                        </td>
                        <td className="py-4 px-6">
                          <select
                            value={lead.status}
                            onChange={(e) => handleStatusChange(lead.id, e.target.value)}
                            className={`px-3 py-1.5 rounded-lg text-xs font-semibold focus:outline-none cursor-pointer ${getStatusBadgeClass(lead.status)}`}
                          >
                            <option value="NEW" className="bg-[#0d1527] text-blue-400">New</option>
                            <option value="CONTACTED" className="bg-[#0d1527] text-amber-400">Contacted</option>
                            <option value="PROPOSAL_SENT" className="bg-[#0d1527] text-indigo-400">Proposal</option>
                            <option value="WON" className="bg-[#0d1527] text-emerald-400">Won</option>
                            <option value="LOST" className="bg-[#0d1527] text-rose-400">Lost</option>
                          </select>
                        </td>
                        <td className="py-4 px-6 text-right">
                          <div className="flex items-center justify-end gap-2">
                            <button
                              onClick={() => setExpandedLeadId(isExpanded ? null : lead.id)}
                              className="p-2 rounded-lg border border-white/5 bg-white/5 text-gray-400 hover:text-white transition-colors cursor-pointer"
                              title="View inquiry message"
                            >
                              {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                            </button>
                            <button
                              onClick={() => handleDeleteLead(lead.id)}
                              className="p-2 rounded-lg border border-red-500/10 bg-red-500/5 text-red-400 hover:text-red-300 hover:bg-red-500/10 transition-colors cursor-pointer"
                              title="Delete Lead"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>

                      {/* Expandable Project Details & Internal Notes */}
                      {isExpanded && (
                        <tr>
                          <td colSpan={5} className="py-4 px-8 bg-[#070b16]/30 border-b border-white/5">
                            <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                              {/* Message Details */}
                              <div className="md:col-span-7 space-y-3">
                                <div className="flex items-center gap-1.5 text-xs text-violet-400 font-semibold uppercase tracking-wider font-mono">
                                  <MessageSquare className="w-4 h-4" />
                                  <span>Client Project Message</span>
                                </div>
                                <div className="bg-[#070b16]/75 border border-white/5 rounded-xl p-4 text-gray-300 leading-relaxed font-sans text-xs whitespace-pre-wrap">
                                  {lead.message}
                                </div>
                              </div>

                              {/* Internal Operations Notes */}
                              <div className="md:col-span-5 space-y-3">
                                <div className="flex items-center justify-between">
                                  <div className="flex items-center gap-1.5 text-xs text-amber-400 font-semibold uppercase tracking-wider font-mono">
                                    <Clock className="w-4 h-4" />
                                    <span>Internal Operations Notes</span>
                                  </div>
                                  {hasUnsavedNotes && (
                                    <button
                                      onClick={() => handleSaveNotes(lead.id)}
                                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-amber-500/15 border border-amber-500/30 text-amber-400 text-[10px] font-bold hover:bg-amber-500/25 transition-all cursor-pointer"
                                    >
                                      <Save className="w-3.5 h-3.5" />
                                      <span>Save Notes</span>
                                    </button>
                                  )}
                                </div>
                                <div className="relative">
                                  <textarea
                                    value={currentNotes}
                                    onChange={(e) => handleNotesChange(lead.id, e.target.value)}
                                    placeholder="Add internal pipeline follow-up notes, proposal links, meeting action items..."
                                    rows={4}
                                    className="w-full p-3 bg-[#070b16] border border-white/10 rounded-xl text-white placeholder-gray-600 text-xs focus:outline-none focus:border-amber-500 transition-all font-sans resize-none"
                                  />
                                </div>
                              </div>
                            </div>
                          </td>
                        </tr>
                      )}
                    </React.Fragment>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
