import { createFileRoute, Link } from "@tanstack/react-router";
import { Reveal } from "../../components/Reveal";
import { Button } from "../../components/main/Button";
import { ImpactStrip } from "../../components/main/ImpactStrip";
import { WorkshopPhoto } from "../../components/main/WorkshopPhoto";
import { sortedWorkshops, WORKSHOP_TOPICS } from "../../data/workshops";
import { CLEAR_STEPS } from "../../data/clear";
import { seo, SITE_URL } from "../../lib/seo";
import { ONE_LINER } from "../../data/press";
import { SURVEY, TOTAL_SLIDES, DECK_COUNT } from "../../data/impactStats";
import { WORKSHOPS } from "../../data/workshops";
import { assetUrl } from "../../lib/assetUrl";

export const Route = createFileRoute("/_main/")({
  head: () =>
    seo({
      path: "/",
      title: "Can You Trust AI? - Ethos.AI, free AI literacy workshops",
      description:
        "Ethos.AI is a youth-led AI literacy initiative founded in Dublin, California. Free, research-backed workshops on checking AI answers, spotting scams, and using AI responsibly.",
      jsonLd: {
        "@context": "https://schema.org",
        "@type": "Organization",
        name: "Ethos.AI",
        url: SITE_URL + "/",
        description: ONE_LINER,
        foundingLocation: { "@type": "Place", name: "Dublin, California" },
        founder: { "@type": "Person", name: "Mrinal Agarwal" },
      },
    }),
  component: Home,
});

function Home() {
  return (
    <div>
      <Hero />
      <Impact />
      <Mission />
      <InTheCommunity />
      <SurveyAndSlides />
      <Clear />
      <WorkshopTopics />
      <RecentWorkshops />
      <HostCta />
      <ResearchTeaser />
      <AboutTeaser />
    </div>
  );
}

function Hero() {
  return (
    <section className="mx-auto max-w-5xl px-6 pt-40 pb-16 text-center">
      <Reveal>
        <div className="text-xs uppercase tracking-[0.3em] text-primary font-medium">
          A youth-led AI literacy initiative, founded in Dublin, California
        </div>
        <h1 className="mt-4 font-display text-[clamp(3rem,8vw,5.5rem)] font-semibold tracking-tight leading-[1.02] text-balance">
          Can You Trust <span className="text-primary">AI?</span>
        </h1>
      </Reveal>
      <Reveal delay={120}>
        <p className="mt-6 max-w-2xl mx-auto text-lg text-muted-foreground leading-relaxed">
          Free, research-backed workshops that help students, families, educators, and professionals check AI
          answers, spot scams, and use AI responsibly.
        </p>
      </Reveal>
      <Reveal delay={200}>
        <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
          <Button href="/impact" variant="primary">Community Impact</Button>
          <Button href="/host" variant="primary">Host a workshop</Button>
          <Button href="/workshops" variant="ghost">Explore the workshops</Button>
        </div>
      </Reveal>
      <Reveal delay={280}>
        <div className="mt-6">
          <Link to="/wolf" className="text-sm text-muted-foreground hover:text-primary transition-colors">
            Explore WOLF Research →
          </Link>
        </div>
      </Reveal>
    </section>
  );
}

function Mission() {
  return (
    <section className="mx-auto max-w-5xl px-6 pb-24">
      <Reveal>
        <div className="rounded-3xl bg-surface-2 p-8 sm:p-12">
          <div className="text-xs uppercase tracking-[0.2em] text-primary font-medium">Our Mission</div>
          <h2 className="mt-4 font-display text-3xl sm:text-4xl font-semibold tracking-tight leading-tight max-w-3xl text-balance">
            An AI answer can sound certain and still be wrong. We teach people how to tell.
          </h2>
          <p className="mt-5 max-w-2xl text-muted-foreground leading-relaxed">
            You don't need to know how to train a model to look up an original source, notice
            that a question assumes its own conclusion, or confirm a message through a trusted
            channel. Our workshops start with those everyday decisions and explain the technology
            behind them along the way, so more people can use AI without giving up their own judgment.
          </p>
        </div>
      </Reveal>
    </section>
  );
}

function Impact() {
  return (
    <section className="mx-auto max-w-5xl px-6 pb-20">
      <Reveal>
        <div className="text-xs uppercase tracking-[0.2em] text-primary font-medium">Impact</div>
        <h2 className="mt-4 font-display text-3xl sm:text-4xl font-semibold tracking-tight">
          Community reached so far
        </h2>
      </Reveal>
      <div className="mt-10">
        <ImpactStrip />
      </div>
      <div className="mt-6">
        <Button href="/impact" variant="ghost">See the evidence and methodology →</Button>
      </div>
    </section>
  );
}

function WorkshopTopics() {
  return (
    <section className="mx-auto max-w-5xl px-6 pb-24">
      <Reveal>
        <div className="text-xs uppercase tracking-[0.2em] text-primary font-medium">What We Teach</div>
        <h2 className="mt-4 font-display text-3xl sm:text-4xl font-semibold tracking-tight">
          What the workshops cover
        </h2>
      </Reveal>
      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {WORKSHOP_TOPICS.map((t, i) => (
          <Reveal key={t.title} delay={i * 60}>
            <div className="h-full rounded-2xl border border-black/5 bg-white p-6 shadow-sm">
              <h3 className="font-display text-base font-semibold tracking-tight leading-snug">{t.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{t.body}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function InTheCommunity() {
  const dublin = WORKSHOPS.find((w) => w.slug === "can-you-trust-ai-dublin-library")!;
  const school = WORKSHOPS.find((w) => w.slug === "school-ai-literacy-workshop-india")!;
  const cards = [
    { w: dublin, tag: "In person, Dublin, California", blurb: "A free community session at the Dublin Library, part of the Alameda County Library system, where students and families asked about AI answers, scams, and misinformation." },
    { w: school, tag: "Classroom in India, taught over Zoom", blurb: "Students who already used ChatGPT spent a class period learning how it answers and when to check it. The instructor taught remotely while the class sat together in the school hall." },
  ];
  return (
    <section className="mx-auto max-w-5xl px-6 pb-24">
      <Reveal>
        <div className="text-xs uppercase tracking-[0.2em] text-primary font-medium">In the community</div>
        <h2 className="mt-4 font-display text-3xl sm:text-4xl font-semibold tracking-tight">Two sessions in front of a live audience</h2>
      </Reveal>
      <div className="mt-10 grid gap-5 md:grid-cols-2">
        {cards.map(({ w, tag, blurb }, i) => (
          <Reveal key={w.slug} delay={i * 80}>
            <Link to="/workshops/$slug" params={{ slug: w.slug }} className="group block h-full overflow-hidden rounded-2xl border border-black/5 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md">
              <img src={assetUrl(w.images[0].src)} alt={w.images[0].alt} width={w.images[0].width} height={w.images[0].height} loading="lazy" decoding="async" className="aspect-[16/10] w-full object-cover object-[50%_60%]" />
              <div className="p-5">
                <div className="text-xs text-muted-foreground">{w.dateLabel}, {tag}</div>
                <h3 className="mt-2 font-display text-lg font-semibold tracking-tight group-hover:text-primary transition-colors">{w.location.split(",")[0]}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{blurb}</p>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function SurveyAndSlides() {
  return (
    <section className="mx-auto max-w-5xl px-6 pb-24">
      <div className="grid gap-5 md:grid-cols-2">
        <Reveal>
          <div className="h-full rounded-3xl border border-black/5 bg-white p-8 shadow-sm">
            <div className="text-xs uppercase tracking-[0.2em] text-primary font-medium">Participant survey</div>
            <div className="mt-4 flex flex-wrap gap-8">
              <div>
                <div className="font-display text-4xl font-semibold text-primary">{SURVEY.average}/{SURVEY.outOf}</div>
                <div className="text-xs text-muted-foreground">average helpfulness</div>
              </div>
              <div>
                <div className="font-display text-4xl font-semibold text-primary">{SURVEY.betterUnderstandPercent}%</div>
                <div className="text-xs text-muted-foreground">said they understood AI better</div>
              </div>
            </div>
            <p className="mt-4 text-sm text-muted-foreground leading-relaxed">
              Based on {SURVEY.responses} closing-form responses. {SURVEY.caveat}
            </p>
          </div>
        </Reveal>
        <Reveal delay={80}>
          <div className="h-full rounded-3xl bg-surface-2 p-8">
            <div className="text-xs uppercase tracking-[0.2em] text-primary font-medium">Free teaching materials</div>
            <div className="mt-4 font-display text-4xl font-semibold text-primary">{TOTAL_SLIDES} slides</div>
            <div className="text-xs text-muted-foreground">across {DECK_COUNT} public decks</div>
            <p className="mt-4 text-sm text-muted-foreground leading-relaxed">
              Every workshop deck is open to read, plus a one-page CLEAR guide that schools, libraries, and families can print.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Button href="/slides" variant="primary">Browse the slides</Button>
              <Button href="/clear" variant="ghost">CLEAR guide</Button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Clear() {
  return (
    <section className="mx-auto max-w-5xl px-6 pb-24">
      <Reveal>
        <div className="text-xs uppercase tracking-[0.2em] text-primary font-medium">The CLEAR Method</div>
        <h2 className="mt-4 font-display text-3xl sm:text-4xl font-semibold tracking-tight max-w-2xl text-balance">
          Five habits for asking better questions and checking what comes back
        </h2>
      </Reveal>
      <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {CLEAR_STEPS.map((s, i) => (
          <Reveal key={s.letter} delay={i * 60}>
            <li className="h-full list-none rounded-2xl border border-black/5 bg-white p-5 shadow-sm">
              <div className="font-display text-3xl font-semibold text-primary" aria-hidden="true">{s.letter}</div>
              <h3 className="mt-2 font-display text-base font-semibold tracking-tight">{s.name}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{s.body}</p>
            </li>
          </Reveal>
        ))}
      </ol>
      <div className="mt-6">
        <Button href="/clear" variant="ghost">Open the printable CLEAR guide →</Button>
      </div>
    </section>
  );
}

function RecentWorkshops() {
  const recent = sortedWorkshops().slice(0, 3);
  return (
    <section className="mx-auto max-w-5xl px-6 pb-24">
      <Reveal>
        <div className="flex items-end justify-between gap-4 flex-wrap">
          <div>
            <div className="text-xs uppercase tracking-[0.2em] text-primary font-medium">Workshop Archive</div>
            <h2 className="mt-4 font-display text-3xl sm:text-4xl font-semibold tracking-tight">
              Recent workshops
            </h2>
          </div>
          <Button href="/workshops" variant="ghost">See every workshop</Button>
        </div>
      </Reveal>
      <div className="mt-10 grid gap-5 md:grid-cols-3">
        {recent.map((w, i) => (
          <Reveal key={w.slug} delay={i * 80}>
            <Link
              to="/workshops/$slug"
              params={{ slug: w.slug }}
              className="group block h-full overflow-hidden rounded-2xl border border-black/5 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md"
            >
              <WorkshopPhoto workshop={w} className="aspect-[4/3] w-full overflow-hidden" />
              <div className="p-5">
                <div className="text-xs text-muted-foreground">{w.dateLabel}, {w.format}</div>
                <h3 className="mt-2 font-display text-lg font-semibold tracking-tight leading-snug group-hover:text-primary transition-colors">
                  {w.title}
                </h3>
                {w.guest && (
                  <p className="mt-2 text-xs text-muted-foreground">With {w.guest.name}</p>
                )}
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function HostCta() {
  return (
    <section className="mx-auto max-w-5xl px-6 pb-24">
      <Reveal>
        <div className="rounded-3xl bg-primary p-8 sm:p-12 text-primary-foreground">
          <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight max-w-2xl text-balance">
            Bring a workshop to your school, library, or community group
          </h2>
          <p className="mt-4 max-w-xl opacity-90 leading-relaxed">
            Sessions are free, interactive, and need no technical background. Tell us about your
            audience and we'll tailor the topics.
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

function ResearchTeaser() {
  return (
    <section className="mx-auto max-w-5xl px-6 pb-24">
      <Reveal>
        <div className="text-xs uppercase tracking-[0.2em] text-primary font-medium">Research</div>
        <h2 className="mt-4 font-display text-3xl sm:text-4xl font-semibold tracking-tight">
          Research behind the workshops
        </h2>
      </Reveal>
      <Reveal delay={80}>
        <div className="mt-8 rounded-3xl border border-black/5 bg-white p-8 sm:p-10 shadow-sm">
          <div className="text-xs uppercase tracking-[0.2em] text-primary font-medium">Featured Research</div>
          <h3 className="mt-3 font-display text-2xl sm:text-3xl font-semibold tracking-tight">WOLF</h3>
          <p className="mt-4 max-w-xl text-muted-foreground leading-relaxed">
            A study of deception and detection among AI agents in simulated Werewolf games: eight agents,
            one hundred runs, seven thousand statements measured. A spotlight at the NeurIPS 2025 MTI-LLM Workshop.
            It informs the examples used in the workshops; its results describe that game setup, not AI in general.
          </p>
          <div className="mt-6">
            <Button href="/wolf" variant="primary">Explore WOLF Research</Button>
            <span className="ml-3"><Button href="/research" variant="ghost">All research</Button></span>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

function AboutTeaser() {
  return (
    <section className="mx-auto max-w-5xl px-6 pb-32">
      <Reveal>
        <div className="rounded-3xl bg-surface-2 p-8 sm:p-12 flex flex-col sm:flex-row items-start sm:items-center gap-8">
          <div className="flex-1">
            <div className="text-xs uppercase tracking-[0.2em] text-primary font-medium">About</div>
            <h2 className="mt-4 font-display text-2xl sm:text-3xl font-semibold tracking-tight">
              Founded and led by Mrinal Agarwal
            </h2>
            <p className="mt-4 max-w-xl text-muted-foreground leading-relaxed">
              Mrinal is a senior at Emerald High School in Dublin, California, and an AI safety
              researcher. After studying deception in language models, he started this free
              workshop series so everyone can learn to check what AI tells them.
            </p>
            <div className="mt-6">
              <Button href="/about" variant="ghost">Read the Full Bio →</Button>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
