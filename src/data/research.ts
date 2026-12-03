/** Verified research references. Links were checked against the venue pages. */
export const WOLF_PAPER = {
  title: "WOLF: Werewolf-based Observations for LLM Deception and Falsehoods",
  authors: "Mrinal Agarwal, Saad Rana, Theo Sundoro, Hermela Berhe, Spencer Kim, Vasu Sharma, Sean O'Brien, Kevin Zhu",
  arxiv: "https://arxiv.org/abs/2512.09187",
  arxivId: "2512.09187",
};

export const NEURIPS = {
  venue: "NeurIPS 2025 Workshop on Multi-Turn Interactions in Large Language Models (MTI-LLM)",
  location: "San Diego Convention Center, San Diego, December 2025",
  status: "Spotlight paper at the workshop",
  note: "This was a spotlight at a workshop held alongside NeurIPS 2025, not a main-conference paper.",
  workshopProgram: "https://neurips.cc/virtual/2025/workshop/109539",
  paperListing: "https://neurips.cc/virtual/2025/loc/san-diego/128050",
  workshopSite: "https://workshop-multi-turn-interaction.github.io",
};

export const WOLF_FINDING_SCOPED =
  "In WOLF's simulated Werewolf games (100 games, 8 AI agents each), agents playing werewolves made deceptive statements in 31% of their turns. That is a result about this game setup, not a measure of how often AI systems deceive in general.";

export const WOLF_PLAIN_LANGUAGE =
  "WOLF puts AI agents in a party game where some players must lie to win and others must work out who is lying. That lets researchers measure two things separately: how often an AI agent produces a deceptive statement when it is given a reason to, and how well other agents catch it. It is a controlled experiment, so it shows what is possible under those rules, not what AI does in everyday use.";

export const RESEARCH_TO_WORKSHOP = [
  {
    finding: "Models can produce fluent statements that are false when the setup rewards it",
    activity: "Comparing two plausible AI answers and checking a claim against a source",
  },
  {
    finding: "Other agents caught deception with only moderate precision (71 to 73% in WOLF), so a convincing tone is not evidence",
    activity: "Practicing the CLEAR method: ask for a source, then open it yourself",
  },
  {
    finding: "Pressure and persuasion are how deception works in strategic settings",
    activity: "The PAUSE strategy for scams and impersonation messages",
  },
];
