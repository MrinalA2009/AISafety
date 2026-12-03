export const CONTACT_EMAIL = "smmrinal2009@gmail.com";

export const ONE_LINER =
  "Ethos.AI is a youth-led AI literacy initiative founded in Dublin, California. It runs free, research-backed workshops that teach people how to check what AI tells them.";

export const FOUNDER_BIO =
  "Mrinal Agarwal is a senior at Emerald High School in Dublin, California, and an AI safety researcher. He is the lead author of WOLF, a study of deception and detection among AI agents in simulated Werewolf games, which was a spotlight at the NeurIPS 2025 Workshop on Multi-Turn Interactions in Large Language Models. After that work he founded Ethos.AI. He designs the curriculum, builds the slides and exercises, arranges outreach, and invites guest speakers for each session.";

/**
 * Endorsements, partnerships, and affiliations that have actually been
 * established. Empty on purpose: the press page shows this section only when
 * entries exist. Add { name, statement, sourceUrl } once permission is in hand.
 */
export type Endorsement = { name: string; statement: string; sourceUrl: string };
export const ENDORSEMENTS: Endorsement[] = [];

export const OFFERINGS = [
  { title: "Can You Trust AI?", body: "How AI answers are built, why confident answers go wrong, and how to check them. Suitable for any audience.", deck: "can-you-trust-ai" },
  { title: "Prompt Engineering", body: "Giving AI a clearer goal, audience, and context, then checking the claim.", deck: "prompt-engineering" },
  { title: "Social Engineering with AI", body: "Recognizing AI-assisted impersonation and scams, and confirming requests through a trusted channel.", deck: "social-engineering" },
  { title: "AI & the Future of the Job Market", body: "How AI changes work tasks and which skills help people adapt.", deck: "job-market" },
];

export const HOST_FORMATS = [
  "In person, for libraries and community rooms in the Bay Area",
  "Live over Zoom for individuals or for a classroom or hall (as done at Bonne Anne PS School)",
  "Slides and the CLEAR guide for educators to use on their own",
];

export const APPROVED_PHOTOS = [
  "/workshops/dublin-library-1.jpg",
  "/workshops/dublin-library-2.jpg",
];
