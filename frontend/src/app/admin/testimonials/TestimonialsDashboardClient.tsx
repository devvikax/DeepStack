'use client';

import React, { useState, useTransition } from 'react';
import { createTestimonial, updateTestimonial, deleteTestimonial } from '@/app/actions/testimonials';
import { 
  Plus, 
  Edit3, 
  Trash2, 
  Star, 
  CheckCircle, 
  X, 
  Eye, 
  EyeOff,
  User
} from 'lucide-react';

interface Testimonial {
  id: string;
  quote: string;
  clientName: string;
  clientTitle: string;
  rating: number;
  featured: boolean;
  approved: boolean;
  createdAt: Date;
}

interface TestimonialsDashboardClientProps {
  initialTestimonials: Testimonial[];
}

export default function TestimonialsDashboardClient({ initialTestimonials }: TestimonialsDashboardClientProps) {
  const [testimonials, setTestimonials] = useState<Testimonial[]>(initialTestimonials);
  const [isEditing, setIsEditing] = useState(false);
  const [currentTestimonial, setCurrentTestimonial] = useState<Partial<Testimonial> | null>(null);
  const [errorMsg, setErrorMsg] = useState('');
  const [isPending, startTransition] = useTransition();

  const handleStartAdd = () => {
    setCurrentTestimonial({
      quote: '',
      clientName: '',
      clientTitle: '',
      rating: 5,
      featured: true,
      approved: true
    });
    setErrorMsg('');
    setIsEditing(true);
  };

  const handleStartEdit = (t: Testimonial) => {
    setCurrentTestimonial(t);
    setErrorMsg('');
    setIsEditing(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentTestimonial?.quote || !currentTestimonial?.clientName || !currentTestimonial?.clientTitle) {
      setErrorMsg('Quote, Client Name, and Client Title are required.');
      return;
    }

    const payload = {
      quote: currentTestimonial.quote,
      clientName: currentTestimonial.clientName,
      clientTitle: currentTestimonial.clientTitle,
      rating: currentTestimonial.rating || 5,
      featured: currentTestimonial.featured ?? true,
      approved: currentTestimonial.approved ?? true
    };

    startTransition(async () => {
      let res;
      if (currentTestimonial.id) {
        res = await updateTestimonial(currentTestimonial.id, payload);
      } else {
        res = await createTestimonial(payload);
      }

      if (res.success && res.testimonial) {
        const saved = res.testimonial as Testimonial;
        if (currentTestimonial.id) {
          setTestimonials(prev => prev.map(t => t.id === currentTestimonial.id ? saved : t));
        } else {
          setTestimonials(prev => [saved, ...prev]);
        }
        setIsEditing(false);
        setCurrentTestimonial(null);
      } else {
        setErrorMsg(res.error || 'Failed to save testimonial');
      }
    });
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to permanently delete this testimonial?')) return;
    startTransition(async () => {
      const res = await deleteTestimonial(id);
      if (res.success) {
        setTestimonials(prev => prev.filter(t => t.id !== id));
      } else {
        alert('Failed to delete testimonial');
      }
    });
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black tracking-tight text-text-primary font-display flex items-center gap-2">
            <span>Testimonials CMS</span>
          </h1>
          <p className="text-text-secondary font-semibold text-sm font-sans mt-1">
            Moderate client quotes, rating metrics, display orders, and approval states.
          </p>
        </div>
        {!isEditing && (
          <button
            onClick={handleStartAdd}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border-[2px] border-black bg-accent text-white hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] text-xs font-bold font-mono transition-all cursor-pointer shadow-[2px_2px_0px_0px_#000000]"
          >
            <Plus className="w-4 h-4" />
            <span>Add Testimonial</span>
          </button>
        )}
      </div>

      {isEditing && currentTestimonial ? (
        /* Edit/Create Form Panel */
        <div className="bg-surface border-[3px] border-black rounded-2xl p-6 sm:p-8 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] dark:shadow-[4px_4px_0px_0px_var(--accent)]">
          <div className="flex items-center justify-between border-b-[3px] border-black pb-4 mb-6">
            <h3 className="text-lg font-black text-text-primary font-display">
              {currentTestimonial.id ? 'Edit Testimonial' : 'Add Client Review'}
            </h3>
            <button
              onClick={() => {
                setIsEditing(false);
                setCurrentTestimonial(null);
              }}
              className="p-1 rounded-lg border-[2px] border-black bg-bg text-text-secondary hover:text-text-primary hover:bg-surface-muted transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {errorMsg && (
            <div className="p-3 mb-6 rounded-lg border-[2px] border-red-500 bg-red-500/10 text-red-500 text-xs font-mono font-bold">
              {errorMsg}
            </div>
          )}

          <form onSubmit={handleSave} className="space-y-6">
            {/* Row 1: Client Name & Title */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-xs font-mono font-black text-text-secondary uppercase tracking-wider block">
                  Client Name *
                </label>
                <input
                  type="text"
                  required
                  value={currentTestimonial.clientName || ''}
                  onChange={(e) => setCurrentTestimonial(prev => prev ? { ...prev, clientName: e.target.value } : null)}
                  placeholder="e.g. Sarah Connor"
                  className="w-full px-4 py-2.5 bg-bg border-[2px] border-black rounded-lg text-text-primary placeholder-text-muted text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-accent transition-all font-sans"
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-mono font-black text-text-secondary uppercase tracking-wider block">
                  Client Title & Company *
                </label>
                <input
                  type="text"
                  required
                  value={currentTestimonial.clientTitle || ''}
                  onChange={(e) => setCurrentTestimonial(prev => prev ? { ...prev, clientTitle: e.target.value } : null)}
                  placeholder="e.g. Director of Tech, Cyberdyne"
                  className="w-full px-4 py-2.5 bg-bg border-[2px] border-black rounded-lg text-text-primary placeholder-text-muted text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-accent transition-all font-sans"
                />
              </div>
            </div>

            {/* Rating Star Select */}
            <div className="space-y-2">
              <label className="text-xs font-mono font-black text-text-secondary uppercase tracking-wider block">
                Rating (Stars)
              </label>
              <div className="flex items-center gap-1.5">
                {[1, 2, 3, 4, 5].map((starValue) => (
                  <button
                    type="button"
                    key={starValue}
                    onClick={() => setCurrentTestimonial(prev => prev ? { ...prev, rating: starValue } : null)}
                    className="p-1 cursor-pointer transition-transform hover:scale-110"
                  >
                    <Star 
                      className={`w-6 h-6 stroke-black stroke-[1.5px] ${
                        starValue <= (currentTestimonial.rating || 5)
                          ? 'text-yellow-400 fill-yellow-400' 
                          : 'text-text-muted/20 fill-transparent'
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Quote Content */}
            <div className="space-y-2">
              <label className="text-xs font-mono font-black text-text-secondary uppercase tracking-wider block">
                Quote Review Content *
              </label>
              <textarea
                required
                rows={4}
                value={currentTestimonial.quote || ''}
                onChange={(e) => setCurrentTestimonial(prev => prev ? { ...prev, quote: e.target.value } : null)}
                placeholder="Insert the review text here..."
                className="w-full p-3 bg-bg border-[2px] border-black rounded-lg text-text-primary placeholder-text-muted text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-accent transition-all font-sans resize-none"
              />
            </div>

            {/* Featured & Approved Checks */}
            <div className="flex flex-wrap items-center gap-6 pt-2">
              <label className="flex items-center gap-2.5 text-xs font-mono font-black text-text-secondary cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={currentTestimonial.approved ?? true}
                  onChange={(e) => setCurrentTestimonial(prev => prev ? { ...prev, approved: e.target.checked } : null)}
                  className="w-4 h-4 text-accent border-[2px] border-black rounded focus:ring-accent bg-bg accent-accent cursor-pointer"
                />
                <span>Approved for Public view</span>
              </label>

              <label className="flex items-center gap-2.5 text-xs font-mono font-black text-text-secondary cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={currentTestimonial.featured ?? true}
                  onChange={(e) => setCurrentTestimonial(prev => prev ? { ...prev, featured: e.target.checked } : null)}
                  className="w-4 h-4 text-accent border-[2px] border-black rounded focus:ring-accent bg-bg accent-accent cursor-pointer"
                />
                <span>Feature on home carousel</span>
              </label>
            </div>

            {/* Save & Cancel */}
            <div className="flex justify-end gap-3 pt-4 border-t-[3px] border-black">
              <button
                type="button"
                onClick={() => {
                  setIsEditing(false);
                  setCurrentTestimonial(null);
                }}
                className="px-4 py-2 rounded-lg border-[2px] border-black bg-bg text-text-primary hover:bg-surface-muted text-xs font-bold font-mono transition-all cursor-pointer shadow-[2px_2px_0px_0px_#000000]"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isPending}
                className="inline-flex items-center gap-1.5 px-5 py-2 rounded-lg border-[2px] border-black bg-accent text-white hover:translate-x-[-1px] hover:translate-y-[-1px] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] text-xs font-bold font-mono transition-all disabled:opacity-50 cursor-pointer"
              >
                {isPending ? 'Saving...' : 'Save Testimonial'}
              </button>
            </div>
          </form>
        </div>
      ) : (
        /* Testimonials Grid View */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial) => (
            <div key={testimonial.id} className="relative bg-surface border-[3px] border-black rounded-2xl p-6 flex flex-col justify-between space-y-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] dark:shadow-[4px_4px_0px_0px_var(--accent)] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] dark:hover:shadow-[6px_6px_0px_0px_var(--accent)] transition-all duration-200">
              <div className="space-y-4">
                {/* Header line with stars & status */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-0.5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star 
                        key={i} 
                        className={`w-3.5 h-3.5 stroke-black stroke-[1px] ${
                          i < testimonial.rating 
                            ? 'text-yellow-400 fill-yellow-400' 
                            : 'text-text-muted/20 fill-transparent'
                        }`} 
                      />
                    ))}
                  </div>

                  <div className="flex items-center gap-1.5">
                    {testimonial.approved ? (
                      <span className="p-1 rounded-md bg-emerald-500 border-[1.5px] border-black text-black shadow-[1.5px_1.5px_0px_0px_#000000]" title="Approved">
                        <Eye className="w-3.5 h-3.5" />
                      </span>
                    ) : (
                      <span className="p-1 rounded-md bg-surface-muted border-[1.5px] border-black text-text-muted shadow-[1.5px_1.5px_0px_0px_#000000]" title="Needs Moderation">
                        <EyeOff className="w-3.5 h-3.5" />
                      </span>
                    )}

                    {testimonial.featured && (
                      <span className="px-1.5 py-0.5 rounded-md border-[1.5px] border-black bg-accent-secondary text-black text-[9px] font-black uppercase shadow-[1.5px_1.5px_0px_0px_#000000]">
                        Featured
                      </span>
                    )}
                  </div>
                </div>

                {/* Quote */}
                <p className="text-text-secondary text-xs leading-relaxed font-sans font-medium italic">
                  "{testimonial.quote}"
                </p>

                {/* Client info */}
                <div className="flex items-center gap-2.5 pt-3 border-t-[2px] border-black">
                  <div className="w-7 h-7 rounded-full bg-accent-light border-[1.5px] border-black flex items-center justify-center text-accent shrink-0 shadow-[1px_1px_0px_0px_#000000]">
                    <User className="w-4 h-4 text-accent" />
                  </div>
                  <div>
                    <h4 className="font-bold text-text-primary text-xs font-sans">
                      {testimonial.clientName}
                    </h4>
                    <p className="text-text-muted text-[10px] font-mono font-bold mt-0.5">
                      {testimonial.clientTitle}
                    </p>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="flex justify-end gap-2 border-t-[2px] border-black pt-4">
                <button
                  onClick={() => handleStartEdit(testimonial)}
                  className="p-2 rounded-lg border-[2px] border-black bg-bg text-text-primary hover:bg-surface-muted transition-colors cursor-pointer shadow-[2px_2px_0px_0px_#000000]"
                  title="Edit"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => handleDelete(testimonial.id)}
                  className="p-2 rounded-lg border-[2px] border-black bg-red-500/10 text-red-500 hover:bg-red-500/20 transition-colors cursor-pointer shadow-[2px_2px_0px_0px_#000000]"
                  title="Delete"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
