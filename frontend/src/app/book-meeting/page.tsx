'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { 
  Calendar as CalendarIcon, 
  Clock, 
  User, 
  Mail, 
  Phone, 
  Building, 
  Briefcase, 
  DollarSign, 
  FileText, 
  ChevronLeft, 
  ChevronRight, 
  CheckCircle2, 
  ArrowRight,
  ArrowLeft,
  Loader2,
  AlertCircle,
  Sun,
  Moon
} from 'lucide-react';
import { 
  getPublicSlots, 
  getPublicBlockedDates, 
  submitBooking,
  BookingSubmissionInput
} from '@/app/actions/consultations';

// Month names helper
const MONTH_NAMES = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"
];

// Day names helper
const DAY_NAMES = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export default function BookMeetingPage() {
  // Navigation steps: 'slot' | 'details' | 'review' | 'success'
  const [step, setStep] = useState<'slot' | 'details' | 'review' | 'success'>('slot');
  
  // Data from backend
  const [slots, setSlots] = useState<any[]>([]);
  const [blockedDates, setBlockedDates] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Selection states
  const [selectedDate, setSelectedDate] = useState<string | null>(null); // Format: "YYYY-MM-DD"
  const [selectedSlot, setSelectedSlot] = useState<any | null>(null); // Slot object

  // Form states
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [company, setCompany] = useState('');
  const [service, setService] = useState('');
  const [budget, setBudget] = useState('');
  const [description, setDescription] = useState('');
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});

  // Submission response state
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [bookingResult, setBookingResult] = useState<any | null>(null);

  // Calendar view states
  const [viewDate, setViewDate] = useState(new Date());

  // Theme states
  const [theme, setTheme] = useState<'light' | 'dark'>('light');

  // Fetch theme on load
  useEffect(() => {
    const isDark = document.documentElement.classList.contains('dark');
    setTheme(isDark ? 'dark' : 'light');
  }, []);

  const handleToggleTheme = () => {
    const nextTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(nextTheme);
    if (nextTheme === 'dark') {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  };

  // Fetch slot data on load
  useEffect(() => {
    async function loadData() {
      setIsLoading(true);
      setErrorMsg(null);
      try {
        const [availableSlots, blocked] = await Promise.all([
          getPublicSlots(),
          getPublicBlockedDates()
        ]);
        setSlots(availableSlots);
        setBlockedDates(blocked);
      } catch (err) {
        console.error('Failed to load availability details:', err);
        setErrorMsg('Failed to load calendar availability. Please refresh the page.');
      } finally {
        setIsLoading(false);
      }
    }
    loadData();
  }, []);

  // Format date for display
  const formatFriendlyDate = (dateStr: string) => {
    const d = new Date(dateStr);
    return d.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
  };

  // Generate calendar days for current view
  const currentMonth = viewDate.getMonth();
  const currentYear = viewDate.getFullYear();

  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
  const firstDayIndex = new Date(currentYear, currentMonth, 1).getDay();

  const prevMonthDays = new Date(currentYear, currentMonth, 0).getDate();
  
  // Previous month blank fills
  const calendarCells: { dateStr: string; dayNum: number; isCurrentMonth: boolean; hasSlots: boolean; isBlocked: boolean }[] = [];
  
  // Find which dates have slots
  const datesWithSlots = new Set(slots.map(s => s.date));
  const blockedDatesSet = new Set(blockedDates.map(b => b.date));

  // Previous month filler days
  for (let i = firstDayIndex - 1; i >= 0; i--) {
    const dayNum = prevMonthDays - i;
    const tempMonth = currentMonth === 0 ? 11 : currentMonth - 1;
    const tempYear = currentMonth === 0 ? currentYear - 1 : currentYear;
    const dateStr = `${tempYear}-${(tempMonth + 1).toString().padStart(2, '0')}-${dayNum.toString().padStart(2, '0')}`;
    calendarCells.push({
      dateStr,
      dayNum,
      isCurrentMonth: false,
      hasSlots: datesWithSlots.has(dateStr),
      isBlocked: blockedDatesSet.has(dateStr)
    });
  }

  // Current month days
  for (let day = 1; day <= daysInMonth; day++) {
    const dateStr = `${currentYear}-${(currentMonth + 1).toString().padStart(2, '0')}-${day.toString().padStart(2, '0')}`;
    calendarCells.push({
      dateStr,
      dayNum: day,
      isCurrentMonth: true,
      hasSlots: datesWithSlots.has(dateStr),
      isBlocked: blockedDatesSet.has(dateStr)
    });
  }

  // Next month filler days to complete 42 cell grid
  const remainingCells = 42 - calendarCells.length;
  for (let day = 1; day <= remainingCells; day++) {
    const tempMonth = currentMonth === 11 ? 0 : currentMonth + 1;
    const tempYear = currentMonth === 11 ? currentYear + 1 : currentYear;
    const dateStr = `${tempYear}-${(tempMonth + 1).toString().padStart(2, '0')}-${day.toString().padStart(2, '0')}`;
    calendarCells.push({
      dateStr,
      dayNum: day,
      isCurrentMonth: false,
      hasSlots: datesWithSlots.has(dateStr),
      isBlocked: blockedDatesSet.has(dateStr)
    });
  }

  const navigateMonth = (direction: 'prev' | 'next') => {
    setViewDate(prev => {
      const newD = new Date(prev);
      if (direction === 'prev') {
        newD.setMonth(newD.getMonth() - 1);
      } else {
        newD.setMonth(newD.getMonth() + 1);
      }
      return newD;
    });
  };

  // Filter slots for the selected date
  const slotsForSelectedDate = slots.filter(s => s.date === selectedDate);

  // Validate Step 2 details form
  const validateForm = () => {
    const errors: Record<string, string> = {};
    if (!name.trim()) errors.name = 'Full name is required';
    if (!email.trim()) {
      errors.email = 'Email address is required';
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      errors.email = 'Please enter a valid email address';
    }
    if (!service) errors.service = 'Please select the service required';
    if (!description.trim()) {
      errors.description = 'Please enter a short project description';
    } else if (description.trim().length < 10) {
      errors.description = 'Description must be at least 10 characters';
    }
    
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleNextToDetails = () => {
    if (!selectedDate || !selectedSlot) {
      alert('Please select a preferred date and time slot first.');
      return;
    }
    setStep('details');
  };

  const handleNextToReview = () => {
    if (validateForm()) {
      setStep('review');
    }
  };

  const handleFinalSubmit = async () => {
    if (!selectedSlot) return;

    setIsSubmitting(true);
    const submissionData: BookingSubmissionInput = {
      slotId: selectedSlot.id,
      name,
      email,
      description,
      service,
      ...(phone.trim() && { phone }),
      ...(company.trim() && { company }),
      ...(budget && { budget })
    };

    try {
      const result = await submitBooking(submissionData);
      if (result.success) {
        setBookingResult(result);
        setStep('success');
      } else {
        alert(result.error || 'Booking failed. This slot might have been taken. Please choose another slot.');
        // Refresh availability
        const availableSlots = await getPublicSlots();
        setSlots(availableSlots);
        setSelectedSlot(null);
        setStep('slot');
      }
    } catch (err) {
      console.error('Submit booking failed:', err);
      alert('Something went wrong. Please check your network and try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-bg text-text-primary flex flex-col font-sans relative overflow-hidden select-none">
      {/* Ambient background grid pattern */}
      <div className="absolute inset-0 bg-grid-pattern opacity-30 pointer-events-none -z-10" />
      <div className="absolute inset-0 bg-dot-pattern opacity-25 pointer-events-none -z-10" />

      {/* Header bar */}
      <header className="sticky top-0 z-40 bg-surface border-b-[3px] border-black py-4 px-6 shadow-[0_4px_0px_0px_rgba(0,0,0,1)] dark:shadow-[0_4px_0px_0px_var(--accent)] transition-all">
        <div className="max-w-[1200px] mx-auto flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <span className="text-xl font-black font-display text-text-primary tracking-tight">
              Deep<span className="text-accent">Stack</span>
            </span>
          </Link>
          <div className="flex items-center gap-3">
            {/* Theme Toggler */}
            <button
              suppressHydrationWarning={true}
              onClick={handleToggleTheme}
              aria-label="Toggle Theme"
              className="w-9 h-9 border-[2px] border-black rounded-lg bg-surface text-text-primary flex items-center justify-center shadow-[2px_2px_0px_0px_#000000] hover:bg-surface-muted active:translate-x-0.5 active:translate-y-0.5 active:shadow-[1px_1px_0px_0px_#000000] transition-all cursor-pointer"
            >
              {theme === 'dark' ? <Sun className="w-4.5 h-4.5 text-accent-secondary" /> : <Moon className="w-4.5 h-4.5 text-accent" />}
            </button>
            
            <Link 
              href="/" 
              className="text-xs font-mono font-black text-text-primary hover:bg-surface-muted transition-colors flex items-center gap-1.5 py-1.5 px-3 rounded-lg border-[2px] border-black bg-bg shadow-[2px_2px_0px_0px_#000000] hover:translate-x-[-1px] hover:translate-y-[-1px] hover:shadow-[3px_3px_0px_0px_#000000] active:translate-x-[0.5px] active:translate-y-[0.5px] active:shadow-[1px_1px_0px_0px_#000000] cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Home</span>
            </Link>
          </div>
        </div>
      </header>

      {/* Main container */}
      <main className="flex-1 max-w-[1100px] w-full mx-auto px-6 py-12 flex flex-col gap-8 relative z-10">
        
        {/* Step indicator */}
        <div className="flex items-center justify-center sm:justify-start gap-3">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg border-[2.5px] border-black bg-accent-light text-accent font-mono text-[10px] font-black uppercase tracking-wider shadow-[1.5px_1.5px_0px_0px_#000000]">
            <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse border border-black" />
            Consultation Booking
          </span>
          <div className="h-[2px] w-8 bg-black hidden sm:block" />
          <span className="font-mono text-xs font-black text-text-muted uppercase tracking-widest hidden sm:block">
            {step === 'slot' && 'Step 1: Choose Slot'}
            {step === 'details' && 'Step 2: Enter Details'}
            {step === 'review' && 'Step 3: Verification'}
            {step === 'success' && 'Step 4: Confirmed'}
          </span>
        </div>

        {/* Dynamic header title */}
        {step !== 'success' && (
          <div className="flex flex-col gap-2">
            <h1 className="font-display text-3xl sm:text-5xl font-black tracking-tight text-text-primary leading-tight">
              {step === 'slot' && <>Book a <span className="gradient-text">Google Meet</span></>}
              {step === 'details' && <>Tell us about your <span className="gradient-text">Project</span></>}
              {step === 'review' && <>Verify your <span className="gradient-text">Details</span></>}
            </h1>
            <p className="font-sans text-sm font-semibold text-text-secondary max-w-[600px] leading-relaxed">
              {step === 'slot' && "Configure your preferred date and time slot below. Past dates, holidays, and already booked slots are automatically filtered out."}
              {step === 'details' && "Provide the details of your project to help our team prepare for the consultation call."}
              {step === 'review' && "Review your booking information carefully before final submission."}
            </p>
          </div>
        )}

        {errorMsg && (
          <div className="p-4 rounded-lg border-[2px] border-black bg-red-500/10 text-red-500 text-xs font-mono font-bold shadow-[2px_2px_0px_0px_#000000]">
            <AlertCircle className="w-4 h-4 flex-shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        {/* LOADING STATE */}
        {isLoading ? (
          <div className="h-[400px] rounded-2xl border-[3px] border-black bg-surface flex flex-col items-center justify-center gap-3 shadow-neo">
            <Loader2 className="w-8 h-8 text-accent animate-spin" />
            <span className="text-xs text-text-muted font-mono font-bold">Configuring calendar...</span>
          </div>
        ) : (
          <div className="flex-1 flex flex-col">
            
            {/* STEP 1: DATE & SLOT SELECTION */}
            {step === 'slot' && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                
                {/* Left side: Custom calendar */}
                <div className="lg:col-span-7 bg-surface border-[3px] border-black p-6 rounded-2xl shadow-neo flex flex-col gap-5">
                  <div className="flex items-center justify-between">
                    <h2 className="font-display font-black text-base text-text-primary tracking-wide">
                      {MONTH_NAMES[currentMonth]} {currentYear}
                    </h2>
                    <div className="flex items-center gap-2">
                      <button 
                        suppressHydrationWarning={true}
                        onClick={() => navigateMonth('prev')}
                        className="p-2 rounded-lg border-[2px] border-black bg-bg text-text-primary hover:bg-surface-muted transition-all duration-150 cursor-pointer shadow-[2px_2px_0px_0px_#000000] hover:translate-x-[-1px] hover:translate-y-[-1px] hover:shadow-[3px_3px_0px_0px_#000000] active:translate-x-[0.5px] active:translate-y-[0.5px] active:shadow-[1px_1px_0px_0px_#000000]"
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </button>
                      <button 
                        suppressHydrationWarning={true}
                        onClick={() => navigateMonth('next')}
                        className="p-2 rounded-lg border-[2px] border-black bg-bg text-text-primary hover:bg-surface-muted transition-all duration-150 cursor-pointer shadow-[2px_2px_0px_0px_#000000] hover:translate-x-[-1px] hover:translate-y-[-1px] hover:shadow-[3px_3px_0px_0px_#000000] active:translate-x-[0.5px] active:translate-y-[0.5px] active:shadow-[1px_1px_0px_0px_#000000]"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Calendar Weekday Names */}
                  <div className="grid grid-cols-7 gap-2 text-center">
                    {DAY_NAMES.map(d => (
                      <span key={d} className="font-mono text-[10px] text-text-muted font-black uppercase py-1">
                        {d}
                      </span>
                    ))}
                  </div>

                  {/* Calendar Day Grid */}
                  <div className="grid grid-cols-7 gap-2">
                    {calendarCells.map((cell, idx) => {
                      const todayStr = new Date().toISOString().split('T')[0];
                      const isPast = cell.dateStr < todayStr;
                      const isSelectable = !isPast && cell.hasSlots && !cell.isBlocked;
                      const isSelected = selectedDate === cell.dateStr;

                      // Styles
                      let bgClass = "bg-transparent text-text-muted/40 cursor-not-allowed border-transparent";
                      let borderClass = "border-transparent";
                      let shadowClass = "";

                      if (cell.isCurrentMonth) {
                        if (isSelected) {
                          bgClass = "bg-accent text-white font-black";
                          borderClass = "border-black border-[2px]";
                          shadowClass = "shadow-[2px_2px_0px_0px_#000000]";
                        } else if (isSelectable) {
                          bgClass = "bg-accent-light text-text-primary hover:bg-accent hover:text-white";
                          borderClass = "border-black border-[2px]";
                          shadowClass = "shadow-[2.5px_2.5px_0px_0px_#000000] hover:translate-x-[-1px] hover:translate-y-[-1px] hover:shadow-[3.5px_3.5px_0px_0px_#000000] active:translate-x-[0.5px] active:translate-y-[0.5px] active:shadow-[1px_1px_0px_0px_#000000]";
                        } else if (cell.isBlocked) {
                          bgClass = "bg-surface-muted/40 text-text-muted/40 line-through cursor-not-allowed";
                          borderClass = "border-black/10 border-[1.5px]";
                        } else {
                          bgClass = "bg-surface-muted/20 text-text-muted/30 cursor-not-allowed border-transparent";
                        }
                      } else {
                        // Different month
                        if (isSelectable) {
                          bgClass = "bg-accent-light/50 text-text-primary/50 hover:bg-accent hover:text-white";
                          borderClass = "border-black border-[2px]";
                          shadowClass = "shadow-[2px_2px_0px_0px_#000000]";
                        } else {
                          bgClass = "bg-transparent text-text-muted/20 cursor-not-allowed border-transparent";
                        }
                      }

                      return (
                        <button
                          suppressHydrationWarning={true}
                          key={`${cell.dateStr}_${idx}`}
                          onClick={() => isSelectable && setSelectedDate(cell.dateStr)}
                          disabled={!isSelectable}
                          title={cell.isBlocked ? "Date blocked by admin" : !cell.hasSlots ? "No slots configured" : ""}
                          className={`h-11 rounded-xl border flex flex-col items-center justify-center text-xs font-semibold transition-all duration-150 ${bgClass} ${borderClass} ${shadowClass}`}
                        >
                          <span>{cell.dayNum}</span>
                          {isSelectable && !isSelected && (
                            <span className="w-1.5 h-1.5 rounded-full bg-accent mt-0.5 border border-black" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Right side: Slot selection list */}
                <div className="lg:col-span-5 flex flex-col gap-5 h-full justify-between">
                  <div className="bg-surface border-[3px] border-black p-6 rounded-2xl shadow-neo flex-1 flex flex-col gap-4">
                    <h2 className="font-display font-black text-sm text-text-primary tracking-wide border-b-[2px] border-black pb-3 flex items-center gap-2">
                      <Clock className="w-4 h-4 text-accent" />
                      <span>Available Time Slots</span>
                    </h2>

                    {selectedDate ? (
                      <div className="flex flex-col gap-3 flex-1 overflow-y-auto max-h-[300px] pr-1">
                        <span className="text-[10px] font-mono text-text-secondary font-black uppercase tracking-wider mb-1">
                          Slots for {formatFriendlyDate(selectedDate)}:
                        </span>
                        
                        {slotsForSelectedDate.length === 0 ? (
                          <div className="flex-1 flex items-center justify-center text-center p-8 text-text-muted text-xs font-sans font-semibold">
                            No time slots available for this date.
                          </div>
                        ) : (
                          <div className="grid grid-cols-1 gap-3">
                            {slotsForSelectedDate.map(slot => {
                              const isSlotSelected = selectedSlot?.id === slot.id;
                              return (
                                <button
                                  suppressHydrationWarning={true}
                                  key={slot.id}
                                  onClick={() => setSelectedSlot(slot)}
                                  className={`p-3.5 rounded-xl border text-xs font-mono font-bold tracking-wide transition-all duration-150 text-center cursor-pointer ${
                                    isSlotSelected
                                      ? 'bg-accent border-black border-[2.5px] text-white shadow-[2px_2px_0px_0px_#000000]'
                                      : 'bg-bg border-black border-[2px] text-text-primary hover:bg-surface-muted shadow-[2.5px_2.5px_0px_0px_#000000] hover:translate-x-[-1px] hover:translate-y-[-1px] hover:shadow-[3.5px_3.5px_0px_0px_#000000] active:translate-x-[0.5px] active:translate-y-[0.5px] active:shadow-[1px_1px_0px_0px_#000000]'
                                  }`}
                                >
                                  {slot.timeSlot}
                                </button>
                              );
                            })}
                          </div>
                        )}
                      </div>
                    ) : (
                      <div className="flex-1 flex flex-col items-center justify-center text-center p-8 text-text-muted gap-2">
                        <CalendarIcon className="w-8 h-8 text-text-muted/60" />
                        <span className="text-xs font-sans font-semibold">Select a date on the calendar to view available slots.</span>
                      </div>
                    )}
                  </div>

                  {/* Actions row */}
                  <div className="flex items-center justify-between border-t-[2.5px] border-black pt-5 mt-2 lg:mt-0">
                    <div className="flex flex-col">
                      <span className="text-[9px] font-mono text-text-muted font-black uppercase">SELECTED SLOT</span>
                      <span className="text-xs text-accent font-black font-mono mt-0.5">
                        {selectedDate && selectedSlot 
                          ? `${selectedDate} @ ${selectedSlot.timeSlot}`
                          : 'None selected'
                        }
                      </span>
                    </div>
                    
                    <button
                      suppressHydrationWarning={true}
                      onClick={handleNextToDetails}
                      disabled={!selectedSlot}
                      className="py-3 px-6 rounded-lg border-[2px] border-black bg-accent text-white font-mono text-xs font-black hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[4px_4px_0px_0px_#000000] active:translate-x-[1px] active:translate-y-[1px] active:shadow-[1px_1px_0px_0px_#000000] shadow-[2.5px_2.5px_0px_0px_#000000] transition-all flex items-center gap-1.5 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                    >
                      <span>Continue</span>
                      <ArrowRight className="w-4 h-4 text-white" />
                    </button>
                  </div>
                </div>

              </div>
            )}

            {/* STEP 2: DETAILS FORM */}
            {step === 'details' && (
              <div className="bg-surface border-[3px] border-black p-6 sm:p-8 rounded-2xl shadow-neo max-w-2xl mx-auto w-full">
                <form className="flex flex-col gap-5" onSubmit={(e) => e.preventDefault()}>
                  
                  {/* Name & Email */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="fullName" className="font-mono text-xs font-black text-text-secondary uppercase tracking-wider block flex items-center gap-1.5">
                        <User className="w-3.5 h-3.5 text-accent" />
                        <span>Full Name *</span>
                      </label>
                      <input
                        suppressHydrationWarning={true}
                        id="fullName"
                        type="text"
                        placeholder="Your Name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full p-3 bg-bg border-[2px] border-black rounded-lg text-xs text-text-primary placeholder-text-muted font-semibold focus:outline-none focus:ring-2 focus:ring-accent transition-all duration-200 font-sans"
                      />
                      {formErrors.name && (
                        <span className="text-red-500 font-mono text-[10px] font-bold">
                          {formErrors.name}
                        </span>
                      )}
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="emailAddress" className="font-mono text-xs font-black text-text-secondary uppercase tracking-wider block flex items-center gap-1.5">
                        <Mail className="w-3.5 h-3.5 text-accent" />
                        <span>Email Address *</span>
                      </label>
                      <input
                        suppressHydrationWarning={true}
                        id="emailAddress"
                        type="email"
                        placeholder="you@company.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full p-3 bg-bg border-[2px] border-black rounded-lg text-xs text-text-primary placeholder-text-muted font-semibold focus:outline-none focus:ring-2 focus:ring-accent transition-all duration-200 font-sans"
                      />
                      {formErrors.email && (
                        <span className="text-red-500 font-mono text-[10px] font-bold">
                          {formErrors.email}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Phone & Company */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="phoneNumber" className="font-mono text-xs font-black text-text-secondary uppercase tracking-wider block flex items-center gap-1.5">
                        <Phone className="w-3.5 h-3.5 text-accent" />
                        <span>Phone Number <span className="text-text-muted font-normal lowercase">(Optional)</span></span>
                      </label>
                      <input
                        suppressHydrationWarning={true}
                        id="phoneNumber"
                        type="text"
                        placeholder="+91 XXXXX XXXXX"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full p-3 bg-bg border-[2px] border-black rounded-lg text-xs text-text-primary placeholder-text-muted font-semibold focus:outline-none focus:ring-2 focus:ring-accent transition-all duration-200 font-sans"
                      />
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="companyName" className="font-mono text-xs font-black text-text-secondary uppercase tracking-wider block flex items-center gap-1.5">
                        <Building className="w-3.5 h-3.5 text-accent" />
                        <span>Company Name <span className="text-text-muted font-normal lowercase">(Optional)</span></span>
                      </label>
                      <input
                        suppressHydrationWarning={true}
                        id="companyName"
                        type="text"
                        placeholder="Your Business"
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        className="w-full p-3 bg-bg border-[2px] border-black rounded-lg text-xs text-text-primary placeholder-text-muted font-semibold focus:outline-none focus:ring-2 focus:ring-accent transition-all duration-200 font-sans"
                      />
                    </div>
                  </div>

                  {/* Service Interest & Budget */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="serviceDropdown" className="font-mono text-xs font-black text-text-secondary uppercase tracking-wider block flex items-center gap-1.5">
                        <Briefcase className="w-3.5 h-3.5 text-accent" />
                        <span>Service Required *</span>
                      </label>
                      <select
                        suppressHydrationWarning={true}
                        id="serviceDropdown"
                        value={service}
                        onChange={(e) => setService(e.target.value)}
                        className="w-full p-3 bg-bg border-[2px] border-black rounded-lg text-xs text-text-primary focus:outline-none focus:ring-2 focus:ring-accent transition-all duration-200 font-sans appearance-none"
                        style={{ backgroundImage: `url("data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3E%3Cpath stroke='%239ca3af' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='m6 8 4 4 4-4'/%3E%3C/svg%3E")`, backgroundPosition: 'right 0.75rem center', backgroundSize: '1.25rem', backgroundRepeat: 'no-repeat' }}
                      >
                        <option value="" className="bg-bg text-text-muted">Select service...</option>
                        <option value="Website" className="bg-bg text-text-primary">Business Website</option>
                        <option value="SaaS" className="bg-bg text-text-primary">SaaS Product</option>
                        <option value="AI" className="bg-bg text-text-primary">AI Solution</option>
                        <option value="E-Commerce" className="bg-bg text-text-primary">E-Commerce Store</option>
                        <option value="Automation" className="bg-bg text-text-primary">Process Automation</option>
                        <option value="Other" className="bg-bg text-text-primary">Other / Custom Scoping</option>
                      </select>
                      {formErrors.service && (
                        <span className="text-red-500 font-mono text-[10px] font-bold">
                          {formErrors.service}
                        </span>
                      )}
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="budgetDropdown" className="font-mono text-xs font-black text-text-secondary uppercase tracking-wider block flex items-center gap-1.5">
                        <DollarSign className="w-3.5 h-3.5 text-accent" />
                        <span>Project Budget Range <span className="text-text-muted font-normal lowercase">(Optional)</span></span>
                      </label>
                      <select
                        suppressHydrationWarning={true}
                        id="budgetDropdown"
                        value={budget}
                        onChange={(e) => setBudget(e.target.value)}
                        className="w-full p-3 bg-bg border-[2px] border-black rounded-lg text-xs text-text-primary focus:outline-none focus:ring-2 focus:ring-accent transition-all duration-200 font-sans appearance-none"
                        style={{ backgroundImage: `url("data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3E%3Cpath stroke='%239ca3af' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='m6 8 4 4 4-4'/%3E%3C/svg%3E")`, backgroundPosition: 'right 0.75rem center', backgroundSize: '1.25rem', backgroundRepeat: 'no-repeat' }}
                      >
                        <option value="" className="bg-bg text-text-muted">Select budget...</option>
                        <option value="<₹80K" className="bg-bg text-text-primary">&lt;₹80K (Audits or Quick tasks)</option>
                        <option value="₹80K–₹4 Lakhs" className="bg-bg text-text-primary">₹80K – ₹4 Lakhs</option>
                        <option value="₹4 Lakhs–₹12 Lakhs" className="bg-bg text-text-primary">₹4 Lakhs – ₹12 Lakhs</option>
                        <option value="₹12 Lakhs–₹40 Lakhs" className="bg-bg text-text-primary">₹12 Lakhs – ₹40 Lakhs</option>
                        <option value="₹40 Lakhs+" className="bg-bg text-text-primary">₹40 Lakhs+ (Enterprise projects)</option>
                      </select>
                    </div>
                  </div>

                  {/* Project Details Description */}
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="projectDesc" className="font-mono text-xs font-black text-text-secondary uppercase tracking-wider block flex items-center gap-1.5">
                      <FileText className="w-3.5 h-3.5 text-accent" />
                      <span>Project Description *</span>
                    </label>
                    <textarea
                      suppressHydrationWarning={true}
                      id="projectDesc"
                      rows={5}
                      placeholder="Tell us what you want to build in detail. Minimally describe your requirements."
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      className="w-full p-3.5 bg-bg border-[2px] border-black rounded-lg text-xs text-text-primary placeholder-text-muted font-semibold focus:outline-none focus:ring-2 focus:ring-accent transition-all duration-200 font-sans resize-none"
                    />
                    {formErrors.description && (
                      <span className="text-red-500 font-mono text-[10px] font-bold">
                        {formErrors.description}
                      </span>
                    )}
                  </div>

                  {/* Actions buttons */}
                  <div className="flex items-center justify-between border-t-[2.5px] border-black pt-6 mt-2">
                    <button
                      suppressHydrationWarning={true}
                      type="button"
                      onClick={() => setStep('slot')}
                      className="py-3 px-5 rounded-lg border-[2px] border-black bg-bg text-text-primary hover:bg-surface-muted transition-all text-xs font-bold font-mono shadow-[2px_2px_0px_0px_#000000] hover:translate-x-[-1px] hover:translate-y-[-1px] hover:shadow-[3px_3px_0px_0px_#000000] active:translate-x-[0.5px] active:translate-y-[0.5px] active:shadow-[1px_1px_0px_0px_#000000]"
                    >
                      <ArrowLeft className="w-4 h-4" />
                      <span>Change Date/Slot</span>
                    </button>
                    
                    <button
                      suppressHydrationWarning={true}
                      type="button"
                      onClick={handleNextToReview}
                      className="py-3 px-6 rounded-lg border-[2px] border-black bg-accent text-white font-mono text-xs font-black hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[4px_4px_0px_0px_#000000] active:translate-x-[1px] active:translate-y-[1px] active:shadow-[1px_1px_0px_0px_#000000] shadow-[2.5px_2.5px_0px_0px_#000000] transition-all flex items-center gap-1.5 cursor-pointer"
                    >
                      <span>Review Details</span>
                      <ArrowRight className="w-4 h-4 text-white" />
                    </button>
                  </div>

                </form>
              </div>
            )}

            {/* STEP 3: VERIFICATION SCREEN */}
            {step === 'review' && (
              <div className="bg-surface border-[3px] border-black p-6 sm:p-8 rounded-2xl shadow-neo max-w-2xl mx-auto w-full flex flex-col gap-6">
                
                <div className="border-b-[2px] border-black pb-3">
                  <h3 className="font-display font-black text-sm text-text-primary uppercase tracking-wide">VERIFY BOOKING INFORMATION</h3>
                  <p className="text-xs text-text-muted mt-1 font-semibold">Please ensure all fields are correct before clicking submit.</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  
                  {/* Selected Slot Review */}
                  <div className="p-4 rounded-xl border-[2.5px] border-black bg-accent-light flex flex-col gap-2 col-span-1 sm:col-span-2 shadow-[2px_2px_0px_0px_#000000]">
                    <span className="text-[9px] font-mono font-black text-accent uppercase tracking-wider">SCHEDULED MEETING SLOT</span>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-accent border-[2px] border-black flex items-center justify-center text-white shadow-[2px_2px_0px_0px_#000000]">
                        <CalendarIcon className="w-5 h-5 text-white" />
                      </div>
                      <div className="flex flex-col">
                        <span className="text-xs text-text-primary font-black font-display">{selectedDate ? formatFriendlyDate(selectedDate) : ''}</span>
                        <span className="text-[11px] text-text-secondary font-mono font-bold mt-0.5">{selectedSlot?.timeSlot}</span>
                      </div>
                    </div>
                  </div>

                  {/* Personal Info Review */}
                  <div className="flex flex-col gap-1.5">
                    <span className="text-[9px] font-mono text-text-muted font-black uppercase tracking-wider">CLIENT NAME</span>
                    <span className="text-xs text-text-primary font-bold font-sans">{name}</span>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <span className="text-[9px] font-mono text-text-muted font-black uppercase tracking-wider">EMAIL ADDRESS</span>
                    <span className="text-xs text-text-primary font-bold font-mono">{email}</span>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <span className="text-[9px] font-mono text-text-muted font-black uppercase tracking-wider">PHONE NUMBER</span>
                    <span className="text-xs text-text-primary font-bold font-mono">{phone || 'Not Specified'}</span>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <span className="text-[9px] font-mono text-text-muted font-black uppercase tracking-wider">COMPANY</span>
                    <span className="text-xs text-text-primary font-bold">{company || 'Not Specified'}</span>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <span className="text-[9px] font-mono text-text-muted font-black uppercase tracking-wider">SERVICE REQUESTED</span>
                    <span className="text-xs text-text-primary font-bold">{service}</span>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <span className="text-[9px] font-mono text-text-muted font-black uppercase tracking-wider">BUDGET RANGE</span>
                    <span className="text-xs text-text-primary font-bold font-mono">{budget || 'Not Specified'}</span>
                  </div>

                  <div className="flex flex-col gap-1.5 col-span-1 sm:col-span-2 border-t-[2px] border-black pt-4">
                    <span className="text-[9px] font-mono text-text-muted font-black uppercase tracking-wider">PROJECT DESCRIPTION</span>
                    <p className="text-xs text-text-secondary leading-relaxed font-sans mt-1 bg-bg p-3 rounded-lg border-[2px] border-black shadow-[2px_2px_0px_0px_#000000]">
                      {description}
                    </p>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center justify-between border-t-[2.5px] border-black pt-6 mt-2">
                  <button
                    suppressHydrationWarning={true}
                    onClick={() => setStep('details')}
                    disabled={isSubmitting}
                    className="py-3 px-5 rounded-lg border-[2px] border-black bg-bg text-text-primary hover:bg-surface-muted transition-all text-xs font-bold font-mono shadow-[2px_2px_0px_0px_#000000] hover:translate-x-[-1px] hover:translate-y-[-1px] hover:shadow-[3px_3px_0px_0px_#000000] active:translate-x-[0.5px] active:translate-y-[0.5px] active:shadow-[1px_1px_0px_0px_#000000] disabled:opacity-50"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span>Back to Form</span>
                  </button>
                  
                  <button
                    suppressHydrationWarning={true}
                    onClick={handleFinalSubmit}
                    disabled={isSubmitting}
                    className="py-3.5 px-8 rounded-lg border-[2px] border-black bg-accent text-white font-mono text-xs font-black hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[4px_4px_0px_0px_#000000] active:translate-x-[1px] active:translate-y-[1px] active:shadow-[1px_1px_0px_0px_#000000] shadow-[2.5px_2.5px_0px_0px_#000000] transition-all flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin text-white" />
                        <span>Confirming Slot...</span>
                      </>
                    ) : (
                      <>
                        <span>Submit Booking</span>
                        <ArrowRight className="w-4 h-4 text-white" />
                      </>
                    )}
                  </button>
                </div>

              </div>
            )}

            {/* STEP 4: SUCCESS CONFIRMATION SCREEN */}
            {step === 'success' && bookingResult && (
              <div className="bg-surface border-[3px] border-black p-8 rounded-2xl shadow-neo max-w-xl mx-auto w-full flex flex-col items-center text-center gap-6 animate-in zoom-in-95 duration-300">
                <div className="w-16 h-16 rounded-full bg-success border-[2.5px] border-black flex items-center justify-center text-black shadow-[3px_3px_0px_0px_#000000] animate-bounce">
                  <CheckCircle2 className="w-8 h-8" />
                </div>

                <div>
                  <span className="font-mono text-[9px] text-success font-black uppercase tracking-widest block mb-2">
                    BOOKING REQUEST SUBMITTED
                  </span>
                  <h2 className="font-display font-black text-2xl sm:text-3xl text-text-primary tracking-tight leading-tight uppercase">
                    Consultation Requested!
                  </h2>
                  <p className="font-sans text-sm text-text-secondary font-semibold mt-3 max-w-[440px] leading-relaxed">
                    We have received your request and locked the slot. The details have been sent to our admin panel for review.
                  </p>
                </div>

                {/* Details summary panel */}
                <div className="w-full bg-surface-muted border-[2px] border-black rounded-lg p-4.5 flex flex-col gap-3.5 text-left text-xs shadow-[3px_3px_0px_0px_#000000]">
                  <div className="flex items-center justify-between border-b-[2px] border-black pb-2.5">
                    <span className="text-text-muted font-mono text-[10px] uppercase font-black">REFERENCE ID</span>
                    <span className="font-mono font-black text-accent text-sm tracking-wide">
                      {bookingResult.referenceId}
                    </span>
                  </div>

                  <div className="flex flex-col gap-1">
                    <span className="text-text-muted font-mono text-[9px] uppercase font-black">DATE & TIME</span>
                    <span className="text-text-primary font-bold">
                      {selectedDate ? formatFriendlyDate(selectedDate) : ''}
                    </span>
                    <span className="text-text-secondary font-mono text-[10px] font-semibold mt-0.5">
                      {selectedSlot?.timeSlot}
                    </span>
                  </div>

                  <div className="flex flex-col gap-1 border-t-[2px] border-black pt-2.5">
                    <span className="text-text-muted font-mono text-[9px] uppercase font-black">WHAT HAPPENS NEXT?</span>
                    <p className="text-text-secondary font-semibold leading-relaxed text-[11px]">
                      Our team will review the details. Once approved, you will receive a confirmation email containing the scheduled 
                      <span className="text-accent font-black"> Google Meet Link</span>. Usually, this process takes less than 12 hours.
                    </p>
                  </div>
                </div>

                <Link
                  href="/"
                  className="px-6 py-3 rounded-lg border-[2px] border-black bg-bg text-text-primary hover:bg-surface-muted transition-all text-xs font-bold font-mono shadow-[2.5px_2.5px_0px_0px_#000000] hover:translate-x-[-1px] hover:translate-y-[-1px] hover:shadow-[3.5px_3.5px_0px_0px_#000000] active:translate-x-[0.5px] active:translate-y-[0.5px] active:shadow-[1px_1px_0px_0px_#000000]"
                >
                  Return to Home Page
                </Link>
              </div>
            )}

          </div>
        )}
      </main>
    </div>
  );
}
