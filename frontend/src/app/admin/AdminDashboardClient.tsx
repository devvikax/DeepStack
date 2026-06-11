'use client';

import React from 'react';
import Link from 'next/link';
import { 
  Users, 
  Briefcase, 
  MessageSquare, 
  Eye, 
  TrendingUp, 
  Clock, 
  ArrowRight,
  ShieldAlert,
  Inbox
} from 'lucide-react';

interface MetricCardProps {
  title: string;
  value: string | number;
  subText: string;
  icon: any;
  colorClass: string;
}

function MetricCard({ title, value, subText, icon: Icon, colorClass }: MetricCardProps) {
  return (
    <div className="relative group overflow-hidden bg-[#0d1527]/40 border border-white/5 rounded-2xl p-6 shadow-xl transition-all hover:bg-[#0d1527]/60">
      <div className="absolute top-0 right-0 -translate-y-1/4 translate-x-1/4 w-24 h-24 bg-white/5 rounded-full blur-2xl pointer-events-none" />
      <div className="flex items-start justify-between">
        <div className="space-y-2">
          <span className="text-xs font-semibold text-gray-400 font-sans">{title}</span>
          <div className="text-3xl font-extrabold text-white font-sans tracking-tight">{value}</div>
          <p className="text-[10px] text-gray-500 font-sans">{subText}</p>
        </div>
        <div className={`p-3 rounded-xl ${colorClass} shrink-0`}>
          <Icon className="w-5 h-5" />
        </div>
      </div>
    </div>
  );
}

interface ChartPoint {
  date: string;
  count: number;
}

interface Lead {
  id: string;
  name: string;
  email: string;
  interest: string;
  budget: string;
  status: string;
  createdAt: Date;
}

interface PathCount {
  path: string;
  count: number;
}

interface AdminDashboardClientProps {
  data: {
    metrics: {
      totalLeads: number;
      newLeads: number;
      contactedLeads: number;
      activeProjects: number;
      approvedTestimonials: number;
      totalVisits: number;
      conversionRate: string;
    };
    chartData: ChartPoint[];
    topPaths: PathCount[];
    recentLeads: Lead[];
  };
}

export default function AdminDashboardClient({ data }: AdminDashboardClientProps) {
  const { metrics, chartData, topPaths, recentLeads } = data;

  // Calculate coordinates for the SVG trend chart
  const svgWidth = 600;
  const svgHeight = 220;
  const paddingLeft = 50;
  const paddingRight = 30;
  const paddingTop = 30;
  const paddingBottom = 40;

  const chartWidth = svgWidth - paddingLeft - paddingRight;
  const chartHeight = svgHeight - paddingTop - paddingBottom;

  const maxVal = Math.max(...chartData.map(d => d.count), 5); // Fallback to 5 to avoid div-by-zero

  const getCoordinates = () => {
    return chartData.map((d, index) => {
      const x = paddingLeft + (index / (chartData.length - 1)) * chartWidth;
      const y = paddingTop + chartHeight - (d.count / maxVal) * chartHeight;
      return { x, y, ...d };
    });
  };

  const coords = getCoordinates();

  // Create path description for line
  const linePath = coords.reduce((acc, point, index) => {
    return index === 0 
      ? `M ${point.x} ${point.y}` 
      : `${acc} L ${point.x} ${point.y}`;
  }, '');

  // Create path description for filled area underneath
  const areaPath = coords.length > 0 
    ? `${linePath} L ${coords[coords.length - 1].x} ${paddingTop + chartHeight} L ${coords[0].x} ${paddingTop + chartHeight} Z`
    : '';

  const getStatusBadgeClass = (status: string) => {
    switch (status) {
      case 'NEW':
        return 'bg-blue-500/10 text-blue-400 border border-blue-500/10';
      case 'CONTACTED':
        return 'bg-amber-500/10 text-amber-400 border border-amber-500/10';
      case 'PROPOSAL_SENT':
        return 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/10';
      case 'WON':
        return 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/10';
      default:
        return 'bg-gray-500/10 text-gray-400 border border-gray-500/10';
    }
  };

  return (
    <div className="space-y-8">
      {/* Welcome header */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-white font-sans flex items-center gap-2">
          <span>Operations Command Center</span>
        </h1>
        <p className="text-gray-400 text-sm font-sans mt-1">
          DeepStack Technologies platform statistics, lead funnel status, and custom site traffic logs.
        </p>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <MetricCard
          title="Total Leads"
          value={metrics.totalLeads}
          subText={`${metrics.newLeads} new submissions in pipeline`}
          icon={Inbox}
          colorClass="bg-violet-600/10 text-violet-400 border border-violet-500/20"
        />
        <MetricCard
          title="Total Traffic"
          value={metrics.totalVisits}
          subText="Direct pageviews tracked natively"
          icon={Eye}
          colorClass="bg-blue-600/10 text-blue-400 border border-blue-500/20"
        />
        <MetricCard
          title="Client Conversion"
          value={`${metrics.conversionRate}%`}
          subText="Inquiries per website visitor"
          icon={TrendingUp}
          colorClass="bg-emerald-600/10 text-emerald-400 border border-emerald-500/20"
        />
        <MetricCard
          title="Active Projects"
          value={metrics.activeProjects}
          subText={`${metrics.approvedTestimonials} approved client testimonials`}
          icon={Briefcase}
          colorClass="bg-amber-600/10 text-amber-400 border border-amber-500/20"
        />
      </div>

      {/* SVG Traffic Chart & Top Pages Row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* SVG Line Chart */}
        <div className="lg:col-span-8 bg-[#0d1527]/40 border border-white/5 rounded-2xl p-6 shadow-xl flex flex-col justify-between">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-sm text-white font-sans uppercase tracking-wider font-mono">
              Visitor Traffic Trend (Last 7 Days)
            </h3>
            <span className="text-[10px] text-gray-500 font-mono">
              Native SQLite logging
            </span>
          </div>

          <div className="relative w-full h-[220px]">
            <svg viewBox={`0 0 ${svgWidth} ${svgHeight}`} className="w-full h-full" preserveAspectRatio="none">
              <defs>
                <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.25" />
                  <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.0" />
                </linearGradient>
              </defs>

              {/* Y Axis Grid Lines */}
              {Array.from({ length: 4 }).map((_, i) => {
                const yVal = paddingTop + (i / 3) * chartHeight;
                const valueLabel = Math.round(maxVal - (i / 3) * maxVal);
                return (
                  <g key={i} className="opacity-20">
                    <line 
                      x1={paddingLeft} 
                      y1={yVal} 
                      x2={svgWidth - paddingRight} 
                      y2={yVal} 
                      stroke="#ffffff" 
                      strokeWidth="1" 
                      strokeDasharray="4 4"
                    />
                    <text 
                      x={paddingLeft - 10} 
                      y={yVal + 4} 
                      fill="#ffffff" 
                      fontSize="9" 
                      fontFamily="monospace" 
                      textAnchor="end"
                    >
                      {valueLabel}
                    </text>
                  </g>
                );
              })}

              {/* Chart Paths */}
              {coords.length > 0 && (
                <>
                  {/* Fill Area */}
                  <path d={areaPath} fill="url(#chartGradient)" />
                  {/* Line */}
                  <path d={linePath} fill="none" stroke="#8b5cf6" strokeWidth="2.5" strokeLinecap="round" />
                  
                  {/* Data Points */}
                  {coords.map((point, idx) => (
                    <g key={idx} className="group/dot cursor-pointer">
                      <circle 
                        cx={point.x} 
                        cy={point.y} 
                        r="4.5" 
                        fill="#8b5cf6" 
                        stroke="#0d1527" 
                        strokeWidth="2" 
                      />
                      <circle 
                        cx={point.x} 
                        cy={point.y} 
                        r="8" 
                        fill="#8b5cf6" 
                        className="opacity-0 hover:opacity-25 transition-opacity" 
                      />
                    </g>
                  ))}
                </>
              )}

              {/* X Axis Labels */}
              {coords.map((point, idx) => (
                <text 
                  key={idx} 
                  x={point.x} 
                  y={svgHeight - 15} 
                  fill="#9ca3af" 
                  fontSize="8.5" 
                  fontFamily="sans-serif" 
                  textAnchor="middle"
                >
                  {point.date}
                </text>
              ))}
            </svg>
          </div>
        </div>

        {/* Top Visited Pages */}
        <div className="lg:col-span-4 bg-[#0d1527]/40 border border-white/5 rounded-2xl p-6 shadow-xl flex flex-col justify-between">
          <div className="space-y-4">
            <h3 className="font-bold text-sm text-white font-sans uppercase tracking-wider font-mono">
              Top Visited Routes
            </h3>
            <div className="divide-y divide-white/5">
              {topPaths.length === 0 ? (
                <p className="text-gray-500 text-xs py-4 text-center">No traffic recorded yet</p>
              ) : (
                topPaths.map((item, idx) => (
                  <div key={idx} className="flex items-center justify-between py-3 font-sans text-xs">
                    <span className="font-mono text-gray-400 truncate max-w-[180px]">{item.path}</span>
                    <span className="font-mono font-bold text-violet-400">{item.count} views</span>
                  </div>
                ))
              )}
            </div>
          </div>
          <div className="border-t border-white/5 pt-3">
            <span className="text-[10px] text-gray-500 font-mono">
              * Native pageviews exclude /admin paths
            </span>
          </div>
        </div>
      </div>

      {/* Recent Leads Inbox view */}
      <div className="bg-[#0d1527]/40 border border-white/5 rounded-2xl p-6 shadow-xl space-y-4">
        <div className="flex items-center justify-between border-b border-white/5 pb-4">
          <h3 className="font-bold text-sm text-white font-sans uppercase tracking-wider font-mono flex items-center gap-2">
            <ShieldAlert className="w-4.5 h-4.5 text-amber-500 animate-pulse" />
            <span>Recent Inquiries Inbox</span>
          </h3>
          <Link 
            href="/admin/leads"
            className="flex items-center gap-1 text-xs text-violet-400 hover:text-white transition-colors"
          >
            <span>Open Leads Page</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/5 text-gray-500 text-[10px] uppercase font-bold font-mono">
                <th className="py-2.5 px-3">Date</th>
                <th className="py-2.5 px-3">Prospect</th>
                <th className="py-2.5 px-3">Interest</th>
                <th className="py-2.5 px-3">Budget</th>
                <th className="py-2.5 px-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-xs text-gray-300">
              {recentLeads.length === 0 ? (
                <tr>
                  <td colSpan={5} className="py-8 text-center text-gray-500">
                    No leads registered yet. Form submissions will appear here instantly.
                  </td>
                </tr>
              ) : (
                recentLeads.map((lead) => (
                  <tr key={lead.id} className="hover:bg-white/5 transition-colors">
                    <td className="py-3 px-3 font-mono text-gray-400">
                      {new Date(lead.createdAt).toISOString().split('T')[0]}
                    </td>
                    <td className="py-3 px-3">
                      <div className="font-semibold text-white">{lead.name}</div>
                      <div className="text-gray-500 font-mono text-[10px]">{lead.email}</div>
                    </td>
                    <td className="py-3 px-3 font-semibold text-gray-200">
                      {lead.interest}
                    </td>
                    <td className="py-3 px-3 font-mono text-emerald-400">
                      {lead.budget}
                    </td>
                    <td className="py-3 px-3">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-semibold ${getStatusBadgeClass(lead.status)}`}>
                        {lead.status}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
