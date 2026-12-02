import type { ComponentType } from "react";
import BackendStatus from "./components/BackendStatus";
type IconProps = {
  className?: string;
};

function DashboardIcon({ className }: IconProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="3" y="3" width="7" height="7" rx="1.5" />
      <rect x="14" y="3" width="7" height="7" rx="1.5" />
      <rect x="3" y="14" width="7" height="7" rx="1.5" />
      <rect x="14" y="14" width="7" height="7" rx="1.5" />
    </svg>
  );
}

function NewResearchIcon({ className }: IconProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 3v18M3 12h18" />
    </svg>
  );
}

function HistoryIcon({ className }: IconProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </svg>
  );
}

function SavedIcon({ className }: IconProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M6 4h12a1 1 0 0 1 1 1v15l-7-4-7 4V5a1 1 0 0 1 1-1Z" />
    </svg>
  );
}

function SettingsIcon({ className }: IconProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.7 1.7 0 0 0 .34 1.87l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.7 1.7 0 0 0-1.87-.34 1.7 1.7 0 0 0-1 1.55V21a2 2 0 1 1-4 0v-.09a1.7 1.7 0 0 0-1.11-1.55 1.7 1.7 0 0 0-1.87.34l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.7 1.7 0 0 0 .34-1.87 1.7 1.7 0 0 0-1.55-1H3a2 2 0 1 1 0-4h.09a1.7 1.7 0 0 0 1.55-1.11 1.7 1.7 0 0 0-.34-1.87l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.7 1.7 0 0 0 1.87.34H9a1.7 1.7 0 0 0 1-1.55V3a2 2 0 1 1 4 0v.09a1.7 1.7 0 0 0 1 1.55 1.7 1.7 0 0 0 1.87-.34l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.7 1.7 0 0 0-.34 1.87V9a1.7 1.7 0 0 0 1.55 1H21a2 2 0 1 1 0 4h-.09a1.7 1.7 0 0 0-1.51 1Z" />
    </svg>
  );
}

type NavItem = {
  label: string;
  href: string;
  icon: ComponentType<IconProps>;
  active?: boolean;
};

const navigation: NavItem[] = [
  { label: "Dashboard", href: "#", icon: DashboardIcon, active: true },
  { label: "New Research", href: "#", icon: NewResearchIcon },
  { label: "Research History", href: "#", icon: HistoryIcon },
  { label: "Saved Papers", href: "#", icon: SavedIcon },
  { label: "Settings", href: "#", icon: SettingsIcon },
];

const recentResearch = [
  {
    title: "Advances in Multimodal Language Models",
    summary:
      "A survey of recent architectures combining vision and text understanding.",
    date: "2 hours ago",
    sources: 18,
  },
  {
    title: "Retrieval-Augmented Generation Best Practices",
    summary:
      "Practical patterns for grounding generated answers in trusted sources.",
    date: "Yesterday",
    sources: 24,
  },
  {
    title: "Climate Policy Impacts on Urban Mobility",
    summary:
      "Comparative analysis of transit incentives across major cities.",
    date: "3 days ago",
    sources: 12,
  },
];

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-[#0b1120] text-slate-100 lg:flex-row">
      <aside className="w-full border-b border-white/10 bg-[#0f172a] lg:min-h-screen lg:w-[260px] lg:shrink-0 lg:border-b-0 lg:border-r">
        <div className="flex h-full flex-col gap-6 px-4 py-5 lg:px-5 lg:py-6">
          <div className="flex items-center gap-3 px-1">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-blue-600 text-sm font-bold text-white shadow-lg shadow-blue-900/40">
              R
            </span>
            <span className="text-lg font-semibold tracking-tight text-white">
              Research<span className="text-blue-400">AI</span>
            </span>
          </div>

          <nav
            aria-label="Main navigation"
            className="flex gap-1 overflow-x-auto pb-1 lg:flex-col lg:gap-2 lg:overflow-visible lg:pb-0"
          >
            {navigation.map((item) => {
              const Icon = item.icon;
              const baseClasses =
                "group flex shrink-0 items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-200";
              const stateClasses = item.active
                ? "bg-blue-500/15 text-blue-300 ring-1 ring-inset ring-blue-400/20"
                : "text-slate-400 hover:bg-white/5 hover:text-slate-100 hover:translate-x-0.5";

              return (
                <a
                  key={item.label}
                  href={item.href}
                  aria-current={item.active ? "page" : undefined}
                  className={`${baseClasses} ${stateClasses}`}
                >
                  <Icon
                    className={`h-5 w-5 shrink-0 transition-colors ${
                      item.active
                        ? "text-blue-400"
                        : "text-slate-500 group-hover:text-blue-300"
                    }`}
                  />
                  <span className="whitespace-nowrap">{item.label}</span>
                </a>
              );
            })}
          </nav>

          <div className="mt-auto hidden rounded-xl border border-white/10 bg-white/5 p-4 lg:block">
            <p className="text-sm font-medium text-slate-200">
              Research credits
            </p>
            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
              <div className="h-full w-2/3 rounded-full bg-gradient-to-r from-indigo-500 to-blue-500" />
            </div>
            <p className="mt-2 text-xs text-slate-500">68% remaining</p>
          </div>
        </div>
      </aside>

      <main className="flex-1 px-4 py-8 sm:px-6 lg:px-10 lg:py-10">
        <div className="mx-auto w-full max-w-5xl">
          <header>
            <p className="text-sm font-medium text-blue-400">Dashboard</p>
            <h1 className="mt-2 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Welcome back, Researcher
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-400 sm:text-base">
              Ask a question, explore a topic, or continue where you left off.
              ResearchAI gathers sources and summarizes the findings for you.
            </p>
          </header>
<div className="mt-4">
  <BackendStatus />
</div>
          <section className="mt-8 rounded-2xl border border-white/10 bg-[#0f172a] p-5 shadow-xl shadow-black/20 sm:p-6">
            <label
              htmlFor="research-topic"
              className="text-sm font-medium text-slate-200"
            >
              What would you like to research?
            </label>
            <textarea
              id="research-topic"
              rows={4}
              placeholder="e.g. How are small language models being used in healthcare?"
              className="mt-3 w-full resize-none rounded-xl border border-white/10 bg-[#0b1120] px-4 py-3 text-sm text-slate-100 placeholder:text-slate-500 focus:border-blue-400/60 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
            />
            <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs text-slate-500">
                Be specific to get more relevant sources and summaries.
              </p>
              <button
                type="button"
                className="inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-indigo-500 to-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-900/30 transition-all duration-200 hover:from-indigo-400 hover:to-blue-500 hover:shadow-blue-800/40 focus:outline-none focus:ring-2 focus:ring-blue-400/50 focus:ring-offset-2 focus:ring-offset-[#0f172a] active:scale-[0.98]"
              >
                Start Research
              </button>
            </div>
          </section>

          <section className="mt-10">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-white">
                Recent Research
              </h2>
              <a
                href="#"
                className="text-sm font-medium text-blue-400 transition-colors hover:text-blue-300"
              >
                View all
              </a>
            </div>

            <div className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {recentResearch.map((item) => (
                <article
                  key={item.title}
                  className="group flex flex-col rounded-xl border border-white/10 bg-[#0f172a] p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-400/30 hover:bg-[#111c33]"
                >
                  <h3 className="text-sm font-semibold text-slate-100 transition-colors group-hover:text-blue-300">
                    {item.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-6 text-slate-400">
                    {item.summary}
                  </p>
                  <div className="mt-4 flex items-center justify-between border-t border-white/5 pt-3 text-xs text-slate-500">
                    <span>{item.date}</span>
                    <span>{item.sources} sources</span>
                  </div>
                </article>
              ))}
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
