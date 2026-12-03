import { createFileRoute, Link } from "@tanstack/react-router";
import { Reveal } from "../../../components/Reveal";
import { Button } from "../../../components/main/Button";
import { ImpactStrip } from "../../../components/main/ImpactStrip";
import { seo } from "../../../lib/seo";
import { assetUrl } from "../../../lib/assetUrl";
import { ONE_LINER, FOUNDER_BIO, ENDORSEMENTS, OFFERINGS, CONTACT_EMAIL, APPROVED_PHOTOS } from "../../../data/press";
import { WORKSHOPS } from "../../../data/workshops";
import { NEURIPS, WOLF_PAPER } from "../../../data/research";

export const Route = createFileRoute("/_main/press/")({
  head: () =>
    seo({
      path: "/press/",
      title: "Press kit - Ethos.AI",
      description: "Overview, founder biography, verified statistics, approved photographs, and contact details for journalists, officials, and institutional partners.",
    }),
  component: PressPage,
});

function PressPage() {
  const photos = WORKSHOPS.flatMap((w) => w.images).filter((i) => APPROVED_PHOTOS.includes(i.src));
  return (
    <div className="mx-auto max-w-4xl px-6 pt-36 pb-32">
      <Reveal>
        <div className="text-xs uppercase tracking-[0.2em] text-primary font-medium">Press and partnerships</div>
        <h1 className="mt-4 font-display text-4xl sm:text-5xl font-semibold tracking-tight">Press kit</h1>
        <p className="mt-5 max-w-2xl text-lg text-muted-foreground leading-relaxed">{ONE_LINER}</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Button href="/press/one-pager" variant="primary">Open the one-page overview (printable)</Button>
          <a href={assetUrl("/downloads/ethos-ai-overview.pdf")} download className="rounded-full border border-black/10 bg-white px-6 py-3 text-sm font-medium">Download the overview (PDF)</a>
          <Button href="/host" variant="ghost">Host a workshop</Button>
        </div>
      </Reveal>

      <section className="mt-14" aria-labelledby="bio">
        <h2 id="bio" className="font-display text-2xl font-semibold tracking-tight">Founder</h2>
        <p className="mt-3 max-w-2xl text-sm text-muted-foreground leading-relaxed">{FOUNDER_BIO}</p>
      </section>

      <section className="mt-14" aria-labelledby="stats">
        <h2 id="stats" className="font-display text-2xl font-semibold tracking-tight">Statistics</h2>
        <p className="mt-2 text-sm text-muted-foreground">Each figure is labeled by how it is supported. Cite the label with the number.</p>
        <div className="mt-6"><ImpactStrip showSource /></div>
      </section>

      <section className="mt-14" aria-labelledby="offer">
        <h2 id="offer" className="font-display text-2xl font-semibold tracking-tight">Workshop offerings</h2>
        <ul className="mt-5 grid gap-4 sm:grid-cols-2">
          {OFFERINGS.map((o) => (
            <li key={o.title} className="rounded-2xl border border-black/5 bg-white p-5 shadow-sm">
              <h3 className="font-display text-base font-semibold">{o.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{o.body}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-14" aria-labelledby="research">
        <h2 id="research" className="font-display text-2xl font-semibold tracking-tight">Research credentials</h2>
        <p className="mt-3 max-w-2xl text-sm text-muted-foreground leading-relaxed">
          <em>{WOLF_PAPER.title}</em> ({WOLF_PAPER.authors}). {NEURIPS.status}: {NEURIPS.venue}. {NEURIPS.note}
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <Button href={WOLF_PAPER.arxiv} variant="ghost" target="_blank" rel="noopener noreferrer">arXiv ↗</Button>
          <Button href={NEURIPS.workshopProgram} variant="ghost" target="_blank" rel="noopener noreferrer">Workshop program ↗</Button>
        </div>
      </section>

      <section className="mt-14" aria-labelledby="photos">
        <h2 id="photos" className="font-display text-2xl font-semibold tracking-tight">Photographs</h2>
        <p className="mt-2 text-sm text-muted-foreground">Photos from the October 19, 2026 Dublin Library session. Credit: Ethos.AI. Please ask before using photos of identifiable people other than the presenter.</p>
        <ul className="mt-5 grid gap-4 sm:grid-cols-2">
          {photos.map((p) => (
            <li key={p.src} className="overflow-hidden rounded-2xl border border-black/5 bg-white">
              <img src={assetUrl(p.src)} alt={p.alt} width={p.width} height={p.height} loading="lazy" decoding="async" className="aspect-[4/3] w-full object-cover object-[50%_60%]" />
              <div className="flex items-center justify-between gap-3 p-3 text-xs text-muted-foreground">
                <span>{p.caption}</span>
                <a href={assetUrl(p.src)} download className="shrink-0 text-primary underline">Download</a>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {ENDORSEMENTS.length > 0 && (
        <section className="mt-14" aria-labelledby="endorse">
          <h2 id="endorse" className="font-display text-2xl font-semibold tracking-tight">Endorsements</h2>
          <ul className="mt-5 space-y-3">
            {ENDORSEMENTS.map((e) => (
              <li key={e.name}><blockquote className="rounded-2xl border border-black/5 bg-white p-4 text-sm">"{e.statement}" <a className="underline" href={e.sourceUrl}>{e.name}</a></blockquote></li>
            ))}
          </ul>
        </section>
      )}

      <section className="mt-14" aria-labelledby="contact">
        <h2 id="contact" className="font-display text-2xl font-semibold tracking-tight">Contact and collaboration</h2>
        <p className="mt-3 text-sm text-muted-foreground">Media, school, library, and community inquiries: <a className="underline" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>. We welcome community groups that want to host or co-host a session. <Link to="/host" className="underline">Send a hosting request</Link>.</p>
        <p className="mt-3 text-xs text-muted-foreground">Ethos.AI is a student-led initiative. This page does not claim any nonprofit status, government affiliation, or institutional endorsement.</p>
      </section>
    </div>
  );
}
