const STAT_METRICS = [
  { label: 'CSAT uplift', value: '+24%', description: 'after 30 days in production' },
  { label: 'First reply', value: '12s', description: 'average automated response time' },
  { label: 'Resolution rate', value: '89%', description: 'tickets closed without human handoff' },
];

const gradient =
  'bg-[radial-gradient(circle_at_top,_rgba(59,130,246,0.35),_transparent_55%)]';

export function Hero() {
  return (
    <section className="relative overflow-hidden rounded-4xl border border-slate-200 bg-white px-8 pt-16 pb-12 shadow-sm shadow-slate-100/40 sm:px-16">
      <div className={`absolute inset-0 -z-10 ${gradient}`} aria-hidden="true" />
      <div className="flex flex-col gap-10 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-2 rounded-full bg-slate-900 text-white px-4 py-1 text-xs font-semibold uppercase tracking-wide">
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" aria-hidden="true" />
            Live automation agent
          </span>
          <h1 className="mt-6 text-balance text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl">
            Designado ensures every customer feels like your only customer.
          </h1>
          <p className="mt-6 text-lg text-slate-600">
            Blueprint, launch, and iterate on an AI support agent that mirrors your brand voice,
            understands policy nuance, and resolves tickets proactively across the entire
            customer lifecycle.
          </p>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
            <a
              href="#configure"
              className="inline-flex items-center justify-center rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white shadow-sm shadow-slate-900/30 transition hover:bg-slate-800"
            >
              Launch the designer
            </a>
            <a
              href="#playbook"
              className="inline-flex items-center justify-center rounded-full border border-slate-300 px-6 py-3 text-sm font-semibold text-slate-700 transition hover:border-slate-400 hover:bg-slate-50"
            >
              View automation playbook
            </a>
          </div>
        </div>
        <div className="grid w-full max-w-md flex-shrink-0 grid-cols-1 gap-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-inner shadow-slate-100 lg:max-w-sm">
          <div className="rounded-2xl border border-slate-200 bg-slate-900 px-6 py-8 text-white">
            <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Agent pulse</p>
            <p className="mt-4 text-3xl font-semibold">Always-on concierge</p>
            <p className="mt-3 text-sm text-slate-300">
              Built to uphold your brand promise across every interaction — chat, email, and voice.
            </p>
          </div>
          <dl className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {STAT_METRICS.map((stat) => (
              <div
                key={stat.label}
                className="flex flex-col rounded-2xl border border-slate-200 bg-slate-50 px-4 py-5"
              >
                <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  {stat.label}
                </dt>
                <dd className="text-2xl font-semibold text-slate-900">{stat.value}</dd>
                <span className="mt-1 text-xs text-slate-500">{stat.description}</span>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

