'use client';

import React, { useState, useEffect, useTransition } from 'react';
import { 
  getConsultations,
  getSlots,
  getBlockedDates,
  getConsultationAnalytics,
  addSlot,
  bulkGenerateSlots,
  updateSlot,
  deleteSlot,
  blockDate,
  unblockDate,
  updateConsultationStatus,
  getEmailLogs,
  resendEmail,
  ConsultationUpdateInput,
  BulkSlotInput
} from '@/app/actions/consultations';
import { 
  Calendar as CalendarIcon, 
  Clock, 
  Trash2, 
  Eye, 
  Plus, 
  TrendingUp, 
  Sliders, 
  Lock, 
  Unlock, 
  AlertCircle, 
  User, 
  Building,
  CheckCircle,
  XCircle,
  FileText,
  DollarSign,
  Briefcase,
  ExternalLink,
  ChevronRight,
  Filter,
  Mail,
  Phone
} from 'lucide-react';

export default function AdminConsultationsPage() {
  const [activeTab, setActiveTab] = useState<'analytics' | 'requests' | 'slots' | 'blocked' | 'email-logs'>('requests');
  
  // States for data
  const [consultations, setConsultations] = useState<any[]>([]);
  const [slots, setSlots] = useState<any[]>([]);
  const [blockedDates, setBlockedDates] = useState<any[]>([]);
  const [emailLogs, setEmailLogs] = useState<any[]>([]);
  const [isResending, setIsResending] = useState<string | null>(null);
  const [analytics, setAnalytics] = useState<any>({
    total: 0,
    pending: 0,
    approved: 0,
    scheduled: 0,
    completed: 0,
    rejected: 0,
    cancelled: 0,
    conversionRate: 0,
    totalEmailsSent: 0,
    failedDeliveries: 0,
    pendingDeliveries: 0,
    deliverySuccessRate: 0
  });

  const [isLoading, setIsLoading] = useState(true);
  const [isPending, startTransition] = useTransition();

  // Filters for requests
  const [statusFilter, setStatusFilter] = useState<string>('All');
  const [priorityFilter, setPriorityFilter] = useState<string>('All');

  // Single Slot form state
  const [newSlotDate, setNewSlotDate] = useState('');
  const [newSlotTime, setNewSlotTime] = useState('10:00 AM - 10:30 AM');

  // Bulk Slots form state
  const [bulkStart, setBulkStart] = useState('');
  const [bulkEnd, setBulkEnd] = useState('');
  const [bulkDays, setBulkDays] = useState<number[]>([1, 2, 3, 4, 5]); // Mon-Fri
  const [bulkTimes, setBulkTimes] = useState<string>('10:00 AM - 10:30 AM, 11:00 AM - 11:30 AM, 02:00 PM - 02:30 PM, 03:00 PM - 03:30 PM');

  // Block date form state
  const [blockNewDate, setBlockNewDate] = useState('');
  const [blockReason, setBlockReason] = useState('');
  const [isHoliday, setIsHoliday] = useState(false);

  // Review consultation modal state
  const [reviewedConsultation, setReviewedConsultation] = useState<any | null>(null);
  const [updateStatus, setUpdateStatus] = useState('Pending');
  const [meetLink, setMeetLink] = useState('');
  const [duration, setDuration] = useState('30 minutes');
  const [internalNotes, setInternalNotes] = useState('');

  // Fetch all data on load
  const loadAllData = async () => {
    setIsLoading(true);
    try {
      const [consList, slotsList, blockedList, stats, logsList] = await Promise.all([
        getConsultations(),
        getSlots(),
        getBlockedDates(),
        getConsultationAnalytics(),
        getEmailLogs()
      ]);
      setConsultations(consList);
      setSlots(slotsList);
      setBlockedDates(blockedList);
      setAnalytics(stats);
      setEmailLogs(logsList);
    } catch (error) {
      console.error('Failed to load admin consultations data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  // Resend action handler
  const handleResendEmail = async (id: string) => {
    setIsResending(id);
    try {
      const res = await resendEmail(id);
      if (res.success) {
        alert('Email resent successfully!');
        await loadAllData();
      } else {
        alert(res.error || 'Failed to resend email.');
      }
    } catch (err: any) {
      alert(err.message || 'Failed to resend email.');
    } finally {
      setIsResending(null);
    }
  };

  useEffect(() => {
    loadAllData();
  }, []);

  // Handler for single slot creation
  const handleAddSingleSlot = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSlotDate || !newSlotTime.trim()) {
      alert('Please fill in both date and time slot.');
      return;
    }
    
    const res = await addSlot({ date: newSlotDate, timeSlot: newSlotTime.trim() });
    if (res.success) {
      alert('Time slot created successfully!');
      setNewSlotDate('');
      loadAllData();
    } else {
      alert(res.error || 'Failed to create slot.');
    }
  };

  // Handler for bulk slot generation
  const handleBulkGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!bulkStart || !bulkEnd) {
      alert('Please select start and end dates.');
      return;
    }
    if (bulkDays.length === 0) {
      alert('Please select at least one day of the week.');
      return;
    }

    const timesArray = bulkTimes
      .split(',')
      .map(t => t.trim())
      .filter(t => t.length > 0);

    if (timesArray.length === 0) {
      alert('Please enter at least one time slot.');
      return;
    }

    const input: BulkSlotInput = {
      startDate: bulkStart,
      endDate: bulkEnd,
      daysOfWeek: bulkDays,
      timeSlots: timesArray
    };

    const res = await bulkGenerateSlots(input);
    if (res.success) {
      alert(`Bulk slots generation complete! Created ${res.count} slots.`);
      setBulkStart('');
      setBulkEnd('');
      loadAllData();
    } else {
      alert(res.error || 'Failed to bulk generate slots.');
    }
  };

  const handleToggleDay = (day: number) => {
    setBulkDays(prev => 
      prev.includes(day) ? prev.filter(d => d !== day) : [...prev, day]
    );
  };

  // Handler for disabling/enabling slot
  const handleToggleSlotDisabled = async (id: string, currentVal: boolean) => {
    const res = await updateSlot(id, { isDisabled: !currentVal });
    if (res.success) {
      loadAllData();
    } else {
      alert(res.error || 'Failed to update slot.');
    }
  };

  // Handler for slot deletion
  const handleDeleteSlot = async (id: string) => {
    if (!confirm('Are you sure you want to delete this slot? If booked, the booking might be affected.')) {
      return;
    }
    const res = await deleteSlot(id);
    if (res.success) {
      loadAllData();
    } else {
      alert(res.error || 'Failed to delete slot.');
    }
  };

  // Handler for blocking date
  const handleBlockDate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!blockNewDate) {
      alert('Please select a date to block.');
      return;
    }

    const res = await blockDate({
      date: blockNewDate,
      reason: blockReason.trim() || undefined,
      isHoliday
    });

    if (res.success) {
      alert('Date blocked successfully!');
      setBlockNewDate('');
      setBlockReason('');
      setIsHoliday(false);
      loadAllData();
    } else {
      alert(res.error || 'Failed to block date.');
    }
  };

  // Handler for unblocking date
  const handleUnblockDate = async (id: string) => {
    const res = await unblockDate(id);
    if (res.success) {
      loadAllData();
    } else {
      alert(res.error || 'Failed to unblock date.');
    }
  };

  // Open consultation review modal
  const handleOpenReview = (cons: any) => {
    setReviewedConsultation(cons);
    setUpdateStatus(cons.status);
    setMeetLink(cons.meetLink || '');
    setDuration(cons.duration || '30 minutes');
    setInternalNotes(cons.internalNotes || '');
  };

  // Submit consultation review update
  const handleUpdateStatus = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewedConsultation) return;

    if ((updateStatus === 'Approved' || updateStatus === 'Scheduled') && !meetLink.trim()) {
      alert('Please provide a Google Meet link for approved or scheduled meetings.');
      return;
    }

    const input: ConsultationUpdateInput = {
      status: updateStatus,
      meetLink: meetLink.trim() || undefined,
      duration: duration.trim() || undefined,
      internalNotes: internalNotes.trim() || undefined
    };

    const res = await updateConsultationStatus(reviewedConsultation.id, input);
    if (res.success) {
      alert(`Consultation status updated to ${updateStatus}!`);
      setReviewedConsultation(null);
      loadAllData();
    } else {
      alert(res.error || 'Failed to update status.');
    }
  };

  // Filter logic
  const filteredRequests = consultations.filter(item => {
    const statusMatch = statusFilter === 'All' || item.status === statusFilter;
    const priorityMatch = priorityFilter === 'All' || item.priority === priorityFilter;
    return statusMatch && priorityMatch;
  });

  const consultationEmailLogs = emailLogs.filter(log => log.consultationId === reviewedConsultation?.id);

  // Helper styles
  const getPriorityColor = (priority: string) => {
    switch(priority) {
      case 'High': return 'bg-red-500 text-white border-[1.5px] border-black shadow-[1.5px_1.5px_0px_0px_#000000]';
      case 'Medium': return 'bg-yellow-500 text-black border-[1.5px] border-black shadow-[1.5px_1.5px_0px_0px_#000000]';
      default: return 'bg-blue-500 text-white border-[1.5px] border-black shadow-[1.5px_1.5px_0px_0px_#000000]';
    }
  };

  const getStatusColor = (status: string) => {
    switch(status) {
      case 'Approved':
      case 'Scheduled': return 'bg-success text-white border-[1.5px] border-black shadow-[1.5px_1.5px_0px_0px_#000000]';
      case 'Completed': return 'bg-accent text-white border-[1.5px] border-black shadow-[1.5px_1.5px_0px_0px_#000000]';
      case 'Rejected':
      case 'Cancelled': return 'bg-red-500 text-white border-[1.5px] border-black shadow-[1.5px_1.5px_0px_0px_#000000]';
      default: return 'bg-yellow-500 text-black border-[1.5px] border-black shadow-[1.5px_1.5px_0px_0px_#000000]';
    }
  };

  return (
    <div className="space-y-8 select-none">
      
      {/* Title block */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b-[3px] border-black pb-5">
        <div>
          <h1 className="text-2xl font-black text-text-primary tracking-tight font-display">
            Consultations Manager
          </h1>
          <p className="text-xs font-semibold text-text-secondary mt-1">
            Manage Google Meet booking requests, availability slots, and calendar blockages.
          </p>
        </div>
        
        <button
          onClick={loadAllData}
          className="px-3.5 py-1.5 rounded-xl border-[2px] border-black bg-surface text-text-primary font-mono text-xs font-black hover:bg-accent-secondary hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[3px_3px_0px_0px_#000000] active:translate-x-[1px] active:translate-y-[1px] active:shadow-[1px_1px_0px_0px_#000000] shadow-[2.5px_2.5px_0px_0px_#000000] transition-all self-start sm:self-auto cursor-pointer"
        >
          <span>Refresh Data</span>
        </button>
      </div>

      {/* Tabs list */}
      <div className="flex border-b-[2.5px] border-black flex-wrap gap-2.5 pb-2.5">
        <button
          onClick={() => setActiveTab('requests')}
          className={`px-5 py-3 text-xs font-mono font-black tracking-wider uppercase border-[2.5px] rounded-xl transition-all ${
            activeTab === 'requests'
              ? 'border-black bg-accent text-white shadow-[2.5px_2.5px_0px_0px_#000000] translate-y-[-1px]'
              : 'border-transparent text-text-secondary hover:text-text-primary hover:bg-surface-muted hover:border-black hover:shadow-[2.5px_2.5px_0px_0px_#000000]'
          }`}
        >
          Booking Requests ({consultations.filter(c => c.status === 'Pending').length} Pending)
        </button>
        <button
          onClick={() => setActiveTab('slots')}
          className={`px-5 py-3 text-xs font-mono font-black tracking-wider uppercase border-[2.5px] rounded-xl transition-all ${
            activeTab === 'slots'
              ? 'border-black bg-accent text-white shadow-[2.5px_2.5px_0px_0px_#000000] translate-y-[-1px]'
              : 'border-transparent text-text-secondary hover:text-text-primary hover:bg-surface-muted hover:border-black hover:shadow-[2.5px_2.5px_0px_0px_#000000]'
          }`}
        >
          Time Slots ({slots.filter(s => !s.isBooked && !s.isDisabled).length} Free)
        </button>
        <button
          onClick={() => setActiveTab('blocked')}
          className={`px-5 py-3 text-xs font-mono font-black tracking-wider uppercase border-[2.5px] rounded-xl transition-all ${
            activeTab === 'blocked'
              ? 'border-black bg-accent text-white shadow-[2.5px_2.5px_0px_0px_#000000] translate-y-[-1px]'
              : 'border-transparent text-text-secondary hover:text-text-primary hover:bg-surface-muted hover:border-black hover:shadow-[2.5px_2.5px_0px_0px_#000000]'
          }`}
        >
          Blocked Dates & Holidays
        </button>
        <button
          onClick={() => setActiveTab('email-logs')}
          className={`px-5 py-3 text-xs font-mono font-black tracking-wider uppercase border-[2.5px] rounded-xl transition-all ${
            activeTab === 'email-logs'
              ? 'border-black bg-accent text-white shadow-[2.5px_2.5px_0px_0px_#000000] translate-y-[-1px]'
              : 'border-transparent text-text-secondary hover:text-text-primary hover:bg-surface-muted hover:border-black hover:shadow-[2.5px_2.5px_0px_0px_#000000]'
          }`}
        >
          Email Logs
        </button>
        <button
          onClick={() => setActiveTab('analytics')}
          className={`px-5 py-3 text-xs font-mono font-black tracking-wider uppercase border-[2.5px] rounded-xl transition-all ${
            activeTab === 'analytics'
              ? 'border-black bg-accent text-white shadow-[2.5px_2.5px_0px_0px_#000000] translate-y-[-1px]'
              : 'border-transparent text-text-secondary hover:text-text-primary hover:bg-surface-muted hover:border-black hover:shadow-[2.5px_2.5px_0px_0px_#000000]'
          }`}
        >
          Analytics Summary
        </button>
      </div>

      {isLoading ? (
        <div className="h-64 border-[3px] border-black bg-surface rounded-2xl flex flex-col items-center justify-center gap-2 shadow-[4px_4px_0px_0px_#000000]">
          <div className="w-6 h-6 border-2 border-violet-500 border-t-transparent rounded-full animate-spin" />
          <span className="text-xs font-mono font-bold text-text-muted">Loading data feeds...</span>
        </div>
      ) : (
        <div className="space-y-6">
          
          {/* TAB 1: ANALYTICS */}
          {activeTab === 'analytics' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              
              {/* Card 1 */}
              <div className="p-5 bg-surface border-[3px] border-black rounded-2xl flex flex-col gap-2 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] dark:shadow-[4px_4px_0px_0px_var(--accent)]">
                <span className="text-[10px] font-mono text-text-muted font-black uppercase tracking-wider">Total Requests</span>
                <span className="text-3xl font-display font-black text-text-primary">{analytics.total}</span>
                <span className="text-[11px] font-semibold text-text-secondary leading-none">Overall bookings received</span>
              </div>

              {/* Card 2 */}
              <div className="p-5 bg-surface border-[3px] border-black rounded-2xl flex flex-col gap-2 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] dark:shadow-[4px_4px_0px_0px_var(--accent)]">
                <span className="text-[10px] font-mono text-yellow-500 font-black uppercase tracking-wider">Pending Review</span>
                <span className="text-3xl font-display font-black text-yellow-500">{analytics.pending}</span>
                <span className="text-[11px] font-semibold text-text-secondary leading-none">Awaiting admin actions</span>
              </div>

              {/* Card 3 */}
              <div className="p-5 bg-surface border-[3px] border-black rounded-2xl flex flex-col gap-2 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] dark:shadow-[4px_4px_0px_0px_var(--accent)]">
                <span className="text-[10px] font-mono text-success font-black uppercase tracking-wider">Scheduled Meetings</span>
                <span className="text-3xl font-display font-black text-success">
                  {analytics.approved + analytics.scheduled}
                </span>
                <span className="text-[11px] font-semibold text-text-secondary leading-none">Approved/Scheduled calls</span>
              </div>

              {/* Card 4 */}
              <div className="p-5 bg-surface border-[3px] border-black rounded-2xl flex flex-col gap-2 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] dark:shadow-[4px_4px_0px_0px_var(--accent)]">
                <span className="text-[10px] font-mono text-accent font-black uppercase tracking-wider">Conversion Rate</span>
                <div className="flex items-baseline gap-1.5">
                  <span className="text-3xl font-display font-black text-accent">{analytics.conversionRate}%</span>
                  <TrendingUp className="w-4 h-4 text-violet-400" />
                </div>
                <span className="text-[11px] font-semibold text-text-secondary leading-none">Approved/Scheduled / Total</span>
              </div>

              {/* Tally Stats breakdown */}
              <div className="col-span-1 sm:col-span-2 lg:col-span-4 p-5 bg-surface border-[3.5px] border-black rounded-2xl flex flex-col gap-4 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] dark:shadow-[6px_6px_0px_0px_var(--accent)]">
                <h3 className="text-sm font-mono font-black text-text-primary tracking-wide border-b-[2px] border-black pb-2">Status Counts Tally</h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 text-center">
                  <div className="p-3 bg-surface-muted rounded-xl border-[2px] border-black shadow-[2px_2px_0px_0px_#000000]">
                    <span className="text-[9px] font-mono text-text-muted font-bold uppercase tracking-wider">Pending</span>
                    <span className="block text-lg font-display font-black text-text-primary mt-1">{analytics.pending}</span>
                  </div>
                  <div className="p-3 bg-surface-muted rounded-xl border-[2px] border-black shadow-[2px_2px_0px_0px_#000000]">
                    <span className="text-[9px] font-mono text-text-muted font-bold uppercase tracking-wider">Approved</span>
                    <span className="block text-lg font-display font-black text-text-primary mt-1">{analytics.approved}</span>
                  </div>
                  <div className="p-3 bg-surface-muted rounded-xl border-[2px] border-black shadow-[2px_2px_0px_0px_#000000]">
                    <span className="text-[9px] font-mono text-text-muted font-bold uppercase tracking-wider">Scheduled</span>
                    <span className="block text-lg font-display font-black text-text-primary mt-1">{analytics.scheduled}</span>
                  </div>
                  <div className="p-3 bg-surface-muted rounded-xl border-[2px] border-black shadow-[2px_2px_0px_0px_#000000]">
                    <span className="text-[9px] font-mono text-text-muted font-bold uppercase tracking-wider">Completed</span>
                    <span className="block text-lg font-display font-black text-text-primary mt-1">{analytics.completed}</span>
                  </div>
                  <div className="p-3 bg-surface-muted rounded-xl border-[2px] border-black shadow-[2px_2px_0px_0px_#000000]">
                    <span className="text-[9px] font-mono text-text-muted font-bold uppercase tracking-wider">Rejected</span>
                    <span className="block text-lg font-display font-black text-text-primary mt-1">{analytics.rejected}</span>
                  </div>
                  <div className="p-3 bg-surface-muted rounded-xl border-[2px] border-black shadow-[2px_2px_0px_0px_#000000]">
                    <span className="text-[9px] font-mono text-text-muted font-bold uppercase tracking-wider">Cancelled</span>
                    <span className="block text-lg font-display font-black text-text-primary mt-1">{analytics.cancelled}</span>
                  </div>
                </div>
              </div>

              {/* Section Header: Email Notifications Analytics */}
              <div className="col-span-1 sm:col-span-2 lg:col-span-4 border-t-[2.5px] border-black pt-4 mt-2">
                <h3 className="text-sm font-display font-black text-text-primary tracking-wide flex items-center gap-2">
                  <Mail className="w-4 h-4 text-violet-400" />
                  <span>Email Notification Workflows</span>
                </h3>
              </div>

              {/* Email Card 1 */}
              <div className="p-5 bg-surface border-[3px] border-black rounded-2xl flex flex-col gap-2 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] dark:shadow-[4px_4px_0px_0px_var(--accent)]">
                <span className="text-[10px] font-mono text-text-muted font-black uppercase tracking-wider">Total Emails Sent</span>
                <span className="text-3xl font-display font-black text-text-primary">{analytics.totalEmailsSent || 0}</span>
                <span className="text-[11px] font-semibold text-text-secondary leading-none">Successful dispatches via Resend</span>
              </div>

              {/* Email Card 2 */}
              <div className="p-5 bg-surface border-[3px] border-black rounded-2xl flex flex-col gap-2 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] dark:shadow-[4px_4px_0px_0px_var(--accent)]">
                <span className="text-[10px] font-mono text-red-500 font-black uppercase tracking-wider">Failed Deliveries</span>
                <span className="text-3xl font-display font-black text-red-500">{analytics.failedDeliveries || 0}</span>
                <span className="text-[11px] font-semibold text-text-secondary leading-none">Errors / Undelivered logs</span>
              </div>

              {/* Email Card 3 */}
              <div className="p-5 bg-surface border-[3px] border-black rounded-2xl flex flex-col gap-2 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] dark:shadow-[4px_4px_0px_0px_var(--accent)]">
                <span className="text-[10px] font-mono text-yellow-500 font-black uppercase tracking-wider">Pending Queue</span>
                <span className="text-3xl font-display font-black text-yellow-500">{analytics.pendingDeliveries || 0}</span>
                <span className="text-[11px] font-semibold text-text-secondary leading-none">Queued or retrying emails</span>
              </div>

              {/* Email Card 4 */}
              <div className="p-5 bg-surface border-[3px] border-black rounded-2xl flex flex-col gap-2 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] dark:shadow-[4px_4px_0px_0px_var(--accent)]">
                <span className="text-[10px] font-mono text-emerald-400 font-bold uppercase tracking-wider">Delivery Success Rate</span>
                <div className="flex items-baseline gap-1.5">
                  <span className="text-3xl font-extrabold text-emerald-400">{analytics.deliverySuccessRate ?? 0}%</span>
                  <CheckCircle className="w-4.5 h-4.5 text-emerald-400" />
                </div>
                <span className="text-[11px] font-semibold text-text-secondary leading-none">Sent vs total attempts</span>
              </div>

            </div>
          )}

          {/* TAB 2: REQUESTS */}
          {activeTab === 'requests' && (
            <div className="space-y-4">
              
              {/* Filters header */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-surface border-[2.5px] border-black p-4 rounded-2xl shadow-[4px_4px_0px_0px_#000000]">
                <div className="flex items-center gap-2">
                  <Filter className="w-4 h-4 text-violet-400" />
                  <span className="text-xs font-bold text-text-primary">Filter Requests:</span>
                </div>
                
                <div className="flex items-center gap-3 w-full sm:w-auto">
                  <div className="flex-1 sm:flex-initial">
                    <select
                      value={statusFilter}
                      onChange={(e) => setStatusFilter(e.target.value)}
                      className="w-full sm:w-36 p-2 bg-surface-muted text-text-primary border-[2px] border-black rounded-xl text-xs font-semibold focus:outline-none focus:bg-surface focus:shadow-[2px_2px_0px_0px_var(--accent)] transition-all cursor-pointer"
                    >
                      <option value="All">All Statuses</option>
                      <option value="Pending">Pending</option>
                      <option value="Approved">Approved</option>
                      <option value="Scheduled">Scheduled</option>
                      <option value="Completed">Completed</option>
                      <option value="Rejected">Rejected</option>
                      <option value="Cancelled">Cancelled</option>
                    </select>
                  </div>

                  <div className="flex-1 sm:flex-initial">
                    <select
                      value={priorityFilter}
                      onChange={(e) => setPriorityFilter(e.target.value)}
                      className="w-full sm:w-36 p-2 bg-surface-muted text-text-primary border-[2px] border-black rounded-xl text-xs font-semibold focus:outline-none focus:bg-surface focus:shadow-[2px_2px_0px_0px_var(--accent)] transition-all cursor-pointer"
                    >
                      <option value="All">All Priorities</option>
                      <option value="High">High</option>
                      <option value="Medium">Medium</option>
                      <option value="Low">Low</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Requests Table */}
              <div className="bg-surface border-[3.5px] border-black rounded-2xl overflow-hidden shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] dark:shadow-[6px_6px_0px_0px_var(--accent)]">
                {filteredRequests.length === 0 ? (
                  <div className="p-12 text-center text-gray-500 text-xs">
                    No consultation requests found matching filters.
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse text-xs">
                      <thead>
                        <tr className="border-b-[2.5px] border-black bg-surface-muted text-text-primary font-mono font-black uppercase">
                          <th className="p-4 font-semibold uppercase tracking-wider">Ref ID</th>
                          <th className="p-4 font-semibold uppercase tracking-wider">Client Info</th>
                          <th className="p-4 font-semibold uppercase tracking-wider">Date & Time</th>
                          <th className="p-4 font-semibold uppercase tracking-wider">Lead Score</th>
                          <th className="p-4 font-semibold uppercase tracking-wider">Priority</th>
                          <th className="p-4 font-semibold uppercase tracking-wider">Status</th>
                          <th className="p-4 font-semibold uppercase tracking-wider text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {filteredRequests.map(item => (
                          <tr key={item.id} className="border-b-[1.5px] border-black hover:bg-surface-muted transition-colors">
                            <td className="p-4 font-mono font-bold text-violet-400">
                              {item.referenceId}
                            </td>
                            <td className="p-4">
                              <div className="flex flex-col">
                                <span className="font-mono font-black text-text-primary">{item.name}</span>
                                <span className="text-text-muted font-mono text-[11px] mt-0.5">{item.email}</span>
                                <span className="text-text-secondary font-semibold text-[10px] mt-0.5">{item.service}</span>
                              </div>
                            </td>
                            <td className="p-4">
                              <div className="flex flex-col">
                                <span className="font-sans font-bold text-text-primary">{item.slot.date}</span>
                                <span className="text-text-muted font-mono font-semibold text-[10px] mt-0.5">{item.slot.timeSlot}</span>
                              </div>
                            </td>
                            <td className="p-4 font-mono font-black text-text-primary">
                              {item.leadScore} pts
                            </td>
                            <td className="p-4">
                              <span className={`px-2.5 py-0.5 rounded text-[10px] font-mono font-black uppercase inline-block ${getPriorityColor(item.priority)}`}>
                                {item.priority}
                              </span>
                            </td>
                            <td className="p-4">
                              <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-black uppercase inline-block ${getStatusColor(item.status)}`}>
                                {item.status}
                              </span>
                            </td>
                            <td className="p-4 text-right">
                              <button
                                onClick={() => handleOpenReview(item)}
                                className="px-3 py-1.5 rounded-xl border-[2px] border-black bg-accent text-white font-mono text-xs font-black hover:translate-x-[-1px] hover:translate-y-[-1px] hover:shadow-[2px_2px_0px_0px_#000000] active:translate-x-[0.5px] active:translate-y-[0.5px] active:shadow-[0.5px_0.5px_0px_0px_#000000] shadow-[1.5px_1.5px_0px_0px_#000000] transition-all cursor-pointer inline-flex items-center gap-1.5"
                              >
                                <Eye className="w-3.5 h-3.5" />
                                <span>Review</span>
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>

            </div>
          )}

          {/* TAB 3: SLOTS MANAGEMENT */}
          {activeTab === 'slots' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              
              {/* Left Column: List slots */}
              <div className="lg:col-span-8 space-y-4">
                <div className="bg-surface border-[3.5px] border-black rounded-2xl overflow-hidden shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] dark:shadow-[6px_6px_0px_0px_var(--accent)]">
                  <h3 className="p-4 bg-surface-muted border-b-[2.5px] border-black text-sm font-mono font-black text-text-primary tracking-wide">
                    Configured Availability Slots
                  </h3>
                  
                  {slots.length === 0 ? (
                    <div className="p-12 text-center text-gray-500 text-xs">
                      No availability slots configured yet. Use forms on the right to add them.
                    </div>
                  ) : (
                    <div className="overflow-x-auto max-h-[550px] overflow-y-auto">
                      <table className="w-full text-left border-collapse text-xs">
                        <thead>
                          <tr className="border-b-[2.5px] border-black bg-surface-muted text-text-primary font-mono font-black uppercase">
                            <th className="p-4 font-semibold uppercase tracking-wider">Date</th>
                            <th className="p-4 font-semibold uppercase tracking-wider">Time Slot</th>
                            <th className="p-4 font-semibold uppercase tracking-wider">Booked?</th>
                            <th className="p-4 font-semibold uppercase tracking-wider">Status</th>
                            <th className="p-4 font-semibold uppercase tracking-wider text-right">Actions</th>
                          </tr>
                        </thead>
                        <tbody>
                          {slots.map(slot => (
                            <tr key={slot.id} className="border-b-[1.5px] border-black hover:bg-surface-muted transition-colors">
                              <td className="p-4 font-semibold text-white">
                                {slot.date}
                              </td>
                              <td className="p-4 font-mono text-gray-300">
                                {slot.timeSlot}
                              </td>
                              <td className="p-4">
                                {slot.isBooked ? (
                                  <div className="flex flex-col">
                                    <span className="text-red-400 font-bold">Yes (Locked)</span>
                                    {slot.consultation && (
                                      <span className="text-[10px] text-gray-500 font-mono mt-0.5">
                                        Ref: {slot.consultation.referenceId}
                                      </span>
                                    )}
                                  </div>
                                ) : (
                                  <span className="text-green-400 font-semibold">No (Free)</span>
                                )}
                              </td>
                              <td className="p-4">
                                <span className={`px-2 py-0.5 rounded border text-[9px] font-bold ${
                                  slot.isDisabled 
                                    ? 'bg-red-500/10 text-red-400 border-red-500/20' 
                                    : 'bg-green-500/10 text-green-400 border-green-500/20'
                                }`}>
                                  {slot.isDisabled ? 'Disabled' : 'Enabled'}
                                </span>
                              </td>
                              <td className="p-4 text-right space-x-2">
                                <button
                                  onClick={() => handleToggleSlotDisabled(slot.id, slot.isDisabled)}
                                  className={`px-2 py-1 rounded text-[10px] font-bold border transition-colors ${
                                    slot.isDisabled
                                      ? 'bg-green-500/10 border-green-500/20 text-green-400 hover:bg-green-500/20'
                                      : 'bg-yellow-500/10 border-yellow-500/20 text-yellow-400 hover:bg-yellow-500/20'
                                  }`}
                                >
                                  {slot.isDisabled ? 'Enable' : 'Disable'}
                                </button>
                                <button
                                  onClick={() => handleDeleteSlot(slot.id)}
                                  className="p-1 rounded bg-red-500/10 hover:bg-red-500/25 border border-red-500/20 text-red-400 transition-colors inline-flex items-center"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              </div>

              {/* Right Column: Add Forms */}
              <div className="lg:col-span-4 space-y-6">
                
                {/* Form 1: Add Single Slot */}
                <div className="bg-surface border-[3px] border-black p-5 rounded-2xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] dark:shadow-[4px_4px_0px_0px_var(--accent)] flex flex-col gap-4">
                  <h3 className="text-sm font-mono font-black text-text-primary tracking-wide border-b-[2px] border-black pb-2">
                    Add Single Availability Slot
                  </h3>
                  <form onSubmit={handleAddSingleSlot} className="flex flex-col gap-3.5">
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-mono text-text-primary uppercase font-bold">DATE (YYYY-MM-DD)</label>
                      <input
                        type="date"
                        value={newSlotDate}
                        onChange={(e) => setNewSlotDate(e.target.value)}
                        className="w-full p-2.5 bg-surface-muted text-text-primary placeholder-text-muted border-[2.5px] border-black rounded-xl text-xs font-semibold focus:outline-none focus:bg-surface focus:shadow-[2px_2px_0px_0px_var(--accent)] transition-all"
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-mono text-text-primary uppercase font-bold">TIME SLOT TEXT</label>
                      <input
                        type="text"
                        placeholder="e.g. 10:00 AM - 10:30 AM"
                        value={newSlotTime}
                        onChange={(e) => setNewSlotTime(e.target.value)}
                        className="w-full p-2.5 bg-surface-muted font-mono text-text-primary placeholder-text-muted border-[2.5px] border-black rounded-xl text-xs font-semibold focus:outline-none focus:bg-surface focus:shadow-[2px_2px_0px_0px_var(--accent)] transition-all"
                      />
                    </div>
                    <button
                      type="submit"
                      className="w-full py-2.5 rounded-xl border-[2.5px] border-black bg-accent text-white font-mono text-xs font-black hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[3px_3px_0px_0px_#000000] active:translate-x-[1px] active:translate-y-[1px] active:shadow-[1px_1px_0px_0px_#000000] shadow-[2.5px_2.5px_0px_0px_#000000] transition-all flex items-center justify-center gap-1.5 cursor-pointer mt-2"
                    >
                      <Plus className="w-4 h-4" />
                      <span>Add Slot</span>
                    </button>
                  </form>
                </div>

                {/* Form 2: Bulk Generate */}
                <div className="bg-surface border-[3px] border-black p-5 rounded-2xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] dark:shadow-[4px_4px_0px_0px_var(--accent)] flex flex-col gap-4">
                  <h3 className="text-sm font-mono font-black text-text-primary tracking-wide border-b-[2px] border-black pb-2">
                    Bulk Generate Weekly Slots
                  </h3>
                  <form onSubmit={handleBulkGenerate} className="flex flex-col gap-4">
                    <div className="grid grid-cols-2 gap-3">
                      <div className="flex flex-col gap-1.5">
                        <label className="text-[9px] font-mono text-text-primary uppercase font-bold">START DATE</label>
                        <input
                          type="date"
                          value={bulkStart}
                          onChange={(e) => setBulkStart(e.target.value)}
                          className="w-full p-2.5 bg-surface-muted text-text-primary placeholder-text-muted border-[2.5px] border-black rounded-xl text-xs font-semibold focus:outline-none focus:bg-surface focus:shadow-[2px_2px_0px_0px_var(--accent)] transition-all"
                        />
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <label className="text-[9px] font-mono text-text-primary uppercase font-bold">END DATE</label>
                        <input
                          type="date"
                          value={bulkEnd}
                          onChange={(e) => setBulkEnd(e.target.value)}
                          className="w-full p-2.5 bg-surface-muted text-text-primary placeholder-text-muted border-[2.5px] border-black rounded-xl text-xs font-semibold focus:outline-none focus:bg-surface focus:shadow-[2px_2px_0px_0px_var(--accent)] transition-all"
                        />
                      </div>
                    </div>

                    {/* Days select */}
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[9px] font-mono text-text-primary uppercase font-bold">RECURRENCE DAYS</label>
                      <div className="flex flex-wrap gap-2.5">
                        {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map((day, idx) => {
                          const isSel = bulkDays.includes(idx);
                          return (
                            <button
                              key={day}
                              type="button"
                              onClick={() => handleToggleDay(idx)}
                              className={`w-7 h-7 rounded-lg text-[10px] font-mono font-black border-[2px] border-black transition-all flex items-center justify-center cursor-pointer shadow-[1.5px_1.5px_0px_0px_#000000] ${
                                isSel
                                  ? 'bg-accent text-white'
                                  : 'bg-surface-muted text-text-primary hover:bg-accent-secondary'
                              }`}
                            >
                              {day}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label className="text-[9px] font-mono text-text-primary uppercase font-bold">SLOTS (COMMA SEPARATED)</label>
                      <textarea
                        rows={3}
                        value={bulkTimes}
                        onChange={(e) => setBulkTimes(e.target.value)}
                        placeholder="e.g. 10:00 AM - 10:30 AM, 11:00 AM - 11:30 AM"
                        className="w-full p-2.5 bg-surface-muted font-mono text-text-primary placeholder-text-muted border-[2.5px] border-black rounded-xl text-xs font-semibold focus:outline-none focus:bg-surface focus:shadow-[2px_2px_0px_0px_var(--accent)] transition-all resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full py-2.5 rounded-xl border-[2.5px] border-black bg-accent text-white font-mono text-xs font-black hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[3px_3px_0px_0px_#000000] active:translate-x-[1px] active:translate-y-[1px] active:shadow-[1px_1px_0px_0px_#000000] shadow-[2.5px_2.5px_0px_0px_#000000] transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <Sliders className="w-4 h-4" />
                      <span>Bulk Generate</span>
                    </button>
                  </form>
                </div>

              </div>
            </div>
          )}

          {/* TAB 4: BLOCKED DATES */}
          {activeTab === 'blocked' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              
              {/* Left Column: Blocked List */}
              <div className="lg:col-span-8 space-y-4">
                <div className="bg-surface border-[3.5px] border-black rounded-2xl overflow-hidden shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] dark:shadow-[6px_6px_0px_0px_var(--accent)]">
                  <h3 className="p-4 bg-surface-muted border-b-[2.5px] border-black text-sm font-mono font-black text-text-primary tracking-wide">
                    Blocked Calendar Dates & Holidays
                  </h3>
                  
                  {blockedDates.length === 0 ? (
                    <div className="p-12 text-center text-gray-500 text-xs">
                      No dates are currently blocked. Use forms on the right to block dates.
                    </div>
                  ) : (
                    <div className="overflow-x-auto max-h-[500px] overflow-y-auto">
                      <table className="w-full text-left border-collapse text-xs">
                        <thead>
                          <tr className="border-b-[2.5px] border-black bg-surface-muted text-text-primary font-mono font-black uppercase">
                            <th className="p-4 font-semibold uppercase tracking-wider">Date</th>
                            <th className="p-4 font-semibold uppercase tracking-wider">Type</th>
                            <th className="p-4 font-semibold uppercase tracking-wider">Reason</th>
                            <th className="p-4 font-semibold uppercase tracking-wider text-right">Actions</th>
                          </tr>
                        </thead>
                        <tbody>
                          {blockedDates.map(item => (
                            <tr key={item.id} className="border-b-[1.5px] border-black hover:bg-surface-muted transition-colors">
                              <td className="p-4 font-semibold text-white">
                                {item.date}
                              </td>
                              <td className="p-4">
                                <span className={`px-2 py-0.5 rounded border text-[9px] font-bold ${
                                  item.isHoliday 
                                    ? 'bg-rose-500/10 text-rose-400 border-rose-500/20' 
                                    : 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20'
                                }`}>
                                  {item.isHoliday ? 'Holiday' : 'Personal/Blocked'}
                                </span>
                              </td>
                              <td className="p-4 text-gray-300">
                                {item.reason || 'No reason specified'}
                              </td>
                              <td className="p-4 text-right">
                                <button
                                  onClick={() => handleUnblockDate(item.id)}
                                  className="p-1 rounded bg-red-500/10 hover:bg-red-500/25 border border-red-500/20 text-red-400 transition-colors inline-flex items-center"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              </div>

              {/* Right Column: Block Date Form */}
              <div className="lg:col-span-4 space-y-6">
                <div className="bg-surface border-[3px] border-black p-5 rounded-2xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] dark:shadow-[4px_4px_0px_0px_var(--accent)] flex flex-col gap-4">
                  <h3 className="text-sm font-mono font-black text-text-primary tracking-wide border-b-[2px] border-black pb-2">
                    Block a Calendar Date
                  </h3>
                  <form onSubmit={handleBlockDate} className="flex flex-col gap-3.5">
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-mono text-text-primary uppercase font-bold">SELECT DATE</label>
                      <input
                        type="date"
                        value={blockNewDate}
                        onChange={(e) => setBlockNewDate(e.target.value)}
                        className="w-full p-2.5 bg-surface-muted text-text-primary placeholder-text-muted border-[2.5px] border-black rounded-xl text-xs font-semibold focus:outline-none focus:bg-surface focus:shadow-[2px_2px_0px_0px_var(--accent)] transition-all"
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[10px] font-mono text-text-primary uppercase font-bold">REASON FOR BLOCKING</label>
                      <input
                        type="text"
                        placeholder="e.g. Independence Day, Leave"
                        value={blockReason}
                        onChange={(e) => setBlockReason(e.target.value)}
                        className="w-full p-2.5 bg-surface-muted text-text-primary placeholder-text-muted border-[2.5px] border-black rounded-xl text-xs font-semibold focus:outline-none focus:bg-surface focus:shadow-[2px_2px_0px_0px_var(--accent)] transition-all"
                      />
                    </div>
                    <div className="flex items-center justify-between p-2 rounded-xl border-[2px] border-black bg-surface-muted mt-1.5 shadow-[2px_2px_0px_0px_#000000]">
                      <span className="text-xs text-gray-300 font-semibold">Mark as official Holiday?</span>
                      <button
                        type="button"
                        onClick={() => setIsHoliday(!isHoliday)}
                        className={`w-10 h-6.5 rounded-full p-1 transition-colors flex ${
                          isHoliday ? 'bg-accent justify-end border-[2px] border-black' : 'bg-surface border-[2px] border-black justify-start'
                        }`}
                      >
                        <span className="w-4.5 h-4.5 rounded-full bg-white block shadow-sm" />
                      </button>
                    </div>
                    <button
                      type="submit"
                      className="w-full py-2.5 rounded-xl border-[2.5px] border-black bg-accent text-white font-mono text-xs font-black hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[3px_3px_0px_0px_#000000] active:translate-x-[1px] active:translate-y-[1px] active:shadow-[1px_1px_0px_0px_#000000] shadow-[2.5px_2.5px_0px_0px_#000000] transition-all flex items-center justify-center gap-1.5 cursor-pointer mt-2"
                    >
                      <Lock className="w-4 h-4" />
                      <span>Block Date</span>
                    </button>
                  </form>
                </div>
              </div>

            </div>
          )}

          {/* TAB 5: EMAIL LOGS */}
          {activeTab === 'email-logs' && (
            <div className="space-y-4">
              
              <div className="flex items-center justify-between bg-surface border-[2.5px] border-black p-4 rounded-2xl shadow-[4px_4px_0px_0px_#000000]">
                <div>
                  <h3 className="text-sm font-semibold text-white tracking-wide">
                    Email Dispatch History & Logs
                  </h3>
                  <p className="text-[11px] text-gray-400 mt-0.5">
                    Monitor automated notification workflows, check delivery statuses, review errors, and manually resend messages.
                  </p>
                </div>
              </div>

              <div className="bg-surface border-[3.5px] border-black rounded-2xl overflow-hidden shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] dark:shadow-[6px_6px_0px_0px_var(--accent)]">
                {emailLogs.length === 0 ? (
                  <div className="p-12 text-center text-gray-500 text-xs">
                    No email logs found in the database.
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse text-xs">
                      <thead>
                        <tr className="border-b-[2.5px] border-black bg-surface-muted text-text-primary font-mono font-black uppercase">
                          <th className="p-4 font-semibold uppercase tracking-wider">Recipient</th>
                          <th className="p-4 font-semibold uppercase tracking-wider">Type / Subject</th>
                          <th className="p-4 font-semibold uppercase tracking-wider">Ref ID</th>
                          <th className="p-4 font-semibold uppercase tracking-wider">Status</th>
                          <th className="p-4 font-semibold uppercase tracking-wider">Sent At / Created</th>
                          <th className="p-4 font-semibold uppercase tracking-wider text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {emailLogs.map(log => (
                          <tr key={log.id} className="border-b-[1.5px] border-black hover:bg-surface-muted transition-colors">
                            <td className="p-4">
                              <span className="font-mono font-black text-text-primary">{log.recipient}</span>
                            </td>
                            <td className="p-4">
                              <div className="flex flex-col gap-0.5 max-w-sm">
                                <span className="font-bold text-gray-300">
                                  {log.emailType === 'REQUEST_RECEIVED' && 'Client Receipt Confirmation'}
                                  {log.emailType === 'ADMIN_NOTIFICATION' && 'Admin Notification (New Lead)'}
                                  {log.emailType === 'MEETING_APPROVED' && 'Client Approved / Scheduled'}
                                  {log.emailType === 'MEETING_REJECTED' && 'Client Declined / Rejection'}
                                </span>
                                <span className="text-gray-400 text-[11px] truncate">{log.subject}</span>
                                {log.errorDetails && (
                                  <span className="text-[10px] text-red-400 font-mono mt-1 bg-red-500/[0.03] border border-red-500/10 p-1.5 rounded block whitespace-normal break-all">
                                    Error: {log.errorDetails}
                                  </span>
                                )}
                              </div>
                            </td>
                            <td className="p-4 font-mono font-semibold text-violet-400">
                              {log.consultation?.referenceId || 'N/A'}
                            </td>
                            <td className="p-4">
                              <div className="flex flex-col items-start gap-1">
                                <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                                  log.status === 'Sent' ? 'bg-green-500/10 text-green-400 border border-green-500/20' :
                                  log.status === 'Failed' ? 'bg-red-500/10 text-red-400 border border-red-500/20' :
                                  log.status === 'Retried' ? 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/20' :
                                  'bg-yellow-500/10 text-yellow-400 border border-yellow-500/20'
                                }`}>
                                  {log.status}
                                </span>
                                {log.attempts > 0 && (
                                  <span className="text-[9px] font-mono text-gray-500">
                                    {log.attempts} {log.attempts === 1 ? 'attempt' : 'attempts'}
                                  </span>
                                )}
                              </div>
                            </td>
                            <td className="p-4 text-gray-400 font-mono text-[11px]">
                              <div className="flex flex-col">
                                <span>{new Date(log.createdAt).toLocaleString()}</span>
                                {log.sentAt && (
                                  <span className="text-[10px] text-gray-500 mt-0.5">
                                    Sent: {new Date(log.sentAt).toLocaleTimeString()}
                                  </span>
                                )}
                              </div>
                            </td>
                            <td className="p-4 text-right">
                              {(log.status === 'Failed' || log.status === 'Sent') && (
                                <button
                                  onClick={() => handleResendEmail(log.id)}
                                  disabled={isResending === log.id}
                                  className="px-3 py-1.5 rounded-xl border-[2px] border-black bg-accent text-white font-mono text-[11px] font-black hover:translate-x-[-1.5px] hover:translate-y-[-1.5px] hover:shadow-[2px_2px_0px_0px_#000000] active:translate-x-[0.5px] active:translate-y-[0.5px] active:shadow-[0.5px_0.5px_0px_0px_#000000] shadow-[1.5px_1.5px_0px_0px_#000000] transition-all cursor-pointer disabled:opacity-50"
                                >
                                  {isResending === log.id ? 'Resending...' : 'Resend'}
                                </button>
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>

            </div>
          )}

        </div>
      )}

      {/* REVIEW CONSULTATION REQUEST MODAL */}
      {reviewedConsultation && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-6 select-none">
          {/* Backdrop */}
          <div 
            className="fixed inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setReviewedConsultation(null)}
          />
          {/* Modal Container */}
          <div className="relative w-full max-w-2xl bg-surface border-[3.5px] border-black rounded-2xl shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] dark:shadow-[8px_8px_0px_0px_var(--accent)] z-10 flex flex-col max-h-[90vh] overflow-hidden">
            
            {/* Header */}
            <div className="p-5 border-b-[2.5px] border-black bg-surface-muted flex items-center justify-between">
              <div>
                <span className="font-mono text-[9px] text-accent font-black uppercase tracking-widest">
                  REVIEW CONSULTATION REQUEST
                </span>
                <h3 className="text-base font-display font-black text-text-primary mt-1">
                  Reference: {reviewedConsultation.referenceId}
                </h3>
              </div>
              <button
                onClick={() => setReviewedConsultation(null)}
                className="p-1.5 rounded-xl border-[2px] border-black bg-surface text-text-primary hover:bg-accent-secondary transition-all cursor-pointer"
              >
                <XCircle className="w-5 h-5" />
              </button>
            </div>

            {/* Content Body (scrollable) */}
            <div className="p-6 overflow-y-auto space-y-6">
              
              {/* Lead Scoring Block */}
              <div className="grid grid-cols-2 gap-4">
                <div className="p-3 bg-accent-light border-[2px] border-black rounded-xl flex flex-col justify-between shadow-[2px_2px_0px_0px_#000000]">
                  <span className="text-[9px] font-mono text-accent font-black uppercase tracking-wider">Lead Score</span>
                  <span className="text-2xl font-display font-black text-text-primary mt-1">{reviewedConsultation.leadScore} pts</span>
                </div>
                <div className="p-3 bg-surface-muted border-[2px] border-black rounded-xl flex flex-col justify-between shadow-[2px_2px_0px_0px_#000000]">
                  <span className="text-[9px] font-mono text-text-muted font-black uppercase tracking-wider">Priority Level</span>
                  <span className={`px-2.5 py-0.5 rounded-full border text-[10px] font-bold uppercase tracking-wider mt-1.5 self-start ${getPriorityColor(reviewedConsultation.priority)}`}>
                    {reviewedConsultation.priority}
                  </span>
                </div>
              </div>

              {/* Booking Details Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4.5 border-b-[2.5px] border-black pb-5 text-xs">
                <div className="flex flex-col gap-1">
                  <span className="text-text-muted font-mono text-[9px] uppercase font-black flex items-center gap-1"><User className="w-3.5 h-3.5" /> Client Name</span>
                  <span className="text-text-primary font-bold">{reviewedConsultation.name}</span>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-text-muted font-mono text-[9px] uppercase font-black flex items-center gap-1"><Mail className="w-3.5 h-3.5" /> Email Address</span>
                  <span className="text-text-primary font-mono font-bold">{reviewedConsultation.email}</span>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-text-muted font-mono text-[9px] uppercase font-black flex items-center gap-1"><Phone className="w-3.5 h-3.5" /> Phone Number</span>
                  <span className="text-text-primary font-mono font-bold">{reviewedConsultation.phone || 'Not Provided'}</span>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-text-muted font-mono text-[9px] uppercase font-black flex items-center gap-1"><Building className="w-3.5 h-3.5" /> Company Name</span>
                  <span className="text-text-primary font-bold">{reviewedConsultation.company || 'Not Provided'}</span>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-text-muted font-mono text-[9px] uppercase font-black flex items-center gap-1"><Briefcase className="w-3.5 h-3.5" /> Service Required</span>
                  <span className="text-text-primary font-bold">{reviewedConsultation.service}</span>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-text-muted font-mono text-[9px] uppercase font-black flex items-center gap-1"><DollarSign className="w-3.5 h-3.5" /> Budget Range</span>
                  <span className="text-text-primary font-mono font-bold">{reviewedConsultation.budget || 'Not Provided'}</span>
                </div>
                <div className="flex flex-col gap-1 col-span-1 sm:col-span-2 border-t-[2px] border-black pt-4">
                  <span className="text-text-muted font-mono text-[9px] uppercase font-black flex items-center gap-1"><CalendarIcon className="w-3.5 h-3.5" /> Requested Time Slot</span>
                  <span className="text-text-primary font-bold mt-0.5">
                    {reviewedConsultation.slot.date} @ <span className="font-mono">{reviewedConsultation.slot.timeSlot}</span>
                  </span>
                </div>
                <div className="flex flex-col gap-1 col-span-1 sm:col-span-2 border-t-[2px] border-black pt-4">
                  <span className="text-text-muted font-mono text-[9px] uppercase font-black flex items-center gap-1"><FileText className="w-3.5 h-3.5" /> Project Description</span>
                  <p className="text-text-primary leading-relaxed font-semibold font-sans bg-surface-muted p-3 border-[2px] border-black rounded-xl mt-1 max-h-40 overflow-y-auto shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                    {reviewedConsultation.description}
                  </p>
                </div>
              </div>

              {/* EMAIL HISTORY SECTION */}
              <div className="border-t-[2px] border-black pt-5 space-y-3">
                <h4 className="text-xs font-mono text-accent font-black uppercase tracking-wider flex items-center gap-2">
                  <Mail className="w-4 h-4" />
                  <span>Email Delivery History</span>
                </h4>
                {consultationEmailLogs.length === 0 ? (
                  <p className="text-xs font-mono font-bold text-text-muted bg-white/[0.01] border border-white/5 p-3 rounded-lg">
                    No emails have been generated for this consultation yet.
                  </p>
                ) : (
                  <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                    {consultationEmailLogs.map((log) => (
                      <div key={log.id} className="p-3 bg-surface-muted border-[2px] border-black rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs shadow-[2.5px_2.5px_0px_0px_#000000]">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <span className="font-sans font-bold text-text-primary">
                              {log.emailType === 'REQUEST_RECEIVED' && 'Client Receipt Confirmation'}
                              {log.emailType === 'ADMIN_NOTIFICATION' && 'Admin Notification (New Lead)'}
                              {log.emailType === 'MEETING_APPROVED' && 'Client Approved / Scheduled Email'}
                              {log.emailType === 'MEETING_REJECTED' && 'Client Declined Email'}
                            </span>
                            <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                              log.status === 'Sent' ? 'bg-green-500/10 text-green-400 border border-green-500/20' :
                              log.status === 'Failed' ? 'bg-red-500/10 text-red-400 border border-red-500/20' :
                              log.status === 'Retried' ? 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/20' :
                              'bg-yellow-500/10 text-yellow-400 border border-yellow-500/20'
                            }`}>
                              {log.status}
                            </span>
                          </div>
                          <div className="text-[11px] font-mono font-semibold text-text-secondary">
                            <span>To: {log.recipient}</span>
                            <span className="mx-1.5">•</span>
                            <span>{new Date(log.createdAt).toLocaleString()}</span>
                            {log.attempts > 1 && (
                              <>
                                <span className="mx-1.5">•</span>
                                <span className="text-violet-400 font-bold">{log.attempts} attempts</span>
                              </>
                            )}
                          </div>
                          {log.errorDetails && (
                            <div className="text-[10px] text-red-600 dark:text-red-400 font-mono bg-red-500/10 border-[1.5px] border-black p-2 rounded-xl mt-1.5 break-all max-h-20 overflow-y-auto">
                              Error: {log.errorDetails}
                            </div>
                          )}
                        </div>
                        
                        {(log.status === 'Failed' || log.status === 'Sent') && (
                          <button
                            type="button"
                            disabled={isResending === log.id}
                            onClick={() => handleResendEmail(log.id)}
                            className="px-3 py-1.5 rounded-xl border-[2px] border-black bg-surface text-text-primary font-mono text-[11px] font-black hover:bg-accent-secondary hover:translate-x-[-1.5px] hover:translate-y-[-1.5px] hover:shadow-[2px_2px_0px_0px_#000000] active:translate-x-[0.5px] active:translate-y-[0.5px] active:shadow-[0.5px_0.5px_0px_0px_#000000] shadow-[1.5px_1.5px_0px_0px_#000000] transition-all cursor-pointer shrink-0 disabled:opacity-50"
                          >
                            {isResending === log.id ? 'Resending...' : 'Resend Now'}
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Status Update fields */}
              <form onSubmit={handleUpdateStatus} className="space-y-4">
                <h4 className="text-xs font-mono text-accent font-black uppercase tracking-wider">Update Booking Status</h4>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] font-mono text-text-primary uppercase font-bold">Status</label>
                    <select
                      value={updateStatus}
                      onChange={(e) => setUpdateStatus(e.target.value)}
                      className="w-full p-2.5 bg-surface-muted text-text-primary border-[2.5px] border-black rounded-xl text-xs font-semibold focus:outline-none focus:bg-surface focus:shadow-[2px_2px_0px_0px_var(--accent)] transition-all cursor-pointer"
                    >
                      <option value="Pending">Pending</option>
                      <option value="Approved">Approved</option>
                      <option value="Scheduled">Scheduled</option>
                      <option value="Completed">Completed</option>
                      <option value="Rejected">Rejected</option>
                      <option value="Cancelled">Cancelled</option>
                    </select>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] font-mono text-text-primary uppercase font-bold">Call Duration</label>
                    <input
                      type="text"
                      placeholder="e.g. 30 minutes"
                      value={duration}
                      onChange={(e) => setDuration(e.target.value)}
                      className="w-full p-2.5 bg-surface-muted text-text-primary border-[2.5px] border-black rounded-xl text-xs font-semibold focus:outline-none focus:bg-surface focus:shadow-[2px_2px_0px_0px_var(--accent)] transition-all cursor-pointer"
                    />
                  </div>
                </div>

                {/* Google Meet Link field (Visible/Required only if status Approved/Scheduled) */}
                {(updateStatus === 'Approved' || updateStatus === 'Scheduled') && (
                  <div className="flex flex-col gap-1.5 animate-in fade-in duration-200">
                    <label className="text-[10px] font-mono text-gray-500 uppercase font-bold flex items-center gap-1.5">
                      <span>Google Meet Link *</span>
                      <span className="text-[9px] font-mono font-normal text-violet-400">(Sent in client email)</span>
                    </label>
                    <input
                      type="url"
                      placeholder="https://meet.google.com/xxx-xxxx-xxx"
                      value={meetLink}
                      onChange={(e) => setMeetLink(e.target.value)}
                      required
                      className="w-full p-2.5 bg-surface-muted font-mono text-text-primary placeholder-text-muted border-[2.5px] border-black rounded-xl text-xs font-semibold focus:outline-none focus:bg-surface focus:shadow-[2px_2px_0px_0px_var(--accent)] transition-all"
                    />
                  </div>
                )}

                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-mono text-text-primary uppercase font-bold">Internal Admin Notes</label>
                  <textarea
                    rows={3}
                    placeholder="Enter private notes for the team..."
                    value={internalNotes}
                    onChange={(e) => setInternalNotes(e.target.value)}
                    className="w-full p-2.5 bg-surface-muted text-text-primary placeholder-text-muted border-[2.5px] border-black rounded-xl text-xs font-semibold focus:outline-none focus:bg-surface focus:shadow-[2px_2px_0px_0px_var(--accent)] transition-all resize-none"
                  />
                </div>

                {/* Actions inside modal footer */}
                <div className="flex items-center justify-end gap-3 border-t-[2px] border-black pt-5 mt-2">
                  <button
                    type="button"
                    onClick={() => setReviewedConsultation(null)}
                    className="py-2.5 px-4 rounded-xl border-[2px] border-black bg-surface text-text-primary font-mono text-xs font-black hover:bg-accent-secondary hover:translate-x-[-1.5px] hover:translate-y-[-1.5px] hover:shadow-[3px_3px_0px_0px_#000000] active:translate-x-[0.5px] active:translate-y-[0.5px] active:shadow-[1px_1px_0px_0px_#000000] shadow-[2px_2px_0px_0px_#000000] transition-all cursor-pointer"
                  >
                    Close
                  </button>
                  <button
                    type="submit"
                    className="py-2.5 px-6 rounded-xl border-[2px] border-black bg-accent text-white font-mono text-xs font-black hover:translate-x-[-1.5px] hover:translate-y-[-1.5px] hover:shadow-[3px_3px_0px_0px_#000000] active:translate-x-[0.5px] active:translate-y-[0.5px] active:shadow-[1px_1px_0px_0px_#000000] shadow-[2px_2px_0px_0px_#000000] transition-all cursor-pointer"
                  >
                    Save Changes
                  </button>
                </div>

              </form>

            </div>

          </div>
        </div>
      )}

    </div>
  );
}
