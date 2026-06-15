'use client';

import React, { useState, useTransition } from 'react';
import { createFounder, updateFounder, deleteFounder } from '@/app/actions/founders';
import { 
  Edit3, 
  Upload, 
  User, 
  X,
  Clock,
  Plus,
  Trash2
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

  const handleStartAdd = () => {
    setEditingFounder({
      id: '',
      name: '',
      title: '',
      oneLiner: '',
      skills: '',
      linkedin: '',
      github: '',
      imagePath: '',
      yearsTogether: '',
      displayOrder: founders.length + 1
    });
    setErrorMsg('');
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
      let res;
      if (editingFounder.id) {
        res = await updateFounder(editingFounder.id, payload);
      } else {
        res = await createFounder(payload);
      }

      if (res.success && res.founder) {
        const savedFounder = res.founder as Founder;
        if (editingFounder.id) {
          setFounders(prev => prev.map(f => f.id === editingFounder.id ? savedFounder : f).sort((a,b) => a.displayOrder - b.displayOrder));
        } else {
          setFounders(prev => [...prev, savedFounder].sort((a,b) => a.displayOrder - b.displayOrder));
        }
        setEditingFounder(null);
      } else {
        setErrorMsg(res.error || 'Failed to save founder profile.');
      }
    });
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to permanently delete this founder profile?')) return;
    startTransition(async () => {
      const res = await deleteFounder(id);
      if (res.success) {
        setFounders(prev => prev.filter(f => f.id !== id));
      } else {
        alert('Failed to delete founder profile');
      }
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black tracking-tight text-text-primary font-display">
            Founders Profiles CMS
          </h1>
          <p className="text-text-secondary font-semibold text-sm font-sans mt-1">
            Edit Bios, skill specialties, years together, social handles, and avatars.
          </p>
        </div>
        {!editingFounder && (
          <button
            onClick={handleStartAdd}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border-[2px] border-black bg-accent text-white hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] text-xs font-bold font-mono transition-all cursor-pointer shadow-[2px_2px_0px_0px_#000000]"
          >
            <Plus className="w-4 h-4 text-white" />
            <span>Add Founder</span>
          </button>
        )}
      </div>

      {editingFounder ? (
        /* Edit Founder Modal/Form Overlay */
        <div className="relative group">
          <div className="absolute inset-0 bg-black border-[3px] border-black rounded-2xl translate-x-3 translate-y-3 dark:bg-accent -z-10" />
          <div className="relative bg-surface border-[3px] border-black rounded-2xl p-6 sm:p-8 shadow-sm">
            <div className="flex items-center justify-between border-b-[2.5px] border-black pb-4 mb-6">
              <h3 className="text-lg font-black text-text-primary font-display">
                {editingFounder.id ? `Edit Profile: ${editingFounder.name}` : 'Create Founder Profile'}
              </h3>
              <button
                onClick={() => setEditingFounder(null)}
                className="p-1.5 rounded-xl border-[2px] border-black bg-surface-muted text-text-primary hover:bg-accent-secondary transition-all cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {errorMsg && (
              <div className="p-3.5 mb-6 rounded-xl border-[2.5px] border-black bg-red-500/10 text-red-600 dark:text-red-400 text-xs font-mono font-bold shadow-[2px_2px_0px_0px_#000000]">
                {errorMsg}
              </div>
            )}

            <form onSubmit={handleSave} className="space-y-6">
              {/* Row 1: Name, Title, Display Order */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-text-primary font-sans block">
                    Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={editingFounder.name}
                    onChange={(e) => setEditingFounder(prev => prev ? { ...prev, name: e.target.value } : null)}
                    className="w-full px-4 py-2.5 bg-surface-muted text-text-primary placeholder-text-muted border-[2.5px] border-black rounded-xl text-xs font-semibold focus:outline-none focus:bg-surface focus:shadow-[2px_2px_0px_0px_var(--accent)] transition-all font-sans"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-text-primary font-sans block">
                    Title / Position *
                  </label>
                  <input
                    type="text"
                    required
                    value={editingFounder.title}
                    onChange={(e) => setEditingFounder(prev => prev ? { ...prev, title: e.target.value } : null)}
                    className="w-full px-4 py-2.5 bg-surface-muted text-text-primary placeholder-text-muted border-[2.5px] border-black rounded-xl text-xs font-semibold focus:outline-none focus:bg-surface focus:shadow-[2px_2px_0px_0px_var(--accent)] transition-all font-sans"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-text-primary font-sans block">
                    Display Order (Sorting)*
                  </label>
                  <input
                    type="number"
                    required
                    value={editingFounder.displayOrder}
                    onChange={(e) => setEditingFounder(prev => prev ? { ...prev, displayOrder: Number(e.target.value) } : null)}
                    className="w-full px-4 py-2.5 bg-surface-muted text-text-primary placeholder-text-muted border-[2.5px] border-black rounded-xl text-xs font-semibold focus:outline-none focus:bg-surface focus:shadow-[2px_2px_0px_0px_var(--accent)] transition-all font-sans"
                  />
                </div>
              </div>

              {/* Bio / One Liner */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-text-primary font-sans block">
                  Bio / One Liner *
                </label>
                <input
                  type="text"
                  required
                  value={editingFounder.oneLiner}
                  onChange={(e) => setEditingFounder(prev => prev ? { ...prev, oneLiner: e.target.value } : null)}
                  placeholder="Describe your design or development thesis..."
                  className="w-full px-4 py-2.5 bg-surface-muted text-text-primary placeholder-text-muted border-[2.5px] border-black rounded-xl text-xs font-semibold focus:outline-none focus:bg-surface focus:shadow-[2px_2px_0px_0px_var(--accent)] transition-all font-sans"
                />
              </div>

              {/* Row 2: Years Together, Skills (Comma separated) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-text-primary font-sans block">
                    Years Together / History description
                  </label>
                  <input
                    type="text"
                    required
                    value={editingFounder.yearsTogether}
                    onChange={(e) => setEditingFounder(prev => prev ? { ...prev, yearsTogether: e.target.value } : null)}
                    placeholder="e.g. Working together since 2022"
                    className="w-full px-4 py-2.5 bg-surface-muted text-text-primary placeholder-text-muted border-[2.5px] border-black rounded-xl text-xs font-semibold focus:outline-none focus:bg-surface focus:shadow-[2px_2px_0px_0px_var(--accent)] transition-all font-sans"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-text-primary font-sans block">
                    Skills & Competencies (Comma-separated)
                  </label>
                  <input
                    type="text"
                    required
                    value={editingFounder.skills}
                    onChange={(e) => setEditingFounder(prev => prev ? { ...prev, skills: e.target.value } : null)}
                    placeholder="e.g. Next.js,LangChain,PostgreSQL,UX Design"
                    className="w-full px-4 py-2.5 bg-surface-muted text-text-primary placeholder-text-muted border-[2.5px] border-black rounded-xl text-xs font-semibold focus:outline-none focus:bg-surface focus:shadow-[2px_2px_0px_0px_var(--accent)] transition-all font-sans"
                  />
                </div>
              </div>

              {/* Row 3: Linkedin, Github */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-text-primary font-sans block">
                    LinkedIn Link (Optional)
                  </label>
                  <input
                    type="url"
                    value={editingFounder.linkedin || ''}
                    onChange={(e) => setEditingFounder(prev => prev ? { ...prev, linkedin: e.target.value } : null)}
                    placeholder="https://linkedin.com/in/..."
                    className="w-full px-4 py-2.5 bg-surface-muted text-text-primary placeholder-text-muted border-[2.5px] border-black rounded-xl text-xs font-semibold focus:outline-none focus:bg-surface focus:shadow-[2px_2px_0px_0px_var(--accent)] transition-all font-sans"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-text-primary font-sans block">
                    GitHub Link (Optional)
                  </label>
                  <input
                    type="url"
                    value={editingFounder.github || ''}
                    onChange={(e) => setEditingFounder(prev => prev ? { ...prev, github: e.target.value } : null)}
                    placeholder="https://github.com/..."
                    className="w-full px-4 py-2.5 bg-surface-muted text-text-primary placeholder-text-muted border-[2.5px] border-black rounded-xl text-xs font-semibold focus:outline-none focus:bg-surface focus:shadow-[2px_2px_0px_0px_var(--accent)] transition-all font-sans"
                  />
                </div>
              </div>

              {/* Avatar Image upload */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-text-primary font-sans block">
                  Profile Avatar Image
                </label>
                <div className="flex items-center gap-4 bg-surface-muted border-[2.5px] border-black rounded-xl p-4">
                  {editingFounder.imagePath ? (
                    <div className="w-16 h-16 relative rounded-full overflow-hidden bg-slate-900 border-[2px] border-black shrink-0 shadow-[2px_2px_0px_0px_#000000]">
                      <img
                        src={editingFounder.imagePath}
                        alt="Avatar Preview"
                        className="w-full h-full object-cover"
                      />
                      <button
                        type="button"
                        onClick={() => setEditingFounder(prev => prev ? { ...prev, imagePath: '' } : null)}
                        className="absolute inset-0 bg-black/60 opacity-0 hover:opacity-100 flex items-center justify-center text-red-400 text-[10px] font-mono font-black transition-all cursor-pointer"
                      >
                        Remove
                      </button>
                    </div>
                  ) : (
                    <div className="w-16 h-16 rounded-full border-[2px] border-dashed border-black bg-surface flex flex-col items-center justify-center text-text-muted shrink-0 shadow-[2px_2px_0px_0px_#000000]">
                      <User className="w-6 h-6" />
                    </div>
                  )}

                  <div className="flex-1">
                    <label className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border-[2px] border-black bg-surface text-text-primary font-mono text-xs font-black hover:bg-accent-secondary hover:translate-x-[-1.5px] hover:translate-y-[-1.5px] hover:shadow-[2.5px_2.5px_0px_0px_#000000] active:translate-x-[0.5px] active:translate-y-[0.5px] active:shadow-[0.5px_0.5px_0px_0px_#000000] shadow-[1.5px_1.5px_0px_0px_#000000] cursor-pointer transition-all">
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
                    <p className="text-[10px] font-mono font-bold text-text-muted mt-2">
                      Ideal dimension: 400x400 JPG or WEBP. Writes directly to public/uploads
                    </p>
                  </div>
                </div>
              </div>

              {/* Save & Cancel buttons */}
              <div className="flex justify-end gap-3 pt-4 border-t-[2.5px] border-black">
                <button
                  type="button"
                  onClick={() => setEditingFounder(null)}
                  className="px-4 py-2.5 rounded-xl border-[2.5px] border-black bg-surface text-text-primary font-mono text-xs font-black hover:bg-accent-secondary hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[4px_4px_0px_0px_#000000] active:translate-x-[1px] active:translate-y-[1px] active:shadow-[1px_1px_0px_0px_#000000] shadow-[2.5px_2.5px_0px_0px_#000000] transition-all cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isPending}
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl border-[2.5px] border-black bg-accent text-white font-mono text-xs font-black hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[4px_4px_0px_0px_#000000] active:translate-x-[1px] active:translate-y-[1px] active:shadow-[1px_1px_0px_0px_#000000] shadow-[2.5px_2.5px_0px_0px_#000000] transition-all cursor-pointer disabled:opacity-50"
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
            <div key={founder.id} className="relative bg-surface border-[3px] border-black rounded-2xl p-5 flex flex-col justify-between space-y-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] dark:shadow-[4px_4px_0px_0px_var(--accent)] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] dark:hover:shadow-[6px_6px_0px_0px_var(--accent)] transition-all duration-200">
              <div className="space-y-4">
                {/* Header info */}
                <div className="flex items-center gap-4">
                  {founder.imagePath ? (
                    <img
                      src={founder.imagePath}
                      alt={founder.name}
                      className="w-14 h-14 rounded-full object-cover border-[2px] border-black shrink-0 shadow-[2px_2px_0px_0px_#000000]"
                    />
                  ) : (
                    <div className="w-14 h-14 rounded-full bg-surface-muted border-[2px] border-black flex items-center justify-center text-text-muted shrink-0 shadow-[2px_2px_0px_0px_#000000]">
                      <User className="w-6 h-6" />
                    </div>
                  )}
                  <div>
                    <h3 className="font-display font-black text-base text-text-primary">
                      {founder.name}
                    </h3>
                    <p className="text-accent text-[11px] font-black font-mono uppercase tracking-wider mt-0.5">
                      {founder.title}
                    </p>
                  </div>
                </div>

                {/* One Liner */}
                <p className="text-text-secondary font-semibold text-xs italic font-sans leading-relaxed">
                  "{founder.oneLiner}"
                </p>

                {/* History & Skills */}
                <div className="space-y-3.5">
                  <div className="flex items-center gap-1.5 text-[10px] text-text-muted font-mono font-bold">
                    <Clock className="w-3.5 h-3.5" />
                    <span>{founder.yearsTogether}</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {founder.skills.split(',').map((skill, i) => (
                      <span key={i} className="text-[9px] font-mono font-bold text-text-secondary bg-surface-muted px-2 py-1 rounded border-[1.5px] border-black">
                        {skill.trim()}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Actions & Social indicators */}
              <div className="flex items-center justify-between border-t-[2px] border-black pt-4">
                <div className="flex items-center gap-3">
                  {founder.linkedin && (
                    <a href={founder.linkedin} target="_blank" className="text-text-primary hover:text-accent hover:translate-y-[-1px] transition-transform" aria-label="LinkedIn Profile">
                      <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                        <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                      </svg>
                    </a>
                  )}
                  {founder.github && (
                    <a href={founder.github} target="_blank" className="text-text-primary hover:text-accent hover:translate-y-[-1px] transition-transform" aria-label="GitHub Profile">
                      <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                      </svg>
                    </a>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleDelete(founder.id)}
                    className="inline-flex items-center justify-center p-1.5 rounded-xl border-[2px] border-black bg-red-500 text-white hover:translate-x-[-1px] hover:translate-y-[-1px] hover:shadow-[2px_2px_0px_0px_#000000] active:translate-x-[0.5px] active:translate-y-[0.5px] active:shadow-[0.5px_0.5px_0px_0px_#000000] shadow-[1.5px_1.5px_0px_0px_#000000] transition-all cursor-pointer"
                    aria-label="Delete Founder"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => setEditingFounder(founder)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border-[2px] border-black bg-surface text-text-primary font-mono text-xs font-black hover:bg-accent-secondary hover:translate-x-[-1px] hover:translate-y-[-1px] hover:shadow-[2px_2px_0px_0px_#000000] active:translate-x-[0.5px] active:translate-y-[0.5px] active:shadow-[0.5px_0.5px_0px_0px_#000000] shadow-[1.5px_1.5px_0px_0px_#000000] transition-all cursor-pointer"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                    <span>Edit</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
