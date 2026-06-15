'use client';

import React, { useState, useTransition } from 'react';
import { updateSettings } from '@/app/actions/settings';
import { 
  Save, 
  CheckCircle, 
  Settings, 
  Sparkles, 
  Briefcase, 
  Mail, 
  Calendar,
  AlertCircle
} from 'lucide-react';

interface SiteSettings {
  id: string;
  heroTitle: string | null;
  heroSub: string | null;
  aboutStory: string | null;
  aboutPhilosophy: string | null;
  contactEmail: string | null;
  contactResponse: string | null;
  calendlyUrl: string | null;
  availabilityOpen: boolean;
  availabilityBadge: string | null;
}

interface SettingsDashboardClientProps {
  initialSettings: SiteSettings;
}

export default function SettingsDashboardClient({ initialSettings }: SettingsDashboardClientProps) {
  const [settings, setSettings] = useState<SiteSettings>(initialSettings);
  const [successMsg, setSuccessMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [isPending, startTransition] = useTransition();

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSuccessMsg('');
    setErrorMsg('');

    const payload = {
      heroTitle: settings.heroTitle || undefined,
      heroSub: settings.heroSub || undefined,
      aboutStory: settings.aboutStory || undefined,
      aboutPhilosophy: settings.aboutPhilosophy || undefined,
      contactEmail: settings.contactEmail || undefined,
      contactResponse: settings.contactResponse || undefined,
      calendlyUrl: settings.calendlyUrl || undefined,
      availabilityOpen: settings.availabilityOpen,
      availabilityBadge: settings.availabilityBadge || undefined
    };

    startTransition(async () => {
      const res = await updateSettings(payload);
      if (res.success && res.settings) {
        setSettings(res.settings as SiteSettings);
        setSuccessMsg('Global settings updated successfully!');
        window.scrollTo({ top: 0, behavior: 'smooth' });
        setTimeout(() => setSuccessMsg(''), 4000);
      } else {
        setErrorMsg(res.error || 'Failed to update settings');
      }
    });
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-black tracking-tight text-text-primary font-display flex items-center gap-2">
          <span>Global Site Settings</span>
        </h1>
        <p className="text-text-secondary font-semibold text-sm font-sans mt-1">
          Adjust landing hero copy, agency founding stories, availability indicators, Calendly scheduling integration, and email routing.
        </p>
      </div>

      {successMsg && (
        <div className="flex items-center gap-2.5 p-4 rounded-lg border-[2px] border-black bg-success text-white text-xs sm:text-sm font-mono font-bold shadow-[2px_2px_0px_0px_#000000]">
          <CheckCircle className="w-5 h-5 shrink-0" />
          <span>{successMsg}</span>
        </div>
      )}

      {errorMsg && (
        <div className="flex items-center gap-2.5 p-4 rounded-lg border-[2px] border-black bg-red-500/10 text-red-500 text-xs sm:text-sm font-mono font-bold shadow-[2px_2px_0px_0px_#000000]">
          <AlertCircle className="w-5 h-5 shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}

      <form onSubmit={handleSave} className="space-y-8">
        
        {/* Section 1: Hero Branding */}
        <div className="bg-surface border-[3px] border-black rounded-2xl p-6 space-y-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] dark:shadow-[4px_4px_0px_0px_var(--accent)]">
          <h3 className="text-sm font-black text-accent uppercase tracking-wider font-mono flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-accent" />
            <span>Hero Copy & Headline Branding</span>
          </h3>
          
          <div className="space-y-4">
            <div className="space-y-2">
              <label className="text-xs font-mono font-black text-text-secondary uppercase tracking-wider block">
                Hero H1 Title Copy
              </label>
              <input
                type="text"
                value={settings.heroTitle || ''}
                onChange={(e) => setSettings(prev => ({ ...prev, heroTitle: e.target.value }))}
                className="w-full px-4 py-2.5 bg-bg border-[2px] border-black rounded-lg text-text-primary placeholder-text-muted text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-accent transition-all font-sans"
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-mono font-black text-text-secondary uppercase tracking-wider block">
                Hero Subtitle Paragraph
              </label>
              <textarea
                rows={3}
                value={settings.heroSub || ''}
                onChange={(e) => setSettings(prev => ({ ...prev, heroSub: e.target.value }))}
                className="w-full p-3 bg-bg border-[2px] border-black rounded-lg text-text-primary placeholder-text-muted text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-accent transition-all font-sans resize-none"
              />
            </div>
          </div>
        </div>

        {/* Section 2: About Story & Philosophy */}
        <div className="bg-surface border-[3px] border-black rounded-2xl p-6 space-y-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] dark:shadow-[4px_4px_0px_0px_var(--accent)]">
          <h3 className="text-sm font-black text-accent uppercase tracking-wider font-mono flex items-center gap-2">
            <Settings className="w-4 h-4 text-accent" />
            <span>Founders Story & Philosophy</span>
          </h3>
          
          <div className="space-y-4">
            <div className="space-y-2">
              <label className="text-xs font-mono font-black text-text-secondary uppercase tracking-wider block">
                About Section Narrative Story
              </label>
              <textarea
                rows={4}
                value={settings.aboutStory || ''}
                onChange={(e) => setSettings(prev => ({ ...prev, aboutStory: e.target.value }))}
                className="w-full p-3 bg-bg border-[2px] border-black rounded-lg text-text-primary placeholder-text-muted text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-accent transition-all font-sans resize-none"
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-mono font-black text-text-secondary uppercase tracking-wider block">
                Philosophy / Core One Liner
              </label>
              <input
                type="text"
                value={settings.aboutPhilosophy || ''}
                onChange={(e) => setSettings(prev => ({ ...prev, aboutPhilosophy: e.target.value }))}
                className="w-full px-4 py-2.5 bg-bg border-[2px] border-black rounded-lg text-text-primary placeholder-text-muted text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-accent transition-all font-sans"
              />
            </div>
          </div>
        </div>

        {/* Section 3: Availability status */}
        <div className="bg-surface border-[3px] border-black rounded-2xl p-6 space-y-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] dark:shadow-[4px_4px_0px_0px_var(--accent)]">
          <h3 className="text-sm font-black text-accent uppercase tracking-wider font-mono flex items-center gap-2">
            <Briefcase className="w-4 h-4 text-accent" />
            <span>Agency Client Availability Pipeline</span>
          </h3>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-6 bg-bg border-[2px] border-black rounded-lg p-4">
              <div className="flex-1 space-y-1">
                <span className="text-xs font-mono font-black text-text-primary uppercase tracking-wide block">
                  Show Availability status badge
                </span>
                <span className="text-[10px] font-sans font-bold text-text-secondary block">
                  Toggle whether to display the green status tracker on the public site footer.
                </span>
              </div>
              <label className="relative inline-flex items-center cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={settings.availabilityOpen}
                  onChange={(e) => setSettings(prev => ({ ...prev, availabilityOpen: e.target.checked }))}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-surface-muted border-[2px] border-black rounded-full peer peer-focus:outline-none peer-checked:after:translate-x-full peer-checked:after:border-black after:content-[''] after:absolute after:top-[3px] after:left-[3px] after:bg-white after:border-[1.5px] after:border-black after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-accent"></div>
              </label>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-mono font-black text-text-secondary uppercase tracking-wider block">
                Availability status Badge Text
              </label>
              <div className="flex flex-col sm:flex-row items-center gap-4">
                <input
                  type="text"
                  value={settings.availabilityBadge || ''}
                  onChange={(e) => setSettings(prev => ({ ...prev, availabilityBadge: e.target.value }))}
                  placeholder="e.g. We're open to new projects"
                  className="flex-1 w-full px-4 py-2.5 bg-bg border-[2px] border-black rounded-lg text-text-primary placeholder-text-muted text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-accent transition-all font-sans"
                />
                {/* Live Preview */}
                {settings.availabilityOpen && (
                  <div className="px-4 py-2.5 rounded-lg border-[2px] border-black bg-success text-white flex items-center gap-2 self-stretch sm:self-auto font-mono text-xs font-bold shadow-[2px_2px_0px_0px_#000000]">
                    <span className="w-2.5 h-2.5 rounded-full bg-white border-[1px] border-black animate-pulse" />
                    <span>{settings.availabilityBadge || "We're open to new projects"}</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Section 4: Email & Integrations */}
        <div className="bg-surface border-[3px] border-black rounded-2xl p-6 space-y-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] dark:shadow-[4px_4px_0px_0px_var(--accent)]">
          <h3 className="text-sm font-black text-accent uppercase tracking-wider font-mono flex items-center gap-2">
            <Mail className="w-4 h-4 text-accent" />
            <span>Contact Routing & Integrations</span>
          </h3>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-xs font-mono font-black text-text-secondary uppercase tracking-wider block">
                Primary Contact Email
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
                <input
                  type="email"
                  value={settings.contactEmail || ''}
                  onChange={(e) => setSettings(prev => ({ ...prev, contactEmail: e.target.value }))}
                  className="w-full pl-10 pr-4 py-2.5 bg-bg border-[2px] border-black rounded-lg text-text-primary placeholder-text-muted text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-accent transition-all font-sans"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-mono font-black text-text-secondary uppercase tracking-wider block">
                Response Time Notice
              </label>
              <input
                type="text"
                value={settings.contactResponse || ''}
                onChange={(e) => setSettings(prev => ({ ...prev, contactResponse: e.target.value }))}
                placeholder="e.g. We respond within 24 hours"
                className="w-full px-4 py-2.5 bg-bg border-[2px] border-black rounded-lg text-text-primary placeholder-text-muted text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-accent transition-all font-sans"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-mono font-black text-text-secondary uppercase tracking-wider block">
              Calendly Booking Widget link (Used for direct meetings)
            </label>
            <div className="relative">
              <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
              <input
                type="url"
                value={settings.calendlyUrl || ''}
                onChange={(e) => setSettings(prev => ({ ...prev, calendlyUrl: e.target.value }))}
                placeholder="https://calendly.com/your-username/30min"
                className="w-full pl-10 pr-4 py-2.5 bg-bg border-[2px] border-black rounded-lg text-text-primary placeholder-text-muted text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-accent transition-all font-sans"
              />
            </div>
          </div>
        </div>

        {/* Form Actions footer */}
        <div className="flex justify-end border-t-[3px] border-black pt-6">
          <button
            type="submit"
            disabled={isPending}
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg border-[2px] border-black bg-accent text-white hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] text-xs font-bold font-mono transition-all disabled:opacity-50 cursor-pointer shadow-[2px_2px_0px_0px_#000000]"
          >
            <Save className="w-4 h-4" />
            <span>{isPending ? 'Updating settings...' : 'Save Site Settings'}</span>
          </button>
        </div>
      </form>
    </div>
  );
}
