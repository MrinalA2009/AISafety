import { createFileRoute, Link } from "@tanstack/react-router";
import { Reveal } from "../../components/Reveal";
import { Button } from "../../components/main/Button";
import { ImpactStrip } from "../../components/main/ImpactStrip";
import { seo, SITE_URL } from "../../lib/seo";
import { assetUrl } from "../../lib/assetUrl";
import {
  SURVEY,
  REPORTED_AS_OF,
  IN_PERSON_SESSIONS,
  REMOTE_SESSIONS,
  REMOTE_CLASSROOM_SESSIONS,
  DOCUMENTED_COUNTRIES,
  TOTAL_SLIDES,
  DECK_COUNT,
} from "../../data/impactStats";
import { FEEDBACK } from "../../data/feedback";
import { WORKSHOPS, sortedWorkshops } from "../../data/workshops";
import { SLIDE_DECKS } from "../../data/slideDecks";
import { NEURIPS, WOLF_PAPER, WOLF_FINDING_SCOPED, RESEARCH_TO_WORKSHOP } from "../../data/research";

export const Route = createFileRoute("/_main/impact")({
  head: () =>
    seo({
      path: "/impact/",
      title: "Community Impact - Ethos.AI",
      description: `Free AI literacy workshops in Dublin, California and online: ${WORKSHOPS.length} documented sessions, ${TOTAL_SLIDES} slides, and survey results from ${FEEDBACK.responses} participants, with methodology and reporting dates.`,
      image: `${SITE_URL}/workshops/dublin-library-2.jpg`,
    }),
  component: ImpactPage,
});

function H2({ id, eyebrow, children }: { id: string; eyebrow: string; children: React.ReactNode }) {
  return (
    <div>
      <div className="text-xs uppercase tracking-[0.2em] text-primary font-medium">{eyebrow}</div>
      <h2 id={id} className="mt-3 scroll-mt-28 font-display text-2xl sm:text-3xl font-semibold tracking-tight text-balance">
        {children}
      </h2>
    </div>
  );
}

const SECTIONS = [
  ["mission", "Mission"],
  ["numbers", "Numbers and method"],
  ["local", "Dublin and the Bay Area"],
  ["india", "India"],
  ["timeline", "Timeline"],
  ["photos", "Photos"],
  ["feedback", "Feedback"],
  ["people", "Speakers"],
  ["research", "Research"],
  ["resources", "Resources"],
  ["next", "What's next"],
  ["partner", "Partner with us"],
] as const;

function ImpactPage() {
  const timeline = sortedWorkshops();
  const dublin = WORKSHOPS.find((w) => w.slug === "can-you-trust-ai-dublin-library")!;
  const school = WORKSHOPS.find((w) => w.slug === "school-ai-literacy-workshop-india")!;
  const photos = [...dublin.images, ...school.images.slice(0, 3)];
  const people = WORKSHOPS.filter((w) => w.guest);

  return (
    <div className="mx-auto max-w-5xl px-6 pt-36 pb-32">
      <Reveal>
        <div className="text-xs uppercase tracking-[0.2em] text-primary font-medium">Community Impact</div>
        <h1 className="mt-4 font-display text-4xl sm:text-5xl font-semibold tracking-tight text-balance">
          Free AI literacy for the people who use AI every day
        </h1>
        <p className="mt-5 max-w-2xl text-lg text-muted-foreground leading-relaxed">
          Ethos.AI is a youth-led AI literacy initiative founded in Dublin, California. Since July 2026 it has
          run {WORKSHOPS.length} documented workshops, free to attend, on how to check what AI tells you.
        </p>
      </Reveal>

      {/* One-minute summary */}
      <Reveal delay={80}>
        <section aria-label="Summary" className="mt-10 rounded-3xl bg-surface-2 p-6 sm:p-8">
          <h2 className="font-display text-lg font-semibold">In one minute</h2>
          <ul className="mt-3 grid gap-2 text-sm text-foreground/85 sm:grid-cols-2">
            <li>{WORKSHOPS.length} workshops documented, Jul 11 to Nov 21, 2026</li>
            <li>{IN_PERSON_SESSIONS} in person at the Dublin Library, {REMOTE_CLASSROOM_SESSIONS} classroom in India taught over Zoom, {REMOTE_SESSIONS} online</li>
            <li>{FEEDBACK.responses} closing-form responses: {SURVEY.average}/{SURVEY.outOf} helpful, {SURVEY.betterUnderstandPercent}% said they understood AI better (self-reported)</li>
            <li>{DECK_COUNT} slide decks, {TOTAL_SLIDES} slides, public</li>
            <li>Participants and countries: organizer's count, reported {REPORTED_AS_OF}</li>
            <li>Built on the founder's published research: WOLF, a NeurIPS 2025 MTI-LLM Workshop spotlight</li>
          </ul>
          <nav aria-label="On this page" className="mt-5 flex flex-wrap gap-2">
            {SECTIONS.map(([id, label]) => (
              <a key={id} href={`#${id}`} className="rounded-full border border-black/10 bg-white px-3 py-1 text-xs hover:border-primary hover:text-primary">
                {label}
              </a>
            ))}
          </nav>
        </section>
      </Reveal>

      <section className="mt-16" aria-labelledby="mission">
        <Reveal>
          <H2 id="mission" eyebrow="Mission">An AI answer can sound certain and still be wrong</H2>
          <p className="mt-4 max-w-2xl text-muted-foreground leading-relaxed">
            You do not need to know how to train a model to open an original source, notice a question that
            assumes its own conclusion, or confirm a message through a trusted channel. The workshops start with
            those everyday decisions and explain the technology along the way. The goal is not to make people trust
            AI more or less, but to know when to trust it and how to check.
          </p>
        </Reveal>
      </section>

      <section className="mt-16" aria-labelledby="numbers">
        <Reveal>
          <H2 id="numbers" eyebrow="Verified numbers">What we can document, and what we are still confirming</H2>
        </Reveal>
        <div className="mt-8">
          <ImpactStrip showSource />
        </div>
        <Reveal delay={80}>
          <div className="mt-8 rounded-2xl border border-black/5 bg-white p-6 shadow-sm text-sm leading-relaxed">
            <h3 className="font-display text-base font-semibold">Methodology</h3>
            <ul className="mt-3 list-disc space-y-1.5 pl-5 text-muted-foreground">
              <li><strong className="text-foreground">Documented</strong> numbers are counted from records on this site: the workshop archive, the slide viewer, and the survey export.</li>
              <li><strong className="text-foreground">Self-reported</strong> numbers are the organizer's own count, last reported {REPORTED_AS_OF}. They have not been matched to per-session attendance logs.</li>
              <li>All {WORKSHOPS.length} sessions held since July 2026 are listed in the archive.</li>
              <li>Countries documented in the archive: {DOCUMENTED_COUNTRIES.join(" and ")}. Online sessions had remote attendees whose countries are not individually listed.</li>
              <li>Counts are updated by hand when a session is added.</li>
            </ul>
          </div>
        </Reveal>
      </section>

      <section className="mt-16" aria-labelledby="local">
        <Reveal>
          <H2 id="local" eyebrow="Local impact">Dublin and the Bay Area</H2>
          <p className="mt-4 max-w-2xl text-muted-foreground leading-relaxed">
            On October 19, 2026 the Dublin Library, part of the Alameda County Library system, hosted
            <em> Can You Trust AI?</em> as a free, in-person community session co-led with Abbas Raza. Students and families
            asked practical questions about AI answers, misinformation, scams, and smarter prompting. The event
            has a public library listing.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Button href="/workshops/can-you-trust-ai-dublin-library" variant="primary">Read the Dublin Library case</Button>
            <Button href="https://aclibrary.bibliocommons.com/events/6ab1af5c3dd190003e739d06" variant="ghost" target="_blank" rel="noopener noreferrer">
              Alameda County Library listing ↗
            </Button>
          </div>
        </Reveal>
      </section>

      <section className="mt-16" aria-labelledby="india">
        <Reveal>
          <H2 id="india" eyebrow="International outreach">India: a school and an online session</H2>
          <p className="mt-4 max-w-2xl text-muted-foreground leading-relaxed">
            On July 25, 2026 students at Bonne Anne PS School in India, who already knew tools like ChatGPT, spent a
            class period learning how those tools answer and when to check them. The instructor taught over Zoom
            while the students sat together in the school hall, so this was a remote session for an in-person
            classroom. A separate online session ran for participants in India on July 27.
          </p>
          <div className="mt-5">
            <Button href="/workshops/school-ai-literacy-workshop-india" variant="ghost">Read the school case study</Button>
          </div>
        </Reveal>
      </section>

      <section className="mt-16" aria-labelledby="timeline">
        <Reveal>
          <H2 id="timeline" eyebrow="Timeline">Every documented session</H2>
        </Reveal>
        <ol className="mt-8 space-y-3">
          {timeline.map((w) => (
            <li key={w.slug}>
              <Link
                to="/workshops/$slug"
                params={{ slug: w.slug }}
                className="block rounded-2xl border border-black/5 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <span className="font-display text-base font-semibold">{w.title}</span>
                  <span className="text-xs text-muted-foreground">{w.dateLabel}</span>
                </div>
                <p className="mt-1 text-sm text-muted-foreground">{w.deliveryLabel}. {w.location}.</p>
                {w.guest && (
                  <p className="mt-1 text-xs text-muted-foreground">
                    {w.guest.kind === "cohost" ? "Co-host" : "Guest"}: {w.guest.name}
                  </p>
                )}
              </Link>
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-16" aria-labelledby="photos">
        <Reveal>
          <H2 id="photos" eyebrow="Photographs">From the sessions</H2>
          <p className="mt-3 text-sm text-muted-foreground">Real photographs from the Dublin Library and Bonne Anne PS School sessions. Other sessions were online and have slides rather than photos.</p>
        </Reveal>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {photos.map((img) => (
            <figure key={img.src} className="overflow-hidden rounded-2xl border border-black/5 bg-white">
              <img src={assetUrl(img.src)} alt={img.alt} width={img.width} height={img.height} loading="lazy" decoding="async" className="aspect-[4/3] w-full object-cover object-[50%_60%]" />
              <figcaption className="p-3 text-xs text-muted-foreground">{img.caption ?? img.alt}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="mt-16" aria-labelledby="feedback">
        <Reveal>
          <H2 id="feedback" eyebrow="Participant feedback">What {FEEDBACK.responses} participants told us</H2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-black/5 bg-white p-6 text-center shadow-sm">
              <div className="font-display text-4xl font-semibold text-primary">{SURVEY.average}/{SURVEY.outOf}</div>
              <div className="mt-2 text-xs uppercase tracking-wide text-muted-foreground">Average helpfulness</div>
            </div>
            <div className="rounded-2xl border border-black/5 bg-white p-6 text-center shadow-sm">
              <div className="font-display text-4xl font-semibold text-primary">{SURVEY.betterUnderstandPercent}%</div>
              <div className="mt-2 text-xs uppercase tracking-wide text-muted-foreground">Said they better understand how AI works</div>
            </div>
          </div>
          <div className="mt-6 rounded-2xl bg-surface-2 p-6 text-sm leading-relaxed text-muted-foreground">
            <h3 className="font-display text-base font-semibold text-foreground">How to read these results</h3>
            <p className="mt-2">{SURVEY.caveat}</p>
            <p className="mt-2">
              Source: our Can You Trust AI? closing form, {FEEDBACK.responses} responses between July 11 and November 21, 2026,
              across the whole series. It is voluntary, so people who stayed to the end and answered may differ from those who did not.
              There was no comparison group and no test of knowledge before and after.
            </p>
          </div>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {FEEDBACK.quotes.map((q) => (
              <li key={q}><blockquote className="rounded-2xl border border-black/5 bg-white p-4 text-sm italic text-foreground/80">"{q}"<footer className="mt-1 text-xs not-italic text-muted-foreground">Anonymous participant</footer></blockquote></li>
            ))}
          </ul>
        </Reveal>
      </section>

      <section className="mt-16" aria-labelledby="people">
        <Reveal>
          <H2 id="people" eyebrow="People">Guest speakers and co-hosts</H2>
        </Reveal>
        <ul className="mt-6 grid gap-4 sm:grid-cols-3">
          {people.map((w) => (
            <li key={w.slug} className="rounded-2xl border border-black/5 bg-white p-5 shadow-sm">
              <div className="font-display font-semibold">{w.guest!.name}</div>
              <div className="mt-1 text-sm text-muted-foreground">{w.guest!.credit}</div>
              <Link to="/workshops/$slug" params={{ slug: w.slug }} className="mt-3 inline-block text-xs text-primary underline underline-offset-2">{w.title}, {w.dateLabel}</Link>
            </li>
          ))}
        </ul>
        <p className="mt-3 text-xs text-muted-foreground">Mrinal Agarwal, founder, organizes and teaches every session. See <Link to="/about" className="underline">About</Link>.</p>
      </section>

      <section className="mt-16" aria-labelledby="research">
        <Reveal>
          <H2 id="research" eyebrow="Research behind the workshops">WOLF, in plain language</H2>
          <p className="mt-4 max-w-2xl text-muted-foreground leading-relaxed">
            The founder's research paper, <em>{WOLF_PAPER.title}</em>, was a spotlight at the {NEURIPS.venue}. {NEURIPS.note}
          </p>
          <p className="mt-3 max-w-2xl text-sm text-muted-foreground leading-relaxed">{WOLF_FINDING_SCOPED}</p>
          <ul className="mt-5 space-y-3">
            {RESEARCH_TO_WORKSHOP.map((r) => (
              <li key={r.activity} className="rounded-2xl border border-black/5 bg-white p-4 text-sm">
                <span className="text-muted-foreground">Finding: </span>{r.finding}<br />
                <span className="text-muted-foreground">In the workshop: </span>{r.activity}
              </li>
            ))}
          </ul>
          <div className="mt-5 flex flex-wrap gap-3">
            <Button href={WOLF_PAPER.arxiv} variant="ghost" target="_blank" rel="noopener noreferrer">Paper on arXiv ↗</Button>
            <Button href={NEURIPS.workshopProgram} variant="ghost" target="_blank" rel="noopener noreferrer">NeurIPS workshop program ↗</Button>
            <Button href="/research" variant="ghost">All research</Button>
          </div>
        </Reveal>
      </section>

      <section className="mt-16" aria-labelledby="resources">
        <Reveal>
          <H2 id="resources" eyebrow="Educational resources">Free, public teaching materials</H2>
          <p className="mt-3 text-sm text-muted-foreground">{DECK_COUNT} decks, {TOTAL_SLIDES} slides, plus a one-page CLEAR guide for checking AI answers.</p>
        </Reveal>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2">
          {SLIDE_DECKS.map((d) => (
            <li key={d.id}>
              <Link to="/slides/$deck" params={{ deck: d.id }} className="block h-full rounded-2xl border border-black/5 bg-white p-4 shadow-sm hover:shadow-md">
                <div className="font-display text-sm font-semibold">{d.title}</div>
                <div className="mt-1 text-xs text-muted-foreground">{d.pages} slides</div>
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-5"><Button href="/clear" variant="primary">Open the CLEAR guide</Button></div>
      </section>

      <section className="mt-16" aria-labelledby="next">
        <Reveal>
          <H2 id="next" eyebrow="Looking ahead">What's next</H2>
          <ul className="mt-4 list-disc space-y-1.5 pl-5 text-sm text-muted-foreground">
            <li>More free sessions at schools, libraries, and community groups, in person and online</li>
            <li>Public AI literacy tools alongside the slide decks</li>
            <li>Continued safety research, including interpretability and safeguards</li>
          </ul>
        </Reveal>
      </section>

      <section className="mt-16" aria-labelledby="partner">
        <Reveal>
          <div className="rounded-3xl bg-primary p-8 text-primary-foreground sm:p-10">
            <h2 id="partner" className="font-display text-2xl sm:text-3xl font-semibold tracking-tight">Partner with us</h2>
            <p className="mt-3 max-w-xl opacity-90 leading-relaxed">
              Schools, libraries, community groups, and local organizations can host a free session. Journalists and
              officials can find figures and photos in the press kit.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link to="/host" className="rounded-full bg-white px-6 py-3 text-sm font-medium text-primary">Host a workshop</Link>
              <Link to="/press" className="rounded-full border border-white/50 px-6 py-3 text-sm font-medium">Press kit</Link>
            </div>
          </div>
        </Reveal>
        <p className="mt-4 text-xs text-muted-foreground">Ethos.AI is a student-led initiative. It is not affiliated with Alameda County Library or any school beyond hosting individual sessions.</p>
      </section>
    </div>
  );
}
