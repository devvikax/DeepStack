'use client';

import React, { useState, useTransition } from 'react';
import { createProject, updateProject, deleteProject } from '@/app/actions/projects';
import { 
  Plus, 
  Edit3, 
  Trash2, 
  Upload, 
  Image as ImageIcon,
  Check,
  Eye,
  EyeOff,
  Star,
  ExternalLink,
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
          <h1 className="text-2xl font-bold tracking-tight text-white font-sans">
            Projects CMS
          </h1>
          <p className="text-gray-400 text-sm font-sans mt-1">
            Manage your agency case studies, tech stack lists, NDA redacting, and metrics.
          </p>
        </div>
        {!isEditing && (
          <button
            onClick={handleStartAdd}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 text-white hover:from-violet-500 hover:to-indigo-500 text-xs font-semibold cursor-pointer transition-all shadow-lg shadow-violet-500/10"
          >
            <Plus className="w-4 h-4" />
            <span>Add Project</span>
          </button>
        )}
      </div>

      {isEditing && currentProject ? (
        /* Edit Form Panel */
        <div className="relative group">
          <div className="absolute -inset-0.5 bg-gradient-to-r from-violet-500 to-indigo-500 rounded-2xl blur-md opacity-10 pointer-events-none" />
          <div className="relative bg-[#0d1527]/50 border border-white/5 rounded-2xl p-6 sm:p-8 backdrop-blur-xl">
            <div className="flex items-center justify-between border-b border-white/5 pb-4 mb-6">
              <h3 className="text-lg font-bold text-white font-sans">
                {currentProject.id ? 'Edit Case Study' : 'Create New Project'}
              </h3>
              <button
                onClick={() => {
                  setIsEditing(false);
                  setCurrentProject(null);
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
              {/* Row 1: Name & Slug */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-gray-300 font-sans">
                    Project Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={currentProject.name || ''}
                    onChange={(e) => handleNameChange(e.target.value)}
                    placeholder="e.g. FinTech Automation Engine"
                    className="w-full px-4 py-2.5 bg-[#070b16] border border-white/10 rounded-xl text-white placeholder-gray-600 text-xs focus:outline-none focus:border-violet-500 transition-all font-sans"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-gray-300 font-sans">
                    URL Slug (Unique path)*
                  </label>
                  <input
                    type="text"
                    required
                    value={currentProject.slug || ''}
                    onChange={(e) => setCurrentProject(prev => ({ ...prev, slug: e.target.value }))}
                    placeholder="e.g. fintech-automation-engine"
                    className="w-full px-4 py-2.5 bg-[#070b16] border border-white/10 rounded-xl text-white placeholder-gray-600 text-xs focus:outline-none focus:border-violet-500 transition-all font-sans"
                  />
                </div>
              </div>

              {/* Tagline */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-gray-300 font-sans">
                  Short Tagline *
                </label>
                <input
                  type="text"
                  required
                  value={currentProject.tagline || ''}
                  onChange={(e) => setCurrentProject(prev => ({ ...prev, tagline: e.target.value }))}
                  placeholder="e.g. An AI-powered SaaS that automates invoice collection in real time."
                  className="w-full px-4 py-2.5 bg-[#070b16] border border-white/10 rounded-xl text-white placeholder-gray-600 text-xs focus:outline-none focus:border-violet-500 transition-all font-sans"
                />
              </div>

              {/* Category, Status, Timeline */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-gray-300 font-sans">
                    Category
                  </label>
                  <select
                    value={currentProject.category || 'saas'}
                    onChange={(e) => setCurrentProject(prev => ({ ...prev, category: e.target.value }))}
                    className="w-full px-4 py-2.5 bg-[#070b16] border border-white/10 rounded-xl text-white text-xs focus:outline-none focus:border-violet-500 transition-all font-sans"
                  >
                    <option value="ai">AI Solution</option>
                    <option value="saas">SaaS Product</option>
                    <option value="web">Web Application</option>
                    <option value="automation">Process Automation</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-gray-300 font-sans">
                    Project Status
                  </label>
                  <select
                    value={currentProject.status || 'Live'}
                    onChange={(e) => setCurrentProject(prev => ({ ...prev, status: e.target.value }))}
                    className="w-full px-4 py-2.5 bg-[#070b16] border border-white/10 rounded-xl text-white text-xs focus:outline-none focus:border-violet-500 transition-all font-sans"
                  >
                    <option value="Live">Live</option>
                    <option value="Beta">Beta</option>
                    <option value="In Development">In Development</option>
                    <option value="Coming Soon">Coming Soon</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-gray-300 font-sans">
                    Timeline / Client Info
                  </label>
                  <input
                    type="text"
                    value={currentProject.timeline || ''}
                    onChange={(e) => setCurrentProject(prev => ({ ...prev, timeline: e.target.value }))}
                    placeholder="e.g. 6 weeks / Globex Corp"
                    className="w-full px-4 py-2.5 bg-[#070b16] border border-white/10 rounded-xl text-white placeholder-gray-600 text-xs focus:outline-none focus:border-violet-500 transition-all font-sans"
                  />
                </div>
              </div>

              {/* Role, Client Info details, Impact */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-gray-300 font-sans">
                    Agency Role
                  </label>
                  <input
                    type="text"
                    value={currentProject.role || ''}
                    onChange={(e) => setCurrentProject(prev => ({ ...prev, role: e.target.value }))}
                    placeholder="e.g. Full product design & frontend"
                    className="w-full px-4 py-2.5 bg-[#070b16] border border-white/10 rounded-xl text-white placeholder-gray-600 text-xs focus:outline-none focus:border-violet-500 transition-all font-sans"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-gray-300 font-sans">
                    Client Name
                  </label>
                  <input
                    type="text"
                    value={currentProject.clientInfo || ''}
                    onChange={(e) => setCurrentProject(prev => ({ ...prev, clientInfo: e.target.value }))}
                    placeholder="e.g. Globex Corp"
                    className="w-full px-4 py-2.5 bg-[#070b16] border border-white/10 rounded-xl text-white placeholder-gray-600 text-xs focus:outline-none focus:border-violet-500 transition-all font-sans"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-gray-300 font-sans">
                    Key Performance Impact
                  </label>
                  <input
                    type="text"
                    value={currentProject.impact || ''}
                    onChange={(e) => setCurrentProject(prev => ({ ...prev, impact: e.target.value }))}
                    placeholder="e.g. Cut invoice processing time by 45%"
                    className="w-full px-4 py-2.5 bg-[#070b16] border border-white/10 rounded-xl text-white placeholder-gray-600 text-xs focus:outline-none focus:border-violet-500 transition-all font-sans"
                  />
                </div>
              </div>

              {/* Tech stack tags */}
              <div className="space-y-2">
                <label className="text-xs font-semibold text-gray-300 font-sans block">
                  Tech Stack (Comma-separated)
                </label>
                <input
                  type="text"
                  value={techTags.join(', ')}
                  onChange={(e) => setTechTags(e.target.value.split(',').map(tag => tag.trim()))}
                  placeholder="React, Next.js, TypeScript, PostgreSQL"
                  className="w-full px-4 py-2.5 bg-[#070b16] border border-white/10 rounded-xl text-white placeholder-gray-600 text-xs focus:outline-none focus:border-violet-500 transition-all font-sans"
                />
                {techTags.filter(Boolean).length > 0 && (
                  <div className="flex flex-wrap gap-1.5 pt-1.5">
                    {techTags.filter(Boolean).map((t, idx) => (
                      <span key={idx} className="px-2 py-1 rounded bg-violet-500/10 border border-violet-500/20 text-violet-400 font-mono text-[10px]">
                        {t}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {/* Case Study Details: Challenge, Solution */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-gray-300 font-sans">
                    The Challenge
                  </label>
                  <textarea
                    rows={4}
                    value={currentProject.challenge || ''}
                    onChange={(e) => setCurrentProject(prev => ({ ...prev, challenge: e.target.value }))}
                    placeholder="Describe the hurdles and objectives..."
                    className="w-full p-3 bg-[#070b16] border border-white/10 rounded-xl text-white placeholder-gray-600 text-xs focus:outline-none focus:border-violet-500 transition-all font-sans resize-none"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-gray-300 font-sans">
                    Our Solution
                  </label>
                  <textarea
                    rows={4}
                    value={currentProject.solution || ''}
                    onChange={(e) => setCurrentProject(prev => ({ ...prev, solution: e.target.value }))}
                    placeholder="Describe how DeepStack solved the problem..."
                    className="w-full p-3 bg-[#070b16] border border-white/10 rounded-xl text-white placeholder-gray-600 text-xs focus:outline-none focus:border-violet-500 transition-all font-sans resize-none"
                  />
                </div>
              </div>

              {/* Architecture steps list */}
              <div className="space-y-2">
                <label className="text-xs font-semibold text-gray-300 font-sans block">
                  System Architecture Details
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={newArchItem}
                    onChange={(e) => setNewArchItem(e.target.value)}
                    placeholder="e.g. NextJS App Router hosted on Vercel"
                    className="flex-1 px-4 py-2 bg-[#070b16] border border-white/10 rounded-xl text-white placeholder-gray-600 text-xs focus:outline-none focus:border-violet-500 transition-all font-sans"
                  />
                  <button
                    type="button"
                    onClick={handleAddArchItem}
                    className="px-3 rounded-xl border border-violet-500/20 bg-violet-500/10 text-violet-400 hover:bg-violet-500/20 text-xs font-semibold transition-all cursor-pointer"
                  >
                    Add
                  </button>
                </div>
                {archItems.length > 0 && (
                  <div className="space-y-1.5 pt-1.5">
                    {archItems.map((item, idx) => (
                      <div key={idx} className="flex items-center justify-between p-2 rounded bg-white/5 border border-white/5 text-gray-300 text-xs font-sans">
                        <span>{idx + 1}. {item}</span>
                        <button
                          type="button"
                          onClick={() => handleRemoveArchItem(idx)}
                          className="text-red-400 hover:text-red-300 p-0.5"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Image Picker */}
              <div className="space-y-2">
                <label className="text-xs font-semibold text-gray-300 font-sans block">
                  Case Study Cover Image
                </label>
                <div className="flex flex-col sm:flex-row items-center gap-4 bg-[#070b16] border border-white/10 rounded-xl p-4">
                  {currentProject.imagePath ? (
                    <div className="w-24 h-16 relative rounded overflow-hidden bg-slate-900 border border-white/10 shrink-0">
                      <img
                        src={currentProject.imagePath}
                        alt="Preview"
                        className="w-full h-full object-cover"
                      />
                      <button
                        type="button"
                        onClick={() => setCurrentProject(prev => ({ ...prev, imagePath: '' }))}
                        className="absolute top-1 right-1 p-0.5 rounded bg-black/60 text-red-400 hover:text-red-300"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ) : (
                    <div className="w-24 h-16 rounded border border-dashed border-white/10 bg-slate-900/50 flex flex-col items-center justify-center text-gray-600 shrink-0">
                      <ImageIcon className="w-5 h-5" />
                    </div>
                  )}

                  <div className="flex-1 w-full text-center sm:text-left">
                    <label className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border border-violet-500/20 bg-violet-500/5 text-violet-400 text-xs font-semibold hover:bg-violet-500/10 cursor-pointer transition-all">
                      <Upload className="w-3.5 h-3.5" />
                      <span>{uploading ? 'Uploading...' : 'Choose Cover Photo'}</span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleImageUpload}
                        className="hidden"
                        disabled={uploading}
                      />
                    </label>
                    <p className="text-[10px] text-gray-500 mt-1">
                      PNG, JPG, or WEBP up to 5MB. Writes directly to public/uploads
                    </p>
                  </div>
                </div>
              </div>

              {/* Checkboxes: Featured & Visible */}
              <div className="flex items-center gap-6 pt-2">
                <label className="flex items-center gap-2 text-xs font-semibold text-gray-300 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={currentProject.featured || false}
                    onChange={(e) => setCurrentProject(prev => ({ ...prev, featured: e.target.checked }))}
                    className="w-4 h-4 accent-violet-600 rounded bg-[#070b16] border border-white/10"
                  />
                  <span>Feature on Home Page</span>
                </label>

                <label className="flex items-center gap-2 text-xs font-semibold text-gray-300 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={currentProject.visible ?? true}
                    onChange={(e) => setCurrentProject(prev => ({ ...prev, visible: e.target.checked }))}
                    className="w-4 h-4 accent-violet-600 rounded bg-[#070b16] border border-white/10"
                  />
                  <span>Public Visibility</span>
                </label>
              </div>

              {/* Save & Cancel buttons */}
              <div className="flex justify-end gap-3 pt-4 border-t border-white/5">
                <button
                  type="button"
                  onClick={() => {
                    setIsEditing(false);
                    setCurrentProject(null);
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
            <div key={project.id} className="relative group/card bg-[#0d1527]/40 border border-white/5 rounded-2xl overflow-hidden flex flex-col justify-between shadow-xl">
              {/* Cover Header */}
              <div className="h-40 relative bg-slate-900 overflow-hidden">
                {project.imagePath ? (
                  <img
                    src={project.imagePath}
                    alt={project.name}
                    className="w-full h-full object-cover group-hover/card:scale-105 transition duration-500"
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-violet-950/20 to-indigo-950/20 flex flex-col items-center justify-center text-gray-700">
                    <ImageIcon className="w-8 h-8" />
                    <span className="text-[10px] uppercase font-bold font-mono tracking-widest mt-1">
                      No cover photo
                    </span>
                  </div>
                )}
                <div className="absolute top-3 right-3 flex items-center gap-1.5">
                  {project.featured && (
                    <span className="p-1.5 rounded-lg bg-yellow-500/10 border border-yellow-500/20 text-yellow-400" title="Featured Project">
                      <Star className="w-3.5 h-3.5 fill-yellow-400" />
                    </span>
                  )}
                  {project.visible ? (
                    <span className="p-1.5 rounded-lg bg-blue-500/10 border border-blue-500/20 text-blue-400" title="Visible on site">
                      <Eye className="w-3.5 h-3.5" />
                    </span>
                  ) : (
                    <span className="p-1.5 rounded-lg bg-gray-500/10 border border-gray-500/20 text-gray-500" title="Hidden">
                      <EyeOff className="w-3.5 h-3.5" />
                    </span>
                  )}
                </div>
                <div className="absolute bottom-3 left-3 px-2 py-0.5 rounded bg-black/60 backdrop-blur-md text-[10px] font-bold font-mono uppercase tracking-wider text-violet-400">
                  {project.category}
                </div>
              </div>

              {/* Body */}
              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-bold text-base text-white font-sans truncate" title={project.name}>
                      {project.name}
                    </h3>
                    <span className="px-2 py-0.5 rounded bg-white/5 text-[9px] font-semibold text-gray-400">
                      {project.status}
                    </span>
                  </div>
                  <p className="text-gray-400 text-xs leading-relaxed font-sans line-clamp-2">
                    {project.tagline}
                  </p>
                  {/* Tech stack */}
                  <div className="flex flex-wrap gap-1 pt-1.5">
                    {project.tech.split(',').map((t, i) => (
                      <span key={i} className="text-[9px] font-mono text-gray-500 bg-white/5 px-1.5 py-0.5 rounded">
                        {t.trim()}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Footer Actions */}
                <div className="flex items-center justify-between border-t border-white/5 pt-4">
                  <span className="text-[10px] font-mono text-gray-500">
                    /{project.slug}
                  </span>
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => handleStartEdit(project)}
                      className="p-2 rounded-lg border border-white/5 bg-white/5 text-gray-400 hover:text-white transition-colors cursor-pointer"
                      title="Edit"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => handleDelete(project.id)}
                      className="p-2 rounded-lg border border-red-500/10 bg-red-500/5 text-red-400 hover:text-red-300 hover:bg-red-500/10 transition-colors cursor-pointer"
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
