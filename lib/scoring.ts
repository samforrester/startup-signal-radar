import type { Account, AccountScores } from "./accounts";

export interface ScoreRow {
  label: string;
  value: number;
}

/** Deterministic score breakdown for an account. */
export function scoreAccount(account: Account): AccountScores {
  return account.scores;
}

export function scoreRows(account: Account): ScoreRow[] {
  const s = account.scores;
  return [
    { label: "Overall Fit", value: s.overall },
    { label: "Why this company", value: s.whyThisCompany },
    { label: "Why now", value: s.whyNow },
    { label: "Vercel fit", value: s.vercelFit },
    { label: "First wedge clarity", value: s.wedgeClarity },
    { label: "AE handoff quality", value: s.handoffQuality },
  ];
}

export function headlineStats(account: Account): ScoreRow[] {
  const s = account.scores;
  return [
    { label: "Motion Score", value: s.overall },
    { label: "Why Now", value: s.whyNow },
    { label: "Vercel Fit", value: s.vercelFit },
    { label: "Wedge Clarity", value: s.wedgeClarity },
  ];
}
