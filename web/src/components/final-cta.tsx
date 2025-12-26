export function FinalCta() {
  return (
    <section className="mt-24 mb-28">
      <div className="relative overflow-hidden rounded-4xl border border-slate-200 bg-slate-900 px-10 py-16 text-white shadow-sm shadow-slate-900/40">
        <div className="absolute inset-y-0 right-0 hidden w-1/2 bg-[radial-gradient(circle_at_right,_rgba(16,185,129,0.35),_transparent_55%)] md:block" aria-hidden="true" />
        <div className="relative z-10 flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-semibold">Ready to deploy your best support teammate?</h2>
            <p className="mt-4 text-sm text-slate-300">
              Schedule a 30-minute build session and ship a production-ready customer support agent that
              deflects repetitive tickets while unlocking deeper human conversations.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href="mailto:hello@designado.ai"
              className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-900 shadow-sm shadow-slate-900/20 transition hover:bg-slate-100"
            >
              Book a design lab
            </a>
            <a
              href="#"
              className="inline-flex items-center justify-center rounded-full border border-white/30 px-6 py-3 text-sm font-semibold text-white transition hover:border-white"
            >
              Download implementation guide
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

