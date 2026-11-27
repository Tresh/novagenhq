import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight } from "lucide-react";

import { MomentGallery } from "@/components/site/moments";
import { PageHero, SectionHeading } from "@/components/site/site-layout";
import { EVENTS, PARTNERSHIPS, SITE } from "@/content/nova-gen";

export function EventsPage() {
  return (
    <>
      <PageHero
        eyebrow="Events & Sessions"
        title="Conversations That Move Us Forward."
        body="Workshops, X Spaces, and in-person meetups where newcomers and experienced builders learn and connect."
      >
        <a
          href={SITE.tallyUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex w-fit shrink-0 items-center gap-2 whitespace-nowrap rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition hover:brightness-95"
        >
          Join to Attend Sessions
          <ArrowUpRight className="h-4 w-4" />
        </a>
        <Link
          to="/partnerships"
          className="inline-flex w-fit shrink-0 items-center gap-2 whitespace-nowrap rounded-lg border border-white/25 bg-white/10 px-5 py-3 text-sm font-medium text-white backdrop-blur-sm transition hover:bg-white/20"
        >
          Co-Host an Event
          <ArrowRight className="h-4 w-4" />
        </Link>
      </PageHero>

      <section className="border-b border-line">
        <div className="mx-auto max-w-6xl px-5 py-20">
          <SectionHeading
            eyebrow="Event Formats"
            title="Two Ways the Community Gathers"
            intro="Campus hangouts and virtual sessions designed to keep learning practical and open."
          />
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {EVENTS.categories.map((category) => (
              <div
                key={category.title}
                className="rounded-xl border border-line bg-surface p-7 sm:p-8"
              >
                <p className="text-xs font-semibold tracking-[0.12em] text-[#098A36] tabular-nums">
                  {category.index}
                </p>
                <h3 className="mt-3 font-display text-2xl font-bold text-foreground">
                  {category.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-dim">{category.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-surface">
        <div className="mx-auto max-w-6xl px-5 py-20">
          <SectionHeading
            eyebrow="Past Events & Collaborations"
            title={PARTNERSHIPS.lead.title}
            intro={PARTNERSHIPS.lead.body}
          />
          <dl className="mt-8 grid gap-6 rounded-xl border border-line bg-background p-7 sm:grid-cols-3">
            <div>
              <dt className="text-xs font-semibold tracking-[0.12em] text-dim uppercase">
                Partner
              </dt>
              <dd className="mt-1.5 text-sm font-semibold text-foreground">
                {PARTNERSHIPS.lead.collaborator}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold tracking-[0.12em] text-dim uppercase">Format</dt>
              <dd className="mt-1.5 text-sm font-semibold text-foreground">
                {PARTNERSHIPS.lead.format}
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold tracking-[0.12em] text-dim uppercase">Host</dt>
              <dd className="mt-1.5 text-sm font-semibold text-foreground">
                {PARTNERSHIPS.lead.host}
              </dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="border-b border-line">
        <div className="mx-auto max-w-6xl px-5 py-20">
          <SectionHeading
            eyebrow="Meetup Highlights"
            title="Beyond the Screen. Together."
            intro="Snapshots from expos, campus community days, and meetups."
          />
          <MomentGallery />
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-5">
          <div className="rounded-xl bg-forest p-8 text-white sm:p-12">
            <h2 className="editorial-display max-w-xl text-3xl text-white sm:text-4xl">
              Want to run a workshop or meetup with Nova Gen?
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/80">
              Partner with us to host beginner-friendly clinics, design reviews, or campus
              gatherings.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                to="/partnerships"
                className="inline-flex w-fit shrink-0 items-center gap-2 whitespace-nowrap rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition hover:brightness-95"
              >
                Explore Partnerships
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={SITE.xUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex w-fit shrink-0 items-center gap-2 whitespace-nowrap rounded-lg border border-white/25 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-white/10"
              >
                Message {SITE.xHandle}
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
