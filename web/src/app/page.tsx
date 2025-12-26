import { AgentConfigurator } from "@/components/agent-configurator";
import { ConversationPlaybook } from "@/components/conversation-playbook";
import { FeatureGrid } from "@/components/feature-grid";
import { FinalCta } from "@/components/final-cta";
import { Hero } from "@/components/hero";
import { IntegrationPanel } from "@/components/integration-panel";

const TRUSTED_BY = [
  'Orbit Commerce',
  'Nimbus Finance',
  'AtlasHQ',
  'Fairest Labs',
  'Relay Logistics',
];

export default function Home() {
  return (
    <div className="bg-slate-50">
      <main className="mx-auto flex min-h-screen max-w-6xl flex-col gap-24 px-6 pb-20 pt-16 sm:px-10">
        <header className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-500">
              Designado
            </span>
            <h1 className="text-2xl font-semibold text-slate-900">Customer Support Agent Studio</h1>
          </div>
          <div className="flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-semibold uppercase tracking-wide text-slate-600 shadow-sm">
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" aria-hidden="true" />
            Automations live in 46 countries
          </div>
        </header>

        <Hero />

        <section className="flex flex-wrap items-center gap-3 text-xs font-semibold uppercase tracking-wide text-slate-500">
          <span className="rounded-full border border-slate-200 bg-white px-3 py-1 text-slate-600">Trusted by modern CX teams</span>
          {TRUSTED_BY.map((brand) => (
            <span key={brand} className="rounded-full border border-slate-200 bg-white px-3 py-1 text-slate-500">
              {brand}
            </span>
          ))}
        </section>

        <FeatureGrid />
        <AgentConfigurator />
        <ConversationPlaybook />
        <IntegrationPanel />
        <FinalCta />
      </main>
      <footer className="border-t border-slate-200 bg-white py-6">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {new Date().getFullYear()} Designado. Crafted for customer-obsessed teams.</p>
          <div className="flex flex-wrap gap-4">
            <a href="#" className="hover:text-slate-700">
              Privacy policy
            </a>
            <a href="#" className="hover:text-slate-700">
              Security
            </a>
            <a href="#" className="hover:text-slate-700">
              Status
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

