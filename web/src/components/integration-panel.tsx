const INTEGRATIONS = [
  {
    category: 'Support stack',
    tools: ['Zendesk', 'Intercom', 'Front', 'Help Scout'],
  },
  {
    category: 'Revenue & billing',
    tools: ['Stripe', 'Chargebee', 'Recurly', 'Zuora'],
  },
  {
    category: 'Data warehouse',
    tools: ['Snowflake', 'BigQuery', 'Redshift', 'Databricks'],
  },
  {
    category: 'Product telemetry',
    tools: ['Segment', 'Rudderstack', 'PostHog', 'Mixpanel'],
  },
];

export function IntegrationPanel() {
  return (
    <section className="mt-24">
      <div className="rounded-4xl border border-slate-200 bg-gradient-to-br from-white via-white to-slate-100 p-10 shadow-sm shadow-slate-100/60">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-xl">
            <h2 className="text-2xl font-semibold text-slate-900">Connect your stack in under an hour</h2>
            <p className="mt-3 text-sm text-slate-600">
              Designado natively syncs with the tools your support and revenue teams already live in. Stream
              events, actions, and customer context to craft fully-informed responses and workflows.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4 text-sm text-slate-700 sm:grid-cols-4">
            {INTEGRATIONS.map((integration) => (
              <div key={integration.category} className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  {integration.category}
                </p>
                <ul className="mt-3 space-y-1 text-sm">
                  {integration.tools.map((tool) => (
                    <li key={tool} className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-slate-300" aria-hidden="true" />
                      {tool}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

