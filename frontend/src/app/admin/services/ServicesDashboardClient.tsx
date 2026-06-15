'use client';

import React, { useState, useTransition } from 'react';
import { createService, updateService, deleteService } from '@/app/actions/services';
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
  Bookmark,
  Plus,
  Trash2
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

  const handleStartAdd = () => {
    setEditingService({
      id: 0,
      name: '',
      category: 'saas',
      iconName: 'Layers',
      description: '',
      deliverable: '',
      mostRequested: false,
      displayOrder: services.length + 1
    });
    setErrorMsg('');
  };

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
      let res;
      if (editingService.id) {
        res = await updateService(editingService.id, payload);
      } else {
        res = await createService(payload);
      }

      if (res.success && res.service) {
        const savedService = res.service as Service;
        if (editingService.id) {
          setServices(prev => prev.map(s => s.id === editingService.id ? savedService : s).sort((a,b) => a.displayOrder - b.displayOrder));
        } else {
          setServices(prev => [...prev, savedService].sort((a,b) => a.displayOrder - b.displayOrder));
        }
        setEditingService(null);
      } else {
        setErrorMsg(res.error || 'Failed to save service');
      }
    });
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Are you sure you want to permanently delete this service?')) return;
    startTransition(async () => {
      const res = await deleteService(id);
      if (res.success) {
        setServices(prev => prev.filter(s => s.id !== id));
      } else {
        alert(res.error || 'Failed to delete service');
      }
    });
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black tracking-tight text-text-primary font-display flex items-center gap-2">
            <span>Services CMS</span>
          </h1>
          <p className="text-text-secondary font-semibold text-sm font-sans mt-1">
            Customize individual service descriptions, deliverables lists, sorting display order, and priority tags.
          </p>
        </div>
        {!editingService && (
          <button
            onClick={handleStartAdd}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border-[2px] border-black bg-accent text-white hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] text-xs font-bold font-mono transition-all cursor-pointer shadow-[2px_2px_0px_0px_#000000]"
          >
            <Plus className="w-4 h-4 text-white" />
            <span>Add Service</span>
          </button>
        )}
      </div>

      {editingService ? (
        /* Edit Service Form Panel */
        <div className="bg-surface border-[3px] border-black rounded-2xl p-6 sm:p-8 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] dark:shadow-[4px_4px_0px_0px_var(--accent)]">
          <div className="flex items-center justify-between border-b-[3px] border-black pb-4 mb-6">
            <h3 className="text-lg font-black text-text-primary font-display">
              {editingService.id ? `Edit Service: ${editingService.name}` : 'Create Service'}
            </h3>
            <button
              onClick={() => setEditingService(null)}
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
            {/* Row 1: Name, Category, Icon */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="space-y-2">
                <label className="text-xs font-mono font-black text-text-secondary uppercase tracking-wider block">
                  Service Name *
                </label>
                <input
                  type="text"
                  required
                  value={editingService.name}
                  onChange={(e) => setEditingService(prev => prev ? { ...prev, name: e.target.value } : null)}
                  className="w-full px-4 py-2.5 bg-bg border-[2px] border-black rounded-lg text-text-primary placeholder-text-muted text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-accent transition-all font-sans"
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-mono font-black text-text-secondary uppercase tracking-wider block">
                  Category *
                </label>
                <select
                  value={editingService.category}
                  onChange={(e) => setEditingService(prev => prev ? { ...prev, category: e.target.value } : null)}
                  className="w-full px-4 py-2.5 bg-bg border-[2px] border-black rounded-lg text-text-primary text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-accent transition-all font-sans"
                >
                  <option value="ai">AI Solution</option>
                  <option value="saas">SaaS Product</option>
                  <option value="web">Web Application</option>
                  <option value="automation">Process Automation</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-mono font-black text-text-secondary uppercase tracking-wider block">
                  Icon Theme *
                </label>
                <select
                  value={editingService.iconName}
                  onChange={(e) => setEditingService(prev => prev ? { ...prev, iconName: e.target.value } : null)}
                  className="w-full px-4 py-2.5 bg-bg border-[2px] border-black rounded-lg text-text-primary text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-accent transition-all font-sans"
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
            <div className="space-y-2">
              <label className="text-xs font-mono font-black text-text-secondary uppercase tracking-wider block">
                Description Text *
              </label>
              <textarea
                required
                rows={3}
                value={editingService.description}
                onChange={(e) => setEditingService(prev => prev ? { ...prev, description: e.target.value } : null)}
                className="w-full p-3 bg-bg border-[2px] border-black rounded-lg text-text-primary placeholder-text-muted text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-accent transition-all font-sans resize-none"
              />
            </div>

            {/* Row 2: Deliverable, Display Order */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-xs font-mono font-black text-text-secondary uppercase tracking-wider block">
                  Main Deliverable *
                </label>
                <input
                  type="text"
                  required
                  value={editingService.deliverable}
                  onChange={(e) => setEditingService(prev => prev ? { ...prev, deliverable: e.target.value } : null)}
                  placeholder="e.g. Deployed AI agent / API endpoint"
                  className="w-full px-4 py-2.5 bg-bg border-[2px] border-black rounded-lg text-text-primary placeholder-text-muted text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-accent transition-all font-sans"
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-mono font-black text-text-secondary uppercase tracking-wider block">
                  Display Order (Sorting)
                </label>
                <input
                  type="number"
                  required
                  value={editingService.displayOrder}
                  onChange={(e) => setEditingService(prev => prev ? { ...prev, displayOrder: Number(e.target.value) } : null)}
                  className="w-full px-4 py-2.5 bg-bg border-[2px] border-black rounded-lg text-text-primary text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-accent transition-all font-sans"
                />
              </div>
            </div>

            {/* Highlight toggle */}
            <div className="flex items-center gap-6 pt-2">
              <label className="flex items-center gap-2.5 text-xs font-mono font-black text-text-secondary cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={editingService.mostRequested}
                  onChange={(e) => setEditingService(prev => prev ? { ...prev, mostRequested: e.target.checked } : null)}
                  className="w-4 h-4 text-accent border-[2px] border-black rounded focus:ring-accent bg-bg accent-accent cursor-pointer"
                />
                <span>Highlight as 'Most Requested'</span>
              </label>
            </div>

            {/* Save & Cancel */}
            <div className="flex justify-end gap-3 pt-4 border-t-[3px] border-black">
              <button
                type="button"
                onClick={() => setEditingService(null)}
                className="px-4 py-2 rounded-lg border-[2px] border-black bg-bg text-text-primary hover:bg-surface-muted text-xs font-bold font-mono transition-all cursor-pointer shadow-[2px_2px_0px_0px_#000000]"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isPending}
                className="inline-flex items-center gap-1.5 px-5 py-2 rounded-lg border-[2px] border-black bg-accent text-white hover:translate-x-[-1px] hover:translate-y-[-1px] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] text-xs font-bold font-mono transition-all disabled:opacity-50 cursor-pointer"
              >
                {isPending ? 'Saving...' : 'Save Service'}
              </button>
            </div>
          </form>
        </div>
      ) : (
        /* Services Cards Grid */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => {
            const IconComponent = getIcon(service.iconName);
            return (
              <div key={service.id} className="relative bg-surface border-[3px] border-black rounded-2xl p-6 flex flex-col justify-between space-y-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] dark:shadow-[4px_4px_0px_0px_var(--accent)] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] dark:hover:shadow-[6px_6px_0px_0px_var(--accent)] transition-all duration-200">
                <div className="space-y-4">
                  {/* Top line with Icon and highlight */}
                  <div className="flex items-center justify-between">
                    <div className="w-10 h-10 rounded-xl bg-accent-light border-[2px] border-black text-accent flex items-center justify-center shadow-[2px_2px_0px_0px_#000000]">
                      <IconComponent className="w-5 h-5 text-accent" />
                    </div>
                    <div className="flex items-center gap-1.5">
                      {service.mostRequested && (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded border-[1.5px] border-black bg-accent-secondary text-black text-[9px] font-black tracking-wider uppercase shadow-[1.5px_1.5px_0px_0px_#000000]">
                          <Star className="w-3 h-3 fill-black text-black" />
                          <span>Popular</span>
                        </span>
                      )}
                      <span className="px-2 py-0.5 rounded-md border-[1.5px] border-black bg-bg text-[9px] font-mono font-black text-text-primary uppercase shadow-[1.5px_1.5px_0px_0px_#000000]">
                        {service.category}
                      </span>
                    </div>
                  </div>

                  {/* Title & Description */}
                  <div className="space-y-1.5">
                    <h3 className="font-display font-black text-lg text-text-primary truncate">
                      {service.name}
                    </h3>
                    <p className="text-text-secondary text-xs leading-relaxed font-sans line-clamp-3">
                      {service.description}
                    </p>
                  </div>

                  {/* Deliverable */}
                  <div className="flex items-center gap-1.5 text-[10px] text-text-muted font-mono font-bold">
                    <Bookmark className="w-3.5 h-3.5 text-text-muted" />
                    <span>{service.deliverable}</span>
                  </div>
                </div>

                {/* Footer Edit Button */}
                <div className="flex items-center justify-between border-t-[2px] border-black pt-4">
                  <span className="text-[10px] font-mono font-black text-text-muted">
                    ORDER: {service.displayOrder}
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleDelete(service.id)}
                      className="inline-flex items-center justify-center p-1.5 rounded-lg border-[2px] border-black bg-red-500 text-white hover:translate-x-[-1px] hover:translate-y-[-1px] hover:shadow-[2px_2px_0px_0px_#000000] active:translate-x-[0.5px] active:translate-y-[0.5px] active:shadow-[0.5px_0.5px_0px_0px_#000000] shadow-[1.5px_1.5px_0px_0px_#000000] transition-all cursor-pointer"
                      aria-label="Delete Service"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => setEditingService(service)}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border-[2px] border-black bg-bg text-text-primary hover:bg-surface-muted text-xs font-bold font-mono cursor-pointer transition-all shadow-[2px_2px_0px_0px_#000000]"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                      <span>Edit</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
