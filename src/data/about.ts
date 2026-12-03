export const RESEARCH_CARDS = [
  {
    icon: "◎",
    title: "AI Safety",
    body: "Studying how AI systems can be made more reliable, transparent, and trustworthy as they become integrated into everyday life.",
  },
  {
    icon: "◈",
    title: "AI Deception",
    body: "Understanding when and why language models produce deceptive or misleading behavior, and what conditions make it more or less likely.",
  },
  {
    icon: "⬡",
    title: "Interpretability",
    body: "Developing methods for understanding what AI systems are doing internally and making their reasoning visible, auditable, and transparent.",
  },
  {
    icon: "△",
    title: "Multi-Agent Systems",
    body: "Studying how multiple AI agents cooperate, compete, and influence one another in structured social environments.",
  },
  {
    icon: "◇",
    title: "Public AI Literacy",
    body: "Helping communities understand AI through workshops, demonstrations, and educational programs designed for non-technical audiences.",
  },
];

export const MILESTONES = [
  {
    year: "2025",
    tag: "Origins",
    title: "Began AI Safety Research",
    desc: "Started exploring the intersection of language models, game theory, and deception. The central question: can we measure trustworthiness in AI systems the same way we measure capability? This led to a period of reading, prototyping, and framing what would become WOLF.",
  },
  {
    year: "2025",
    tag: "Research",
    title: "Development of WOLF",
    desc: "Designed and built WOLF, a multi-agent evaluation framework built around the social deduction game Werewolf. Over 100 experimental runs with 8 AI agents each, producing 7,320 measurable statements across structured night-day cycles, debate turns, and voting rounds.",
  },
  {
    year: "2025",
    tag: "Recognition",
    title: "NeurIPS 2025 MTI-LLM Workshop Spotlight",
    desc: "The WOLF paper was a spotlight at the NeurIPS 2025 Workshop on Multi-Turn Interactions in Large Language Models (MTI-LLM) in San Diego. In WOLF's simulated Werewolf games, agents playing werewolves made deceptive statements in 31% of their turns, and peer detection reached 71 to 73% precision. These are results about that game setup, not about AI systems in general.",
  },
  {
    year: "2026 - Present",
    tag: "Education",
    title: "Community AI Literacy Workshops",
    desc: "Running the free Can You Trust AI? workshop series: seven documented sessions since July 2026, on Zoom, in person at the Dublin Library, and at a school in India (taught over Zoom to a classroom), with guest speakers on scams, prompting, and the job market. The goal: make the skills for checking AI accessible to everyone, not just researchers.",
    current: true,
  },
  {
    year: "2026+",
    tag: "Next",
    title: "Interpretability and Safeguards",
    desc: "Expanding into representation analysis, mechanistic interpretability, and AI safeguards. The next goal is not just observing AI behavior from the outside, but understanding why it happens from the inside, and building tools that help researchers and the public see it.",
  },
];
