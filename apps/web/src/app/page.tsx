
"use client";

import { useState } from "react";

type ResearchResult = {
  title: string;
  url: string;
  content: string;
  score?: number;
};

type ResearchResponse = {
  status: string;
  topic: string;
  report: string;
  sources: {
    answer?: string;
    results?: ResearchResult[];
  };
};

export default function Home() {
  const [topic, setTopic] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [research, setResearch] = useState<ResearchResponse | null>(null);

  async function handleResearch() {
    if (!topic.trim()) {
      setError("Please enter a research topic.");
      return;
    }

    setLoading(true);
    setError("");
    setResearch(null);

    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/research`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            topic: topic.trim(),
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Research request failed."
        );
      }

      setResearch(data as ResearchResponse);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-[#0B0F19] text-white">
      <div className="flex min-h-screen">

        <aside className="hidden w-64 shrink-0 border-r border-gray-800 bg-[#111827] p-6 md:block">
          <h1 className="mb-10 text-2xl font-bold text-blue-400">
            ResearchAI
          </h1>

          <nav className="space-y-3">
            <div className="rounded-lg bg-blue-600 px-4 py-3 text-sm font-medium">
              Dashboard
            </div>

            <div className="rounded-lg px-4 py-3 text-sm text-gray-400 hover:bg-gray-800">
              New Research
            </div>

            <div className="rounded-lg px-4 py-3 text-sm text-gray-400 hover:bg-gray-800">
              Research History
            </div>

            <div className="rounded-lg px-4 py-3 text-sm text-gray-400 hover:bg-gray-800">
              Saved Papers
            </div>

            <div className="rounded-lg px-4 py-3 text-sm text-gray-400 hover:bg-gray-800">
              Settings
            </div>
          </nav>
        </aside>

        <section className="min-w-0 flex-1 p-6 md:p-10">

          <header className="mb-10 flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold">
                Dashboard
              </h2>

              <p className="mt-1 text-sm text-gray-400">
                Your AI-powered research workspace
              </p>
            </div>

            <div className="rounded-full bg-gray-800 px-4 py-2 text-sm">
              Student
            </div>
          </header>

          <div className="mb-8">
            <h1 className="text-3xl font-bold">
              Welcome to ResearchAI
            </h1>

            <p className="mt-3 text-gray-400">
              Discover, analyze, and understand academic research with AI.
            </p>
          </div>

          <div className="mb-10 rounded-2xl border border-gray-800 bg-[#111827] p-6">
            <h3 className="mb-2 text-lg font-semibold">
              Start Your Research
            </h3>

            <p className="mb-3 text-sm text-gray-400">
              Enter a topic to discover relevant information and sources.
            </p>

            <textarea
              value={topic}
              onChange={(event) => setTopic(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter" && !event.shiftKey) {
                  event.preventDefault();
                  if (!loading) handleResearch();
                }
              }}
              maxLength={400}
              rows={4}
              placeholder="Enter your research topic..."
              className="w-full resize-none rounded-lg border border-gray-700 bg-[#0B0F19] px-4 py-3 text-white outline-none placeholder:text-gray-500 focus:border-blue-500"
            />

            <div className="mt-4 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
              <p className="text-xs text-gray-500">
                Press Enter to search or Shift + Enter for a new line.
              </p>

              <button
                onClick={handleResearch}
                disabled={loading}
                className="rounded-lg bg-blue-600 px-6 py-3 font-medium transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {loading ? "Researching..." : "Start Research"}
              </button>
            </div>
          </div>

          {error && (
            <div className="mb-8 rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-300">
              {error}
            </div>
          )}

          {loading && (
            <div className="mb-8 rounded-xl border border-blue-500/30 bg-blue-500/10 p-5">
              <div className="flex items-center gap-3">
                <div className="h-5 w-5 animate-spin rounded-full border-2 border-blue-400 border-t-transparent" />

                <p className="font-medium text-blue-300">
                  Researching your topic...
                </p>
              </div>

              <p className="mt-2 text-sm text-gray-400">
                Searching the web for relevant information and sources.
              </p>
            </div>
          )}

          {research && (
            <section className="mb-10 rounded-2xl border border-gray-800 bg-[#111827] p-6">
              <div className="mb-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-blue-400">
                  Research Report
                </p>

                <h2 className="mt-2 text-2xl font-bold">
                  {research.topic}
                </h2>
              </div>

              {research.report && (
                <div className="mb-8">
                  <h3 className="mb-3 text-lg font-semibold">
                    AI Research Report
                  </h3>

                  <div className="rounded-xl border border-gray-800 bg-[#0B0F19] p-5">
                    <p className="whitespace-pre-wrap text-sm leading-7 text-gray-300">
                      {research.report}
                    </p>
                  </div>
                </div>
              )}

              <div>
                <div className="mb-4 flex items-center justify-between">
                  <h3 className="text-lg font-semibold">
                    Research Sources
                  </h3>

                  <span className="rounded-full bg-blue-500/10 px-3 py-1 text-xs text-blue-400">
                    {research.sources.results?.length ?? 0} Sources
                  </span>
                </div>

                <div className="space-y-4">
                  {research.sources.results?.map((result, index) => (
                    <article
                      key={`${result.url}-${index}`}
                      className="rounded-xl border border-gray-800 bg-[#0B0F19] p-5 transition hover:border-blue-500/40"
                    >
                      <div className="flex items-start gap-3">
                        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-blue-500/10 text-sm font-semibold text-blue-400">
                          {index + 1}
                        </span>

                        <div className="min-w-0 flex-1">
                          <a
                            href={result.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="break-words font-semibold text-blue-400 hover:text-blue-300"
                          >
                            {result.title}
                          </a>

                          <p className="mt-2 break-words text-xs text-gray-500">
                            {result.url}
                          </p>

                          <p className="mt-3 text-sm leading-6 text-gray-400">
                            {result.content}
                          </p>

                          {typeof result.score === "number" && (
                            <p className="mt-3 text-xs text-gray-500">
                              Relevance score: {result.score.toFixed(2)}
                            </p>
                          )}

                          <a
                            href={result.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-4 inline-block text-sm font-medium text-blue-400 hover:text-blue-300"
                          >
                            Visit source →
                          </a>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </section>
          )}

          <div>
            <h3 className="mb-4 text-lg font-semibold">
              Recent Research
            </h3>

            <div className="rounded-xl border border-gray-800 bg-[#111827] p-6">
              {research ? (
                <div>
                  <p className="font-medium text-gray-200">
                    {research.topic}
                  </p>

                  <p className="mt-2 text-sm text-green-400">
                    Research completed successfully
                  </p>
                </div>
              ) : (
                <p className="text-sm text-gray-500">
                  No research history yet. Start your first research project!
                </p>
              )}
            </div>
          </div>

        </section>
      </div>
    </main>
  );
}
