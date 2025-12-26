'use client';

import { useMemo, useState } from 'react';

type OptionConfig = {
  id: string;
  label: string;
  nuance?: string;
  sample?: string;
  target?: string;
};

const INDUSTRIES: OptionConfig[] = [
  { id: 'ecommerce', label: 'E-commerce', nuance: 'returns, split shipments, post-purchase upsells' },
  { id: 'saas', label: 'B2B SaaS', nuance: 'workspace permissions, billing tiers, product analytics' },
  { id: 'fintech', label: 'Fintech', nuance: 'KYC, dispute flows, regulatory disclosures' },
];

const VOICES: OptionConfig[] = [
  { id: 'warm', label: 'Warm & affirming', sample: 'Absolutely! I can take care of that for you right away.' },
  { id: 'direct', label: 'Direct & concise', sample: "Let's fix this together. Here is the fastest path forward." },
  { id: 'playful', label: 'Playful & on-brand', sample: 'Say no more—we’ll make this smoother than a same-day delivery.' },
];

const KPIS: OptionConfig[] = [
  { id: 'nps', label: 'Net promoter score', target: '+12' },
  { id: 'fcr', label: 'First contact resolution', target: '92%' },
  { id: 'aht', label: 'Average handle time', target: '-35%' },
];

export function AgentConfigurator() {
  const [industry, setIndustry] = useState<OptionConfig>(INDUSTRIES[0]);
  const [voice, setVoice] = useState<OptionConfig>(VOICES[0]);
  const [kpi, setKpi] = useState<OptionConfig>(KPIS[0]);

  const summary = useMemo(
    () =>
      `Designado will prioritize ${kpi.label.toLowerCase()} improvements of ${kpi.target ?? 'your defined goals'}. We’ll weave a ${voice.label.toLowerCase()} tone into every response and train specifically for ${industry.nuance ?? 'your workflows'}.`,
    [industry, voice, kpi],
  );

  return (
    <section className="mt-24" id="configure">
      <div className="rounded-4xl border border-slate-200 bg-white p-10 shadow-sm shadow-slate-100/40">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-start">
          <div className="lg:w-1/3">
            <h2 className="text-2xl font-semibold text-slate-900">Blueprint your agent</h2>
            <p className="mt-3 text-sm text-slate-600">
              Layer intent understanding, tone controls, and measurable goals in minutes. Switch contexts
              anytime to simulate how Designado adapts without touching a line of code.
            </p>
          </div>
          <div className="flex flex-1 flex-col gap-8 lg:flex-row">
            <div className="grid flex-1 gap-6">
              <ConfiguratorSection title="Industry signals" options={INDUSTRIES} current={industry} onChange={setIndustry} />
              <ConfiguratorSection title="Brand voice" options={VOICES} current={voice} onChange={setVoice} />
              <ConfiguratorSection title="Primary KPI" options={KPIS} current={kpi} onChange={setKpi} />
            </div>
            <aside className="flex flex-1 flex-col justify-between gap-6 rounded-3xl border border-slate-200 bg-slate-50 p-6">
              <div>
                <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-500">
                  Real-time persona output
                </h3>
                <p className="mt-3 text-base leading-7 text-slate-700">{summary}</p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white p-5 text-sm leading-6 text-slate-700 shadow-sm">
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Sample reply</p>
                <p className="mt-3 text-slate-900">{voice.sample}</p>
                <p className="mt-4 rounded-xl bg-slate-900 px-4 py-2 text-[11px] font-semibold uppercase tracking-wider text-white">
                  {industry.label} priority ▸ {kpi.label}
                </p>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </section>
  );
}

type ConfiguratorSectionProps = {
  title: string;
  options: OptionConfig[];
  current: OptionConfig;
  onChange: (option: OptionConfig) => void;
};

function ConfiguratorSection({ title, options, current, onChange }: ConfiguratorSectionProps) {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
      <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-500">{title}</h3>
      <div className="mt-4 grid gap-3">
        {options.map((option) => {
          const isActive = option.id === current.id;
          return (
            <button
              key={option.id}
              type="button"
              onClick={() => onChange(option)}
              className={`flex flex-col gap-1 rounded-2xl border px-4 py-3 text-left transition ${
                isActive
                  ? 'border-slate-900 bg-slate-900 text-white shadow-sm shadow-slate-900/20'
                  : 'border-slate-200 bg-slate-50 hover:border-slate-300'
              }`}
            >
              <span className="text-sm font-semibold">{option.label}</span>
              {option.nuance && (
                <span
                  className={`text-xs ${isActive ? 'text-slate-200' : 'text-slate-500'}`}
                >
                  {option.nuance}
                </span>
              )}
              {option.target && (
                <span className={`text-xs ${isActive ? 'text-emerald-200' : 'text-emerald-600'}`}>
                  Target shift {option.target}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}

