import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Reveal } from "../../components/Reveal";
import { Button } from "../../components/main/Button";
import { CLEAR_STEPS, CLEAR_NOTE } from "../../data/clear";
import { CLEAR_EXAMPLES, WHY_VERIFY, AUDIENCE_TIPS } from "../../data/clearExamples";
import { assetUrl } from "../../lib/assetUrl";
import { seo, SITE_URL } from "../../lib/seo";

export const Route = createFileRoute("/_main/clear")({
  head: () =>
    seo({
      path: "/clear/",
      title: "The CLEAR method: a one-page guide to checking AI answers - Ethos.AI",
      description:
        "A free, printable guide for schools, libraries, and families: five habits for asking AI better questions and checking what comes back, with real-world examples.",
    }),
  component: ClearPage,
});

function ClearPage() {
  const [mounted, setMounted] = useState(false);
  const [active, setActive] = useState(CLEAR_EXAMPLES[0].id);
  useEffect(() => setMounted(true), []);

  return (
    <div className="mx-auto max-w-4xl px-6 pt-36 pb-32 print-page">
      <div className="no-print">
        <Reveal>
          <div className="text-xs uppercase tracking-[0.2em] text-primary font-medium">The CLEAR Method</div>
          <h1 className="mt-4 font-display text-4xl sm:text-5xl font-semibold tracking-tight text-balance">
            Five habits for asking better questions and checking what comes back
          </h1>
          <p className="mt-5 max-w-2xl text-muted-foreground leading-relaxed">
            Free for schools, libraries, and families. Print the one-page guide below, or try the examples to see
            what each habit looks like with a real question.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => window.print()}
              className="rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground shadow-sm hover:shadow-md"
            >
              Print the one-page guide
            </button>
            <a href={assetUrl("/downloads/clear-guide.pdf")} download className="rounded-full border border-black/10 bg-white px-6 py-3 text-sm font-medium">
              Download the PDF
            </a>
            <Button href="/workshops" variant="ghost">See the workshops</Button>
          </div>
        </Reveal>
      </div>

      {/* The one-page guide: this is the only part that prints */}
      <section id="one-page" aria-labelledby="guide-title" className="mt-10 rounded-3xl border border-black/10 bg-white p-6 sm:p-10 shadow-sm print:border-0 print:shadow-none print:p-0">
        <div className="text-xs uppercase tracking-[0.2em] text-primary font-medium">Ethos.AI, Can You Trust AI?</div>
        <h2 id="guide-title" className="mt-2 font-display text-2xl sm:text-3xl font-semibold tracking-tight">
          CLEAR: a guide to asking and checking AI answers
        </h2>
        <ol className="mt-6 space-y-4">
          {CLEAR_STEPS.map((s) => (
            <li key={s.letter} className="flex gap-4">
              <span className="font-display text-3xl font-semibold leading-none text-primary w-8 shrink-0" aria-hidden="true">{s.letter}</span>
              <div>
                <h3 className="font-display text-base font-semibold">{s.name}</h3>
                <p className="mt-0.5 text-sm text-muted-foreground leading-relaxed">{s.body}</p>
              </div>
            </li>
          ))}
        </ol>
        <div className="mt-6 rounded-2xl bg-surface-2 p-4 text-sm leading-relaxed">
          <strong>Why check yourself?</strong> {WHY_VERIFY[0]} {WHY_VERIFY[3]}
        </div>
        <div className="mt-4 rounded-2xl border border-black/10 p-4 text-sm leading-relaxed">
          <strong>PAUSE for pressure and scams:</strong> Pause. Analyze the sender and link. Use another channel you look up yourself. Share nothing sensitive. Escalate and report to a trusted adult, bank, or school.
        </div>
        <p className="mt-4 text-xs text-muted-foreground">{CLEAR_NOTE} Free to copy and share for education. More: {SITE_URL}/clear/</p>
      </section>

      <div className="no-print">
        <section className="mt-16" aria-labelledby="examples">
          <Reveal>
            <h2 id="examples" className="font-display text-2xl sm:text-3xl font-semibold tracking-tight">Try it on real questions</h2>
            <p className="mt-3 max-w-2xl text-sm text-muted-foreground">Pick a situation to compare a quick question with a CLEAR question, and see what you would still check yourself.</p>
          </Reveal>
          <div role="tablist" aria-label="Examples" className="mt-6 flex flex-wrap gap-2">
            {CLEAR_EXAMPLES.map((e) => (
              <button
                key={e.id}
                role="tab"
                id={`tab-${e.id}`}
                aria-selected={active === e.id}
                aria-controls={`panel-${e.id}`}
                type="button"
                onClick={() => setActive(e.id)}
                className={`rounded-full border px-4 py-2 text-sm ${active === e.id ? "border-primary bg-primary text-primary-foreground" : "border-black/10 bg-white"}`}
              >
                {e.title}
              </button>
            ))}
          </div>
          {CLEAR_EXAMPLES.map((e) => (
            <div
              key={e.id}
              role="tabpanel"
              id={`panel-${e.id}`}
              aria-labelledby={`tab-${e.id}`}
              hidden={mounted && active !== e.id}
              className="mt-6 space-y-4"
            >
              <h3 className="font-display text-xl font-semibold sr-only">{e.title}</h3>
              <p className="text-sm text-muted-foreground">{e.situation}</p>
              <div className="grid gap-4 md:grid-cols-2">
                <div className="rounded-2xl border border-black/5 bg-white p-5">
                  <div className="text-xs uppercase tracking-wide text-muted-foreground">A quick question</div>
                  <p className="mt-2 text-sm">{e.weakPrompt}</p>
                </div>
                <div className="rounded-2xl border border-primary/30 bg-white p-5">
                  <div className="text-xs uppercase tracking-wide text-primary">A CLEAR question</div>
                  <p className="mt-2 text-sm leading-relaxed">{e.clearPrompt}</p>
                </div>
              </div>
              <details className="rounded-2xl bg-surface-2 p-5">
                <summary className="cursor-pointer text-sm font-medium">What you still check yourself</summary>
                <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-muted-foreground">
                  {e.checks.map((c) => <li key={c}>{c}</li>)}
                </ul>
                <p className="mt-3 text-sm">{e.whyCheck}</p>
              </details>
            </div>
          ))}
        </section>

        <section className="mt-16" aria-labelledby="why">
          <h2 id="why" className="font-display text-2xl sm:text-3xl font-semibold tracking-tight">Why independent checking is still needed</h2>
          <p className="mt-3 max-w-2xl text-sm text-muted-foreground">A better question gives you a better starting point. It does not make the answer true.</p>
          <ul className="mt-5 list-disc space-y-2 pl-5 text-sm text-muted-foreground">
            {WHY_VERIFY.map((w) => <li key={w}>{w}</li>)}
          </ul>
        </section>

        <section className="mt-16" aria-labelledby="who">
          <h2 id="who" className="font-display text-2xl sm:text-3xl font-semibold tracking-tight">For schools, libraries, and families</h2>
          <ul className="mt-5 grid gap-4 sm:grid-cols-3">
            {AUDIENCE_TIPS.map((t) => (
              <li key={t.who} className="rounded-2xl border border-black/5 bg-white p-5 shadow-sm">
                <h3 className="font-display text-base font-semibold">{t.who}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{t.tip}</p>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm">Want this taught live? <Link to="/host" className="text-primary underline underline-offset-2">Host a free workshop</Link>.</p>
        </section>
      </div>
    </div>
  );
}
