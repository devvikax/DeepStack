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
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white font-sans">
            Testimonials CMS
          </h1>
          <p className="text-gray-400 text-sm font-sans mt-1">
            Moderate client quotes, rating metrics, display orders, and approval states.
          </p>
        </div>
        {!isEditing && (
          <button
            onClick={handleStartAdd}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 text-white hover:from-violet-500 hover:to-indigo-500 text-xs font-semibold cursor-pointer transition-all shadow-lg"
          >
            <Plus className="w-4 h-4" />
            <span>Add Testimonial</span>
          </button>
        )}
      </div>

      {isEditing && currentTestimonial ? (
        /* Edit/Create Form Panel */
        <div className="relative group">
          <div className="absolute -inset-0.5 bg-gradient-to-r from-violet-500 to-indigo-500 rounded-2xl blur-md opacity-10 pointer-events-none" />
          <div className="relative bg-[#0d1527]/50 border border-white/5 rounded-2xl p-6 sm:p-8 backdrop-blur-xl">
            <div className="flex items-center justify-between border-b border-white/5 pb-4 mb-6">
              <h3 className="text-lg font-bold text-white font-sans">
                {currentTestimonial.id ? 'Edit Testimonial' : 'Add Client Review'}
              </h3>
              <button
                onClick={() => {
                  setIsEditing(false);
                  setCurrentTestimonial(null);
                }}
                className="p-1 rounded border border-white/10 text-gray-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {errorMsg && (
              <div className="p-3 mb-6 rounded-lg border border-red-500/20 bg-red-500/5 text-red-400 text-xs font-sans">
                {errorMsg}
              </div>
            )}

            <form onSubmit={handleSave} className="space-y-6">
              {/* Row 1: Client Name & Title */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-gray-300 font-sans">
                    Client Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={currentTestimonial.clientName || ''}
                    onChange={(e) => setCurrentTestimonial(prev => prev ? { ...prev, clientName: e.target.value } : null)}
                    placeholder="e.g. Sarah Connor"
                    className="w-full px-4 py-2.5 bg-[#070b16] border border-white/10 rounded-xl text-white placeholder-gray-600 text-xs focus:outline-none focus:border-violet-500 transition-all font-sans"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-gray-300 font-sans">
                    Client Title & Company *
                  </label>
                  <input
                    type="text"
                    required
                    value={currentTestimonial.clientTitle || ''}
                    onChange={(e) => setCurrentTestimonial(prev => prev ? { ...prev, clientTitle: e.target.value } : null)}
                    placeholder="e.g. Director of Tech, Cyberdyne"
                    className="w-full px-4 py-2.5 bg-[#070b16] border border-white/10 rounded-xl text-white placeholder-gray-600 text-xs focus:outline-none focus:border-violet-500 transition-all font-sans"
                  />
                </div>
              </div>

              {/* Rating Star Select */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-gray-300 font-sans block">
                  Rating Rating (Stars)
                </label>
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((starValue) => (
                    <button
                      type="button"
                      key={starValue}
                      onClick={() => setCurrentTestimonial(prev => prev ? { ...prev, rating: starValue } : null)}
                      className="p-1 cursor-pointer transition-transform hover:scale-110"
                    >
                      <Star 
                        className={`w-6 h-6 ${
                          starValue <= (currentTestimonial.rating || 5)
                            ? 'text-yellow-400 fill-yellow-400' 
                            : 'text-gray-600'
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </div>

              {/* Quote Content */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-gray-300 font-sans">
                  Quote Review Content *
                </label>
                <textarea
                  required
                  rows={4}
                  value={currentTestimonial.quote || ''}
                  onChange={(e) => setCurrentTestimonial(prev => prev ? { ...prev, quote: e.target.value } : null)}
                  placeholder="Insert the review text here..."
                  className="w-full p-3 bg-[#070b16] border border-white/10 rounded-xl text-white placeholder-gray-600 text-xs focus:outline-none focus:border-violet-500 transition-all font-sans resize-none"
                />
              </div>

              {/* Featured & Approved Checks */}
              <div className="flex items-center gap-6 pt-2">
                <label className="flex items-center gap-2 text-xs font-semibold text-gray-300 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={currentTestimonial.approved ?? true}
                    onChange={(e) => setCurrentTestimonial(prev => prev ? { ...prev, approved: e.target.checked } : null)}
                    className="w-4 h-4 accent-violet-600 rounded bg-[#070b16] border border-white/10"
                  />
                  <span>Approved for Public view</span>
                </label>

                <label className="flex items-center gap-2 text-xs font-semibold text-gray-300 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={currentTestimonial.featured ?? true}
                    onChange={(e) => setCurrentTestimonial(prev => prev ? { ...prev, featured: e.target.checked } : null)}
                    className="w-4 h-4 accent-violet-600 rounded bg-[#070b16] border border-white/10"
                  />
                  <span>Feature on home carousel</span>
                </label>
              </div>

              {/* Save & Cancel */}
              <div className="flex justify-end gap-3 pt-4 border-t border-white/5">
                <button
                  type="button"
                  onClick={() => {
                    setIsEditing(false);
                    setCurrentTestimonial(null);
                  }}
                  className="px-4 py-2 rounded-xl border border-white/10 text-gray-400 hover:text-white text-xs font-semibold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isPending}
                  className="inline-flex items-center gap-1.5 px-5 py-2 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 text-white hover:from-violet-500 hover:to-indigo-500 text-xs font-semibold cursor-pointer transition-all disabled:opacity-50"
                >
                  {isPending ? 'Saving...' : 'Save Testimonial'}
                </button>
              </div>
            </form>
          </div>
        </div>
      ) : (
        /* Testimonials Grid View */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial) => (
            <div key={testimonial.id} className="relative group/card bg-[#0d1527]/40 border border-white/5 rounded-2xl p-5 flex flex-col justify-between space-y-4 shadow-xl">
              <div className="space-y-4">
                {/* Header line with stars & status */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-0.5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star 
                        key={i} 
                        className={`w-3.5 h-3.5 ${
                          i < testimonial.rating 
                            ? 'text-yellow-400 fill-yellow-400' 
                            : 'text-gray-600'
                        }`} 
                      />
                    ))}
                  </div>

                  <div className="flex items-center gap-1.5">
                    {testimonial.approved ? (
                      <span className="p-1 rounded bg-emerald-500/10 border border-emerald-500/20 text-emerald-400" title="Approved">
                        <Eye className="w-3.5 h-3.5" />
                      </span>
                    ) : (
                      <span className="p-1 rounded bg-gray-500/10 border border-gray-500/20 text-gray-500" title="Needs Moderation">
                        <EyeOff className="w-3.5 h-3.5" />
                      </span>
                    )}

                    {testimonial.featured && (
                      <span className="px-1.5 py-0.5 rounded bg-amber-500/15 border border-amber-500/30 text-amber-400 text-[9px] font-bold uppercase">
                        Featured
                      </span>
                    )}
                  </div>
                </div>

                {/* Quote */}
                <p className="text-gray-300 text-xs leading-relaxed font-sans italic">
                  "{testimonial.quote}"
                </p>

                {/* Client info */}
                <div className="flex items-center gap-2.5 pt-2 border-t border-white/5">
                  <div className="w-7 h-7 rounded-full bg-violet-500/10 border border-violet-500/20 flex items-center justify-center text-violet-400 shrink-0">
                    <User className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="font-bold text-white text-xs font-sans">
                      {testimonial.clientName}
                    </h4>
                    <p className="text-gray-500 text-[10px] font-mono mt-0.5">
                      {testimonial.clientTitle}
                    </p>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="flex justify-end gap-1.5 border-t border-white/5 pt-4">
                <button
                  onClick={() => handleStartEdit(testimonial)}
                  className="p-2 rounded-lg border border-white/5 bg-white/5 text-gray-400 hover:text-white transition-colors cursor-pointer"
                  title="Edit"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => handleDelete(testimonial.id)}
                  className="p-2 rounded-lg border border-red-500/10 bg-red-500/5 text-red-400 hover:text-red-300 hover:bg-red-500/10 transition-colors cursor-pointer"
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
