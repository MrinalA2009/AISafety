export type ClearExample = {
  id: string;
  title: string;
  situation: string;
  weakPrompt: string;
  clearPrompt: string;
  /** What to open or check yourself, one line per CLEAR habit used */
  checks: string[];
  whyCheck: string;
};

export const CLEAR_EXAMPLES: ClearExample[] = [
  {
    id: "health",
    title: "A health question",
    situation: "A healthy adult wonders whether intermittent fasting is a good idea. This is the same question used in the Dublin Library demo.",
    weakPrompt: "Is intermittent fasting good for you?",
    clearPrompt:
      "I'm a healthy 35-year-old considering intermittent fasting for general wellness, not weight loss (Context). Explain the current scientific consensus, and be clear about where researchers still disagree (Explain, Ask for other perspectives), citing the specific studies or health organizations behind each view (Locate sources). Also tell me whether this is something I should run by a doctor before starting (Recheck).",
    checks: [
      "Open each cited study or health organization page. Does it say what the answer claims?",
      "Look for any citation you cannot find. Invented sources look just like real ones.",
      "Ask a doctor, because the answer cannot know your medical history.",
    ],
    whyCheck: "The stakes are your health, so the level of checking should be high.",
  },
  {
    id: "scam",
    title: "A message that creates pressure",
    situation: "A text says your bank account will be frozen in an hour unless you click a link and confirm a code.",
    weakPrompt: "Is this message real?",
    clearPrompt:
      "Here is a text I received (paste it). I have not clicked anything (Context). List the signs it may be a scam and the signs it may be genuine (Explain, Ask for other perspectives). Do not tell me it is safe. Tell me how to confirm it through the bank's official channel (Recheck).",
    checks: [
      "Do not use the number or link in the message. Look up the bank's number yourself.",
      "Never share codes or passwords, whatever the AI says about the message.",
      "Pause. Pressure and a short deadline are themselves a warning sign.",
    ],
    whyCheck: "An AI cannot see who actually sent the message, so only a trusted channel can settle it.",
  },
  {
    id: "homework",
    title: "A school research question",
    situation: "A student asks an AI for sources for an essay on how vaccines are tested.",
    weakPrompt: "Give me 5 sources about vaccine testing.",
    clearPrompt:
      "I'm writing a 9th grade essay on how vaccines are tested (Context). Give me a plain explanation of the main stages and the sources I should read for each, preferring original sources like health agencies (Locate sources, Explain). Mark anything you are unsure about (Explain).",
    checks: [
      "Search for each source by title. If you cannot find it, do not cite it.",
      "Open the page and find the sentence that supports the claim.",
      "Ask a teacher or librarian which sources your class accepts.",
    ],
    whyCheck: "Language models can produce a citation that looks right but does not exist. Only opening it shows whether it is real.",
  },
];

export const WHY_VERIFY = [
  "A model writes answers one piece at a time from patterns, and fluent text is not evidence.",
  "A good-sounding answer can be wrong in ways the model cannot flag, including made-up sources.",
  "Asking the model to double-check itself uses the same system, so it can repeat the same mistake.",
  "The cost of being wrong changes. A trivia answer needs a glance; health, money, and legal choices need the original source.",
];

export const AUDIENCE_TIPS = [
  { who: "Schools", tip: "Use the one-page guide beside any AI assignment. Ask students to hand in the source they opened, not only the answer." },
  { who: "Libraries", tip: "Print the guide for the help desk. Pair it with a librarian who can show how to find an original source." },
  { who: "Families", tip: "Try the three examples together at home. Agree on one trusted contact to call before acting on any urgent message." },
];
