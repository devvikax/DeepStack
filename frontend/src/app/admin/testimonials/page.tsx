import React from 'react';
import { getTestimonialsData } from '@/app/actions/testimonials';
import TestimonialsDashboardClient from './TestimonialsDashboardClient';

export const dynamic = 'force-dynamic';

export default async function TestimonialsCMSPage() {
  const testimonials = await getTestimonialsData();

  const serializableTestimonials = testimonials.map((t: any) => ({
    id: t.id,
    quote: t.quote,
    clientName: t.clientName,
    clientTitle: t.clientTitle,
    rating: t.rating,
    featured: t.featured,
    approved: t.approved,
    createdAt: t.createdAt,
  }));

  return <TestimonialsDashboardClient initialTestimonials={serializableTestimonials} />;
}
