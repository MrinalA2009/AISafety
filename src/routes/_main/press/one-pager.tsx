import { createFileRoute } from "@tanstack/react-router";
import { seo, SITE_URL } from "../../../lib/seo";
import { ALL_STATS, SURVEY, REPORTED_AS_OF } from "../../../data/impactStats";
import { ONE_LINER, FOUNDER_BIO, OFFERINGS, CONTACT_EMAIL } from "../../../data/press";
import { NEURIPS, WOLF_PAPER } from "../../../data/research";

export const Route = createFileRoute("/_main/press/one-pager")({
  head: () =>
    seo({
      path: "/press/one-pager/",
      title: "Ethos.AI one-page overview",
      description: "A printable one-page overview of Ethos.AI: mission, verified statistics, offerings, and contact.",
    }),
  component: OnePager,
});

function OnePager() {
  return (
    <div className="print-page mx-auto max-w-3xl px-6 pt-32 pb-24 text-sm leading-relaxed">
      <button type="button" onClick={() => window.print()} className="no-print mb-6 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground">
        Print or save as PDF
      </button>
      <h1 className="font-display text-3xl font-semibold tracking-tight">Ethos.AI</h1>
      <p className="mt-2 text-base">{ONE_LINER}</p>

      <h2 className="mt-6 font-display text-lg font-semibold">By the numbers</h2>
      <ul className="mt-2 grid grid-cols-2 gap-x-6 gap-y-1">
        {ALL_STATS.map((s) => (
          <li key={s.id}>
            <strong>{s.value}{s.suffix ?? ""}</strong> {s.label.toLowerCase()} <span className="text-muted-foreground">({s.status}{s.asOf ? `, ${s.asOf}` : ""})</span>
          </li>
        ))}
      </ul>
      <p className="mt-2 text-xs text-muted-foreground">
        Survey: {SURVEY.responses} closing-form responses, {SURVEY.average}/{SURVEY.outOf} helpful, {SURVEY.betterUnderstandPercent}% said they understood AI better. {SURVEY.caveat} Self-reported figures as of {REPORTED_AS_OF}.
      </p>

      <h2 className="mt-5 font-display text-lg font-semibold">Workshops (free)</h2>
      <ul className="mt-2 list-disc pl-5">
        {OFFERINGS.map((o) => <li key={o.title}><strong>{o.title}:</strong> {o.body}</li>)}
      </ul>

      <h2 className="mt-5 font-display text-lg font-semibold">Founder</h2>
      <p className="mt-1">{FOUNDER_BIO}</p>

      <h2 className="mt-5 font-display text-lg font-semibold">Research</h2>
      <p className="mt-1">{WOLF_PAPER.title}. {NEURIPS.status}, {NEURIPS.venue}. {WOLF_PAPER.arxiv}</p>

      <h2 className="mt-5 font-display text-lg font-semibold">Contact</h2>
      <p className="mt-1">{CONTACT_EMAIL} | {SITE_URL}/</p>
      <p className="mt-3 text-xs text-muted-foreground">Ethos.AI is a student-led initiative. No nonprofit status, government affiliation, or endorsement is claimed.</p>
    </div>
  );
}
