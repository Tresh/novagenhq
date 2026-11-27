import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, ChevronDown } from "lucide-react";
import { useState } from "react";

import { MomentGallery } from "@/components/site/moments";
import { SectionHeading } from "@/components/site/site-layout";
import {
  CHALLENGE,
  DISCIPLINES,
  ECOSYSTEM,
  HERO_IMAGE,
  HOME_FAQS,
  HOW_IT_WORKS,
  METRICS,
  MOMENTS,
  PHILOSOPHY,
  PILLARS,
  SITE,
} from "@/content/nova-gen";
import { cn } from "@/lib/utils";

function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-line bg-forest">
      <div className="relative min-h-[520px] w-full sm:min-h-[600px]">
        <img
          src={HERO_IMAGE}
          alt="Young African tech builders together at a community event"
          referrerPolicy="no-referrer"
          className="absolute inset-0 h-full w-full object-cover object-[center_20%]"
          loading="eager"
          decoding="sync"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#05140B]/95 via-[#05140B]/70 to-[#05140B]/35"
        />

        <div className="relative z-10 mx-auto flex min-h-[520px] max-w-6xl flex-col justify-end px-5 pt-28 pb-14 sm:min-h-[600px] sm:pb-20">
          <p className="text-xs font-semibold tracking-[0.14em] text-primary uppercase">
            {SITE.tagline}
          </p>

          <div className="mt-4 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <h1 className="editorial-display max-w-3xl text-3xl text-white sm:text-4xl lg:text-[3.15rem]">
              Building the Next Generation of <span className="text-primary">Tech Talent.</span>
            </h1>

            <div className="flex shrink-0 flex-wrap items-center gap-3">
              <Link
                to="/join"
                className="inline-flex w-fit shrink-0 items-center gap-2 whitespace-nowrap rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition hover:brightness-95"
              >
                Join the Community
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <Link
                to="/initiatives/bi-weekly-challenge"
                className="inline-flex w-fit shrink-0 items-center gap-2 whitespace-nowrap rounded-lg border border-white/25 bg-white/10 px-5 py-3 text-sm font-medium text-white backdrop-blur-sm transition hover:bg-white/20"
              >
                Explore Challenges
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg">
            Learn, build, and grow in tech alongside peers across Africa. Beginners and builders
            welcome.
          </p>
        </div>
      </div>

      <div className="overflow-hidden border-t border-white/10 bg-[#05140B] py-3">
        <div className="ticker-track flex w-max items-center whitespace-nowrap">
          {[...DISCIPLINES, ...DISCIPLINES].map((item, i) => (
            <span
              key={`${item}-${i}`}
              className="inline-flex items-center text-xs font-semibold tracking-[0.14em] text-white/75 uppercase"
            >
              <span>{item}</span>
              <span aria-hidden="true" className="mx-4 text-primary">
                ·
              </span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

function CommunityHighlights() {
  return (
    <section className="border-b border-line bg-surface">
      <div className="mx-auto max-w-6xl px-5 py-10 sm:py-12">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {METRICS.map((metric) => (
            <div key={metric.label} className="rounded-lg border border-line bg-background p-5">
              <p className="text-xs font-semibold tracking-[0.12em] text-[#098A36] uppercase">
                {metric.value}
              </p>
              <h2 className="mt-2 text-base font-semibold text-foreground">{metric.label}</h2>
              <p className="mt-1 text-sm leading-relaxed text-dim">{metric.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function EditorialStory() {
  return (
    <section className="border-b border-line">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:py-24">
        <div className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">About Nova Gen</p>
          <h2 className="editorial-display mt-3 text-2xl text-foreground sm:text-4xl lg:text-[2.5rem]">
            More Than a Community. A Place to <span className="text-[#098A36]">Grow.</span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-dim">{PHILOSOPHY.note}</p>
        </div>

        <div className="mt-14 grid items-start gap-10 md:grid-cols-3 md:gap-8">
          <article className="flex flex-col gap-5">
            <div className="order-2 md:order-1">
              <h3 className="text-xl font-semibold text-foreground">Built Around People</h3>
              <p className="mt-2 text-sm leading-relaxed text-dim">
                Complete beginners sit alongside experienced builders. Everyone has something to
                offer, and everyone has something to learn.
              </p>
            </div>
            <div className="order-1 overflow-hidden rounded-xl border border-line bg-forest md:order-2">
              <img
                src={MOMENTS[2]?.src}
                alt={MOMENTS[2]?.alt ?? "Nova Gen members at a community gathering"}
                referrerPolicy="no-referrer"
                className="aspect-[4/3] w-full object-cover"
                loading="eager"
                decoding="sync"
              />
            </div>
          </article>

          <article className="flex flex-col gap-5 md:mt-8">
            <div className="overflow-hidden rounded-xl border border-line bg-forest">
              <img
                src={MOMENTS[0]?.src}
                alt={MOMENTS[0]?.alt ?? "Nova Gen builders at a community expo"}
                referrerPolicy="no-referrer"
                className="aspect-[4/3] w-full object-cover"
                loading="eager"
                decoding="sync"
              />
            </div>
            <div>
              <h3 className="text-xl font-semibold text-foreground">Driven by Contribution</h3>
              <p className="mt-2 text-sm leading-relaxed text-dim">
                Members share resources, ask honest questions, build at their own pace, and help
                others find their footing.
              </p>
            </div>
          </article>

          <article className="flex flex-col gap-5">
            <div className="order-2 md:order-1">
              <h3 className="text-xl font-semibold text-foreground">A Bigger Future</h3>
              <p className="mt-2 text-sm leading-relaxed text-dim">
                A connected generation of African tech talent with access to peers, mentors, and
                real opportunities.
              </p>
            </div>
            <div className="order-1 overflow-hidden rounded-xl border border-line bg-forest md:order-2">
              <img
                src={MOMENTS[3]?.src}
                alt={MOMENTS[3]?.alt ?? "Nova Gen members sharing flyers between sessions"}
                referrerPolicy="no-referrer"
                className="aspect-[4/3] w-full object-cover"
                loading="eager"
                decoding="sync"
              />
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

function ChallengeAndPillarsBand() {
  return (
    <section className="border-b border-line bg-forest text-paper">
      <div className="mx-auto grid max-w-6xl gap-16 px-5 py-20 sm:py-24 lg:grid-cols-[1fr_1.1fr] lg:items-start lg:gap-14">
        <div>
          <p className="text-xs font-semibold tracking-[0.14em] text-primary uppercase">
            Bi-Weekly Challenge
          </p>
          <h2 className="editorial-display mt-3 text-2xl text-white sm:text-4xl">
            {CHALLENGE.heroTitle}
          </h2>
          <p className="mt-4 max-w-lg text-base leading-relaxed text-white/80">
            Every two weeks, pick up a shared brief, get peer feedback mid-week, and finish a real
            project by Saturday.
          </p>

          <ul className="mt-8 space-y-3">
            <li className="flex flex-col gap-1 rounded-lg bg-white/[0.05] px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
              <span className="text-xs font-semibold tracking-[0.12em] text-primary uppercase">
                Monday
              </span>
              <span className="text-sm text-white/85">Challenge brief drops</span>
            </li>
            <li className="flex flex-col gap-1 rounded-lg bg-white/[0.05] px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
              <span className="text-xs font-semibold tracking-[0.12em] text-primary uppercase">
                Mid-Week
              </span>
              <span className="text-sm text-white/85">Drafts & peer feedback</span>
            </li>
            <li className="flex flex-col gap-1 rounded-lg bg-white/[0.05] px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
              <span className="text-xs font-semibold tracking-[0.12em] text-primary uppercase">
                Saturday
              </span>
              <span className="text-sm text-white/85">Project submission</span>
            </li>
            <li className="flex flex-col gap-1 rounded-lg bg-white/[0.05] px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
              <span className="text-xs font-semibold tracking-[0.12em] text-primary uppercase">
                Spotlight
              </span>
              <span className="text-sm text-white/85">Featured on @NovaGenHQ</span>
            </li>
          </ul>

          <div className="mt-8">
            <Link
              to="/initiatives/bi-weekly-challenge"
              className="inline-flex w-fit shrink-0 items-center gap-2 whitespace-nowrap rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition hover:brightness-95"
            >
              View Challenge Briefs
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        <div className="pt-4 lg:pt-0">
          <div className="mb-6">
            <p className="text-xs font-semibold tracking-[0.14em] text-primary uppercase">
              What Drives Nova Gen
            </p>
            <h3 className="editorial-display mt-2 text-2xl text-white sm:text-3xl">
              Built on Mentorship, Reviews, and Real Meetups
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-white/75">
              Beyond the bi-weekly briefs, members grow through open feedback, peer guidance, and
              local gatherings.
            </p>
          </div>

          <div className="overflow-hidden rounded-xl border border-white/15 bg-black/20">
            <img
              src={MOMENTS[1]?.src}
              alt={MOMENTS[1]?.alt ?? "Nova Gen members together at a campus tech event"}
              referrerPolicy="no-referrer"
              className="h-56 w-full object-cover sm:h-64"
              loading="eager"
              decoding="sync"
            />
          </div>

          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            {PILLARS.map((pillar) => (
              <div key={pillar.title} className="rounded-lg bg-white/[0.05] p-5">
                <h4 className="text-base font-semibold text-white">{pillar.title}</h4>
                <p className="mt-1.5 text-sm leading-relaxed text-white/75">{pillar.body}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function InsideNovaGen() {
  return (
    <section className="border-b border-line bg-surface">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:py-24">
        <div className="grid gap-16 lg:grid-cols-[0.9fr_1.1fr] lg:items-start lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="Inside Nova Gen"
              title="Everything You Need to Move Forward."
              intro="Clear spaces so beginners and active builders can ask questions, build together, and grow."
            />

            <div className="mt-7 grid gap-3 sm:grid-cols-2">
              {HOW_IT_WORKS.map((step, idx) => (
                <div
                  key={step.title}
                  className={cn(
                    "rounded-lg border border-line bg-background p-4",
                    idx === HOW_IT_WORKS.length - 1 && "sm:col-span-2",
                  )}
                >
                  <p className="text-sm font-semibold text-foreground">{step.title}</p>
                  <p className="mt-1 text-xs leading-relaxed text-dim">{step.body}</p>
                </div>
              ))}
            </div>

            <div className="mt-8">
              <Link
                to="/community"
                className="inline-flex w-fit items-center gap-2 whitespace-nowrap rounded-lg border border-line bg-background px-5 py-2.5 text-sm font-semibold text-foreground transition hover:border-primary hover:text-[#098A36]"
              >
                Explore the Community
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="pt-4 lg:pt-0">
            <div className="mb-6">
              <p className="eyebrow">Community Groups</p>
              <h3 className="editorial-display mt-2 text-2xl text-foreground sm:text-3xl">
                Groups Inside the Community
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-dim">
                Dedicated groups where members introduce themselves, share opportunities, and ask
                for feedback.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {ECOSYSTEM.map((item, idx) => (
                <div
                  key={item.title}
                  className={cn(
                    "rounded-xl border border-line bg-background p-6",
                    idx === ECOSYSTEM.length - 1 && "sm:col-span-2",
                  )}
                >
                  <h4 className="text-lg font-semibold text-foreground">{item.title}</h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-dim">{item.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function MomentsSection() {
  return (
    <section className="border-b border-line">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:py-24">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow="Community Experiences"
            title="Beyond the Screen. Together."
            intro="Snapshots from tech expos, campus meetups, and community days."
          />
          <Link
            to="/events"
            className="inline-flex w-fit shrink-0 items-center gap-2 whitespace-nowrap rounded-lg border border-line bg-surface px-5 py-2.5 text-sm font-medium text-foreground transition hover:border-primary"
          >
            Events & Meetups
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <MomentGallery />
      </div>
    </section>
  );
}

function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number>(0);

  return (
    <section className="border-b border-line bg-surface">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-20 sm:py-24 lg:grid-cols-[0.85fr_1.15fr] lg:gap-12">
        <div>
          <p className="eyebrow">Questions</p>
          <h2 className="editorial-display mt-3 text-3xl text-foreground sm:text-4xl">
            Frequently Asked Questions
          </h2>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-dim">
            Quick answers for beginners, builders, and potential partners.
          </p>
        </div>

        <div className="divide-y divide-line border-y border-line">
          {HOME_FAQS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={item.q}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  className="flex w-full items-center justify-between gap-4 py-5 text-left text-base font-semibold text-foreground transition-colors hover:text-[#098A36]"
                >
                  <span>{item.q}</span>
                  <ChevronDown
                    className={cn(
                      "h-4 w-4 shrink-0 text-dim transition-transform duration-150",
                      isOpen && "rotate-180 text-foreground",
                    )}
                  />
                </button>
                {isOpen ? <p className="pb-5 text-sm leading-relaxed text-dim">{item.a}</p> : null}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function FinalCall() {
  return (
    <section className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-5">
        <div className="rounded-xl bg-forest px-7 py-12 text-white sm:px-14 sm:py-16">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-[0.14em] text-primary uppercase">
                Open to New Members
              </p>
              <h2 className="editorial-display mt-3 text-2xl text-white sm:text-4xl">
                Your Next Opportunity Could Start Here.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-white/80">
                Starting out in tech or already shipping projects? Come build with us.
              </p>
            </div>

            <div className="flex shrink-0 flex-wrap items-center gap-3">
              <a
                href={SITE.tallyUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex w-fit shrink-0 items-center gap-2 whitespace-nowrap rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition hover:brightness-95"
              >
                Open Membership Form
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <Link
                to="/join"
                className="inline-flex w-fit shrink-0 items-center gap-2 whitespace-nowrap rounded-lg border border-white/25 px-5 py-3 text-sm font-medium text-white transition hover:bg-white/10"
              >
                How Joining Works
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function HomePage() {
  return (
    <>
      <Hero />
      <CommunityHighlights />
      <EditorialStory />
      <ChallengeAndPillarsBand />
      <InsideNovaGen />
      <MomentsSection />
      <FaqSection />
      <FinalCall />
    </>
  );
}
