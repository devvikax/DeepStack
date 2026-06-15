'use client';

import React, { useState, useTransition } from 'react';
import { createProject, updateProject, deleteProject } from '@/app/actions/projects';
import { 
  Plus, 
  Edit3, 
  Trash2, 
  Upload, 
  Image as ImageIcon,
  Star,
  Eye,
  EyeOff,
  X
} from 'lucide-react';

interface Project {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  status: string;
  tech: string;
  role: string;
  category: string;
  impact: string | null;
  challenge: string | null;
  solution: string | null;
  architecture: string | null; // JSON string
  timeline: string | null;
  clientInfo: string | null;
  featured: boolean;
  visible: boolean;
  imagePath: string | null;
}

interface ProjectsDashboardClientProps {
  initialProjects: Project[];
}

export default function ProjectsDashboardClient({ initialProjects }: ProjectsDashboardClientProps) {
  const [projects, setProjects] = useState<Project[]>(initialProjects);
  const [isEditing, setIsEditing] = useState(false);
  const [currentProject, setCurrentProject] = useState<Partial<Project> | null>(null);
  
  // Dynamic fields
  const [techTags, setTechTags] = useState<string[]>([]);
  const [archItems, setArchItems] = useState<string[]>([]);
  const [newArchItem, setNewArchItem] = useState('');
  const [uploading, setUploading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const [isPending, startTransition] = useTransition();

  // Helper: auto-generate slug
  const handleNameChange = (name: string) => {
    if (currentProject?.id) {
      // Don't auto-update slug on edit unless user wants to
      setCurrentProject(prev => ({ ...prev, name }));
      return;
    }
    const slug = name
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9\s-]/g, '')
      .replace(/\s+/g, '-');
    setCurrentProject(prev => ({ ...prev, name, slug }));
  };

  // Helper: start adding
  const handleStartAdd = () => {
    setCurrentProject({
      name: '',
      slug: '',
      tagline: '',
      status: 'In Development',
      tech: '',
      role: '',
      category: 'saas',
      impact: '',
      challenge: '',
      solution: '',
      architecture: '[]',
      timeline: '',
      clientInfo: '',
      featured: false,
      visible: true,
      imagePath: ''
    });
    setTechTags([]);
    setArchItems([]);
    setErrorMsg('');
    setIsEditing(true);
  };

  // Helper: start editing
  const handleStartEdit = (project: Project) => {
    setCurrentProject(project);
    setTechTags(project.tech ? project.tech.split(',').map(t => t.trim()) : []);
    
    let archList: string[] = [];
    if (project.architecture) {
      try {
        archList = JSON.parse(project.architecture);
      } catch (e) {
        // Fallback
      }
    }
    setArchItems(archList);
    setErrorMsg('');
    setIsEditing(true);
  };

  // Helper: handle image upload
  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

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
        setCurrentProject(prev => ({ ...prev, imagePath: data.url }));
      } else {
        setErrorMsg(data.error || 'Failed to upload image');
      }
    } catch (err) {
      console.error(err);
      setErrorMsg('Failed to connect to upload service.');
    } finally {
      setUploading(false);
    }
  };

  // Helper: add architecture item
  const handleAddArchItem = () => {
    if (!newArchItem.trim()) return;
    setArchItems(prev => [...prev, newArchItem.trim()]);
    setNewArchItem('');
  };

  // Helper: remove architecture item
  const handleRemoveArchItem = (index: number) => {
    setArchItems(prev => prev.filter((_, i) => i !== index));
  };

  // Helper: save project
  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentProject?.name || !currentProject?.slug || !currentProject?.tagline) {
      setErrorMsg('Name, Slug, and Tagline are required.');
      return;
    }

    const finalTech = techTags.join(',');
    const payload = {
      name: currentProject.name,
      slug: currentProject.slug,
      tagline: currentProject.tagline,
      status: currentProject.status || 'Live',
      tech: finalTech,
      role: currentProject.role || '',
      category: currentProject.category || 'saas',
      impact: currentProject.impact || undefined,
      challenge: currentProject.challenge || undefined,
      solution: currentProject.solution || undefined,
      architecture: archItems,
      timeline: currentProject.timeline || undefined,
      clientInfo: currentProject.clientInfo || undefined,
      featured: currentProject.featured || false,
      visible: currentProject.visible ?? true,
      imagePath: currentProject.imagePath || undefined
    };

    startTransition(async () => {
      let res;
      if (currentProject.id) {
        res = await updateProject(currentProject.id, payload);
      } else {
        res = await createProject(payload);
      }

      if (res.success && res.project) {
        const savedProject = res.project as Project;
        if (currentProject.id) {
          setProjects(prev => prev.map(p => p.id === currentProject.id ? savedProject : p));
        } else {
          setProjects(prev => [savedProject, ...prev]);
        }
        setIsEditing(false);
        setCurrentProject(null);
      } else {
        setErrorMsg(res.error || 'An error occurred during saving.');
      }
    });
  };

  // Delete project
  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this project? This is permanent.')) return;
    startTransition(async () => {
      const res = await deleteProject(id);
      if (res.success) {
        setProjects(prev => prev.filter(p => p.id !== id));
      } else {
        alert('Failed to delete project');
      }
    });
  };

  return (
    <div className="space-y-6">
      {/* Top bar */}
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black tracking-tight text-text-primary font-display">
            Projects CMS
          </h1>
          <p className="text-text-secondary font-semibold text-sm font-sans mt-1">
            Manage your agency case studies, tech stack lists, NDA redacting, and metrics.
          </p>
        </div>
        {!isEditing && (
          <button
            onClick={handleStartAdd}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border-[2.5px] border-black bg-accent text-white font-mono text-xs font-black hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[4px_4px_0px_0px_#000000] active:translate-x-[1px] active:translate-y-[1px] active:shadow-[1px_1px_0px_0px_#000000] shadow-[2.5px_2.5px_0px_0px_#000000] transition-all cursor-pointer"
          >
            <Plus className="w-4 h-4 text-white" />
            <span>Add Project</span>
          </button>
        )}
      </div>

      {isEditing && currentProject ? (
        /* Edit Form Panel */
        <div className="relative group">
          <div className="absolute inset-0 bg-black border-[3px] border-black rounded-2xl translate-x-3 translate-y-3 dark:bg-accent -z-10" />
          <div className="relative bg-surface border-[3px] border-black rounded-2xl p-6 sm:p-8 shadow-sm">
            <div className="flex items-center justify-between border-b-[2.5px] border-black pb-4 mb-6">
              <h3 className="text-lg font-black text-text-primary font-display">
                {currentProject.id ? 'Edit Case Study' : 'Create New Project'}
              </h3>
              <button
                onClick={() => {
                  setIsEditing(false);
                  setCurrentProject(null);
                }}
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
              {/* Row 1: Name & Slug */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-text-primary font-sans block">
                    Project Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={currentProject.name || ''}
                    onChange={(e) => handleNameChange(e.target.value)}
                    placeholder="e.g. FinTech Automation Engine"
                    className="w-full px-4 py-2.5 bg-surface-muted text-text-primary placeholder-text-muted border-[2.5px] border-black rounded-xl text-xs font-semibold focus:outline-none focus:bg-surface focus:shadow-[2px_2px_0px_0px_var(--accent)] transition-all font-sans"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-text-primary font-sans block">
                    URL Slug (Unique path)*
                  </label>
                  <input
                    type="text"
                    required
                    value={currentProject.slug || ''}
                    onChange={(e) => setCurrentProject(prev => ({ ...prev, slug: e.target.value }))}
                    placeholder="e.g. fintech-automation-engine"
                    className="w-full px-4 py-2.5 bg-surface-muted text-text-primary placeholder-text-muted border-[2.5px] border-black rounded-xl text-xs font-semibold focus:outline-none focus:bg-surface focus:shadow-[2px_2px_0px_0px_var(--accent)] transition-all font-sans"
                  />
                </div>
              </div>

              {/* Tagline */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-text-primary font-sans block">
                  Short Tagline *
                </label>
                <input
                  type="text"
                  required
                  value={currentProject.tagline || ''}
                  onChange={(e) => setCurrentProject(prev => ({ ...prev, tagline: e.target.value }))}
                  placeholder="e.g. An AI-powered SaaS that automates invoice collection in real time."
                  className="w-full px-4 py-2.5 bg-surface-muted text-text-primary placeholder-text-muted border-[2.5px] border-black rounded-xl text-xs font-semibold focus:outline-none focus:bg-surface focus:shadow-[2px_2px_0px_0px_var(--accent)] transition-all font-sans"
                />
              </div>

              {/* Category, Status, Timeline */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                <div className="space-y-1.5 relative">
                  <label className="text-xs font-bold text-text-primary font-sans block">
                    Category
                  </label>
                  <select
                    value={currentProject.category || 'saas'}
                    onChange={(e) => setCurrentProject(prev => ({ ...prev, category: e.target.value }))}
                    className="w-full px-4 py-2.5 bg-surface-muted text-text-primary border-[2.5px] border-black rounded-xl text-xs font-semibold focus:outline-none focus:bg-surface focus:shadow-[2px_2px_0px_0px_var(--accent)] transition-all font-sans appearance-none cursor-pointer"
                  >
                    <option value="ai">AI Solution</option>
                    <option value="saas">SaaS Product</option>
                    <option value="web">Web Application</option>
                    <option value="automation">Process Automation</option>
                  </select>
                  <div className="pointer-events-none absolute bottom-3 right-3 flex items-center px-1 text-text-primary">
                    <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
                  </div>
                </div>

                <div className="space-y-1.5 relative">
                  <label className="text-xs font-bold text-text-primary font-sans block">
                    Project Status
                  </label>
                  <select
                    value={currentProject.status || 'Live'}
                    onChange={(e) => setCurrentProject(prev => ({ ...prev, status: e.target.value }))}
                    className="w-full px-4 py-2.5 bg-surface-muted text-text-primary border-[2.5px] border-black rounded-xl text-xs font-semibold focus:outline-none focus:bg-surface focus:shadow-[2px_2px_0px_0px_var(--accent)] transition-all font-sans appearance-none cursor-pointer"
                  >
                    <option value="Live">Live</option>
                    <option value="Beta">Beta</option>
                    <option value="In Development">In Development</option>
                    <option value="Coming Soon">Coming Soon</option>
                  </select>
                  <div className="pointer-events-none absolute bottom-3 right-3 flex items-center px-1 text-text-primary">
                    <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-text-primary font-sans block">
                    Timeline / Client Info
                  </label>
                  <input
                    type="text"
                    value={currentProject.timeline || ''}
                    onChange={(e) => setCurrentProject(prev => ({ ...prev, timeline: e.target.value }))}
                    placeholder="e.g. 6 weeks / Globex Corp"
                    className="w-full px-4 py-2.5 bg-surface-muted text-text-primary placeholder-text-muted border-[2.5px] border-black rounded-xl text-xs font-semibold focus:outline-none focus:bg-surface focus:shadow-[2px_2px_0px_0px_var(--accent)] transition-all font-sans"
                  />
                </div>
              </div>

              {/* Role, Client Info details, Impact */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-text-primary font-sans block">
                    Agency Role
                  </label>
                  <input
                    type="text"
                    value={currentProject.role || ''}
                    onChange={(e) => setCurrentProject(prev => ({ ...prev, role: e.target.value }))}
                    placeholder="e.g. Full product design & frontend"
                    className="w-full px-4 py-2.5 bg-surface-muted text-text-primary placeholder-text-muted border-[2.5px] border-black rounded-xl text-xs font-semibold focus:outline-none focus:bg-surface focus:shadow-[2px_2px_0px_0px_var(--accent)] transition-all font-sans"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-text-primary font-sans block">
                    Client Name
                  </label>
                  <input
                    type="text"
                    value={currentProject.clientInfo || ''}
                    onChange={(e) => setCurrentProject(prev => ({ ...prev, clientInfo: e.target.value }))}
                    placeholder="e.g. Globex Corp"
                    className="w-full px-4 py-2.5 bg-surface-muted text-text-primary placeholder-text-muted border-[2.5px] border-black rounded-xl text-xs font-semibold focus:outline-none focus:bg-surface focus:shadow-[2px_2px_0px_0px_var(--accent)] transition-all font-sans"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-text-primary font-sans block">
                    Key Performance Impact
                  </label>
                  <input
                    type="text"
                    value={currentProject.impact || ''}
                    onChange={(e) => setCurrentProject(prev => ({ ...prev, impact: e.target.value }))}
                    placeholder="e.g. Cut invoice processing time by 45%"
                    className="w-full px-4 py-2.5 bg-surface-muted text-text-primary placeholder-text-muted border-[2.5px] border-black rounded-xl text-xs font-semibold focus:outline-none focus:bg-surface focus:shadow-[2px_2px_0px_0px_var(--accent)] transition-all font-sans"
                  />
                </div>
              </div>

              {/* Tech stack tags */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-text-primary font-sans block">
                  Tech Stack (Comma-separated)
                </label>
                <input
                  type="text"
                  value={techTags.join(', ')}
                  onChange={(e) => setTechTags(e.target.value.split(',').map(tag => tag.trim()))}
                  placeholder="React, Next.js, TypeScript, PostgreSQL"
                  className="w-full px-4 py-2.5 bg-surface-muted text-text-primary placeholder-text-muted border-[2.5px] border-black rounded-xl text-xs font-semibold focus:outline-none focus:bg-surface focus:shadow-[2px_2px_0px_0px_var(--accent)] transition-all font-sans"
                />
                {techTags.filter(Boolean).length > 0 && (
                  <div className="flex flex-wrap gap-1.5 pt-1.5">
                    {techTags.filter(Boolean).map((t, idx) => (
                      <span key={idx} className="px-2 py-1 rounded-lg bg-surface-muted text-text-primary border-[1.5px] border-black font-mono text-[10px] shadow-[1px_1px_0px_0px_#000000]">
                        {t}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {/* Case Study Details: Challenge, Solution */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-text-primary font-sans block">
                    The Challenge
                  </label>
                  <textarea
                    rows={4}
                    value={currentProject.challenge || ''}
                    onChange={(e) => setCurrentProject(prev => ({ ...prev, challenge: e.target.value }))}
                    placeholder="Describe the hurdles and objectives..."
                    className="w-full p-3 bg-surface-muted text-text-primary placeholder-text-muted border-[2.5px] border-black rounded-xl text-xs font-semibold focus:outline-none focus:bg-surface focus:shadow-[2px_2px_0px_0px_var(--accent)] transition-all font-sans resize-none"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-text-primary font-sans block">
                    Our Solution
                  </label>
                  <textarea
                    rows={4}
                    value={currentProject.solution || ''}
                    onChange={(e) => setCurrentProject(prev => ({ ...prev, solution: e.target.value }))}
                    placeholder="Describe how DeepStack solved the problem..."
                    className="w-full p-3 bg-surface-muted text-text-primary placeholder-text-muted border-[2.5px] border-black rounded-xl text-xs font-semibold focus:outline-none focus:bg-surface focus:shadow-[2px_2px_0px_0px_var(--accent)] transition-all font-sans resize-none"
                  />
                </div>
              </div>

              {/* Architecture steps list */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-text-primary font-sans block">
                  System Architecture Details
                </label>
                <div className="flex gap-3">
                  <input
                    type="text"
                    value={newArchItem}
                    onChange={(e) => setNewArchItem(e.target.value)}
                    placeholder="e.g. NextJS App Router hosted on Vercel"
                    className="flex-1 px-4 py-2.5 bg-surface-muted text-text-primary placeholder-text-muted border-[2.5px] border-black rounded-xl text-xs font-semibold focus:outline-none focus:bg-surface focus:shadow-[2px_2px_0px_0px_var(--accent)] transition-all font-sans"
                  />
                  <button
                    type="button"
                    onClick={handleAddArchItem}
                    className="px-4 py-2 rounded-xl border-[2.5px] border-black bg-accent text-white font-mono text-xs font-black hover:translate-x-[-1px] hover:translate-y-[-1px] hover:shadow-[2.5px_2.5px_0px_0px_#000000] active:translate-x-[0.5px] active:translate-y-[0.5px] active:shadow-[0.5px_0.5px_0px_0px_#000000] shadow-[1.5px_1.5px_0px_0px_#000000] transition-all cursor-pointer"
                  >
                    Add
                  </button>
                </div>
                {archItems.length > 0 && (
                  <div className="space-y-2 pt-1.5">
                    {archItems.map((item, idx) => (
                      <div key={idx} className="flex items-center justify-between p-2 rounded-xl bg-surface-muted border-[2px] border-black text-text-primary text-xs font-mono font-bold shadow-[2px_2px_0px_0px_#000000]">
                        <span>{idx + 1}. {item}</span>
                        <button
                          type="button"
                          onClick={() => handleRemoveArchItem(idx)}
                          className="text-red-500 hover:text-red-400 p-0.5 cursor-pointer"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Image Picker */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-text-primary font-sans block">
                  Case Study Cover Image
                </label>
                <div className="flex flex-col sm:flex-row items-center gap-4 bg-surface-muted border-[2.5px] border-black rounded-xl p-4">
                  {currentProject.imagePath ? (
                    <div className="w-24 h-16 relative rounded-lg overflow-hidden bg-slate-900 border-[2px] border-black shrink-0">
                      <img
                        src={currentProject.imagePath}
                        alt="Preview"
                        className="w-full h-full object-cover"
                      />
                      <button
                        type="button"
                        onClick={() => setCurrentProject(prev => ({ ...prev, imagePath: '' }))}
                        className="absolute top-1 right-1 p-0.5 rounded bg-black/60 text-red-400 hover:text-red-350 cursor-pointer"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ) : (
                    <div className="w-24 h-16 rounded-lg border-[2px] border-dashed border-black bg-surface flex flex-col items-center justify-center text-text-muted shrink-0 shadow-[2px_2px_0px_0px_#000000]">
                      <ImageIcon className="w-5 h-5" />
                    </div>
                  )}

                  <div className="flex-1 w-full text-center sm:text-left">
                    <label className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border-[2px] border-black bg-surface text-text-primary font-mono text-xs font-black hover:bg-accent-secondary hover:translate-x-[-1.5px] hover:translate-y-[-1.5px] hover:shadow-[2.5px_2.5px_0px_0px_#000000] active:translate-x-[0.5px] active:translate-y-[0.5px] active:shadow-[0.5px_0.5px_0px_0px_#000000] shadow-[1.5px_1.5px_0px_0px_#000000] cursor-pointer transition-all">
                      <Upload className="w-4 h-4" />
                      <span>{uploading ? 'Uploading...' : 'Choose Cover Photo'}</span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleImageUpload}
                        className="hidden"
                        disabled={uploading}
                      />
                    </label>
                    <p className="text-[10px] font-mono font-bold text-text-muted mt-2">
                      PNG, JPG, or WEBP up to 5MB. Writes directly to public/uploads
                    </p>
                  </div>
                </div>
              </div>

              {/* Checkboxes: Featured & Visible */}
              <div className="flex items-center gap-6 pt-2">
                <label className="flex items-center gap-2.5 text-xs font-bold text-text-primary cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={currentProject.featured || false}
                    onChange={(e) => setCurrentProject(prev => ({ ...prev, featured: e.target.checked }))}
                    className="w-4.5 h-4.5 accent-accent rounded border-[2px] border-black cursor-pointer"
                  />
                  <span>Feature on Home Page</span>
                </label>

                <label className="flex items-center gap-2.5 text-xs font-bold text-text-primary cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={currentProject.visible ?? true}
                    onChange={(e) => setCurrentProject(prev => ({ ...prev, visible: e.target.checked }))}
                    className="w-4.5 h-4.5 accent-accent rounded border-[2px] border-black cursor-pointer"
                  />
                  <span>Public Visibility</span>
                </label>
              </div>

              {/* Save & Cancel buttons */}
              <div className="flex justify-end gap-3 pt-4 border-t-[2.5px] border-black">
                <button
                  type="button"
                  onClick={() => {
                    setIsEditing(false);
                    setCurrentProject(null);
                  }}
                  className="px-4 py-2.5 rounded-xl border-[2.5px] border-black bg-surface text-text-primary font-mono text-xs font-black hover:bg-accent-secondary hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[4px_4px_0px_0px_#000000] active:translate-x-[1px] active:translate-y-[1px] active:shadow-[1px_1px_0px_0px_#000000] shadow-[2.5px_2.5px_0px_0px_#000000] transition-all cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isPending}
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl border-[2.5px] border-black bg-accent text-white font-mono text-xs font-black hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[4px_4px_0px_0px_#000000] active:translate-x-[1px] active:translate-y-[1px] active:shadow-[1px_1px_0px_0px_#000000] shadow-[2.5px_2.5px_0px_0px_#000000] transition-all cursor-pointer disabled:opacity-50"
                >
                  {isPending ? 'Saving...' : 'Save Case Study'}
                </button>
              </div>
            </form>
          </div>
        </div>
      ) : (
        /* Projects Grid View */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <div key={project.id} className="relative group/card bg-surface border-[3px] border-black rounded-2xl overflow-hidden flex flex-col justify-between shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] dark:shadow-[4px_4px_0px_0px_var(--accent)] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] dark:hover:shadow-[6px_6px_0px_0px_var(--accent)] transition-all duration-200">
              {/* Cover Header */}
              <div className="h-40 relative bg-slate-900 overflow-hidden border-b-[2.5px] border-black">
                {project.imagePath ? (
                  <img
                    src={project.imagePath}
                    alt={project.name}
                    className="w-full h-full object-cover group-hover/card:scale-105 transition duration-500"
                  />
                ) : (
                  <div className="w-full h-full bg-surface-muted flex flex-col items-center justify-center text-text-muted">
                    <ImageIcon className="w-8 h-8" />
                    <span className="text-[10px] uppercase font-mono font-black tracking-widest mt-1.5">
                      No cover photo
                    </span>
                  </div>
                )}
                <div className="absolute top-3 right-3 flex items-center gap-1.5">
                  {project.featured && (
                    <span className="p-1.5 rounded-lg bg-yellow-500 text-black border-[1.5px] border-black shadow-[1.5px_1.5px_0px_0px_#000000]" title="Featured Project">
                      <Star className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />
                    </span>
                  )}
                  {project.visible ? (
                    <span className="p-1.5 rounded-lg bg-success text-white border-[1.5px] border-black shadow-[1.5px_1.5px_0px_0px_#000000]" title="Visible on site">
                      <Eye className="w-3.5 h-3.5 text-white" />
                    </span>
                  ) : (
                    <span className="p-1.5 rounded-lg bg-surface-muted text-text-muted border-[1.5px] border-black shadow-[1.5px_1.5px_0px_0px_#000000]" title="Hidden">
                      <EyeOff className="w-3.5 h-3.5" />
                    </span>
                  )}
                </div>
                <div className="absolute bottom-3 left-3 px-2 py-1 rounded bg-accent text-white border-[1.5px] border-black text-[9px] font-mono font-black uppercase tracking-wider shadow-[1.5px_1.5px_0px_0px_#000000]">
                  {project.category}
                </div>
              </div>

              {/* Body */}
              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2.5">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-display font-black text-base text-text-primary truncate" title={project.name}>
                      {project.name}
                    </h3>
                    <span className="px-2 py-0.5 rounded bg-accent-secondary text-black border-[1.5px] border-black text-[8px] font-mono font-black uppercase shadow-[1px_1px_0px_0px_#000000]">
                      {project.status}
                    </span>
                  </div>
                  <p className="text-text-secondary font-semibold text-xs leading-relaxed font-sans line-clamp-2">
                    {project.tagline}
                  </p>
                  {/* Tech stack */}
                  <div className="flex flex-wrap gap-1.5 pt-1.5">
                    {project.tech.split(',').map((t, i) => (
                      <span key={i} className="text-[9px] font-mono font-bold text-text-secondary bg-surface-muted px-2 py-1 rounded border-[1.5px] border-black">
                        {t.trim()}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Footer Actions */}
                <div className="flex items-center justify-between border-t-[2px] border-black pt-4">
                  <span className="text-[10px] font-mono font-bold text-text-muted">
                    /{project.slug}
                  </span>
                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() => handleStartEdit(project)}
                      className="p-2 rounded-xl border-[2px] border-black bg-surface text-text-primary hover:bg-accent-secondary hover:translate-x-[-1px] hover:translate-y-[-1px] hover:shadow-[2px_2px_0px_0px_#000000] active:translate-x-[0.5px] active:translate-y-[0.5px] active:shadow-[0.5px_0.5px_0px_0px_#000000] shadow-[1.5px_1.5px_0px_0px_#000000] transition-all cursor-pointer"
                      title="Edit"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => handleDelete(project.id)}
                      className="p-2 rounded-xl border-[2px] border-black bg-red-500 text-white hover:translate-x-[-1px] hover:translate-y-[-1px] hover:shadow-[2px_2px_0px_0px_#000000] active:translate-x-[0.5px] active:translate-y-[0.5px] active:shadow-[0.5px_0.5px_0px_0px_#000000] shadow-[1.5px_1.5px_0px_0px_#000000] transition-all cursor-pointer"
                      title="Delete"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
