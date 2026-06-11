'use client';

import React, { useState, useTransition } from 'react';
import { updateFounder } from '@/app/actions/founders';
import { 
  Edit3, 
  Upload, 
  User, 
  X,
  Clock
} from 'lucide-react';

interface Founder {
  id: string;
  name: string;
  title: string;
  oneLiner: string;
  skills: string; // comma-separated
  linkedin: string | null;
  github: string | null;
  imagePath: string | null;
  yearsTogether: string;
  displayOrder: number;
}

interface FoundersDashboardClientProps {
  initialFounders: Founder[];
}

export default function FoundersDashboardClient({ initialFounders }: FoundersDashboardClientProps) {
  const [founders, setFounders] = useState<Founder[]>(initialFounders);
  const [editingFounder, setEditingFounder] = useState<Founder | null>(null);
  const [uploading, setUploading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [isPending, startTransition] = useTransition();

  // Handle image upload
  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !editingFounder) return;

    setUploading(true);
    setErrorMsg('');

    const formData = new FormData();
    formData.append('file', file);

    try {
      const res = await fetch('/api/upload', {
        method: 'POST',
        body: formData
      });
      const data = await res.json();
      if (data.success) {
        setEditingFounder(prev => prev ? { ...prev, imagePath: data.url } : null);
      } else {
        setErrorMsg(data.error || 'Failed to upload avatar image');
      }
    } catch (err) {
      console.error(err);
      setErrorMsg('Failed to upload image.');
    } finally {
      setUploading(false);
    }
  };

  // Handle save
  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingFounder) return;

    setErrorMsg('');

    const payload = {
      name: editingFounder.name,
      title: editingFounder.title,
      oneLiner: editingFounder.oneLiner,
      skills: editingFounder.skills,
      linkedin: editingFounder.linkedin || undefined,
      github: editingFounder.github || undefined,
      imagePath: editingFounder.imagePath || undefined,
      yearsTogether: editingFounder.yearsTogether,
      displayOrder: Number(editingFounder.displayOrder)
    };

    startTransition(async () => {
      const res = await updateFounder(editingFounder.id, payload);
      if (res.success && res.founder) {
        setFounders(prev => prev.map(f => f.id === editingFounder.id ? (res.founder as Founder) : f).sort((a,b) => a.displayOrder - b.displayOrder));
        setEditingFounder(null);
      } else {
        setErrorMsg(res.error || 'Failed to update founder profile.');
      }
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-white font-sans">
          Founders Profiles CMS
        </h1>
        <p className="text-gray-400 text-sm font-sans mt-1">
          Edit individual co-founder bios, skill specialties, years together, social handles, and avatars.
        </p>
      </div>

      {editingFounder ? (
        /* Edit Founder Modal/Form Overlay */
        <div className="relative group">
          <div className="absolute -inset-0.5 bg-gradient-to-r from-violet-500 to-indigo-500 rounded-2xl blur-md opacity-10 pointer-events-none" />
          <div className="relative bg-[#0d1527]/50 border border-white/5 rounded-2xl p-6 sm:p-8 backdrop-blur-xl">
            <div className="flex items-center justify-between border-b border-white/5 pb-4 mb-6">
              <h3 className="text-lg font-bold text-white font-sans">
                Edit Profile: {editingFounder.name}
              </h3>
              <button
                onClick={() => setEditingFounder(null)}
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
              {/* Row 1: Name, Title, Display Order */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-gray-300 font-sans">
                    Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={editingFounder.name}
                    onChange={(e) => setEditingFounder(prev => prev ? { ...prev, name: e.target.value } : null)}
                    className="w-full px-4 py-2.5 bg-[#070b16] border border-white/10 rounded-xl text-white placeholder-gray-600 text-xs focus:outline-none focus:border-violet-500 transition-all font-sans"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-gray-300 font-sans">
                    Title / Position *
                  </label>
                  <input
                    type="text"
                    required
                    value={editingFounder.title}
                    onChange={(e) => setEditingFounder(prev => prev ? { ...prev, title: e.target.value } : null)}
                    className="w-full px-4 py-2.5 bg-[#070b16] border border-white/10 rounded-xl text-white placeholder-gray-600 text-xs focus:outline-none focus:border-violet-500 transition-all font-sans"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-gray-300 font-sans">
                    Display Order (Sorting)*
                  </label>
                  <input
                    type="number"
                    required
                    value={editingFounder.displayOrder}
                    onChange={(e) => setEditingFounder(prev => prev ? { ...prev, displayOrder: Number(e.target.value) } : null)}
                    className="w-full px-4 py-2.5 bg-[#070b16] border border-white/10 rounded-xl text-white placeholder-gray-600 text-xs focus:outline-none focus:border-violet-500 transition-all font-sans"
                  />
                </div>
              </div>

              {/* Bio / One Liner */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-gray-300 font-sans">
                  Bio / One Liner *
                </label>
                <input
                  type="text"
                  required
                  value={editingFounder.oneLiner}
                  onChange={(e) => setEditingFounder(prev => prev ? { ...prev, oneLiner: e.target.value } : null)}
                  placeholder="Describe your design or development thesis..."
                  className="w-full px-4 py-2.5 bg-[#070b16] border border-white/10 rounded-xl text-white placeholder-gray-600 text-xs focus:outline-none focus:border-violet-500 transition-all font-sans"
                />
              </div>

              {/* Row 2: Years Together, Skills (Comma separated) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-gray-300 font-sans">
                    Years Together / History description
                  </label>
                  <input
                    type="text"
                    required
                    value={editingFounder.yearsTogether}
                    onChange={(e) => setEditingFounder(prev => prev ? { ...prev, yearsTogether: e.target.value } : null)}
                    placeholder="e.g. Working together since 2022"
                    className="w-full px-4 py-2.5 bg-[#070b16] border border-white/10 rounded-xl text-white placeholder-gray-600 text-xs focus:outline-none focus:border-violet-500 transition-all font-sans"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-gray-300 font-sans">
                    Skills & Competencies (Comma-separated)
                  </label>
                  <input
                    type="text"
                    required
                    value={editingFounder.skills}
                    onChange={(e) => setEditingFounder(prev => prev ? { ...prev, skills: e.target.value } : null)}
                    placeholder="e.g. Next.js,LangChain,PostgreSQL,UX Design"
                    className="w-full px-4 py-2.5 bg-[#070b16] border border-white/10 rounded-xl text-white placeholder-gray-600 text-xs focus:outline-none focus:border-violet-500 transition-all font-sans"
                  />
                </div>
              </div>

              {/* Row 3: Linkedin, Github */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-gray-300 font-sans">
                    LinkedIn Link (Optional)
                  </label>
                  <input
                    type="url"
                    value={editingFounder.linkedin || ''}
                    onChange={(e) => setEditingFounder(prev => prev ? { ...prev, linkedin: e.target.value } : null)}
                    placeholder="https://linkedin.com/in/..."
                    className="w-full px-4 py-2.5 bg-[#070b16] border border-white/10 rounded-xl text-white placeholder-gray-600 text-xs focus:outline-none focus:border-violet-500 transition-all font-sans"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-gray-300 font-sans">
                    GitHub Link (Optional)
                  </label>
                  <input
                    type="url"
                    value={editingFounder.github || ''}
                    onChange={(e) => setEditingFounder(prev => prev ? { ...prev, github: e.target.value } : null)}
                    placeholder="https://github.com/..."
                    className="w-full px-4 py-2.5 bg-[#070b16] border border-white/10 rounded-xl text-white placeholder-gray-600 text-xs focus:outline-none focus:border-violet-500 transition-all font-sans"
                  />
                </div>
              </div>

              {/* Avatar Image upload */}
              <div className="space-y-2">
                <label className="text-xs font-semibold text-gray-300 font-sans block">
                  Profile Avatar Image
                </label>
                <div className="flex items-center gap-4 bg-[#070b16] border border-white/10 rounded-xl p-4">
                  {editingFounder.imagePath ? (
                    <div className="w-16 h-16 relative rounded-full overflow-hidden bg-slate-900 border border-white/10 shrink-0">
                      <img
                        src={editingFounder.imagePath}
                        alt="Avatar Preview"
                        className="w-full h-full object-cover"
                      />
                      <button
                        type="button"
                        onClick={() => setEditingFounder(prev => prev ? { ...prev, imagePath: '' } : null)}
                        className="absolute inset-0 bg-black/60 opacity-0 hover:opacity-100 flex items-center justify-center text-red-400 text-[10px] font-bold transition-all"
                      >
                        Remove
                      </button>
                    </div>
                  ) : (
                    <div className="w-16 h-16 rounded-full border border-dashed border-white/10 bg-slate-900/50 flex flex-col items-center justify-center text-gray-600 shrink-0">
                      <User className="w-6 h-6" />
                    </div>
                  )}

                  <div className="flex-1">
                    <label className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border border-violet-500/20 bg-violet-500/5 text-violet-400 text-xs font-semibold hover:bg-violet-500/10 cursor-pointer transition-all">
                      <Upload className="w-3.5 h-3.5" />
                      <span>{uploading ? 'Uploading...' : 'Choose Profile Picture'}</span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleImageUpload}
                        className="hidden"
                        disabled={uploading}
                      />
                    </label>
                    <p className="text-[10px] text-gray-500 mt-1">
                      Ideal dimension: 400x400 JPG or WEBP. Writes directly to public/uploads
                    </p>
                  </div>
                </div>
              </div>

              {/* Save & Cancel buttons */}
              <div className="flex justify-end gap-3 pt-4 border-t border-white/5">
                <button
                  type="button"
                  onClick={() => setEditingFounder(null)}
                  className="px-4 py-2 rounded-xl border border-white/10 text-gray-400 hover:text-white text-xs font-semibold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isPending}
                  className="inline-flex items-center gap-1.5 px-5 py-2 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 text-white hover:from-violet-500 hover:to-indigo-500 text-xs font-semibold cursor-pointer transition-all disabled:opacity-50"
                >
                  {isPending ? 'Saving...' : 'Save Profile'}
                </button>
              </div>
            </form>
          </div>
        </div>
      ) : (
        /* Founders List Cards */
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {founders.map((founder) => (
            <div key={founder.id} className="relative group/card bg-[#0d1527]/40 border border-white/5 rounded-2xl overflow-hidden shadow-xl p-5 flex flex-col justify-between space-y-4">
              <div className="space-y-4">
                {/* Header info */}
                <div className="flex items-center gap-4">
                  {founder.imagePath ? (
                    <img
                      src={founder.imagePath}
                      alt={founder.name}
                      className="w-14 h-14 rounded-full object-cover border border-white/10 shrink-0"
                    />
                  ) : (
                    <div className="w-14 h-14 rounded-full bg-gradient-to-br from-violet-950/20 to-indigo-950/20 border border-white/10 flex items-center justify-center text-gray-500 shrink-0">
                      <User className="w-6 h-6" />
                    </div>
                  )}
                  <div>
                    <h3 className="font-bold text-base text-white font-sans">
                      {founder.name}
                    </h3>
                    <p className="text-violet-400 text-[11px] font-semibold font-mono">
                      {founder.title}
                    </p>
                  </div>
                </div>

                {/* One Liner */}
                <p className="text-gray-300 text-xs italic font-sans leading-relaxed">
                  "{founder.oneLiner}"
                </p>

                {/* History & Skills */}
                <div className="space-y-2">
                  <div className="flex items-center gap-1.5 text-[10px] text-gray-500 font-mono">
                    <Clock className="w-3.5 h-3.5" />
                    <span>{founder.yearsTogether}</span>
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {founder.skills.split(',').map((skill, i) => (
                      <span key={i} className="text-[9px] font-mono text-gray-400 bg-white/5 px-1.5 py-0.5 rounded">
                        {skill.trim()}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Actions & Social indicators */}
              <div className="flex items-center justify-between border-t border-white/5 pt-4">
                <div className="flex items-center gap-2">
                  {founder.linkedin && (
                    <a href={founder.linkedin} target="_blank" className="text-gray-500 hover:text-white" aria-label="LinkedIn Profile">
                      <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                        <rect x="2" y="9" width="4" height="12" />
                        <circle cx="4" cy="4" r="2" />
                      </svg>
                    </a>
                  )}
                  {founder.github && (
                    <a href={founder.github} target="_blank" className="text-gray-500 hover:text-white" aria-label="GitHub Profile">
                      <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
                      </svg>
                    </a>
                  )}
                </div>
                <button
                  onClick={() => setEditingFounder(founder)}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-white/5 bg-white/5 text-gray-400 hover:text-white hover:bg-white/10 text-xs font-semibold cursor-pointer transition-all"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                  <span>Edit</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
