import React from 'react';
import { getSettingsData } from '@/app/actions/settings';
import SettingsDashboardClient from './SettingsDashboardClient';

export const dynamic = 'force-dynamic';

export default async function SettingsCMSPage() {
  const settings = await getSettingsData();

  if (!settings) {
    return <div className="text-red-400 p-8 font-sans">Failed to load site settings.</div>;
  }

  const serializableSettings = {
    id: settings.id,
    heroTitle: settings.heroTitle,
    heroSub: settings.heroSub,
    aboutStory: settings.aboutStory,
    aboutPhilosophy: settings.aboutPhilosophy,
    contactEmail: settings.contactEmail,
    contactResponse: settings.contactResponse,
    calendlyUrl: settings.calendlyUrl,
    availabilityOpen: settings.availabilityOpen,
    availabilityBadge: settings.availabilityBadge,
  };

  return <SettingsDashboardClient initialSettings={serializableSettings} />;
}
