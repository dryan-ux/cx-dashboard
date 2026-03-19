'use client';
import { useState } from 'react';

const sources = {
  zendesk: { label: 'Zendesk', color: '#1D9E75' },
  champai: { label: 'ChampAI', color: '#534AB7' },
  stripe: { label: 'Stripe', color: '#185FA5' },
  chargeflow: { label: 'Chargeflow', color: '#BA7517' },
};

type Source = keyof typeof sources;
type Trend = 'up' | 'down' | 'neutral' | null;

interface Metric {
  source: Source;
  label: string;
  value: string | null;
  trend: Trend;
  trendLabel: string | null;
}

interface Section {
  title: string;
  metrics: Metric[];
}

const sections: Section[] = [
  {
    title: 'Volume',
    metrics: [
      { source: 'zendesk', label: 'Total tickets', value: null, trend: null, trendLabel: null },
      { source: 'champai', label: 'AI deflection rate', value: null, trend: null, trendLabel: null },
      { source: 'zendesk', label: 'Human-handled tickets', value: null, trend: null, trendLabel: null },
      { source: 'champai', label: 'Escalations to human', value: null, trend: null, trendLabel: null },
    ],
  },
  {
    title: 'Revenue',
    metrics: [
      { source: 'stripe', label: 'Refunds issued', value: null, trend: null, trendLabel: null },
      { source: 'stripe', label: 'Disputes / chargebacks', value: null, trend: null, trendLabel: null },
      { source: 'chargeflow', label: 'Recovered revenue', value: null, trend: null, trendLabel: null },
      { source: 'chargeflow', label: 'Win rate', value: null, trend: null, trendLabel: null },
    ],
  },
  {
    title: 'Quality',
    metrics: [
      { source: 'zendesk', label: 'CSAT score', value: null, trend: null, trendLabel: null },
      { source: 'champai', label: 'AI CSAT', value: null, trend: null, trendLabel: null },
      { source: 'zendesk', label: 'First contact resolution', value: null, trend: null, trendLabel: null },
      { source: 'zendesk', label: 'Reopen rate', value: null, trend: null, trendLabel: null },
    ],
  },
  {
    title: 'Efficiency',
    metrics: [
      { source: 'zendesk', label: 'Avg. handle time', value: null, trend: null, trendLabel: null },
      { source: 'zendesk', label: 'Avg. first reply time', value: null, trend: null, trendLabel: null },
      { source: 'champai', label: 'AI resolution time', value: null, trend: null, trendLabel: null },
      { source: 'zendesk', label: 'Tickets per agent / day', value: null, trend: null, trendLabel: null },
    ],
  },
];

function TrendBadge({ trend, label }: { trend: Trend; label: string | null }) {
  if (!trend || !label) {
    return (
      <span className="inline-flex items-center gap-1 text-xs px-2 py-0.5 rounded-full bg-gray-100 text-gray-400">
        awaiting data
      </span>
    );
  }
  const styles = {
    up: 'bg-green-50 text-green-800',
    down: 'bg-red-50 text-red-800',
    neutral: 'bg-gray-100 text-gray-600',
  };
  const arrows = { up: '↑', down: '↓', neutral: '→' };
  return (
    <span className={`inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded-full ${styles[trend]}`}>
      {arrows[trend]} {label}
    </span>
  );
}

function MetricCard({ metric }: { metric: Metric }) {
  const src = sources[metric.source];
  return (
    <div className="bg-gray-50 rounded-xl p-4">
      <div className="flex items-center gap-1.5 mb-2">
        <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: src.color }} />
        <span className="text-[10px] font-medium uppercase tracking-wide text-gray-400">{src.label}</span>
      </div>
      <div className="text-xs text-gray-500 mb-1.5 leading-snug">{metric.label}</div>
      <div className={`text-2xl font-medium tracking-tight mb-2 ${metric.value ? 'text-gray-900' : 'text-gray-300'}`}>
        {metric.value ?? '—'}
      </div>
      <TrendBadge trend={metric.trend} label={metric.trendLabel} />
    </div>
  );
}

export default function Dashboard() {
  const [mode, setMode] = useState<'wow' | 'mom'>('wow');

  return (
    <main className="min-h-screen bg-white px-6 py-8 max-w-5xl mx-auto">
      {/* Header */}
      <div className="flex items-start justify-between border-b border-gray-100 pb-5 mb-6">
        <div>
          <h1 className="text-base font-medium text-gray-900 tracking-tight">Arena Club — CX Operations</h1>
          <p className="text-xs text-gray-400 mt-0.5">Customer experience metrics for finance review</p>
        </div>
        <div className="flex border border-gray-200 rounded-lg overflow-hidden text-xs font-medium">
          {(['wow', 'mom'] as const).map((m) => (
            <button
              key={m}
              onClick={() => setMode(m)}
              className={`px-4 py-1.5 transition-colors ${
                mode === m ? 'bg-gray-100 text-gray-900' : 'text-gray-400 hover:text-gray-600'
              }`}
            >
              {m === 'wow' ? 'WoW' : 'MoM'}
            </button>
          ))}
        </div>
      </div>

      {/* Legend */}
      <div className="flex flex-wrap gap-4 mb-1">
        {Object.entries(sources).map(([key, src]) => (
          <div key={key} className="flex items-center gap-1.5 text-xs text-gray-400">
            <span className="w-2 h-2 rounded-full" style={{ backgroundColor: src.color }} />
            {src.label}
          </div>
        ))}
      </div>

      {/* Period label */}
      <p className="text-xs text-gray-400 text-right mb-6">
        {mode === 'wow' ? 'Comparing this week vs. last week' : 'Comparing this month vs. last month'}
      </p>

      {/* Sections */}
      {sections.map((section) => (
        <div key={section.title} className="mb-8">
          <div className="flex items-center gap-3 mb-3">
            <span className="text-[11px] font-medium uppercase tracking-widest text-gray-400">{section.title}</span>
            <div className="flex-1 h-px bg-gray-100" />
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
            {section.metrics.map((metric) => (
              <MetricCard key={metric.label} metric={metric} />
            ))}
          </div>
        </div>
      ))}
    </main>
  );
}