import { createFileRoute } from "@tanstack/react-router";
import { seo } from "../../lib/seo";
import { NEURIPS, WOLF_PAPER, WOLF_FINDING_SCOPED, WOLF_PLAIN_LANGUAGE, RESEARCH_TO_WORKSHOP } from "../../data/research";
import { Reveal } from "../../components/Reveal";
import { Button } from "../../components/main/Button";

export const Route = createFileRoute("/_main/research")({
  head: () =>
    seo({
      path: "/research/",
      title: "Research - Ethos.AI",
      description: "WOLF, a study of deception and detection among AI agents, a spotlight at the NeurIPS 2025 MTI-LLM Workshop, and how it informs the workshops.",
    }),
  component: ResearchHub,
});

function ResearchHub() {
  return (
    <div className="mx-auto max-w-5xl px-6 pt-36 pb-32">
      <Reveal>
        <div className="text-xs uppercase tracking-[0.2em] text-primary font-medium">Research</div>
        <h1 className="mt-4 font-display text-4xl sm:text-5xl font-semibold tracking-tight">
          Research projects
        </h1>
        <p className="mt-5 max-w-xl text-muted-foreground leading-relaxed">
          Research on AI safety, deception, and trust in multi-agent systems - starting with WOLF,
          with more projects to come.
        </p>
      </Reveal>

      <Reveal delay={120}>
        <div className="mt-12 rounded-3xl border border-black/5 bg-white p-8 sm:p-10 shadow-sm">
          <div className="text-xs uppercase tracking-[0.2em] text-primary font-medium">Featured Research</div>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight">WOLF</h2>
          <p className="mt-4 max-w-lg text-muted-foreground leading-relaxed">
            A study of deception, trust, and reasoning in multi-agent AI systems. Eight agents.
            One hundred runs. Seven thousand statements measured.
          </p>
          <p className="mt-4 max-w-2xl text-sm text-muted-foreground leading-relaxed">{WOLF_PLAIN_LANGUAGE}</p>
          <p className="mt-3 max-w-2xl text-sm text-muted-foreground leading-relaxed">{WOLF_FINDING_SCOPED}</p>
          <dl className="mt-5 grid gap-3 text-sm sm:grid-cols-2">
            <div><dt className="text-xs uppercase tracking-wide text-muted-foreground">Paper</dt><dd className="mt-1">{WOLF_PAPER.title}, {WOLF_PAPER.authors}</dd></div>
            <div><dt className="text-xs uppercase tracking-wide text-muted-foreground">Venue</dt><dd className="mt-1">{NEURIPS.status}: {NEURIPS.venue}, {NEURIPS.location}. {NEURIPS.note}</dd></div>
          </dl>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button href="/wolf" variant="primary">Explore WOLF Research</Button>
            <Button href={WOLF_PAPER.arxiv} variant="ghost" target="_blank" rel="noopener noreferrer">Paper (arXiv) ↗</Button>
            <Button href={NEURIPS.workshopProgram} variant="ghost" target="_blank" rel="noopener noreferrer">Workshop program ↗</Button>
          </div>
        </div>
      </Reveal>

      <Reveal delay={160}>
        <div className="mt-6 rounded-3xl border border-black/5 bg-surface-2 p-8 sm:p-10">
          <h2 className="font-display text-2xl font-semibold tracking-tight">How the research shaped the workshops</h2>
          <ul className="mt-5 space-y-3">
            {RESEARCH_TO_WORKSHOP.map((r) => (
              <li key={r.activity} className="rounded-2xl bg-white p-4 text-sm">
                <span className="text-muted-foreground">Finding: </span>{r.finding}<br />
                <span className="text-muted-foreground">Workshop activity: </span>{r.activity}
              </li>
            ))}
          </ul>
        </div>
      </Reveal>

      <Reveal delay={200}>
        <div className="mt-6 rounded-3xl border border-dashed border-black/10 p-8 sm:p-10 text-center text-muted-foreground">
          More research projects coming soon.
        </div>
      </Reveal>
    </div>
  );
}
