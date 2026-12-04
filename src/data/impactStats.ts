import { WORKSHOPS } from "./workshops";
import { SLIDE_DECKS } from "./slideDecks";
import { FEEDBACK } from "./feedback";

/**
 * Single source of truth for every number the site shows about its reach.
 * Pages import from here; never type a statistic into a page.
 *
 * status:
 *  - "documented"     counted directly from a record in this repo (workshop ledger,
 *                     slide decks, survey export)
 *  - "self-reported"  stated by the organizer, not yet matched to a session log
 */
export type StatStatus = "documented" | "self-reported";

export type Stat = {
  id: string;
  value: number;
  suffix?: string;
  label: string;
  status: StatStatus;
  /** Where the number comes from */
  source: string;
  /** Short line shown under the number, if any */
  note?: string;
  /** Reporting date for self-reported figures */
  asOf?: string;
};

export const REPORTED_AS_OF = "November 18, 2026";

// Reported in Mrinal's Nov 18, 2026 email to Dublin Patch. Self-reported and not
// yet reconciled against a session log. CONFIRM before upgrading to "documented".
export const REPORTED = {
  participants: 600,
  countries: 4,
};

export const SESSIONS_HOSTED = WORKSHOPS.length;
export const REPORTED_PARTICIPANTS = REPORTED.participants;
export const REPORTED_COUNTRIES = REPORTED.countries;

const documentedCountries = [...new Set(WORKSHOPS.map((w) => w.country).filter((c) => c !== "Online"))];
export const DOCUMENTED_COUNTRIES = documentedCountries;

const speakers = WORKSHOPS.flatMap((w) => (w.guest ? [w.guest] : []));
export const GUEST_SPEAKERS = speakers.filter((g) => g.kind !== "cohost").length;
export const COHOSTS = speakers.filter((g) => g.kind === "cohost").length;
export const GUESTS_AND_COHOSTS = speakers.length;

export const TOTAL_SLIDES = SLIDE_DECKS.reduce((n, d) => n + d.pages, 0);
export const DECK_COUNT = SLIDE_DECKS.length;

export const IN_PERSON_SESSIONS = WORKSHOPS.filter((w) => w.delivery === "in-person").length;
export const REMOTE_CLASSROOM_SESSIONS = WORKSHOPS.filter((w) => w.delivery === "remote-to-classroom").length;
export const REMOTE_SESSIONS = WORKSHOPS.filter((w) => w.delivery === "remote").length;

/** Documented counts, safe to show without a qualifier. */
export const DOCUMENTED_STATS: Stat[] = [
  {
    id: "workshops",
    value: SESSIONS_HOSTED,
    label: "Workshops documented",
    status: "documented",
    source: "Workshop archive on this site (dated, with format and location)",
  },
  {
    id: "decks",
    value: TOTAL_SLIDES,
    label: `Slides across ${DECK_COUNT} decks`,
    status: "documented",
    source: "Slide viewer on this site",
  },
  {
    id: "speakers",
    value: GUESTS_AND_COHOSTS,
    label: "Guest speakers and co-hosts",
    status: "documented",
    source: `${GUEST_SPEAKERS} guest speakers and ${COHOSTS} co-host, named in the archive`,
  },
  {
    id: "survey",
    value: FEEDBACK.responses,
    label: "Closing-form responses",
    status: "documented",
    source: "Can You Trust AI? closing form, Jul 11 to Nov 21, 2026",
  },
];

/** Reach figures that rely on the organizer's own count. Always show with the label. */
export const SELF_REPORTED_STATS: Stat[] = [
  {
    id: "participants",
    value: REPORTED.participants,
    suffix: "+",
    label: "Participants reached",
    status: "self-reported",
    source: "Organizer's own count, not yet matched to a per-session attendance log",
    note: "From registration details",
    asOf: REPORTED_AS_OF,
  },
  {
    id: "countries",
    value: REPORTED.countries,
    label: "Countries reached",
    status: "self-reported",
    source: `Organizer's own count. ${documentedCountries.length} are documented in the archive (${documentedCountries.join(", ")})`,
    note: "From registration details",
    asOf: REPORTED_AS_OF,
  },
];

/** Used by the homepage, impact page, about page, and press kit. */
export const ALL_STATS: Stat[] = [...DOCUMENTED_STATS, ...SELF_REPORTED_STATS];

export const SURVEY = {
  responses: FEEDBACK.responses,
  average: FEEDBACK.averageHelpful,
  outOf: FEEDBACK.outOf,
  betterUnderstandPercent: FEEDBACK.betterUnderstandPercent,
  caveat:
    "Self-reported answers from our own closing form. They show how participants felt about the session, not an independent measure of what they learned.",
};

export const FORMATS_RUN = ["Zoom", "In person at a public library", "Classroom audience, taught over Zoom"];
