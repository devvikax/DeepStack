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
        return 'bg-blue-500 text-white border-[1.5px] border-black shadow-[1.5px_1.5px_0px_0px_#000000]';
      case 'CONTACTED':
        return 'bg-accent-secondary text-black border-[1.5px] border-black shadow-[1.5px_1.5px_0px_0px_#000000]';
      case 'PROPOSAL_SENT':
        return 'bg-accent text-white border-[1.5px] border-black shadow-[1.5px_1.5px_0px_0px_#000000]';
      case 'WON':
        return 'bg-success text-white border-[1.5px] border-black shadow-[1.5px_1.5px_0px_0px_#000000]';
      case 'LOST':
        return 'bg-red-500 text-white border-[1.5px] border-black shadow-[1.5px_1.5px_0px_0px_#000000]';
      default:
        return 'bg-surface-muted text-text-primary border-[1.5px] border-black shadow-[1.5px_1.5px_0px_0px_#000000]';
    }
  };

  return (
    <div className="space-y-6">
      {/* Top action section */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black tracking-tight text-text-primary font-display">
            Inbound Leads Inbox
          </h1>
          <p className="text-text-secondary font-semibold text-sm font-sans mt-1">
            Persisted contacts, project inquiries, and sales lifecycle tracking.
          </p>
        </div>
        <button
          onClick={exportToCSV}
          disabled={filteredLeads.length === 0}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border-[2.5px] border-black bg-surface text-text-primary font-mono text-xs font-black hover:bg-accent-secondary hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[4px_4px_0px_0px_#000000] active:translate-x-[1px] active:translate-y-[1px] active:shadow-[1px_1px_0px_0px_#000000] shadow-[2.5px_2.5px_0px_0px_#000000] transition-all cursor-pointer disabled:opacity-50"
        >
          <FileSpreadsheet className="w-4 h-4" />
          <span>Export CSV</span>
        </button>
      </div>

      {/* Filters & Search */}
      <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 bg-surface border-[3px] border-black p-4 rounded-2xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] dark:shadow-[4px_4px_0px_0px_var(--accent)]">
        {/* Search */}
        <div className="sm:col-span-8 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-primary" />
          <input
            type="text"
            placeholder="Search by name, email, company, or details..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-surface-muted text-text-primary placeholder-text-muted border-[2px] border-black rounded-xl text-xs font-semibold focus:outline-none focus:bg-surface focus:shadow-[2px_2px_0px_0px_var(--accent)] transition-all font-sans"
          />
        </div>

        {/* Status Filter */}
        <div className="sm:col-span-4 relative">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="w-full px-4 py-2.5 bg-surface-muted text-text-primary border-[2px] border-black rounded-xl text-xs font-semibold focus:outline-none focus:bg-surface focus:shadow-[2px_2px_0px_0px_var(--accent)] transition-all font-sans appearance-none cursor-pointer"
          >
            <option value="ALL">All Statuses</option>
            <option value="NEW">New Inquiries</option>
            <option value="CONTACTED">Contacted</option>
            <option value="PROPOSAL_SENT">Proposal Sent</option>
            <option value="WON">Won (Client)</option>
            <option value="LOST">Lost / Archived</option>
          </select>
          <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-text-primary">
            <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
          </div>
        </div>
      </div>

      {/* Table Card */}
      <div className="bg-surface border-[3.5px] border-black rounded-2xl overflow-hidden shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] dark:shadow-[6px_6px_0px_0px_var(--accent)]">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b-[2.5px] border-black bg-surface-muted text-text-primary text-[10px] uppercase font-black tracking-wider font-mono">
                <th className="py-4 px-6">Source Date</th>
                <th className="py-4 px-6">Prospect</th>
                <th className="py-4 px-6">Service & Budget</th>
                <th className="py-4 px-6">Status Lifecycle</th>
                <th className="py-4 px-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y-[1.5px] divide-black font-sans text-xs text-text-secondary">
              {filteredLeads.length === 0 ? (
                <tr>
                  <td colSpan={5} className="py-12 text-center text-text-muted font-bold font-sans">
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
                      <tr className="hover:bg-surface-muted transition-colors group">
                        <td className="py-4 px-6 text-text-primary">
                          <div className="flex items-center gap-1.5 font-mono font-bold text-[11px]">
                            <Calendar className="w-3.5 h-3.5 text-text-muted" />
                            <span>{new Date(lead.createdAt).toLocaleDateString()}</span>
                          </div>
                        </td>
                        <td className="py-4 px-6">
                          <div className="font-mono font-black text-text-primary text-sm">{lead.name}</div>
                          <div className="text-text-muted font-mono font-semibold text-[11px] mt-0.5">{lead.email}</div>
                          {lead.company && (
                            <div className="flex items-center gap-1 text-[10px] text-accent mt-1.5 font-bold">
                              <Building className="w-3.5 h-3.5" />
                              <span>{lead.company}</span>
                            </div>
                          )}
                        </td>
                        <td className="py-4 px-6">
                          <div className="text-text-primary font-bold">{lead.interest}</div>
                          <div className="flex items-center gap-0.5 text-success mt-1.5 font-black font-mono">
                            <DollarSign className="w-3.5 h-3.5" />
                            <span>{lead.budget}</span>
                          </div>
                        </td>
                        <td className="py-4 px-6">
                          <div className="relative inline-block w-40">
                            <select
                              value={lead.status}
                              onChange={(e) => handleStatusChange(lead.id, e.target.value)}
                              className={`w-full px-3 py-1.5 border-[1.5px] border-black rounded-lg text-xs font-mono font-black uppercase focus:outline-none cursor-pointer appearance-none ${getStatusBadgeClass(lead.status)}`}
                            >
                              <option value="NEW" className="bg-surface text-text-primary">New</option>
                              <option value="CONTACTED" className="bg-surface text-text-primary">Contacted</option>
                              <option value="PROPOSAL_SENT" className="bg-surface text-text-primary">Proposal</option>
                              <option value="WON" className="bg-surface text-text-primary">Won</option>
                              <option value="LOST" className="bg-surface text-text-primary">Lost</option>
                            </select>
                            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-current">
                              <svg className="fill-current h-3 w-3" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
                            </div>
                          </div>
                        </td>
                        <td className="py-4 px-6 text-right">
                          <div className="flex items-center justify-end gap-2">
                            <button
                              onClick={() => setExpandedLeadId(isExpanded ? null : lead.id)}
                              className="p-2 rounded-xl border-[2px] border-black bg-surface text-text-primary hover:bg-accent-secondary hover:translate-x-[-1px] hover:translate-y-[-1px] hover:shadow-[2px_2px_0px_0px_#000000] active:translate-x-[0.5px] active:translate-y-[0.5px] active:shadow-[0.5px_0.5px_0px_0px_#000000] shadow-[1.5px_1.5px_0px_0px_#000000] transition-all cursor-pointer"
                              title="View inquiry message"
                            >
                              {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                            </button>
                            <button
                              onClick={() => handleDeleteLead(lead.id)}
                              className="p-2 rounded-xl border-[2px] border-black bg-red-500 text-white hover:translate-x-[-1px] hover:translate-y-[-1px] hover:shadow-[2px_2px_0px_0px_#000000] active:translate-x-[0.5px] active:translate-y-[0.5px] active:shadow-[0.5px_0.5px_0px_0px_#000000] shadow-[1.5px_1.5px_0px_0px_#000000] transition-all cursor-pointer"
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
                          <td colSpan={5} className="py-5 px-8 bg-surface-muted/50 border-b-[2px] border-black">
                            <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                              {/* Message Details */}
                              <div className="md:col-span-7 space-y-3">
                                <div className="flex items-center gap-1.5 text-xs text-accent font-black uppercase tracking-wider font-mono">
                                  <MessageSquare className="w-4 h-4" />
                                  <span>Client Project Message</span>
                                </div>
                                <div className="bg-surface border-[2px] border-black rounded-xl p-4 text-text-primary leading-relaxed font-sans text-xs whitespace-pre-wrap shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                                  {lead.message}
                                </div>
                              </div>

                              {/* Internal Operations Notes */}
                              <div className="md:col-span-5 space-y-3">
                                <div className="flex items-center justify-between">
                                  <div className="flex items-center gap-1.5 text-xs text-text-primary font-black uppercase tracking-wider font-mono">
                                    <Clock className="w-4 h-4" />
                                    <span>Internal Operations Notes</span>
                                  </div>
                                  {hasUnsavedNotes && (
                                    <button
                                      onClick={() => handleSaveNotes(lead.id)}
                                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border-[1.5px] border-black bg-accent-secondary text-black text-[10px] font-black font-mono hover:translate-x-[-1px] hover:translate-y-[-1px] hover:shadow-[2px_2px_0px_0px_#000000] shadow-[1px_1px_0px_0px_#000000] transition-all cursor-pointer"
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
                                    className="w-full p-3 bg-surface border-[2px] border-black rounded-xl text-text-primary placeholder-text-muted text-xs font-semibold focus:outline-none focus:shadow-[2px_2px_0px_0px_var(--accent)] transition-all font-sans resize-none shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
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
