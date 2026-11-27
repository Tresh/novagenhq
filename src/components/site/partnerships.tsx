import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight } from "lucide-react";

import { PageHero, SectionHeading } from "@/components/site/site-layout";
import { MOMENTS, PARTNERSHIPS, SITE } from "@/content/nova-gen";

export function PartnershipsPage() {
  return (
    <>
      <PageHero
        eyebrow="Partnerships"
        title="Let's Build Something Together."
        body="We partner with organisations, companies, and founders supporting African tech talent through campus initiatives, creator campaigns, and build sprints."
      >
        <a
          href={SITE.xUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex w-fit shrink-0 items-center gap-2 whitespace-nowrap rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition hover:brightness-95"
        >
          Partner With Nova Gen
          <ArrowUpRight className="h-4 w-4" />
        </a>
        <Link
          to="/events"
          className="inline-flex w-fit shrink-0 items-center gap-2 whitespace-nowrap rounded-lg border border-white/25 bg-white/10 px-5 py-3 text-sm font-medium text-white backdrop-blur-sm transition hover:bg-white/20"
        >
          Past Events & Sessions
          <ArrowRight className="h-4 w-4" />
        </Link>
      </PageHero>

      <section className="border-b border-line">
        <div className="mx-auto max-w-6xl px-5 py-20">
          <SectionHeading
            eyebrow="Collaboration Tracks"
            title="How You Can Partner With Nova Gen"
            intro={PARTNERSHIPS.note}
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {PARTNERSHIPS.areas.map((area, idx) => (
              <div key={area.title} className="rounded-xl border border-line bg-surface p-6">
                <p className="text-xs font-semibold tracking-[0.12em] text-[#098A36] tabular-nums">
                  0{idx + 1}
                </p>
                <h3 className="mt-3 text-lg font-semibold text-foreground">{area.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-dim">{area.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-surface">
        <div className="mx-auto max-w-6xl px-5 py-20">
          <SectionHeading
            eyebrow="Past Collaboration"
            title="Growing Through Collaboration"
            intro="A look at a collaborative online conference we hosted for the community."
          />

          <div className="mt-10 rounded-xl border border-line bg-background p-7 sm:p-10">
            <div className="max-w-3xl">
              <p className="text-xs font-semibold tracking-[0.14em] text-[#098A36] uppercase">
                Online Conference Collaboration
              </p>
              <h3 className="mt-2 font-display text-2xl font-bold text-foreground sm:text-3xl">
                {PARTNERSHIPS.lead.title}
              </h3>
              <p className="mt-3 text-base leading-relaxed text-dim">{PARTNERSHIPS.lead.body}</p>
            </div>

            <dl className="mt-8 grid gap-6 border-t border-line pt-6 sm:grid-cols-3">
              <div>
                <dt className="text-xs font-semibold tracking-[0.12em] text-dim uppercase">
                  Partner
                </dt>
                <dd className="mt-1 text-sm font-semibold text-foreground">
                  {PARTNERSHIPS.lead.collaborator}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold tracking-[0.12em] text-dim uppercase">
                  Format
                </dt>
                <dd className="mt-1 text-sm font-semibold text-foreground">
                  {PARTNERSHIPS.lead.format}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold tracking-[0.12em] text-dim uppercase">Host</dt>
                <dd className="mt-1 text-sm font-semibold text-foreground">
                  {PARTNERSHIPS.lead.host}
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      <section className="border-b border-line">
        <div className="mx-auto max-w-6xl px-5 py-20">
          <SectionHeading
            eyebrow="Community Presence"
            title="Nova Gen in Action"
            intro="Members representing Nova Gen at campuses, expos, and ecosystem meetups."
          />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {MOMENTS.slice(0, 3).map((item) => (
              <figure
                key={item.src}
                className="overflow-hidden rounded-xl border border-line bg-forest"
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  referrerPolicy="no-referrer"
                  className="h-48 w-full object-cover sm:h-52"
                  loading="lazy"
                  decoding="async"
                />
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-5">
          <div className="rounded-xl bg-forest p-8 text-white sm:p-12">
            <h2 className="editorial-display max-w-2xl text-3xl text-white sm:text-4xl">
              Ready to plan a campus activation, campaign, or build sprint?
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/80">
              Reach out on X to explore a collaboration tailored to African learners and builders.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={SITE.xUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-fit shrink-0 items-center gap-2 whitespace-nowrap rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition hover:brightness-95"
              >
                Message {SITE.xHandle} on X
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <Link
                to="/community"
                className="inline-flex w-fit shrink-0 items-center gap-2 whitespace-nowrap rounded-lg border border-white/25 px-5 py-3 text-sm font-medium text-white transition hover:bg-white/10"
              >
                Explore Community
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
