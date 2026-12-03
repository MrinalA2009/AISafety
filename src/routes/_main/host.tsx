import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Reveal } from "../../components/Reveal";
import { Button } from "../../components/main/Button";
import { seo } from "../../lib/seo";
import { CONTACT_EMAIL, OFFERINGS, HOST_FORMATS } from "../../data/press";
import { REGISTER_URL } from "../../data/workshops";

export const Route = createFileRoute("/_main/host")({
  head: () =>
    seo({
      path: "/host/",
      title: "Host a free AI literacy workshop - Ethos.AI",
      description: "Schools, libraries, and community groups can host a free, research-backed Can You Trust AI? workshop, in person in the Bay Area or live online.",
    }),
  component: HostPage,
});

const field = "mt-1 w-full rounded-xl border border-black/10 bg-white px-3 py-2 text-sm";

function HostPage() {
  const [sent, setSent] = useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const body = [
      `Organization: ${f.get("org")}`,
      `Contact name: ${f.get("name")}`,
      `Audience and size: ${f.get("audience")}`,
      `Preferred format: ${f.get("format")}`,
      `Topic: ${f.get("topic")}`,
      `Possible dates: ${f.get("dates")}`,
      "",
      `${f.get("message") ?? ""}`,
    ].join("\n");
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Workshop request: " + f.get("org"))}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  return (
    <div className="mx-auto max-w-3xl px-6 pt-36 pb-32">
      <Reveal>
        <div className="text-xs uppercase tracking-[0.2em] text-primary font-medium">Host a workshop</div>
        <h1 className="mt-4 font-display text-4xl sm:text-5xl font-semibold tracking-tight text-balance">
          Bring a free AI literacy workshop to your community
        </h1>
        <p className="mt-5 text-muted-foreground leading-relaxed">
          Sessions are free, interactive, and need no technical background. We tailor the examples to your audience:
          students, families, educators, or library patrons.
        </p>
      </Reveal>

      <section className="mt-12" aria-labelledby="offer">
        <h2 id="offer" className="font-display text-2xl font-semibold tracking-tight">What we offer</h2>
        <ul className="mt-5 grid gap-4 sm:grid-cols-2">
          {OFFERINGS.map((o) => (
            <li key={o.title} className="rounded-2xl border border-black/5 bg-white p-5 shadow-sm">
              <h3 className="font-display text-base font-semibold">{o.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{o.body}</p>
            </li>
          ))}
        </ul>
        <h3 className="mt-8 font-display text-base font-semibold">Formats</h3>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-muted-foreground">
          {HOST_FORMATS.map((f) => <li key={f}>{f}</li>)}
        </ul>
        <h3 className="mt-6 font-display text-base font-semibold">What a host provides</h3>
        <p className="mt-2 text-sm text-muted-foreground">A room with a screen, or a way to project a Zoom call for in-person groups, and a point of contact. Nothing else is required, and there is no charge.</p>
      </section>

      <section className="mt-12" aria-labelledby="request">
        <h2 id="request" className="font-display text-2xl font-semibold tracking-tight">Send a request</h2>
        <p className="mt-2 text-sm text-muted-foreground">This opens a pre-filled email in your mail app. Nothing is sent until you press send there. Or email <a className="underline" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> directly.</p>
        <form onSubmit={onSubmit} className="mt-6 grid gap-4 sm:grid-cols-2">
          <label className="text-sm">Organization<input required name="org" className={field} /></label>
          <label className="text-sm">Your name<input required name="name" className={field} /></label>
          <label className="text-sm sm:col-span-2">Audience and approximate size<input required name="audience" className={field} placeholder="e.g. 9th graders, about 40" /></label>
          <label className="text-sm">Preferred format
            <select name="format" className={field}><option>In person</option><option>Live over Zoom</option><option>Not sure</option></select>
          </label>
          <label className="text-sm">Topic
            <select name="topic" className={field}>{OFFERINGS.map((o) => <option key={o.title}>{o.title}</option>)}<option>Not sure</option></select>
          </label>
          <label className="text-sm sm:col-span-2">Possible dates<input name="dates" className={field} /></label>
          <label className="text-sm sm:col-span-2">Anything else<textarea name="message" rows={4} className={field} /></label>
          <div className="sm:col-span-2 flex flex-wrap items-center gap-3">
            <button type="submit" className="rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground shadow-sm">Open email draft</button>
            {sent && <span role="status" className="text-sm text-muted-foreground">Your email app should have opened. If not, write to {CONTACT_EMAIL}.</span>}
          </div>
        </form>
        <p className="mt-8 text-sm text-muted-foreground">Looking to attend a public session instead? <a className="underline" href={REGISTER_URL} target="_blank" rel="noopener noreferrer">Register here (opens in a new tab)</a>.</p>
        <div className="mt-6"><Button href="/impact" variant="ghost">See past sessions</Button></div>
      </section>
    </div>
  );
}
