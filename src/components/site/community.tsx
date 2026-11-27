import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight } from "lucide-react";

import { PageHero, SectionHeading } from "@/components/site/site-layout";
import { CHANNELS, PHILOSOPHY, PRINCIPLES, SITE } from "@/content/nova-gen";

const PARTICIPATION_HABITS = [
  {
    index: "01",
    title: "Share early & ask questions",
    body: "Post work in progress or open questions so peers can weigh in.",
  },
  {
    index: "02",
    title: "Help someone else",
    body: "When you know an answer or helpful link, share it forward.",
  },
  {
    index: "03",
    title: "Keep conversations clear",
    body: "Use the right group so leads, briefs, and reviews stay easy to find.",
  },
];

export function CommunityPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Community"
        title="Focused Groups for Learning and Building."
        body="Nova Gen is organized into clear community groups so members can ask questions, share work, and find opportunities without clutter."
      >
        <a
          href={SITE.tallyUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex w-fit shrink-0 items-center gap-2 whitespace-nowrap rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition hover:brightness-95"
        >
          Apply to Join
          <ArrowUpRight className="h-4 w-4" />
        </a>
        <Link
          to="/initiatives/bi-weekly-challenge"
          className="inline-flex w-fit shrink-0 items-center gap-2 whitespace-nowrap rounded-lg border border-white/25 bg-white/10 px-5 py-3 text-sm font-medium text-white backdrop-blur-sm transition hover:bg-white/20"
        >
          Bi-Weekly Challenge
          <ArrowRight className="h-4 w-4" />
        </Link>
      </PageHero>

      <section className="border-b border-line">
        <div className="mx-auto max-w-6xl px-5 py-20">
          <SectionHeading
            eyebrow="Inside the Community"
            title="Where Conversations Happen"
            intro="Rising talent and experienced builders share the same groups, each focused on a practical topic."
          />
          <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {CHANNELS.map((channel) => (
              <article key={channel.name} className="rounded-xl border border-line bg-surface p-6">
                <h3 className="text-lg font-semibold text-foreground">{channel.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-dim">{channel.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-surface">
        <div className="mx-auto max-w-6xl px-5 py-20">
          <SectionHeading
            eyebrow="Participation"
            title="How Members Take Part"
            intro="Three simple habits keep the community helpful for everyone."
          />
          <div className="mt-10 grid gap-8 lg:grid-cols-3">
            {PARTICIPATION_HABITS.map((item) => (
              <div key={item.title} className="rounded-xl border border-line bg-background p-6">
                <p className="text-xs font-semibold tracking-[0.12em] text-[#098A36] tabular-nums">
                  {item.index}
                </p>
                <h3 className="mt-3 text-lg font-semibold text-foreground">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-dim">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-line">
        <div className="mx-auto max-w-6xl px-5 py-20">
          <SectionHeading eyebrow="Shared Principles" title="How We Build Together" />
          <ol className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {PRINCIPLES.map((item) => (
              <li key={item.index} className="rounded-xl border border-line bg-surface p-6">
                <span className="text-xs font-semibold tracking-[0.12em] text-dim tabular-nums">
                  {item.index}
                </span>
                <h3 className="mt-2 text-lg font-semibold text-foreground">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-dim">{item.body}</p>
              </li>
            ))}
          </ol>
          <blockquote className="mt-12 max-w-3xl font-display text-2xl leading-snug font-medium text-foreground sm:text-4xl">
            "{PHILOSOPHY.quote}"
          </blockquote>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-5">
          <div className="rounded-xl bg-forest p-8 text-white sm:p-12">
            <p className="text-xs font-semibold tracking-[0.14em] text-primary uppercase">
              How to Join
            </p>
            <h2 className="editorial-display mt-3 max-w-2xl text-2xl text-white sm:text-4xl">
              Fill out the community membership form to get started
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/80">
              Tell us what you build, what you are exploring next, and how you want to grow. Our
              team reviews every submission directly.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href={SITE.tallyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-fit shrink-0 items-center gap-2 whitespace-nowrap rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition hover:brightness-95"
              >
                Open Membership Form
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <Link
                to="/join"
                className="inline-flex w-fit shrink-0 items-center gap-2 whitespace-nowrap rounded-lg border border-white/25 px-5 py-3 text-sm font-medium text-white transition hover:bg-white/10"
              >
                View Join Steps
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
