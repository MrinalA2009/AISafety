import { createFileRoute, Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { Reveal } from "../../../components/Reveal";
import { Button } from "../../../components/main/Button";
import { WorkshopPhoto } from "../../../components/main/WorkshopPhoto";
import { deckForWorkshop } from "../../../data/slideDecks";
import { CLEAR_STEPS, CLEAR_NOTE } from "../../../data/clear";
import { WORKSHOP_TOPICS, sortedWorkshops, type Workshop } from "../../../data/workshops";
import { SURVEY, SESSIONS_HOSTED, TOTAL_SLIDES, DECK_COUNT } from "../../../data/impactStats";
import { seo } from "../../../lib/seo";

export const Route = createFileRoute("/_main/workshops/")({
  head: () =>
    seo({
      path: "/workshops/",
      title: "Workshop Archive - Ethos.AI",
      description:
        "Every free Can You Trust AI? workshop so far: dates, delivery format, guests, recaps, slides, and photos.",
    }),
  component: WorkshopsPage,
});

const SECTION = "mx-auto max-w-6xl px-6 py-16";
const CARD = "rounded-3xl border border-black/5 bg-white shadow-sm";

function SectionHeader({ eyebrow, title, intro }: { eyebrow: string; title: string; intro?: string }) {
  return (
    <Reveal>
      <div className="font-mono text-[11px] tracking-[0.3em] text-primary/80">{eyebrow}</div>
      <h2 className="mt-4 max-w-3xl font-display text-3xl md:text-4xl font-semibold tracking-tight text-balance">
        {title}
      </h2>
      {intro && <p className="mt-3 max-w-2xl text-sm text-muted-foreground leading-relaxed">{intro}</p>}
    </Reveal>
  );
}

function WorkshopsPage() {
  const all = sortedWorkshops();
  const featured = all.filter((w) => w.featured);
  const archive = all.filter((w) => !w.featured);
  const first = all[all.length - 1];
  const last = all[0];

  return (
    <div>
      <Hero count={all.length} from={first.dateLabel} to={last.dateLabel} />
      <FeaturedSection items={featured} />
      <ArchiveSection items={archive} />
      <ResultsSection />
      <TopicsSection />
      <ClearSection />
      <HostSection />
    </div>
  );
}

function Hero({ count, from, to }: { count: number; from: string; to: string }) {
  return (
    <section className="mx-auto max-w-4xl px-6 pt-40 pb-8 text-center">
      <Reveal>
        <div className="font-mono text-[11px] tracking-[0.3em] text-primary/80">FREE, RESEARCH-BACKED, YOUTH-LED</div>
        <h1 className="mt-5 font-display text-[clamp(2.6rem,7vw,5rem)] font-semibold tracking-tight leading-[1.03] text-balance">
          Workshop <span className="text-foreground/45">Archive</span>
        </h1>
        <p className="mx-auto mt-5 max-w-xl text-base sm:text-lg text-muted-foreground leading-relaxed text-pretty">
          Every Can You Trust AI? session so far, with the people who joined us along the way.
        </p>
        <p className="mt-3 text-sm text-muted-foreground/80">
          {count} documented workshops, {from} to {to}
        </p>
      </Reveal>
      <Reveal delay={120}>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <a
            href="#archive"
            className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium tracking-wide text-primary-foreground shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
          >
            Browse the archive <span aria-hidden="true">↓</span>
          </a>
          <Button href="/host" variant="ghost">Host a workshop</Button>
        </div>
      </Reveal>
    </section>
  );
}

function FeaturedSection({ items }: { items: Workshop[] }) {
  if (items.length === 0) return null;
  return (
    <section className={SECTION} aria-labelledby="featured">
      <div className="sr-only" id="featured">Featured workshops</div>
      <div className="grid gap-6 md:grid-cols-2">
        {items.map((w, i) => (
          <Reveal key={w.slug} delay={i * 80} className="h-full">
            <article className={`${CARD} flex h-full flex-col overflow-hidden`}>
              <WorkshopPhoto workshop={w} eager className="aspect-[4/3] w-full overflow-hidden" />
              <div className="flex flex-1 flex-col p-7 md:p-8">
                <div className="font-mono text-[11px] tracking-[0.25em] text-primary/80">FEATURED</div>
                <h2 className="mt-3 font-display text-2xl font-semibold tracking-tight leading-snug">
                  <Link to="/workshops/$slug" params={{ slug: w.slug }} className="hover:text-primary transition-colors">
                    {w.title}
                  </Link>
                </h2>
                <p className="mt-2 text-sm text-muted-foreground">
                  {w.dateLabel}, {w.location}
                </p>
                <p className="mt-1 text-xs font-medium text-primary">{w.deliveryLabel}</p>
                <p className="mt-4 text-sm text-muted-foreground leading-relaxed line-clamp-3">{w.recap}</p>
                <div className="mt-auto flex flex-wrap gap-3 pt-6">
                  <Button href={`/workshops/${w.slug}`} variant="primary">Read the recap</Button>
                  {w.verification?.[0] && (
                    <Button href={w.verification[0].url} variant="ghost" target="_blank" rel="noopener noreferrer">
                      Library listing ↗
                    </Button>
                  )}
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function ArchiveSection({ items }: { items: Workshop[] }) {
  return (
    <section id="archive" className={`${SECTION} scroll-mt-24`}>
      <SectionHeader eyebrow="ARCHIVE" title="Every other session, newest first" />
      <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {items.map((w, i) => (
          <Reveal key={w.slug} delay={i * 60} className="h-full">
            <EventCard w={w} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function EventCard({ w }: { w: Workshop }) {
  const deck = deckForWorkshop(w.slug);
  return (
    <article className={`${CARD} group flex h-full flex-col overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-md`}>
      <WorkshopPhoto workshop={w} className="aspect-[16/9] w-full overflow-hidden" />
      <div className="flex flex-1 flex-col p-6">
        {w.images.length > 0 && (
          <div className="font-mono text-[10.5px] tracking-[0.18em] text-muted-foreground/80">
            {w.dateLabel.toUpperCase()}
          </div>
        )}
        <h3 className={`${w.images.length > 0 ? "mt-2 " : ""}font-display text-lg font-semibold tracking-tight leading-snug`}>
          <Link to="/workshops/$slug" params={{ slug: w.slug }} className="hover:text-primary transition-colors">
            {w.title}
          </Link>
        </h3>
        <p className="mt-1 text-xs text-muted-foreground">{w.deliveryLabel}</p>
        {w.guest && (
          <p className="mt-1 text-xs text-primary">
            {w.guest.credit}: {w.guest.name}
          </p>
        )}
        <p className="mt-3 text-sm text-muted-foreground leading-relaxed line-clamp-3">{w.recap}</p>
        <div className="mt-auto flex flex-wrap items-center gap-3 pt-5">
          <Link
            to="/workshops/$slug"
            params={{ slug: w.slug }}
            className="text-xs font-medium text-primary hover:underline"
          >
            Read the recap →
          </Link>
          {deck && (
            <Link
              to="/slides/$deck"
              params={{ deck: deck.id }}
              className="rounded-full bg-primary/10 px-3 py-1.5 text-xs font-medium text-primary hover:bg-primary/15 transition-colors"
            >
              View slides
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}

function ResultsSection() {
  const items: { value: string; label: string }[] = [
    { value: String(SESSIONS_HOSTED), label: "Workshops documented" },
    { value: String(TOTAL_SLIDES), label: `Slides across ${DECK_COUNT} decks` },
    { value: `${SURVEY.average}/${SURVEY.outOf}`, label: "Average helpfulness" },
    { value: `${SURVEY.betterUnderstandPercent}%`, label: "Said they understood AI better" },
  ];
  return (
    <section className={SECTION}>
      <Reveal>
        <div className="rounded-3xl bg-surface-2 p-8 md:p-10">
          <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
            {items.map((s) => (
              <div key={s.label} className="text-center">
                <div className="font-display text-3xl md:text-4xl font-semibold text-primary">{s.value}</div>
                <div className="mt-1 text-xs uppercase tracking-wide text-muted-foreground">{s.label}</div>
              </div>
            ))}
          </div>
          <p className="mx-auto mt-6 max-w-2xl text-center text-xs text-muted-foreground leading-relaxed">
            Survey results come from {SURVEY.responses} closing-form responses. {SURVEY.caveat}{" "}
            <Link to="/impact" className="text-primary underline underline-offset-2">See methodology</Link>
          </p>
        </div>
      </Reveal>
    </section>
  );
}

function TopicsSection() {
  return (
    <section className={SECTION}>
      <SectionHeader
        eyebrow="TOPICS"
        title="What a session can cover"
        intro="For students, educators, families, and libraries. These are curriculum topics; the dated sessions above are the ones that have happened."
      />
      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {WORKSHOP_TOPICS.map((t, i) => (
          <Reveal key={t.title} delay={i * 40} className="h-full">
            <div className={`${CARD} h-full p-6`}>
              <h3 className="font-display text-base font-semibold tracking-tight leading-snug">{t.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{t.body}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function ClearSection(): ReactNode {
  return (
    <section id="clear" className={`${SECTION} scroll-mt-24`}>
      <SectionHeader eyebrow="THE CLEAR METHOD" title="How we ask, and how we check" />
      <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {CLEAR_STEPS.map((s, i) => (
          <Reveal key={s.letter} delay={i * 50} className="h-full">
            <li className={`${CARD} h-full list-none p-5`}>
              <div className="font-display text-3xl font-semibold text-primary" aria-hidden="true">{s.letter}</div>
              <h3 className="mt-2 font-display text-base font-semibold tracking-tight">{s.name}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{s.body}</p>
            </li>
          </Reveal>
        ))}
      </ol>
      <div className="mt-6 flex flex-wrap items-center gap-4">
        <Button href="/clear" variant="ghost">Open the printable CLEAR guide →</Button>
        <p className="text-xs text-muted-foreground">{CLEAR_NOTE}</p>
      </div>
    </section>
  );
}

function HostSection() {
  return (
    <section className={`${SECTION} pb-28`}>
      <Reveal>
        <div className="rounded-3xl bg-primary p-10 md:p-14 text-primary-foreground">
          <h2 className="max-w-2xl font-display text-3xl md:text-4xl font-semibold tracking-tight text-balance">
            Want a workshop for your school, library, or group?
          </h2>
          <p className="mt-4 max-w-xl opacity-90 leading-relaxed">
            Sessions are free and need no technical background.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              to="/host"
              className="inline-flex items-center rounded-full bg-white px-6 py-3 text-sm font-medium text-primary transition hover:-translate-y-0.5 hover:shadow-md"
            >
              Host a workshop
            </Link>
            <Link
              to="/press"
              className="inline-flex items-center rounded-full border border-white/50 px-6 py-3 text-sm font-medium transition hover:-translate-y-0.5"
            >
              Press kit
            </Link>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
