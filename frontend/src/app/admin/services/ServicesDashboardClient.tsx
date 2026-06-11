'use client';

import React, { useState, useTransition } from 'react';
import { updateService } from '@/app/actions/services';
import { 
  Edit3, 
  Layers, 
  Brain, 
  Globe, 
  ShoppingBag, 
  Zap, 
  Cloud, 
  Server, 
  Shield, 
  Code,
  Star,
  X,
  Bookmark
} from 'lucide-react';

interface Service {
  id: number;
  name: string;
  category: string;
  iconName: string;
  description: string;
  deliverable: string;
  mostRequested: boolean;
  displayOrder: number;
}

interface ServicesDashboardClientProps {
  initialServices: Service[];
}

export default function ServicesDashboardClient({ initialServices }: ServicesDashboardClientProps) {
  const [services, setServices] = useState<Service[]>(initialServices);
  const [editingService, setEditingService] = useState<Service | null>(null);
  const [errorMsg, setErrorMsg] = useState('');
  const [isPending, startTransition] = useTransition();

  // Helper: map string to Lucide icon
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Brain': return Brain;
      case 'Layers': return Layers;
      case 'Globe': return Globe;
      case 'ShoppingBag': return ShoppingBag;
      case 'Zap': return Zap;
      case 'Cloud': return Cloud;
      case 'Server': return Server;
      case 'Shield': return Shield;
      case 'Code': return Code;
      default: return WrenchIcon;
    }
  };

  const WrenchIcon = (props: any) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
    </svg>
  );

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingService) return;

    setErrorMsg('');

    const payload = {
      name: editingService.name,
      category: editingService.category,
      iconName: editingService.iconName,
      description: editingService.description,
      deliverable: editingService.deliverable,
      mostRequested: editingService.mostRequested,
      displayOrder: Number(editingService.displayOrder)
    };

    startTransition(async () => {
      const res = await updateService(editingService.id, payload);
      if (res.success && res.service) {
        setServices(prev => prev.map(s => s.id === editingService.id ? (res.service as Service) : s).sort((a,b) => a.displayOrder - b.displayOrder));
        setEditingService(null);
      } else {
        setErrorMsg(res.error || 'Failed to update service');
      }
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-white font-sans">
          Services CMS
        </h1>
        <p className="text-gray-400 text-sm font-sans mt-1">
          Customize individual service descriptions, deliverables lists, sorting display order, and priority tags.
        </p>
      </div>

      {editingService ? (
        /* Edit Service Form Panel */
        <div className="relative group">
          <div className="absolute -inset-0.5 bg-gradient-to-r from-violet-500 to-indigo-500 rounded-2xl blur-md opacity-10 pointer-events-none" />
          <div className="relative bg-[#0d1527]/50 border border-white/5 rounded-2xl p-6 sm:p-8 backdrop-blur-xl">
            <div className="flex items-center justify-between border-b border-white/5 pb-4 mb-6">
              <h3 className="text-lg font-bold text-white font-sans">
                Edit Service: {editingService.name}
              </h3>
              <button
                onClick={() => setEditingService(null)}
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
              {/* Row 1: Name, Category, Icon */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-gray-300 font-sans">
                    Service Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={editingService.name}
                    onChange={(e) => setEditingService(prev => prev ? { ...prev, name: e.target.value } : null)}
                    className="w-full px-4 py-2.5 bg-[#070b16] border border-white/10 rounded-xl text-white placeholder-gray-600 text-xs focus:outline-none focus:border-violet-500 transition-all font-sans"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-gray-300 font-sans">
                    Category *
                  </label>
                  <select
                    value={editingService.category}
                    onChange={(e) => setEditingService(prev => prev ? { ...prev, category: e.target.value } : null)}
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
                    Icon Theme *
                  </label>
                  <select
                    value={editingService.iconName}
                    onChange={(e) => setEditingService(prev => prev ? { ...prev, iconName: e.target.value } : null)}
                    className="w-full px-4 py-2.5 bg-[#070b16] border border-white/10 rounded-xl text-white text-xs focus:outline-none focus:border-violet-500 transition-all font-sans"
                  >
                    <option value="Brain">Brain (AI)</option>
                    <option value="Layers">Layers (SaaS)</option>
                    <option value="Globe">Globe (Web)</option>
                    <option value="ShoppingBag">Shopping Bag (Ecom)</option>
                    <option value="Zap">Zap (Automation)</option>
                    <option value="Cloud">Cloud (DevOps)</option>
                    <option value="Server">Server (Hosting)</option>
                    <option value="Shield">Shield (Security)</option>
                    <option value="Code">Code (Full-Stack)</option>
                  </select>
                </div>
              </div>

              {/* Description */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-gray-300 font-sans">
                  Description Text *
                </label>
                <textarea
                  required
                  rows={3}
                  value={editingService.description}
                  onChange={(e) => setEditingService(prev => prev ? { ...prev, description: e.target.value } : null)}
                  className="w-full p-3 bg-[#070b16] border border-white/10 rounded-xl text-white placeholder-gray-600 text-xs focus:outline-none focus:border-violet-500 transition-all font-sans resize-none"
                />
              </div>

              {/* Row 2: Deliverable, Display Order */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-gray-300 font-sans">
                    Main Deliverable *
                  </label>
                  <input
                    type="text"
                    required
                    value={editingService.deliverable}
                    onChange={(e) => setEditingService(prev => prev ? { ...prev, deliverable: e.target.value } : null)}
                    placeholder="e.g. Deployed AI agent / API endpoint"
                    className="w-full px-4 py-2.5 bg-[#070b16] border border-white/10 rounded-xl text-white placeholder-gray-600 text-xs focus:outline-none focus:border-violet-500 transition-all font-sans"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-gray-300 font-sans">
                    Display Order (Sorting)
                  </label>
                  <input
                    type="number"
                    required
                    value={editingService.displayOrder}
                    onChange={(e) => setEditingService(prev => prev ? { ...prev, displayOrder: Number(e.target.value) } : null)}
                    className="w-full px-4 py-2.5 bg-[#070b16] border border-white/10 rounded-xl text-white text-xs focus:outline-none focus:border-violet-500 transition-all font-sans"
                  />
                </div>
              </div>

              {/* Highlight toggle */}
              <div className="flex items-center gap-6 pt-2">
                <label className="flex items-center gap-2 text-xs font-semibold text-gray-300 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={editingService.mostRequested}
                    onChange={(e) => setEditingService(prev => prev ? { ...prev, mostRequested: e.target.checked } : null)}
                    className="w-4 h-4 accent-violet-600 rounded bg-[#070b16] border border-white/10"
                  />
                  <span>Highlight as 'Most Requested'</span>
                </label>
              </div>

              {/* Save & Cancel */}
              <div className="flex justify-end gap-3 pt-4 border-t border-white/5">
                <button
                  type="button"
                  onClick={() => setEditingService(null)}
                  className="px-4 py-2 rounded-xl border border-white/10 text-gray-400 hover:text-white text-xs font-semibold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isPending}
                  className="inline-flex items-center gap-1.5 px-5 py-2 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 text-white hover:from-violet-500 hover:to-indigo-500 text-xs font-semibold cursor-pointer transition-all disabled:opacity-50"
                >
                  {isPending ? 'Saving...' : 'Save Service'}
                </button>
              </div>
            </form>
          </div>
        </div>
      ) : (
        /* Services Cards Grid */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => {
            const IconComponent = getIcon(service.iconName);
            return (
              <div key={service.id} className="relative group/card bg-[#0d1527]/40 border border-white/5 rounded-2xl p-5 flex flex-col justify-between space-y-4 shadow-xl">
                <div className="space-y-4">
                  {/* Top line with Icon and highlight */}
                  <div className="flex items-center justify-between">
                    <div className="w-10 h-10 rounded-xl bg-violet-600/10 border border-violet-500/20 text-violet-400 flex items-center justify-center">
                      <IconComponent className="w-5 h-5" />
                    </div>
                    <div className="flex items-center gap-1.5">
                      {service.mostRequested && (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded border border-amber-500/20 bg-amber-500/10 text-amber-400 text-[10px] font-bold tracking-wider uppercase">
                          <Star className="w-3 h-3 fill-amber-400" />
                          <span>Popular</span>
                        </span>
                      )}
                      <span className="px-2 py-0.5 rounded bg-white/5 text-[9px] font-mono text-gray-400 uppercase">
                        {service.category}
                      </span>
                    </div>
                  </div>

                  {/* Title & Description */}
                  <div className="space-y-1.5">
                    <h3 className="font-bold text-base text-white font-sans truncate">
                      {service.name}
                    </h3>
                    <p className="text-gray-400 text-xs leading-relaxed font-sans line-clamp-3">
                      {service.description}
                    </p>
                  </div>

                  {/* Deliverable */}
                  <div className="flex items-center gap-1.5 text-[10px] text-gray-500 font-mono">
                    <Bookmark className="w-3.5 h-3.5" />
                    <span>{service.deliverable}</span>
                  </div>
                </div>

                {/* Footer Edit Button */}
                <div className="flex items-center justify-between border-t border-white/5 pt-4">
                  <span className="text-[10px] font-mono text-gray-500">
                    Order: {service.displayOrder}
                  </span>
                  <button
                    onClick={() => setEditingService(service)}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-white/5 bg-white/5 text-gray-400 hover:text-white hover:bg-white/10 text-xs font-semibold cursor-pointer transition-all"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                    <span>Edit</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
