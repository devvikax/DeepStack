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
    <div className="relative overflow-hidden bg-surface border-[3px] border-black rounded-2xl p-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] dark:shadow-[4px_4px_0px_0px_var(--accent)] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] dark:hover:shadow-[6px_6px_0px_0px_var(--accent)] transition-all duration-200">
      <div className="flex items-start justify-between">
        <div className="space-y-1">
          <span className="text-[10px] font-mono font-black text-text-secondary uppercase tracking-wider block">{title}</span>
          <div className="text-3xl font-display font-black text-text-primary tracking-tight">{value}</div>
          <p className="text-[10px] font-mono font-bold text-text-muted">{subText}</p>
        </div>
        <div className={`p-3 rounded-xl border-[2px] border-black text-black shrink-0 shadow-[2px_2px_0px_0px_#000000] ${colorClass}`}>
          <Icon className="w-5 h-5 text-black" />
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
        return 'bg-blue-500 text-white border-[1.5px] border-black shadow-[1.5px_1.5px_0px_0px_#000000]';
      case 'CONTACTED':
        return 'bg-accent-secondary text-black border-[1.5px] border-black shadow-[1.5px_1.5px_0px_0px_#000000]';
      case 'PROPOSAL_SENT':
        return 'bg-accent text-white border-[1.5px] border-black shadow-[1.5px_1.5px_0px_0px_#000000]';
      case 'WON':
        return 'bg-success text-white border-[1.5px] border-black shadow-[1.5px_1.5px_0px_0px_#000000]';
      default:
        return 'bg-surface-muted text-text-primary border-[1.5px] border-black shadow-[1.5px_1.5px_0px_0px_#000000]';
    }
  };

  return (
    <div className="space-y-8">
      {/* Welcome header */}
      <div>
        <h1 className="text-2xl font-black tracking-tight text-text-primary font-display flex items-center gap-2">
          <span>Operations Command Center</span>
        </h1>
        <p className="text-text-secondary font-semibold text-sm font-sans mt-1">
          DeepStack Technologies platform statistics, lead funnel status, and traffic logs.
        </p>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <MetricCard
          title="Total Leads"
          value={metrics.totalLeads}
          subText={`${metrics.newLeads} new submissions in pipeline`}
          icon={Inbox}
          colorClass="bg-accent-secondary"
        />
        <MetricCard
          title="Total Traffic"
          value={metrics.totalVisits}
          subText="Direct pageviews tracked natively"
          icon={Eye}
          colorClass="bg-accent-secondary"
        />
        <MetricCard
          title="Client Conversion"
          value={`${metrics.conversionRate}%`}
          subText="Inquiries per website visitor"
          icon={TrendingUp}
          colorClass="bg-accent-secondary"
        />
        <MetricCard
          title="Active Projects"
          value={metrics.activeProjects}
          subText={`${metrics.approvedTestimonials} approved testimonials`}
          icon={Briefcase}
          colorClass="bg-accent-secondary"
        />
      </div>

      {/* SVG Traffic Chart & Top Pages Row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* SVG Line Chart */}
        <div className="lg:col-span-8 bg-surface border-[3.5px] border-black rounded-2xl p-6 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] dark:shadow-[6px_6px_0px_0px_var(--accent)] flex flex-col justify-between">
          <div className="flex items-center justify-between mb-4 border-b-[2px] border-black pb-3">
            <h3 className="font-mono font-black text-xs text-text-primary uppercase tracking-wider">
              Visitor Traffic Trend (Last 7 Days)
            </h3>
            <span className="text-[10px] font-mono font-bold text-text-muted">
              Native SQLite logs
            </span>
          </div>

          <div className="relative w-full h-[220px]">
            <svg viewBox={`0 0 ${svgWidth} ${svgHeight}`} className="w-full h-full" preserveAspectRatio="none">
              <defs>
                <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.25" />
                  <stop offset="100%" stopColor="var(--accent)" stopOpacity="0.0" />
                </linearGradient>
              </defs>

              {/* Y Axis Grid Lines */}
              {Array.from({ length: 4 }).map((_, i) => {
                const yVal = paddingTop + (i / 3) * chartHeight;
                const valueLabel = Math.round(maxVal - (i / 3) * maxVal);
                return (
                  <g key={i} className="opacity-30">
                    <line 
                      x1={paddingLeft} 
                      y1={yVal} 
                      x2={svgWidth - paddingRight} 
                      y2={yVal} 
                      stroke="var(--text-primary)" 
                      strokeWidth="1.5" 
                      strokeDasharray="4 4"
                    />
                    <text 
                      x={paddingLeft - 10} 
                      y={yVal + 4} 
                      fill="var(--text-primary)" 
                      fontSize="9" 
                      fontFamily="monospace" 
                      fontWeight="bold"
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
                  <path d={linePath} fill="none" stroke="var(--accent)" strokeWidth="3.5" strokeLinecap="round" />
                  
                  {/* Data Points */}
                  {coords.map((point, idx) => (
                    <g key={idx} className="group/dot cursor-pointer">
                      <circle 
                        cx={point.x} 
                        cy={point.y} 
                        r="6" 
                        fill="var(--accent-secondary)" 
                        stroke="#000000" 
                        strokeWidth="2.5" 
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
                  fill="var(--text-secondary)" 
                  fontSize="8.5" 
                  fontFamily="monospace" 
                  fontWeight="bold"
                  textAnchor="middle"
                >
                  {point.date}
                </text>
              ))}
            </svg>
          </div>
        </div>

        {/* Top Visited Pages */}
        <div className="lg:col-span-4 bg-surface border-[3.5px] border-black rounded-2xl p-6 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] dark:shadow-[6px_6px_0px_0px_var(--accent)] flex flex-col justify-between">
          <div className="space-y-4">
            <h3 className="font-mono font-black text-xs text-text-primary uppercase tracking-wider border-b-[2px] border-black pb-3">
              Top Visited Routes
            </h3>
            <div className="divide-y-[1.5px] divide-black">
              {topPaths.length === 0 ? (
                <p className="text-text-muted text-xs py-6 text-center font-semibold">No traffic recorded yet</p>
              ) : (
                topPaths.map((item, idx) => (
                  <div key={idx} className="flex items-center justify-between py-3.5 font-sans text-xs">
                    <span className="font-mono font-bold text-text-primary truncate max-w-[180px]">{item.path}</span>
                    <span className="font-mono font-black text-accent">{item.count} views</span>
                  </div>
                ))
              )}
            </div>
          </div>
          <div className="border-t-[2.5px] border-black pt-3">
            <span className="text-[10px] text-text-muted font-mono font-bold">
              * Pageviews exclude admin routes
            </span>
          </div>
        </div>
      </div>

      {/* Recent Leads Inbox view */}
      <div className="bg-surface border-[3.5px] border-black rounded-2xl p-6 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] dark:shadow-[6px_6px_0px_0px_var(--accent)] space-y-4">
        <div className="flex items-center justify-between border-b-[2.5px] border-black pb-4">
          <h3 className="font-mono font-black text-xs text-text-primary uppercase tracking-wider flex items-center gap-2">
            <ShieldAlert className="w-4.5 h-4.5 text-accent animate-pulse" />
            <span>Recent Inquiries Inbox</span>
          </h3>
          <Link 
            href="/admin/leads"
            className="flex items-center gap-1.5 font-mono text-xs font-black text-accent hover:underline transition-colors"
          >
            <span>Open Leads Page</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b-[2.5px] border-black text-text-primary text-[10px] uppercase font-mono font-black">
                <th className="py-3 px-3">Date</th>
                <th className="py-3 px-3">Prospect</th>
                <th className="py-3 px-3">Interest</th>
                <th className="py-3 px-3">Budget</th>
                <th className="py-3 px-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y-[1.5px] divide-black text-xs text-text-secondary">
              {recentLeads.length === 0 ? (
                <tr>
                  <td colSpan={5} className="py-10 text-center text-text-muted font-semibold">
                    No leads registered yet. Form submissions will appear here instantly.
                  </td>
                </tr>
              ) : (
                recentLeads.map((lead) => (
                  <tr key={lead.id} className="hover:bg-surface-muted transition-colors">
                    <td className="py-3.5 px-3 font-mono font-bold text-text-muted">
                      {new Date(lead.createdAt).toISOString().split('T')[0]}
                    </td>
                    <td className="py-3.5 px-3">
                      <div className="font-mono font-black text-text-primary">{lead.name}</div>
                      <div className="text-text-muted font-mono font-semibold text-[10px]">{lead.email}</div>
                    </td>
                    <td className="py-3.5 px-3 font-mono font-extrabold text-text-primary">
                      {lead.interest}
                    </td>
                    <td className="py-3.5 px-3 font-mono font-black text-success">
                      {lead.budget}
                    </td>
                    <td className="py-3.5 px-3">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-black uppercase inline-block ${getStatusBadgeClass(lead.status)}`}>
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
