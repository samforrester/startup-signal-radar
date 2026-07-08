type Tone = "neutral" | "success" | "warning" | "info";

const TONES: Record<Tone, string> = {
  neutral: "border-neutral-800 bg-neutral-900 text-neutral-300",
  success: "border-emerald-900/60 bg-emerald-950/40 text-emerald-400",
  warning: "border-amber-900/60 bg-amber-950/40 text-amber-400",
  info: "border-neutral-700 bg-neutral-900 text-neutral-100",
};

const DOTS: Record<Tone, string> = {
  neutral: "bg-neutral-500",
  success: "bg-emerald-500",
  warning: "bg-amber-500",
  info: "bg-neutral-200",
};

export function toneForStatus(status: string): Tone {
  if (/ready/i.test(status)) return "success";
  if (/validated|enriched/i.test(status)) return "info";
  if (/draft|needs review/i.test(status)) return "warning";
  return "neutral";
}

export function StatusBadge({
  children,
  tone = "neutral",
  dot = true,
}: {
  children: React.ReactNode;
  tone?: Tone;
  dot?: boolean;
}) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 text-[11px] font-medium leading-4 ${TONES[tone]}`}
    >
      {dot && <span className={`h-1.5 w-1.5 rounded-full ${DOTS[tone]}`} />}
      {children}
    </span>
  );
}
