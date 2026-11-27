import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight } from "lucide-react";

import { PageHero, SectionHeading } from "@/components/site/site-layout";
import { CHANNELS, JOIN, SITE, VALUES } from "@/content/nova-gen";

export function JoinPage() {
  return (
    <>
      <PageHero eyebrow="Join Nova Gen" title={JOIN.headline} body={JOIN.body}>
        <a
          href={JOIN.formUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex w-fit shrink-0 items-center gap-2 whitespace-nowrap rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition hover:brightness-95"
        >
          Open Membership Form
          <ArrowUpRight className="h-4 w-4" />
        </a>
        <Link
          to="/community"
          className="inline-flex w-fit shrink-0 items-center gap-2 whitespace-nowrap rounded-lg border border-white/25 bg-white/10 px-5 py-3 text-sm font-medium text-white backdrop-blur-sm transition hover:bg-white/20"
        >
          Explore Community
          <ArrowRight className="h-4 w-4" />
        </Link>
      </PageHero>

      <section className="border-b border-line">
        <div className="mx-auto max-w-6xl px-5 py-20">
          <SectionHeading
            eyebrow="Joining Process"
            title="Three Simple Steps Into the Community"
            intro="The community membership form takes a few minutes for learners and experienced builders alike."
          />
          <ol className="mt-10 grid gap-6 lg:grid-cols-3">
            {JOIN.steps.map((step, i) => (
              <li key={step.title} className="rounded-xl border border-line bg-surface p-7">
                <span className="text-xs font-semibold tracking-[0.12em] text-[#098A36] tabular-nums">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-4 text-xl font-semibold text-foreground">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-dim">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="border-b border-line bg-surface">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-20 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="eyebrow">Community Membership Form</p>
            <h2 className="editorial-display mt-3 text-3xl text-foreground sm:text-4xl">
              Tell us what you want to learn or explore next
            </h2>
            <p className="mt-4 text-base leading-relaxed text-dim">
              Brand new to tech, taking a course, or already building? Share where you are starting
              from so we can welcome you in.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={JOIN.formUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-fit shrink-0 items-center gap-2 whitespace-nowrap rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition hover:brightness-95"
              >
                Fill Out Membership Form
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="rounded-xl border border-line bg-background p-6 sm:p-7">
            <p className="eyebrow">Community Groups</p>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {CHANNELS.map((channel) => (
                <div
                  key={channel.name}
                  className="rounded-lg border border-line bg-surface p-3.5 text-sm"
                >
                  <p className="font-semibold text-foreground">{channel.name}</p>
                  <p className="mt-1 text-xs leading-relaxed text-dim">{channel.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-line">
        <div className="mx-auto max-w-6xl px-5 py-20">
          <SectionHeading
            eyebrow="Community Values"
            title="Built for Curious Learners and Builders"
            intro="Developers, designers, product thinkers, data analysts, AI/ML builders, students, and creatives."
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map((item) => (
              <div key={item.title} className="rounded-xl border border-line bg-surface p-5">
                <h3 className="text-base font-semibold text-foreground">{item.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-dim">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-5">
          <div className="rounded-xl bg-forest p-8 text-white sm:p-12">
            <h2 className="editorial-display max-w-xl text-3xl text-white sm:text-4xl">
              Want to explore before filling the form?
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/80">
              See what happens inside the community, check the bi-weekly challenge, or follow{" "}
              {SITE.xHandle} on X.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                to="/community"
                className="inline-flex w-fit shrink-0 items-center gap-2 whitespace-nowrap rounded-lg border border-white/25 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-white/10"
              >
                Explore Community
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/initiatives/bi-weekly-challenge"
                className="inline-flex w-fit shrink-0 items-center gap-2 whitespace-nowrap rounded-lg border border-white/25 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-white/10"
              >
                Bi-Weekly Challenge
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={SITE.tallyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-fit shrink-0 items-center gap-2 whitespace-nowrap rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition hover:brightness-95"
              >
                Open Membership Form
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
