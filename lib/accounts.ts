export type AccountStatus = "Draft" | "Validated" | "Ready for AE";

export interface Contact {
  name: string;
  title: string;
}

export interface AccountSignal {
  id: string;
  label: string;
  quote?: string;
  text: string;
  interpretation?: string;
}

export interface Wedge {
  name: string;
  useCase: string;
  score?: number;
}

export interface AccountScores {
  overall: number;
  whyThisCompany: number;
  whyNow: number;
  vercelFit: number;
  wedgeClarity: number;
  handoffQuality: number;
}

export interface Account {
  slug: string;
  name: string;
  website: string;
  category: string;
  buyer: Contact;
  technicalRoute: Contact;
  founderSignal: string;
  vercelContext: string;
  alreadyOnVercel: boolean;
  motionSummary: string;
  status: AccountStatus;
  badges: string[];
  firstWedge: Wedge;
  secondaryWedges: Wedge[];
  painToValidate: string;
  expansionPaths: string[];
  meetingGoal: string;
  signals: AccountSignal[];
  whyThisCompany: { copy: string; bullets: string[] };
  whyNow: { copy: string; quotes: string[] };
  timeline: string[];
  discoveryQuestions: string[];
  scores: AccountScores;
  owner: string;
  updated: string;
  /** Where this account data came from: seeded fixture, AI generation, or mock fallback. */
  source?: "seed" | "ai" | "mock";
  /** Public URL of the exported AE brief in Vercel Blob, when stored. */
  briefUrl?: string;
}

export const CARDBOARD: Account = {
  slug: "cardboard",
  name: "Cardboard",
  website: "usecardboard.com",
  category: "Browser-native agentic video editor",
  buyer: { name: "Saksham Aggarwal", title: "CEO + Cofounder" },
  technicalRoute: { name: "Ishan Sharma", title: "CTO" },
  founderSignal:
    "Cardboard hit its 2-week revenue goal 4 hours after launch and the \u201cmarket is trying to pull the product out of us.\u201d",
  vercelContext: "Already running on Vercel",
  alreadyOnVercel: true,
  motionSummary:
    "Founder-led PLG startup moving from launch momentum into real usage",
  status: "Ready for AE",
  badges: [
    "Already running on Vercel",
    "Founder signal detected",
    "First wedge: AI Gateway",
    "Ready for AE",
  ],
  firstWedge: {
    name: "AI Gateway",
    useCase:
      "AI Gateway gives Cardboard one layer for model routing, fallback, caching, cost monitoring, and latency visibility as Director usage scales.",
    score: 92,
  },
  secondaryWedges: [
    {
      name: "BotID/WAF",
      useCase:
        "Protect public demo and onboarding flows from low-quality or automated traffic.",
    },
    {
      name: "Workflows",
      useCase: "Durable execution for longer-running edit/export flows.",
    },
    {
      name: "Observability",
      useCase:
        "Production visibility into failures, latency, and workflow health.",
    },
    {
      name: "Next.js + Preview Deployments",
      useCase:
        "Fast iteration across PLG pages, onboarding flows, and product surfaces.",
    },
  ],
  painToValidate:
    "Director reliability, model fallback, cost per workflow, latency, and failed generations",
  expansionPaths: [
    "BotID/WAF",
    "Workflows",
    "Observability",
    "Next.js",
    "Preview Deployments",
  ],
  meetingGoal: "Book a 15-minute discovery call",
  signals: [
    {
      id: "founder-launch",
      label: "Founder launch signal",
      quote: "Hit its 2-week revenue goal 4 hours after launch",
      text: "Founder posted publicly that Cardboard hit its 2-week revenue goal 4 hours after launch.",
      interpretation:
        "This creates urgency because usage may be scaling faster than expected.",
    },
    {
      id: "market-pull",
      label: "Market pull signal",
      quote: "Market is trying to pull the product out of us",
      text: "Founder described demand as the market pulling the product out of the team.",
      interpretation:
        "The product may be entering a stage where reliability and visibility matter more.",
    },
    {
      id: "existing-account",
      label: "Existing account context",
      text: "Cardboard is already running on Vercel. This is not a cold infrastructure pitch. It is an expansion conversation from an existing account context.",
    },
    {
      id: "product-workflow",
      label: "Product workflow signal",
      text: "Director appears to be the core workflow to validate. The first conversation should ask how Director is scaling and where the team feels pain.",
    },
  ],
  whyThisCompany: {
    copy: "Cardboard is building in a category where Vercel has strong leverage: AI-native product, browser-first UX, fast product iteration, and a workflow where reliability directly affects activation and trust.",
    bullets: [
      "AI-native product",
      "Browser-native user experience",
      "Founder-led launch momentum",
      "Already running on Vercel",
      "Core workflow likely depends on model performance and reliability",
    ],
  },
  whyNow: {
    copy: "The founder signal creates the timing. Hitting a 2-week revenue goal 4 hours after launch suggests Cardboard may be moving from launch excitement into real usage faster than expected. When that happens, Director reliability, cost visibility, latency, and failed generations become more important.",
    quotes: [
      "Hit its 2-week revenue goal 4 hours after launch",
      "Market is trying to pull the product out of us",
    ],
  },
  timeline: [
    "Founder signal found",
    "Existing Vercel account confirmed",
    "AI Gateway wedge selected",
    "Discovery questions generated",
    "Email and cold call drafted",
    "AE handoff ready",
  ],
  discoveryQuestions: [
    "What are you and the team most focused on after the launch momentum?",
    "What is working best in getting users to a finished video?",
    "What is still more painful than you want it to be?",
    "Where does Director matter most in the user journey?",
    "How are you thinking about model fallback as usage scales?",
    "Do you have visibility into cost per workflow today?",
    "Where do slow or failed generations show up for the team?",
    "Is the priority right now acquisition, reliability, cost control, or product velocity?",
  ],
  scores: {
    overall: 94,
    whyThisCompany: 93,
    whyNow: 96,
    vercelFit: 95,
    wedgeClarity: 92,
    handoffQuality: 94,
  },
  owner: "Sam",
  updated: "Today",
};

export const EXAMPLE_ACCOUNTS: {
  slug: string;
  name: string;
  signal: string;
  firstWedge: string;
  status: AccountStatus;
  owner: string;
  updated: string;
}[] = [
  {
    slug: "cardboard",
    name: "Cardboard",
    signal: "Founder launch momentum",
    firstWedge: "AI Gateway",
    status: "Ready for AE",
    owner: "Sam",
    updated: "Today",
  },
  {
    slug: "example-ai-dev-tool",
    name: "Example AI Dev Tool",
    signal: "Hiring frontend platform engineers",
    firstWedge: "Next.js / Observability",
    status: "Draft",
    owner: "Sam",
    updated: "Today",
  },
  {
    slug: "example-consumer-ai-app",
    name: "Example Consumer AI App",
    signal: "Public demo traffic spike",
    firstWedge: "BotID/WAF",
    status: "Validated",
    owner: "Sam",
    updated: "Yesterday",
  },
];

/** Derive a display name from a slug or URL, e.g. "acme-labs" -> "Acme Labs". */
export function nameFromSlug(slug: string): string {
  return slug
    .replace(/[-_]+/g, " ")
    .split(" ")
    .filter(Boolean)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}

export function slugFromUrl(url: string): string {
  const cleaned = url
    .trim()
    .toLowerCase()
    .replace(/^https?:\/\//, "")
    .replace(/^www\./, "")
    .split("/")[0];
  const host = cleaned.split(".")[0] || "custom";
  return host.replace(/[^a-z0-9-]/g, "-") || "custom";
}

/** Build deterministic fallback account data for any non-Cardboard company. */
export function buildFallbackAccount(slug: string): Account {
  const name = slug === "custom" ? "Custom Account" : nameFromSlug(slug);
  const website =
    slug === "custom" ? "example.com" : `${slug.replace(/-/g, "")}.com`;
  return {
    slug,
    name,
    website,
    category: "AI-native startup",
    buyer: { name: "Founder", title: "CEO" },
    technicalRoute: { name: "Technical Cofounder", title: "CTO" },
    founderSignal:
      "Signal detected from prospecting source. Enrich with founder context before outreach.",
    vercelContext: "Vercel account status unconfirmed",
    alreadyOnVercel: false,
    motionSummary:
      "Early-stage AI-native startup with signal worth validating through discovery",
    status: "Draft",
    badges: ["Signal captured", "First wedge: AI Gateway", "Draft"],
    firstWedge: {
      name: "AI Gateway",
      useCase:
        "AI Gateway gives the team one layer for model routing, fallback, caching, cost monitoring, and latency visibility as usage scales.",
      score: 82,
    },
    secondaryWedges: [
      {
        name: "BotID/WAF",
        useCase:
          "Protect public demo and onboarding flows from low-quality or automated traffic.",
      },
      {
        name: "Workflows",
        useCase: "Durable execution for longer-running AI workloads.",
      },
      {
        name: "Observability",
        useCase:
          "Production visibility into failures, latency, and workflow health.",
      },
      {
        name: "Next.js + Preview Deployments",
        useCase:
          "Fast iteration across PLG pages, onboarding flows, and product surfaces.",
      },
    ],
    painToValidate:
      "reliability, cost visibility, latency, and failed generations",
    expansionPaths: [
      "BotID/WAF",
      "Workflows",
      "Observability",
      "Next.js",
      "Preview Deployments",
    ],
    meetingGoal: "Book a 15-minute discovery call",
    signals: [
      {
        id: "captured-signal",
        label: "Captured signal",
        text: "A signal was captured for this account. Validate the source and timing before outreach.",
        interpretation:
          "Treat this as a reason to start a conversation, not proof of pain.",
      },
      {
        id: "account-context",
        label: "Account context",
        text: `${name}'s Vercel account status is unconfirmed. Check the account before positioning this as an expansion conversation.`,
      },
    ],
    whyThisCompany: {
      copy: `${name} appears to be building an AI-native product, a category where reliability, cost visibility, and iteration speed directly affect activation and trust.`,
      bullets: [
        "AI-native product",
        "Likely browser-first user experience",
        "Signal captured from prospecting source",
        "Core workflow likely depends on model performance and reliability",
      ],
    },
    whyNow: {
      copy: "The captured signal creates a reason to reach out now. Validate whether usage, hiring, or launch momentum is changing what the team needs from its infrastructure.",
      quotes: [],
    },
    timeline: [
      "Signal captured",
      "Account context drafted",
      "AI Gateway wedge selected",
      "Discovery questions generated",
      "Email and cold call drafted",
      "Awaiting validation",
    ],
    discoveryQuestions: [
      "What are you and the team most focused on right now?",
      "What is working best in getting users to value?",
      "What is still more painful than you want it to be?",
      "Where does the AI workflow matter most in the user journey?",
      "How are you thinking about model fallback as usage scales?",
      "Do you have visibility into cost per workflow today?",
      "Where do slow or failed generations show up for the team?",
      "Is the priority right now acquisition, reliability, cost control, or product velocity?",
    ],
    scores: {
      overall: 82,
      whyThisCompany: 80,
      whyNow: 78,
      vercelFit: 84,
      wedgeClarity: 81,
      handoffQuality: 79,
    },
    owner: "Sam",
    updated: "Today",
  };
}

export function getAccount(slug: string): Account {
  if (slug === "cardboard") return CARDBOARD;
  return buildFallbackAccount(slug);
}
