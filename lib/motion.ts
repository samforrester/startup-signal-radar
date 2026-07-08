import {
  type Account,
  getAccount,
  slugFromUrl,
} from "./accounts";

export interface AnalyzeInput {
  companyUrl: string;
  founderSignal: string;
  notes?: string;
}

export interface ColdCallSection {
  label: string;
  script: string;
}

export interface Objection {
  objection: string;
  response: string;
}

export interface Motion {
  account: Account;
  email: { subject: string; body: string };
  linkedin: string;
  followUp: string;
  coldCall: ColdCallSection[];
  objections: Objection[];
  handoff: string;
}

/** Mock analysis: resolves an input to an account slug. Deterministic, no network. */
export function analyzeCompany(input: AnalyzeInput): Account {
  const slug = input.companyUrl.toLowerCase().includes("cardboard")
    ? "cardboard"
    : slugFromUrl(input.companyUrl) || "custom";
  return getAccount(slug);
}

export function generateEmail(account: Account): {
  subject: string;
  body: string;
} {
  if (account.slug === "cardboard") {
    return {
      subject: "Cardboard\u2019s Director as usage scales",
      body: `Saksham,

Saw your post that Cardboard hit its 2-week revenue goal 4 hours after launch and that the \u201cmarket is trying to pull the product out of us.\u201d Congrats. That is a great signal.

I oversee Cardboard\u2019s account at Vercel, and since you are already running on Vercel, I wanted to ask how you are thinking about model fallback, cost per workflow, latency, and failed generations as usage scales.

AI Gateway could be useful there. It gives you one layer for routing, fallback, caching, cost monitoring, and latency visibility without changing the product experience.

Can we grab 15 minutes?

Sam`,
    };
  }
  return {
    subject: `${account.name} as usage scales`,
    body: `Hi,

I came across ${account.name} and had a quick question about how you are thinking about ${account.painToValidate} as usage scales.

I work with startups at Vercel, and AI Gateway could be useful there. It gives you one layer for routing, fallback, caching, cost monitoring, and latency visibility without changing the product experience.

I wanted to ask first instead of assuming the pain. Can we grab 15 minutes?

Sam`,
  };
}

export function generateLinkedIn(account: Account): string {
  if (account.slug === "cardboard") {
    return `Saksham, saw your post about Cardboard hitting its 2-week revenue goal 4 hours after launch. Congrats. I oversee Cardboard\u2019s account at Vercel and had a quick thought on Director reliability as usage scales. Worth sending over?`;
  }
  return `Hi, I work with startups at Vercel and had a quick thought on how ${account.name} is handling reliability and cost visibility as usage scales. Worth sending over?`;
}

export function generateFollowUp(account: Account): string {
  if (account.slug === "cardboard") {
    return `Saksham,

Wanted to follow up here. The reason I reached out is that Cardboard\u2019s launch momentum plus the fact that you are already running on Vercel made AI Gateway feel like a focused first conversation.

Not trying to pitch the whole platform. I was curious whether Director reliability, model fallback, cost visibility, latency, or failed generations are becoming priorities as usage scales.

Worth 15 minutes?

Sam`;
  }
  return `Hi,

Wanted to follow up here. The reason I reached out is that the signal on ${account.name} made AI Gateway feel like a focused first conversation.

Not trying to pitch the whole platform. I was curious whether ${account.painToValidate} are becoming priorities as usage scales.

Worth 15 minutes?

Sam`;
}

export function generateColdCall(account: Account): ColdCallSection[] {
  if (account.slug === "cardboard") {
    return [
      {
        label: "Opening",
        script: `Saksham, Sam from Vercel. Quick one.

We\u2019re the creators and maintainers of Next.js, and I oversee Cardboard\u2019s account here at Vercel.

I saw your post that Cardboard hit its 2-week revenue goal 4 hours after launch and that the market is pulling the product out of you. Congrats, that is awesome.

Since you\u2019re already running on Vercel, I wanted to better understand what you\u2019re focused on as Cardboard scales.

Do you have 60 seconds?`,
      },
      {
        label: "If yes",
        script: `Appreciate it. At a high level, what are you and the team most focused on right now after that launch momentum?

Is it getting more users into the product, improving activation, making the Director workflow more reliable, keeping costs under control, or something else entirely?

What\u2019s been working best so far in getting users from interest to actually creating a finished video?

And what\u2019s still more painful than you want it to be?`,
      },
      {
        label: "If pain is around reliability, cost, latency, or failed generations",
        script: `That is exactly why I reached out. I am not trying to pitch the whole platform. The specific question is whether AI Gateway can help with Director reliability and visibility as usage scales.

Would it make sense to grab 15 minutes and pressure-test that?`,
      },
    ];
  }
  return [
    {
      label: "Opening",
      script: `Hi, Sam from Vercel. Quick one.

We\u2019re the creators and maintainers of Next.js, and I work with startups here at Vercel.

I came across ${account.name} and wanted to better understand what you\u2019re focused on as the product scales.

Do you have 60 seconds?`,
    },
    {
      label: "If yes",
      script: `Appreciate it. At a high level, what are you and the team most focused on right now?

Is it getting more users into the product, improving activation, making the core workflow more reliable, keeping costs under control, or something else entirely?

And what\u2019s still more painful than you want it to be?`,
    },
    {
      label: "If pain is around reliability, cost, latency, or failed generations",
      script: `That is exactly why I reached out. I am not trying to pitch the whole platform. The specific question is whether AI Gateway can help with reliability and visibility as usage scales.

Would it make sense to grab 15 minutes and pressure-test that?`,
    },
  ];
}

export function generateObjections(account: Account): Objection[] {
  const cto =
    account.slug === "cardboard" ? "Ishan" : "your technical cofounder";
  const workflow = account.slug === "cardboard" ? "Director" : "your core AI workflow";
  return [
    {
      objection: "We already have that handled",
      response: `That makes sense. What does \u201chandled\u201d mean today? Is it provider redundancy, cost visibility, latency visibility, failure tracking, or more that it is working well enough for current usage?`,
    },
    {
      objection: "Not a priority right now",
      response: `Totally fair. What is the priority right now? Is that because ${workflow} usage is still early, or because the team already feels good about the model layer?`,
    },
    {
      objection: "Send me something",
      response: `Absolutely. So I do not send something generic, what should I make it about? Model reliability, cost visibility, latency, failed generations, or something else?`,
    },
    {
      objection: "Talk to my CTO",
      response: `That makes sense. I figured ${cto} may be the right person for the technical side. Before I reach out to him, what would make this worth his time?`,
    },
    {
      objection: "What is AI Gateway?",
      response: `AI Gateway is one control layer for model traffic. For ${account.name}, the relevant question is whether ${workflow} is important enough that you want more visibility into routing, fallback, caching, cost, and latency.`,
    },
    {
      objection: "We are too early",
      response:
        account.slug === "cardboard"
          ? `Maybe. The only reason I would push a little is that your own post makes it sound like the market is pulling you forward faster than expected. You may be early as a company, but not necessarily early from a usage-scaling standpoint.`
          : `Maybe. The only reason I would push a little is that the signal we saw suggests usage may be moving faster than expected. You may be early as a company, but not necessarily early from a usage-scaling standpoint.`,
    },
  ];
}

export function generateAEHandoff(account: Account): string {
  if (account.slug === "cardboard") {
    return `AE HANDOFF \u2014 CARDBOARD

Account: Cardboard
Contact: Saksham Aggarwal, CEO + Cofounder
Technical route: Ishan Sharma, CTO
Existing context: Cardboard is already running on Vercel
Founder signal: 2-week revenue goal hit 4 hours after launch and market pulling product forward
First wedge: AI Gateway
Pain to validate: Director reliability, model fallback, cost per workflow, latency, and failed generations
Expansion paths: BotID/WAF, Workflows, Observability, Next.js, Preview Deployments
Next step: 15-minute discovery call, then technical follow-up if pain is real

Meeting Objective:
Validate whether Director reliability, model fallback, cost visibility, latency monitoring, or failed-generation visibility is a real priority for Cardboard right now.

Success Condition:
If pain is real, book technical follow-up with Saksham, Ishan, and the Vercel Startups / AE team.

Founder signal tells us why now. Existing Vercel account context gives us permission to reach out. AI Gateway gives us the first wedge.`;
  }
  return `AE HANDOFF \u2014 ${account.name.toUpperCase()}

Account: ${account.name}
Contact: ${account.buyer.name}, ${account.buyer.title}
Technical route: ${account.technicalRoute.name}, ${account.technicalRoute.title}
Existing context: ${account.vercelContext}
Signal: ${account.founderSignal}
First wedge: ${account.firstWedge.name}
Pain to validate: ${account.painToValidate}
Expansion paths: ${account.expansionPaths.join(", ")}
Next step: 15-minute discovery call, then technical follow-up if pain is real

Meeting Objective:
Validate whether ${account.painToValidate} are real priorities for ${account.name} right now.

Success Condition:
If pain is real, book technical follow-up with the founding team and the Vercel Startups / AE team.`;
}

/** Assemble the full GTM motion for an account. Deterministic mock. */
export function generateMotion(account: Account): Motion {
  return {
    account,
    email: generateEmail(account),
    linkedin: generateLinkedIn(account),
    followUp: generateFollowUp(account),
    coldCall: generateColdCall(account),
    objections: generateObjections(account),
    handoff: generateAEHandoff(account),
  };
}
