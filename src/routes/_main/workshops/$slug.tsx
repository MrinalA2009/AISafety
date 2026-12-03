import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Reveal } from "../../../components/Reveal";
import { Button } from "../../../components/main/Button";
import { WORKSHOPS } from "../../../data/workshops";
import { deckForWorkshop } from "../../../data/slideDecks";
import { assetUrl } from "../../../lib/assetUrl";
import { seo, SITE_URL } from "../../../lib/seo";

export const Route = createFileRoute("/_main/workshops/$slug")({
  loader: ({ params }) => {
    const workshop = WORKSHOPS.find((w) => w.slug === params.slug);
    if (!workshop) throw notFound();
    return workshop;
  },
  head: ({ loaderData }) =>
    loaderData
      ? seo({
          path: `/workshops/${loaderData.slug}/`,
          title: `${loaderData.title}, ${loaderData.dateLabel} - Ethos.AI`,
          description: loaderData.recap.length > 200 ? `${loaderData.recap.slice(0, 197).trimEnd()}...` : loaderData.recap,
          image: loaderData.images[0] ? `${SITE_URL}${loaderData.images[0].src}` : undefined,
        })
      : { meta: [] },
  component: WorkshopDetailPage,
});

function WorkshopDetailPage() {
  const w = Route.useLoaderData();
  const hasPhotos = w.images.length > 0;
  const deck = deckForWorkshop(w.slug);
  const details: { label: string; value: string }[] = [
    { label: "Date", value: `${w.dateLabel}${w.time ? `, ${w.time}` : ""}` },
    { label: "Location", value: w.location },
    { label: "Delivery", value: w.deliveryLabel },
    ...(w.audience ? [{ label: "Audience", value: w.audience }] : []),
    ...(w.attendance
      ? [{ label: "Attendance", value: `${w.attendance.count} (${w.attendance.status})` }]
      : []),
    { label: "Mrinal's role", value: w.organizer ?? w.role },
    ...(w.guest
      ? [{ label: w.guest.kind === "cohost" ? "Co-host" : "Guest speaker", value: `${w.guest.name}, ${w.guest.credit.toLowerCase()}` }]
      : []),
  ];

  return (
    <div className="mx-auto max-w-3xl px-6 pt-36 pb-32">
      <Reveal>
        <Link to="/workshops" className="text-sm text-muted-foreground hover:text-primary transition-colors">
          ← Back to the archive
        </Link>
        <div className="mt-6 text-xs uppercase tracking-[0.18em] text-primary font-medium">{w.format}</div>
        <h1 className="mt-3 font-display text-3xl sm:text-4xl font-semibold tracking-tight leading-tight">
          {w.title}
        </h1>
        <p className="mt-3 text-sm text-muted-foreground">
          {w.dateLabel}
          {w.time ? `, ${w.time}` : ""}, {w.location}
        </p>
      </Reveal>

      {hasPhotos && (
        <Reveal delay={80}>
          <figure className="mt-8 overflow-hidden rounded-3xl border border-black/5">
            <img
              src={assetUrl(w.images[0].src)}
              alt={w.images[0].alt}
              width={w.images[0].width}
              height={w.images[0].height}
              decoding="async"
              className="max-h-[36rem] w-full bg-surface-2 object-contain"
            />
            {w.images[0].caption && (
              <figcaption className="p-3 text-xs text-muted-foreground">{w.images[0].caption}</figcaption>
            )}
          </figure>
        </Reveal>
      )}

      <Reveal delay={120}>
        <dl className="mt-8 grid gap-x-8 gap-y-4 sm:grid-cols-2 text-sm">
          {details.map((d) => (
            <div key={d.label}>
              <dt className="text-xs uppercase tracking-[0.18em] text-muted-foreground">{d.label}</dt>
              <dd className="mt-1">{d.value}</dd>
            </div>
          ))}
        </dl>
      </Reveal>

      <Reveal delay={160}>
        <p className="mt-8 text-base text-foreground/85 leading-relaxed">{w.recap}</p>
      </Reveal>

      {w.caseStudy && (
        <Reveal delay={180}>
          <section className="mt-10 rounded-3xl bg-surface-2 p-6 sm:p-8" aria-labelledby="case-study">
            <h2 id="case-study" className="font-display text-xl font-semibold tracking-tight">
              Case study
            </h2>
            <div className="mt-4 space-y-5">
              {w.caseStudy.map((c) => (
                <div key={c.heading}>
                  <h3 className="text-sm font-semibold">{c.heading}</h3>
                  <p className="mt-1 text-sm text-muted-foreground leading-relaxed">{c.body}</p>
                </div>
              ))}
            </div>
          </section>
        </Reveal>
      )}

      <BulletSection title="Learning objectives" items={w.objectives} delay={200} />
      <BulletSection title="What we covered" items={w.topics} delay={210} />
      <BulletSection title="Activities and demonstrations" items={w.activities} delay={220} />

      {w.outcomes && (
        <Reveal delay={230}>
          <div className="mt-8">
            <h2 className="font-display text-lg font-semibold tracking-tight">Feedback and outcomes</h2>
            <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{w.outcomes}</p>
          </div>
        </Reveal>
      )}

      {w.images.length > 1 && (
        <Reveal delay={240}>
          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {w.images.slice(1).map((img) => (
              <figure key={img.src} className="overflow-hidden rounded-2xl border border-black/5">
                <img
                  src={assetUrl(img.src)}
                  alt={img.alt}
                  width={img.width}
                  height={img.height}
                  loading="lazy"
                  decoding="async"
                  className="w-full bg-surface-2 object-contain"
                />
                {img.caption && <figcaption className="p-3 text-xs text-muted-foreground">{img.caption}</figcaption>}
              </figure>
            ))}
          </div>
          {w.photoNote && <p className="mt-3 text-xs text-muted-foreground">{w.photoNote}</p>}
        </Reveal>
      )}

      {w.verification && w.verification.length > 0 && (
        <Reveal delay={250}>
          <div className="mt-8">
            <h2 className="font-display text-lg font-semibold tracking-tight">Independent verification</h2>
            <ul className="mt-3 space-y-1.5 text-sm">
              {w.verification.map((l) => (
                <li key={l.url}>
                  <a href={l.url} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-2">
                    {l.label} (opens in a new tab)
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      )}

      <Reveal delay={260}>
        <div className="mt-10 flex flex-wrap gap-3">
          {w.related && (
            <Link to={w.related.to} hash={w.related.hash} className="inline-flex items-center rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
              {w.related.label} →
            </Link>
          )}
          {deck && <Button href={`/slides/${deck.id}`} variant="primary">View the slides ({deck.pages})</Button>}
          {w.recordingUrl && (
            <Button href={w.recordingUrl} variant="ghost" target="_blank" rel="noopener noreferrer">
              Watch the recording ↗
            </Button>
          )}
          {w.links
            .filter((l) => !w.verification?.some((v) => v.url === l.url))
            .map((l) => (
              <Button key={l.url} href={l.url} variant="ghost" target="_blank" rel="noopener noreferrer">
                {l.label} ↗
              </Button>
            ))}
          <Button href="/host" variant="primary">Host a workshop like this</Button>
        </div>
      </Reveal>
    </div>
  );
}

function BulletSection({ title, items, delay }: { title: string; items?: string[]; delay: number }) {
  if (!items || items.length === 0) return null;
  return (
    <Reveal delay={delay}>
      <div className="mt-8">
        <h2 className="font-display text-lg font-semibold tracking-tight">{title}</h2>
        <ul className="mt-3 space-y-2">
          {items.map((t) => (
            <li key={t} className="flex items-start gap-2.5 text-sm text-muted-foreground">
              <span className="mt-2 h-1 w-1 rounded-full bg-primary shrink-0" aria-hidden="true" />
              <span>{t}</span>
            </li>
          ))}
        </ul>
      </div>
    </Reveal>
  );
}
