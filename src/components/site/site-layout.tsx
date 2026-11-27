import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";

import { HERO_IMAGE, LOGO, NAV, SITE } from "@/content/nova-gen";
import { cn } from "@/lib/utils";

function BuilderCursor() {
  const cursorRef = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);
  const [active, setActive] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const finePointer = window.matchMedia("(pointer: fine)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!finePointer.matches || reducedMotion.matches) return;

    let isVisible = false;
    let isActive = false;

    const handleMove = (e: MouseEvent) => {
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      }
      if (!isVisible) {
        isVisible = true;
        setVisible(true);
      }
      const target = e.target as HTMLElement | null;
      const interactive = Boolean(target?.closest("a, button, [role='button'], summary"));
      if (interactive !== isActive) {
        isActive = interactive;
        setActive(interactive);
      }
    };

    const handleLeave = () => {
      if (isVisible) {
        isVisible = false;
        setVisible(false);
      }
    };

    window.addEventListener("mousemove", handleMove, { passive: true });
    document.addEventListener("mouseleave", handleLeave);

    return () => {
      window.removeEventListener("mousemove", handleMove);
      document.removeEventListener("mouseleave", handleLeave);
    };
  }, []);

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      className={cn(
        "pointer-events-none fixed top-0 left-0 z-[100] hidden transition-opacity duration-150 lg:block",
        visible ? "opacity-100" : "opacity-0",
      )}
      style={{
        transform: "translate3d(-100px, -100px, 0)",
        transition: "transform 90ms cubic-bezier(0.16, 1, 0.3, 1), opacity 150ms ease",
      }}
    >
      <div
        className={cn(
          "-translate-x-1/2 -translate-y-1/2 rounded-full border transition-transform duration-150",
          active
            ? "h-7 w-7 scale-110 border-primary bg-transparent"
            : "h-4 w-4 scale-100 border-[#082917]/40 bg-transparent",
        )}
      />
    </div>
  );
}

export function Wordmark({ className }: { className?: string }) {
  return (
    <Link
      to="/"
      className={cn("inline-flex shrink-0 items-center gap-2.5 whitespace-nowrap", className)}
      aria-label="Nova Gen home"
    >
      <img
        src={LOGO}
        alt="Nova Gen logo"
        width={36}
        height={36}
        referrerPolicy="no-referrer"
        className="h-9 w-9 shrink-0 rounded-lg border border-line object-cover"
      />
      <span className="font-display text-base font-bold tracking-tight text-foreground uppercase">
        NOVA GEN
      </span>
    </Link>
  );
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-line bg-white/85 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-5">
          <Wordmark />

          <nav className="hidden items-center gap-6 lg:flex" aria-label="Main">
            {NAV.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="shrink-0 whitespace-nowrap text-sm font-medium text-dim underline-offset-4 transition-colors hover:text-foreground hover:underline [&.active]:text-foreground [&.active]:underline [&.active]:decoration-primary [&.active]:decoration-2"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-3">
            <Link
              to="/join"
              className="hidden shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition hover:brightness-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:inline-flex"
            >
              Join Community
              <ArrowUpRight className="h-4 w-4" />
            </Link>
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-expanded={open}
              aria-label="Open menu"
              className="inline-flex h-11 w-11 items-center justify-center text-foreground transition-colors hover:text-[#098A36] lg:hidden"
            >
              <Menu className="h-6 w-6" />
            </button>
          </div>
        </div>
      </header>

      {open ? (
        <div
          className="fixed inset-0 z-50 lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          <div
            aria-hidden="true"
            className="fixed inset-0 bg-black/45 backdrop-blur-xs"
            onClick={() => setOpen(false)}
          />
          <aside className="fixed inset-y-0 right-0 flex h-dvh w-72 max-w-[82vw] flex-col justify-between border-l border-line bg-white px-6 py-6 shadow-xl">
            <div className="flex items-center justify-end">
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                className="inline-flex h-11 w-11 items-center justify-center text-foreground transition-colors hover:text-[#098A36]"
              >
                <X className="h-6 w-6" />
              </button>
            </div>

            <nav
              className="flex flex-1 flex-col items-center justify-center gap-7 text-center"
              aria-label="Mobile"
            >
              {NAV.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setOpen(false)}
                  className="text-lg font-medium text-foreground transition-colors hover:text-[#098A36] [&.active]:font-semibold [&.active]:text-[#098A36]"
                >
                  {item.label}
                </Link>
              ))}
              <Link
                to="/join"
                onClick={() => setOpen(false)}
                className="mt-2 inline-flex w-fit items-center gap-2 whitespace-nowrap rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition hover:brightness-95"
              >
                Join Community
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </nav>

            <div className="text-center text-xs text-dim">
              {SITE.name} | {SITE.xHandle}
            </div>
          </aside>
        </div>
      ) : null}
    </>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-surface">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Wordmark />
          <p className="mt-4 font-display text-lg font-medium text-foreground">{SITE.tagline}</p>
          <p className="mt-2 max-w-sm text-sm leading-relaxed text-dim">{SITE.claim}</p>
        </div>

        <div>
          <p className="eyebrow">Navigation</p>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li>
              <Link to="/about" className="text-dim transition-colors hover:text-foreground">
                About Us
              </Link>
            </li>
            <li>
              <Link to="/community" className="text-dim transition-colors hover:text-foreground">
                Our Community
              </Link>
            </li>
            <li>
              <Link
                to="/initiatives/bi-weekly-challenge"
                className="text-dim transition-colors hover:text-foreground"
              >
                Bi-Weekly Challenge
              </Link>
            </li>
            <li>
              <Link to="/events" className="text-dim transition-colors hover:text-foreground">
                Events & Sessions
              </Link>
            </li>
            <li>
              <Link to="/partnerships" className="text-dim transition-colors hover:text-foreground">
                Partnerships
              </Link>
            </li>
            <li>
              <Link to="/join" className="text-dim transition-colors hover:text-foreground">
                Join the Community
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <p className="eyebrow">Social & Legal</p>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li>
              <a
                href={SITE.xUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-dim transition-colors hover:text-foreground"
              >
                X: {SITE.xHandle}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </li>
            <li>
              <a
                href={SITE.tallyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-dim transition-colors hover:text-foreground"
              >
                Community Membership Form
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </li>
            <li>
              <Link to="/privacy" className="text-dim transition-colors hover:text-foreground">
                Privacy Policy
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-line bg-background">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-5 text-xs text-dim sm:flex-row sm:items-center sm:justify-between">
          <span>
            © {SITE.year} {SITE.name}. All rights reserved.
          </span>
          <div className="flex items-center gap-4">
            <Link to="/privacy" className="transition-colors hover:text-foreground">
              Privacy Policy
            </Link>
            <span aria-hidden="true">|</span>
            <span>African Tech Community</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

export function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <BuilderCursor />
      <SiteHeader />
      <main className="flex-1">{children}</main>
      <SiteFooter />
    </div>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
  className,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
  className?: string;
}) {
  return (
    <div className={cn("max-w-2xl", className)}>
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="editorial-display mt-3 text-2xl text-foreground sm:text-4xl">{title}</h2>
      {intro ? <p className="mt-4 text-base leading-relaxed text-dim">{intro}</p> : null}
    </div>
  );
}

export function PageHero({
  eyebrow,
  title,
  body,
  children,
}: {
  eyebrow: string;
  title: string;
  body: string;
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden border-b border-line bg-forest">
      <img
        src={HERO_IMAGE}
        alt="Nova Gen community members together at a tech event"
        referrerPolicy="no-referrer"
        className="absolute inset-0 h-full w-full object-cover object-[center_22%]"
        loading="eager"
        decoding="async"
        fetchPriority="high"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#05140B]/95 via-[#05140B]/75 to-[#05140B]/50"
      />
      <div className="relative z-10 mx-auto max-w-6xl px-5 py-20 sm:py-24">
        <p className="text-xs font-semibold tracking-[0.14em] text-primary uppercase">{eyebrow}</p>
        <h1 className="editorial-display mt-4 max-w-3xl text-3xl text-white sm:text-4xl lg:text-[2.85rem]">
          {title}
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg">{body}</p>
        {children ? <div className="mt-8 flex flex-wrap items-center gap-3">{children}</div> : null}
      </div>
    </section>
  );
}
