/**
 * `/` — marketing landing (front door).
 *
 * Narrative (one job per section):
 *   1. Hero — who we are + what to do next
 *   2. How it works — why half-loops fail + five jobs
 *   3. Proof — one sample outcome (Studio-familiar)
 *   4. FAQ — remaining doubt
 *
 * Product workspace starts at `/home`.
 */
import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import { ArrowRight, BookOpen, Check } from "lucide-react";
import { BRAND_TAGLINE, DEMO_CHANNEL, DEMO_CTA, TOUR_CTA } from "@/lib/brand";
import { HOME } from "@/lib/navigation";
import { DEMO_THUMBNAILS, DEMO_TITLES } from "@/lib/mock/packaging";
import { YouTubeFeedCard } from "@/components/loovi/YouTubePreview";
import { StudioMetricChips } from "@/components/loovi/StudioMetricChips";
import { LooviLogo, LooviMark } from "@/components/loovi/LooviLogo";
import { cn } from "@/lib/utils";

const DEMO_TO = { to: HOME.path, search: { from: "landing" as const } };

const JOBS = [
  { label: "Set up", hint: "Look, Shape, success bar" },
  { label: "Make video", hint: "Brief → scenes → cut" },
  { label: "Titles & thumbs", hint: "Package for the click" },
  { label: "Viewer test", hint: "Where people struggle" },
  { label: "Results", hint: "Score + next move" },
] as const;

const FAQ = [
  {
    q: "Will Loovi publish or change my channel without me?",
    a: "No. You approve every step — Look, cut, package, and what gets saved. Loovi proposes; you decide.",
  },
  {
    q: "Is this another one-click AI generator?",
    a: "No. Loovi runs the full loop: make, package, test with viewers, score Results, and remember what worked.",
  },
  {
    q: "Do I need YouTube connected to try it?",
    a: "Not for the sample project. Connect when you start from your own channel.",
  },
] as const;

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Loovi — AI that grows your YouTube" },
      { name: "description", content: BRAND_TAGLINE },
      { property: "og:title", content: "Loovi — AI that grows your YouTube" },
      { property: "og:description", content: BRAND_TAGLINE },
    ],
  }),
  component: WelcomeLanding,
});

function WelcomeLanding() {
  return (
    <div className="loovi-canvas min-h-screen text-foreground">
      <LandingNav />
      <Hero />
      <HowItWorks />
      <Proof />
      <FaqSection />
      <LandingFooter />
    </div>
  );
}

function LandingNav() {
  return (
    <header className="absolute inset-x-0 top-0 z-20">
      <div className="mx-auto flex w-full max-w-5xl items-center justify-between px-6 py-5 lg:px-10">
        <Link
          to={HOME.path}
          className="flex items-center gap-2.5"
          aria-label={`Go to ${HOME.label} — ${HOME.title}`}
          title={`Go to ${HOME.title}`}
        >
          <LooviLogo size="md" />
        </Link>
        <div className="flex items-center gap-2">
          <Link
            to="/guide"
            className="inline-flex items-center gap-1.5 rounded-md border border-border bg-surface/90 px-3 py-2 text-[13px] font-medium text-foreground backdrop-blur-sm transition-colors hover:border-border-strong hover:bg-surface-hover"
          >
            <BookOpen className="h-3.5 w-3.5 text-primary" strokeWidth={1.75} />
            {TOUR_CTA.shortLabel}
          </Link>
          <Link
            {...DEMO_TO}
            className="inline-flex items-center gap-1.5 rounded-md border border-border-strong bg-primary px-3.5 py-2 text-[13px] font-medium text-primary-foreground transition-[transform,opacity] duration-150 ease-out hover:bg-primary/90 active:scale-[0.98]"
          >
            {DEMO_CTA.shortLabel}
            <ArrowRight className="h-3.5 w-3.5" strokeWidth={2} />
          </Link>
        </div>
      </div>
    </header>
  );
}

/** 1 — Identity + primary action + one product visual */
function Hero() {
  return (
    <section className="relative isolate overflow-hidden">
      <div className="pointer-events-none absolute inset-0 -z-10 loovi-grid-bg opacity-80" aria-hidden />
      <div
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_80%_60%_at_50%_0%,oklch(0.92_0.04_195/0.7),transparent_55%)]"
        aria-hidden
      />

      <div className="mx-auto flex w-full max-w-5xl flex-col gap-12 px-6 pb-16 pt-28 lg:gap-14 lg:px-10 lg:pb-20 lg:pt-32">
        <div className="flex max-w-3xl flex-col gap-5 loovi-rise sm:gap-6">
          <div className="flex items-center gap-4 sm:gap-5">
            <LooviMark size={80} className="rounded-[20%] shadow-md" />
            <p className="font-serif text-6xl font-semibold leading-[0.95] tracking-[-0.02em] text-foreground sm:text-7xl lg:text-8xl">
              Loovi
            </p>
          </div>
          <h1 className="text-balance font-serif text-3xl font-semibold leading-[1.15] tracking-tight text-foreground sm:text-4xl lg:text-5xl lg:leading-[1.12]">
            {BRAND_TAGLINE}
          </h1>
          <p className="max-w-lg text-[15px] leading-relaxed text-muted-foreground sm:text-base">
            One loop for YouTube creators — from set-up to Results — so every upload compounds for
            your channel.
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Link
              {...DEMO_TO}
              className="inline-flex items-center gap-2 rounded-md border border-border-strong bg-primary px-5 py-3 text-[14px] font-medium text-primary-foreground transition-[transform,opacity] duration-150 ease-out hover:bg-primary/90 active:scale-[0.98]"
            >
              {DEMO_CTA.label}
              <ArrowRight className="h-4 w-4" strokeWidth={2} />
            </Link>
            <Link
              to="/guide"
              className="inline-flex items-center gap-2 rounded-md border border-border bg-surface px-5 py-3 text-[14px] font-medium text-foreground transition-colors hover:bg-surface-hover"
            >
              <BookOpen className="h-4 w-4 text-primary" strokeWidth={1.75} />
              {TOUR_CTA.label}
            </Link>
          </div>
          <p className="font-mono text-[11px] text-subtle-foreground">
            No signup · sample project · ~2–3 minutes
          </p>
        </div>

        <Reveal className="-mx-6 border-y border-border bg-surface/60 lg:-mx-10">
          <div className="mx-auto grid max-w-5xl gap-8 px-6 py-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.85fr)] lg:items-center lg:gap-12 lg:px-10 lg:py-10">
            <YouTubeFeedCard
              title={DEMO_TITLES[0]!.text}
              thumbnail={DEMO_THUMBNAILS[0]!}
              channelName={DEMO_CHANNEL}
              duration="1:12"
              viewsLabel="48K views"
              publishedLabel="2 days ago"
            />
            <div className="flex flex-col gap-3">
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-subtle-foreground">
                Glowing ocean · sample project
              </p>
              <p className="text-[15px] font-medium leading-snug text-foreground">
                Package a night shore the way viewers scan Home — then prove the blue reveal held.
              </p>
              <p className="text-[13px] leading-relaxed text-muted-foreground">
                Titles &amp; thumbs preview the YouTube card. Scenes carry the cinematic glow;
                Results score retention against the bar you set in Set up.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/** 2 — Problem → mechanism (one section) */
function HowItWorks() {
  return (
    <section id="loop" className="scroll-mt-20 border-t border-border">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-10 px-6 py-16 lg:px-10 lg:py-20">
        <Reveal className="max-w-3xl">
          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-subtle-foreground">
            How it works
          </p>
          <h2 className="mt-2 text-pretty font-serif text-2xl font-semibold tracking-tight text-foreground sm:text-3xl sm:whitespace-nowrap">
            Generators ship content. Loovi runs the whole{"\u00A0"}loop.
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">
            A strong thumbnail with a weak cut — or a great cut nobody clicks — is half a loop. Five
            jobs take you from bet to proof, then memory for the next upload.
          </p>
        </Reveal>

        <Reveal>
          <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {JOBS.map((job, i) => (
              <li
                key={job.label}
                className="loovi-landing-step flex flex-col gap-1 border-t-2 border-primary/40 pt-3"
                style={{ transitionDelay: `${i * 50}ms` }}
              >
                <span className="font-mono text-[10px] text-subtle-foreground">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="text-[14px] font-medium text-foreground">{job.label}</span>
                <span className="text-[12px] text-muted-foreground">{job.hint}</span>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}

/** 3 — One proof beat (no repeat of hero) */
function Proof() {
  return (
    <section className="border-t border-border bg-primary/[0.03]">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-8 px-6 py-16 lg:px-10 lg:py-20">
        <Reveal className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between sm:gap-8">
          <div className="max-w-md">
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-subtle-foreground">
              Sample outcome · first 48h
            </p>
            <p className="mt-2 font-serif text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
              +6.1pt
            </p>
            <p className="mt-2 text-[15px] text-muted-foreground">
              30s retention vs channel baseline on the demo science short — after packaging and a
              viewer-test pass.
            </p>
          </div>
          <ul className="flex flex-col gap-2 text-[13px] text-foreground sm:pb-1">
            {[
              "You set the bar in Set up",
              "Results score the video — not vanity AI claims",
              "Learnings feed the next project",
            ].map((line) => (
              <li key={line} className="flex items-start gap-2">
                <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" strokeWidth={2} />
                <span>{line}</span>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal>
          <StudioMetricChips
            metrics={[
              { label: "CTR", value: "7.4%", delta: "+2.2pt vs channel", tone: "up" },
              { label: "30s retention", value: "47.2%", delta: "+6.1pt vs baseline", tone: "up" },
              { label: "Impressions", value: "363k", delta: "Browse 61% · Suggest 28%", tone: "flat" },
            ]}
            caption="Same scan pattern as YouTube Analytics · Loovi colors"
          />
        </Reveal>
      </div>
    </section>
  );
}

function FaqSection() {
  return (
    <section className="border-t border-border bg-background/40">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-6 px-6 py-14 lg:px-10 lg:py-16">
        <Reveal>
          <h2 className="font-serif text-xl font-semibold tracking-tight text-foreground">FAQ</h2>
        </Reveal>
        <dl className="grid gap-6 sm:grid-cols-3">
          {FAQ.map((item) => (
            <Reveal key={item.q}>
              <div className="flex flex-col gap-1.5">
                <dt className="text-[14px] font-medium text-foreground">{item.q}</dt>
                <dd className="text-[13px] leading-relaxed text-muted-foreground">{item.a}</dd>
              </div>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  );
}

function LandingFooter() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex w-full max-w-5xl flex-wrap items-center justify-between gap-3 px-6 py-6 lg:px-10">
        <LooviLogo size="sm" wordClassName="text-sm" />
        <nav className="flex flex-wrap items-center gap-4 font-mono text-[11px] text-subtle-foreground">
          <Link to={HOME.path} className="hover:text-foreground">
            {HOME.label}
          </Link>
          <Link to="/guide" className="hover:text-foreground">
            {TOUR_CTA.shortLabel}
          </Link>
          <Link to="/intake" className="hover:text-foreground">
            New project
          </Link>
        </nav>
      </div>
    </footer>
  );
}

function Reveal({
  children,
  className,
  style,
}: {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.classList.add("is-in");
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          el.classList.add("is-in");
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className={cn("loovi-landing-reveal", className)} style={style}>
      {children}
    </div>
  );
}
