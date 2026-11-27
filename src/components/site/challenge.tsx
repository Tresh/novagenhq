import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, X } from "lucide-react";
import { useEffect, useState } from "react";

import { PageHero, SectionHeading } from "@/components/site/site-layout";
import { CHALLENGE, SITE } from "@/content/nova-gen";

type ChallengeEntry = (typeof CHALLENGE.entries)[number];

export function ChallengePage() {
  const [selectedEntry, setSelectedEntry] = useState<ChallengeEntry | null>(null);

  useEffect(() => {
    if (!selectedEntry) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedEntry(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedEntry]);

  return (
    <>
      <PageHero eyebrow="Bi-Weekly Challenge" title={CHALLENGE.heroTitle} body={CHALLENGE.heroBody}>
        <a
          href={SITE.tallyUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex w-fit shrink-0 items-center gap-2 whitespace-nowrap rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition hover:brightness-95"
        >
          Join to Participate
          <ArrowUpRight className="h-4 w-4" />
        </a>
        <a
          href="#archive"
          className="inline-flex w-fit shrink-0 items-center gap-2 whitespace-nowrap rounded-lg border border-white/25 bg-white/10 px-5 py-3 text-sm font-medium text-white backdrop-blur-sm transition hover:bg-white/20"
        >
          Browse Archive
          <ArrowRight className="h-4 w-4" />
        </a>
      </PageHero>

      <section className="border-b border-line">
        <div className="mx-auto max-w-6xl px-5 py-20">
          <SectionHeading
            eyebrow="Weekly Rhythm"
            title="How Each Two-Week Sprint Works"
            intro="A simple cadence from Monday brief to mid-week feedback, Saturday submission, and X spotlight."
          />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {CHALLENGE.steps.map((step, idx) => (
              <div key={step.title} className="rounded-xl border border-line bg-surface p-5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold tracking-[0.12em] text-[#098A36] uppercase">
                    {step.day}
                  </span>
                  <span className="text-xs font-semibold text-dim tabular-nums">0{idx + 1}</span>
                </div>
                <h3 className="mt-3 text-base font-semibold text-foreground">{step.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-dim">{step.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="archive" className="border-b border-line bg-surface">
        <div className="mx-auto max-w-6xl px-5 py-20">
          <SectionHeading
            eyebrow="Challenge Archive"
            title={CHALLENGE.archiveTitle}
            intro={CHALLENGE.archiveIntro}
          />
          <div className="mt-10">
            {CHALLENGE.entries.length > 0 ? (
              <div className="grid max-w-3xl gap-6">
                {CHALLENGE.entries.map((entry) => (
                  <article
                    key={entry.code}
                    className="overflow-hidden rounded-xl border border-line bg-background"
                  >
                    <div className="flex flex-col sm:flex-row">
                      <div className="shrink-0 bg-forest sm:w-56">
                        <img
                          src={entry.image}
                          alt={`${entry.code}: ${entry.title} poster`}
                          referrerPolicy="no-referrer"
                          className="h-56 w-full object-cover sm:h-full"
                          loading="lazy"
                          decoding="async"
                        />
                      </div>
                      <div className="flex flex-1 flex-col justify-between p-6">
                        <div>
                          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold tracking-[0.1em] uppercase">
                            <span
                              className={
                                entry.status === "Completed"
                                  ? "rounded border border-line bg-surface px-2 py-0.5 text-dim"
                                  : "rounded border border-primary/40 bg-accent px-2 py-0.5 text-[#098A36]"
                              }
                            >
                              {entry.status}
                            </span>
                            <span aria-hidden="true" className="text-dim">
                              |
                            </span>
                            <span className="text-[#098A36] tabular-nums">{entry.code}</span>
                          </div>
                          <h3 className="mt-2.5 font-display text-2xl font-bold text-foreground">
                            {entry.title}
                          </h3>
                          <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-dim">
                            {entry.brief}
                          </p>
                        </div>

                        <div className="mt-5 pt-4">
                          <p className="text-xs font-medium text-dim tabular-nums">
                            {entry.status === "Completed" ? "Concluded:" : "Deadline:"}{" "}
                            {entry.deadline}
                          </p>
                          <div className="mt-3 flex flex-wrap gap-2.5">
                            <button
                              type="button"
                              onClick={() => setSelectedEntry(entry)}
                              className="inline-flex w-fit shrink-0 items-center gap-2 whitespace-nowrap rounded-lg bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground transition hover:brightness-95"
                            >
                              View Full Brief
                              <ArrowRight className="h-3.5 w-3.5" />
                            </button>
                            {entry.status === "Completed" && entry.resultsUrl ? (
                              <a
                                href={entry.resultsUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex w-fit shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border border-line bg-surface px-4 py-2 text-xs font-semibold text-foreground transition hover:border-primary hover:text-[#098A36]"
                              >
                                {entry.resultsLabel ?? CHALLENGE.detailLabels.results}
                                <ArrowUpRight className="h-3.5 w-3.5" />
                              </a>
                            ) : (
                              <a
                                href={SITE.tallyUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex w-fit shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border border-line bg-surface px-4 py-2 text-xs font-semibold text-foreground transition hover:border-primary"
                              >
                                Join Community
                                <ArrowUpRight className="h-3.5 w-3.5" />
                              </a>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="rounded-xl border border-line bg-background p-10 text-center">
                <h3 className="text-lg font-semibold text-foreground">{CHALLENGE.emptyTitle}</h3>
                <p className="mx-auto mt-3 max-w-md text-sm text-dim">{CHALLENGE.emptyBody}</p>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-5">
          <div className="rounded-xl bg-forest p-8 text-white sm:p-12">
            <h2 className="editorial-display max-w-xl text-3xl text-white sm:text-4xl">
              Try the next Monday brief at your own pace
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/80">
              First practice project or tenth build, challenge briefs drop every two weeks. Fill out
              the community membership form to join.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href={SITE.tallyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-fit shrink-0 items-center gap-2 whitespace-nowrap rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition hover:brightness-95"
              >
                Open Membership Form
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <Link
                to="/events"
                className="inline-flex w-fit shrink-0 items-center gap-2 whitespace-nowrap rounded-lg border border-white/25 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-white/10"
              >
                Community Events
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {selectedEntry ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="challenge-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-xs"
          onClick={() => setSelectedEntry(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-xl border border-line bg-surface p-6 shadow-xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-line pb-4">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs font-semibold tracking-[0.1em] uppercase tabular-nums">
                  <span
                    className={
                      selectedEntry.status === "Completed"
                        ? "rounded border border-line bg-background px-2 py-0.5 text-dim"
                        : "rounded border border-primary/40 bg-accent px-2 py-0.5 text-[#098A36]"
                    }
                  >
                    {selectedEntry.status}
                  </span>
                  <span className="text-[#098A36]">
                    {selectedEntry.code} · {selectedEntry.deadline}
                  </span>
                </div>
                <h2
                  id="challenge-modal-title"
                  className="mt-2 font-display text-2xl font-bold text-foreground sm:text-3xl"
                >
                  {selectedEntry.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setSelectedEntry(null)}
                aria-label="Close brief modal"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-line text-foreground transition hover:bg-surface-2"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-6 grid gap-6 md:grid-cols-[0.85fr_1.15fr] md:items-start">
              <div className="self-start overflow-hidden rounded-lg border border-line bg-forest">
                <img
                  src={selectedEntry.image}
                  alt={`${selectedEntry.code} poster`}
                  referrerPolicy="no-referrer"
                  className="h-auto w-full object-contain"
                />
              </div>
              <div className="space-y-5">
                <div>
                  <p className="eyebrow">{CHALLENGE.detailLabels.brief}</p>
                  <p className="mt-2 text-sm leading-relaxed text-dim">{selectedEntry.brief}</p>
                </div>
                <div>
                  <p className="eyebrow">{CHALLENGE.detailLabels.task}</p>
                  <p className="mt-2 text-sm leading-relaxed text-dim">{selectedEntry.task}</p>
                </div>
                <div>
                  <p className="eyebrow">{CHALLENGE.detailLabels.deliverables}</p>
                  <ul className="mt-2 space-y-2 text-sm text-foreground">
                    {selectedEntry.deliverables.map((item, idx) => (
                      <li key={item} className="flex items-baseline gap-2.5">
                        <span className="text-xs font-semibold text-[#098A36] tabular-nums">
                          0{idx + 1}.
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {selectedEntry.status === "Completed" ? (
                  <p className="rounded-lg border border-line bg-background px-3.5 py-2.5 text-xs leading-relaxed text-dim">
                    {CHALLENGE.detailLabels.completedNote}
                  </p>
                ) : null}

                <div className="flex flex-wrap gap-3 border-t border-line pt-4">
                  {selectedEntry.status === "Completed" && selectedEntry.resultsUrl ? (
                    <a
                      href={selectedEntry.resultsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex w-fit items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition hover:brightness-95"
                    >
                      {selectedEntry.resultsLabel ?? CHALLENGE.detailLabels.results}
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  ) : (
                    <a
                      href={SITE.tallyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex w-fit items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition hover:brightness-95"
                    >
                      {CHALLENGE.detailLabels.submission}
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => setSelectedEntry(null)}
                    className="inline-flex w-fit items-center gap-2 rounded-lg border border-line bg-background px-4 py-2.5 text-sm font-medium text-foreground transition hover:bg-surface-2"
                  >
                    {CHALLENGE.detailLabels.close}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
