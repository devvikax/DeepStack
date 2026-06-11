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
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-white font-sans">
          Global Site Settings
        </h1>
        <p className="text-gray-400 text-sm font-sans mt-1">
          Adjust landing hero copy, agency founding stories, availability indicators, Calendly scheduling integration, and email routing.
        </p>
      </div>

      {successMsg && (
        <div className="flex items-center gap-2.5 p-4 rounded-xl border border-emerald-500/20 bg-emerald-500/5 text-emerald-400 text-xs sm:text-sm font-sans">
          <CheckCircle className="w-5 h-5 shrink-0" />
          <span>{successMsg}</span>
        </div>
      )}

      {errorMsg && (
        <div className="flex items-center gap-2.5 p-4 rounded-xl border border-red-500/20 bg-red-500/5 text-red-400 text-xs sm:text-sm font-sans">
          <AlertCircle className="w-5 h-5 shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}

      <form onSubmit={handleSave} className="space-y-8">
        
        {/* Section 1: Hero Branding */}
        <div className="bg-[#0d1527]/40 border border-white/5 rounded-2xl p-6 space-y-4">
          <h3 className="text-sm font-bold text-violet-400 uppercase tracking-wider font-mono flex items-center gap-2">
            <Sparkles className="w-4 h-4" />
            <span>Hero Copy & Headline Branding</span>
          </h3>
          
          <div className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-gray-300 font-sans">
                Hero H1 Title Copy
              </label>
              <input
                type="text"
                value={settings.heroTitle || ''}
                onChange={(e) => setSettings(prev => ({ ...prev, heroTitle: e.target.value }))}
                className="w-full px-4 py-2.5 bg-[#070b16] border border-white/10 rounded-xl text-white placeholder-gray-600 text-xs focus:outline-none focus:border-violet-500 transition-all font-sans"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-gray-300 font-sans">
                Hero Subtitle Paragraph
              </label>
              <textarea
                rows={3}
                value={settings.heroSub || ''}
                onChange={(e) => setSettings(prev => ({ ...prev, heroSub: e.target.value }))}
                className="w-full p-3 bg-[#070b16] border border-white/10 rounded-xl text-white placeholder-gray-600 text-xs focus:outline-none focus:border-violet-500 transition-all font-sans resize-none"
              />
            </div>
          </div>
        </div>

        {/* Section 2: About Story & Philosophy */}
        <div className="bg-[#0d1527]/40 border border-white/5 rounded-2xl p-6 space-y-4">
          <h3 className="text-sm font-bold text-violet-400 uppercase tracking-wider font-mono flex items-center gap-2">
            <Settings className="w-4 h-4" />
            <span>Founders Story & Philosophy</span>
          </h3>
          
          <div className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-gray-300 font-sans">
                About Section Narrative Story
              </label>
              <textarea
                rows={4}
                value={settings.aboutStory || ''}
                onChange={(e) => setSettings(prev => ({ ...prev, aboutStory: e.target.value }))}
                className="w-full p-3 bg-[#070b16] border border-white/10 rounded-xl text-white placeholder-gray-600 text-xs focus:outline-none focus:border-violet-500 transition-all font-sans resize-none"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-gray-300 font-sans">
                Philosophy / Core One Liner
              </label>
              <input
                type="text"
                value={settings.aboutPhilosophy || ''}
                onChange={(e) => setSettings(prev => ({ ...prev, aboutPhilosophy: e.target.value }))}
                className="w-full px-4 py-2.5 bg-[#070b16] border border-white/10 rounded-xl text-white placeholder-gray-600 text-xs focus:outline-none focus:border-violet-500 transition-all font-sans"
              />
            </div>
          </div>
        </div>

        {/* Section 3: Availability status */}
        <div className="bg-[#0d1527]/40 border border-white/5 rounded-2xl p-6 space-y-4">
          <h3 className="text-sm font-bold text-violet-400 uppercase tracking-wider font-mono flex items-center gap-2">
            <Briefcase className="w-4 h-4" />
            <span>Agency Client Availability Pipeline</span>
          </h3>
          
          <div className="space-y-4">
            <div className="flex items-center gap-6 bg-[#070b16] border border-white/10 rounded-xl p-4">
              <div className="flex-1 space-y-0.5">
                <span className="text-xs font-bold text-white block">
                  Show Availability status badge
                </span>
                <span className="text-[10px] text-gray-500 block">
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
                <div className="w-11 h-6 bg-gray-800 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-violet-600"></div>
              </label>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-gray-300 font-sans">
                Availability status Badge Text
              </label>
              <div className="flex flex-col sm:flex-row items-center gap-4">
                <input
                  type="text"
                  value={settings.availabilityBadge || ''}
                  onChange={(e) => setSettings(prev => ({ ...prev, availabilityBadge: e.target.value }))}
                  placeholder="e.g. We're open to new projects"
                  className="flex-1 w-full px-4 py-2.5 bg-[#070b16] border border-white/10 rounded-xl text-white placeholder-gray-600 text-xs focus:outline-none focus:border-violet-500 transition-all font-sans"
                />
                {/* Live Preview */}
                {settings.availabilityOpen && (
                  <div className="px-4 py-2.5 rounded-xl border border-emerald-500/20 bg-emerald-500/5 flex items-center gap-2 self-stretch sm:self-auto font-sans text-xs font-semibold text-emerald-400">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald animate-pulse" />
                    <span>{settings.availabilityBadge || "We're open to new projects"}</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Section 4: Email & Integrations */}
        <div className="bg-[#0d1527]/40 border border-white/5 rounded-2xl p-6 space-y-4">
          <h3 className="text-sm font-bold text-violet-400 uppercase tracking-wider font-mono flex items-center gap-2">
            <Mail className="w-4 h-4" />
            <span>Contact Routing & Integrations</span>
          </h3>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-gray-300 font-sans">
                Primary Contact Email
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-600" />
                <input
                  type="email"
                  value={settings.contactEmail || ''}
                  onChange={(e) => setSettings(prev => ({ ...prev, contactEmail: e.target.value }))}
                  className="w-full pl-10 pr-4 py-2.5 bg-[#070b16] border border-white/10 rounded-xl text-white text-xs focus:outline-none focus:border-violet-500 transition-all font-sans"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-gray-300 font-sans">
                Response Time Notice
              </label>
              <input
                type="text"
                value={settings.contactResponse || ''}
                onChange={(e) => setSettings(prev => ({ ...prev, contactResponse: e.target.value }))}
                placeholder="e.g. We respond within 24 hours"
                className="w-full px-4 py-2.5 bg-[#070b16] border border-white/10 rounded-xl text-white text-xs focus:outline-none focus:border-violet-500 transition-all font-sans"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-gray-300 font-sans">
              Calendly Booking Widget link (Used for direct meetings)
            </label>
            <div className="relative">
              <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-600" />
              <input
                type="url"
                value={settings.calendlyUrl || ''}
                onChange={(e) => setSettings(prev => ({ ...prev, calendlyUrl: e.target.value }))}
                placeholder="https://calendly.com/your-username/30min"
                className="w-full pl-10 pr-4 py-2.5 bg-[#070b16] border border-white/10 rounded-xl text-white text-xs focus:outline-none focus:border-violet-500 transition-all font-sans"
              />
            </div>
          </div>
        </div>

        {/* Form Actions footer */}
        <div className="flex justify-end border-t border-white/5 pt-6">
          <button
            type="submit"
            disabled={isPending}
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 text-white hover:from-violet-500 hover:to-indigo-500 text-xs font-semibold cursor-pointer transition-all disabled:opacity-50 shadow-lg shadow-violet-500/10"
          >
            <Save className="w-4 h-4" />
            <span>{isPending ? 'Updating settings...' : 'Save Site Settings'}</span>
          </button>
        </div>
      </form>
    </div>
  );
}
