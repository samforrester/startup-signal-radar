export interface EnrichedAccount {
  id: string;
  slug: string;
  company: string;
  website: string;
  fundingRaisedM: number;
  series: string;
  category: string;
  likelyBuyer: string;
  wedge: string;
  fitScore: number;
  status: "Enriched" | "Needs review";
}

const SERIES_LADDER = ["Pre-seed", "Seed", "Series A", "Series B", "Series C"];

const CATEGORIES = [
  "AI-native dev tool",
  "Agentic workflow platform",
  "Consumer AI app",
  "AI video / media",
  "Vertical AI SaaS",
  "AI infrastructure",
];

const BUYERS = [
  "Founder / CEO",
  "CTO / Cofounder",
  "VP Engineering",
  "Head of Platform",
];

const WEDGES = [
  "AI Gateway",
  "Next.js / Observability",
  "BotID/WAF",
  "Workflows",
  "Fluid Compute",
];

/** Deterministic string hash so the same company always enriches identically. */
function hash(str: string): number {
  let h = 0;
  for (let i = 0; i < str.length; i++) {
    h = (h * 31 + str.charCodeAt(i)) >>> 0;
  }
  return h;
}

export function slugify(name: string): string {
  return (
    name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "") || "custom"
  );
}

function looksLikeUrl(value: string): boolean {
  return /\.[a-z]{2,}($|\/)/i.test(value.trim());
}

function cleanCompanyName(raw: string): string {
  let name = raw
    .replace(/^https?:\/\//i, "")
    .replace(/^www\./i, "")
    .trim();
  if (looksLikeUrl(name)) {
    name = name.split("/")[0].split(".")[0];
  }
  name = name
    .replace(/\b(inc|llc|ltd|corp|co|gmbh)\.?$/i, "")
    .replace(/[|,;].*$/, "")
    .replace(/\s+/g, " ")
    .trim();
  return name
    .split(" ")
    .map((w) =>
      w.length <= 3 && w === w.toUpperCase()
        ? w
        : w.charAt(0).toUpperCase() + w.slice(1),
    )
    .join(" ");
}

/** UI chrome and metadata lines from LinkedIn / Sales Navigator page pastes. */
const NOISE_LINE =
  /^(save( to list)?|unsave|crm|about:?|show more|search results|exclude\/out|are these results helpful\??|view current employees|upload csv|load sample list|paste account list|hiring on linkedin|\d+m?\+? results?|\d+ senior leadership hires?|account has (high|moderate|low) buyer intent|\d+)$/i;

const NOISE_PATTERNS = [
  /\d+\s+employees on linkedin/i,
  /^add\s.+\sto selection$/i,
  /show more$/i,
];

/**
 * Parse a messy pasted list or CSV export (Salesforce / Sales Navigator style).
 * Takes the first non-empty cell of each row as the company, ignores obvious
 * header rows and LinkedIn UI noise, and dedupes by cleaned name.
 *
 * This is the deterministic fallback; when AI Gateway is connected the server
 * extracts companies from the raw paste with the model instead.
 */
export function parseCompanyList(input: string): string[] {
  const HEADER_WORDS =
    /^(account name|company|company name|name|account|organization|website|url|employees|industry|owner)$/i;
  const seen = new Set<string>();
  const companies: string[] = [];

  for (const rawLine of input.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line) continue;
    if (NOISE_PATTERNS.some((p) => p.test(line))) continue;
    const cells = line.split(/\t|,|;/).map((c) => c.replace(/^"|"$/g, "").trim());
    const first = cells.find((c) => c.length > 0);
    if (!first) continue;
    if (HEADER_WORDS.test(first) || NOISE_LINE.test(first)) continue;
    // Sentence fragments from descriptions/taglines are not company names.
    if (first.split(/\s+/).length > 6) continue;
    const cleaned = cleanCompanyName(first);
    if (!cleaned || cleaned.length < 2) continue;
    const key = cleaned.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    companies.push(cleaned);
  }
  return companies;
}

/** Deterministic mock enrichment. Real integration point: replace with API calls. */
export function enrichCompany(company: string): EnrichedAccount {
  const slug = slugify(company);
  const isCardboard = slug === "cardboard";
  const h = hash(slug);

  if (isCardboard) {
    return {
      id: slug,
      slug,
      company: "Cardboard",
      website: "usecardboard.com",
      fundingRaisedM: 4.2,
      series: "Seed",
      category: "AI video / media",
      likelyBuyer: "Founder / CEO",
      wedge: "AI Gateway",
      fitScore: 94,
      status: "Enriched",
    };
  }

  const seriesIdx = h % SERIES_LADDER.length;
  const fundingBase = [0.8, 3.5, 14, 38, 75][seriesIdx];
  const funding =
    Math.round((fundingBase + ((h >> 4) % 40) / 10) * 10) / 10;

  return {
    id: slug,
    slug,
    company,
    website: `${slug.replace(/-/g, "")}.com`,
    fundingRaisedM: funding,
    series: SERIES_LADDER[seriesIdx],
    category: CATEGORIES[(h >> 2) % CATEGORIES.length],
    likelyBuyer: BUYERS[(h >> 6) % BUYERS.length],
    wedge: WEDGES[(h >> 8) % WEDGES.length],
    fitScore: 62 + ((h >> 3) % 34),
    status: (h >> 5) % 5 === 0 ? "Needs review" : "Enriched",
  };
}

export function enrichCompanies(companies: string[]): EnrichedAccount[] {
  return companies
    .map(enrichCompany)
    .sort((a, b) => b.fitScore - a.fitScore);
}

export const SAMPLE_PASTE = `Account Name\tWebsite\tEmployees\tIndustry
Cardboard\tusecardboard.com\t8\tAI Video
Trellis AI\ttrellisai.com\t14\tDev Tools
Fathom Labs, Inc.\t\t22\tAI Infrastructure
Willow Health\twillowhealth.io\t35\tVertical SaaS
PixelForge\t\t6\tConsumer AI
Northbeam Data\tnorthbeamdata.com\t48\tAnalytics
Quill & Co\t\t11\tAI Writing
Vantage Robotics LLC\t\t60\tRobotics`;
