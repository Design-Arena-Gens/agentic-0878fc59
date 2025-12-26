const THREAD = [
  {
    role: 'customer',
    author: 'Maya Chen',
    message:
      'Hi! My order #4829-AC arrived without the charging cable. Can you get one sent out? I also have a launch discount that never applied.',
    timestamp: '09:03',
  },
  {
    role: 'agent',
    author: 'Designado',
    message:
      'Just checked your shipment. I can send the cable today and I see the launch discount. I’ll refund $18. We’ll email confirmation in 2 minutes — anything else I can cover? ',
    timestamp: '09:03',
  },
  {
    role: 'customer',
    author: 'Maya Chen',
    message: 'That covers it. Does it change the ship date for the rest of the bundle?',
    timestamp: '09:04',
  },
  {
    role: 'agent',
    author: 'Designado',
    message:
      'No delays at all — bundle is already with the courier and still scheduled for Friday. I’ll text you tracking the moment it scans in.',
    timestamp: '09:04',
  },
];

const ACTIONS = [
  {
    label: 'Create replacement shipment',
    detail: 'Generated with fulfillment service via API',
  },
  {
    label: 'Apply launch15 promotion retroactively',
    detail: 'Refund issued to original payment method',
  },
  {
    label: 'Trigger proactive SMS tracking updates',
    detail: 'Subscribed customer to shipping webhooks',
  },
];

export function ConversationPlaybook() {
  return (
    <section className="mt-24 lg:mt-28">
      <div className="grid gap-10 lg:grid-cols-[2fr_1fr]">
        <div className="rounded-4xl border border-slate-200 bg-white p-8 shadow-sm shadow-slate-100/40">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-semibold text-slate-900">Agent-led resolutions</h2>
            <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700">
              94% deflection
            </span>
          </div>
          <ol className="mt-6 space-y-5">
            {THREAD.map((turn, index) => (
              <li
                key={`${turn.timestamp}-${index}`}
                className={`flex gap-4 rounded-3xl border p-5 text-sm leading-6 ${
                  turn.role === 'agent'
                    ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                    : 'border-slate-200 bg-slate-50 text-slate-700'
                }`}
              >
                <div className="flex h-10 w-10 flex-none items-center justify-center rounded-2xl bg-white text-xs font-semibold uppercase text-slate-600 shadow" aria-hidden="true">
                  {turn.role === 'agent' ? 'DG' : turn.author.split(' ').map((part) => part[0]).join('')}
                </div>
                <div>
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
                    <span>{turn.author}</span>
                    <span>•</span>
                    <span>{turn.timestamp}</span>
                  </div>
                  <p className="mt-2 text-base text-slate-800">{turn.message}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <aside className="flex flex-col gap-4 rounded-4xl border border-slate-200 bg-slate-900 p-8 text-white shadow-sm shadow-slate-900/40">
          <h3 className="text-lg font-semibold">Automation audit trail</h3>
          <p className="text-sm text-slate-300">
            Every resolution is documented with downstream actions and the systems that executed them. No
            more black-box AI — just a transparent teammate you can trust.
          </p>
          <ul className="space-y-4 text-sm">
            {ACTIONS.map((action) => (
              <li key={action.label} className="rounded-2xl bg-white/10 p-4">
                <p className="font-semibold text-white">{action.label}</p>
                <p className="mt-1 text-xs text-slate-200">{action.detail}</p>
              </li>
            ))}
          </ul>
          <div className="mt-auto rounded-2xl border border-white/20 bg-white/5 p-4 text-xs text-slate-200">
            SOC2 Type II • GDPR • PCI-ready • Comprehensive human-in-the-loop review tooling
          </div>
        </aside>
      </div>
    </section>
  );
}

