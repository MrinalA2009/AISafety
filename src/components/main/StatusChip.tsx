import type { StatStatus } from "../../data/impactStats";

const LABELS: Record<StatStatus, string> = {
  documented: "Documented",
  "self-reported": "Self-reported",
};

/** Small label that tells readers how well a number is supported. */
export function StatusChip({ status, asOf }: { status: StatStatus; asOf?: string }) {
  const documented = status === "documented";
  return (
    <span
      className={`inline-block rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
        documented ? "bg-primary/10 text-primary" : "bg-amber-100 text-amber-900"
      }`}
    >
      {LABELS[status]}
      {asOf ? `, as of ${asOf}` : ""}
    </span>
  );
}
