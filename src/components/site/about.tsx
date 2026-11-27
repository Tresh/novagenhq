import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight } from "lucide-react";

import { PageHero, SectionHeading } from "@/components/site/site-layout";
import { PHILOSOPHY, SITE, TEAM } from "@/content/nova-gen";

const STORY = [
  {
    index: "01",
    title: "Nova",
    body: "New. Curious about modern tools and ideas whether starting out or actively building.",
  },
  {
    index: "02",
    title: "Gen",
    body: "Generation. Students, developers, designers, founders, and rising talent growing together across Africa.",
  },
];

const MISSION = [
  {
    title: "Mission",
    body: "Create an open space where African tech talent shares knowledge, discovers opportunities, and builds real projects together.",
  },
  {
    title: "Vision",
    body: "A connected generation of African tech talent with access to the peers, mentors, and opportunities needed to make an impact.",
  },
];

export function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Nova Gen"
        title="More Than a Community. A Place to Grow."
        body="Nova Gen connects emerging talent and experienced builders across Africa. Everyone has something to offer, and everyone has something to learn."
      >
        <a
          href={SITE.tallyUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex w-fit shrink-0 items-center gap-2 whitespace-nowrap rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition hover:brightness-95"
        >
          Join Nova Gen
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
            eyebrow="The Name"
            title="Two Words, One Direction"
            intro="A new generation of African learners and builders learning, collaborating, and shipping together."
          />
          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            {STORY.map((item) => (
              <div key={item.title} className="rounded-xl border border-line bg-surface p-7 sm:p-8">
                <p className="text-xs font-semibold tracking-[0.12em] text-dim tabular-nums">
                  {item.index}
                </p>
                <p className="mt-3 font-display text-3xl font-bold text-[#098A36]">{item.title}</p>
                <p className="mt-3 text-sm leading-relaxed text-dim">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-forest text-paper">
        <div className="mx-auto max-w-6xl px-5 py-20">
          <div className="grid gap-6 lg:grid-cols-2">
            {MISSION.map((item) => (
              <div
                key={item.title}
                className="rounded-xl border border-white/12 bg-white/5 p-7 sm:p-8"
              >
                <p className="text-xs font-semibold tracking-[0.14em] text-primary uppercase">
                  {item.title}
                </p>
                <p className="mt-4 text-lg leading-relaxed text-white/90">{item.body}</p>
              </div>
            ))}
          </div>
          <blockquote className="mt-12 max-w-3xl font-display text-2xl leading-snug font-medium text-white sm:text-4xl">
            "{PHILOSOPHY.quote}"
          </blockquote>
        </div>
      </section>

      <section className="border-b border-line">
        <div className="mx-auto max-w-6xl px-5 py-20">
          <SectionHeading
            eyebrow="Leadership & Moderation"
            title="The Team Behind Nova Gen"
            intro="Leads, managers, and moderators keeping the community welcoming and active."
          />

          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {TEAM.map((member) => (
              <article
                key={member.name}
                className="flex flex-col overflow-hidden rounded-xl border border-line bg-surface"
              >
                <div className="aspect-square w-full overflow-hidden border-b border-line bg-forest">
                  {member.image ? (
                    <img
                      src={member.image}
                      alt={member.name}
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover object-[center_18%]"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center bg-[#0B331E] text-center">
                      <span className="font-display text-3xl font-bold text-primary">
                        {member.initials}
                      </span>
                      <span className="mt-2 text-[10px] font-semibold tracking-[0.14em] text-white/55 uppercase">
                        {member.badge}
                      </span>
                    </div>
                  )}
                </div>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <h3 className="text-lg font-semibold text-foreground">{member.name}</h3>
                    <p className="mt-1 text-sm font-semibold text-[#098A36]">{member.role}</p>
                    <p className="mt-2.5 text-sm leading-relaxed text-dim">{member.body}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-5">
          <SectionHeading
            eyebrow="Next Steps"
            title="Built With the Community"
            intro="See how the community groups work or explore the bi-weekly challenge."
          />
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to="/community"
              className="inline-flex w-fit shrink-0 items-center gap-2 whitespace-nowrap rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition hover:brightness-95"
            >
              Explore Community
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/initiatives/bi-weekly-challenge"
              className="inline-flex w-fit shrink-0 items-center gap-2 whitespace-nowrap rounded-lg border border-line bg-surface px-5 py-2.5 text-sm font-medium text-foreground transition hover:border-primary"
            >
              Bi-Weekly Challenge
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
