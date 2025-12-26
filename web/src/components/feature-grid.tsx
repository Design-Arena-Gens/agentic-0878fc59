const FEATURES = [
  {
    title: 'Policy-aware reasoning',
    description:
      'Ingest product policies, escalation rules, and tone guides to ensure every response is brand-safe.',
    icon: '🧭',
  },
  {
    title: 'Multi-channel coverage',
    description:
      'Deploy across web chat, email, SMS, and WhatsApp with channel-specific templates and fallbacks.',
    icon: '📡',
  },
  {
    title: 'Customer 360 memory',
    description:
      'Unify CRM, billing, and product telemetry so the agent speaks from a single, live source of truth.',
    icon: '🧠',
  },
  {
    title: 'Automated actions',
    description:
      'Trigger refunds, shipping labels, entitlement changes, or engineering escalations without leaving chat.',
    icon: '⚡️',
  },
];

export function FeatureGrid() {
  return (
    <section className="mt-24" id="playbook">
      <div className="grid gap-6 md:grid-cols-2">
        {FEATURES.map((feature) => (
          <article
            key={feature.title}
            className="group relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-8 shadow-sm shadow-slate-100/40 transition hover:-translate-y-1 hover:shadow-lg"
          >
            <span className="text-3xl" aria-hidden="true">
              {feature.icon}
            </span>
            <h3 className="mt-6 text-xl font-semibold text-slate-900">{feature.title}</h3>
            <p className="mt-3 text-sm leading-6 text-slate-600">{feature.description}</p>
            <div className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-slate-900 transition group-hover:scale-x-100" />
          </article>
        ))}
      </div>
    </section>
  );
}

