import { Reveal } from "../Reveal";
import { useAnimeCounter } from "../../hooks/useAnimeCounter";
import { StatusChip } from "./StatusChip";
import { DOCUMENTED_STATS, SELF_REPORTED_STATS, REPORTED_AS_OF, type Stat } from "../../data/impactStats";

export function StatTile({ stat, showSource = false }: { stat: Stat; showSource?: boolean }) {
  const { ref, value } = useAnimeCounter(stat.value);
  return (
    <div className="h-full rounded-2xl border border-black/5 bg-white p-6 text-center shadow-sm">
      <div
        ref={ref as React.RefObject<HTMLDivElement>}
        className="font-display text-3xl sm:text-4xl font-semibold text-primary"
      >
        {value}
        {stat.suffix ?? ""}
      </div>
      <div className="mt-2 text-xs uppercase tracking-wide text-muted-foreground">{stat.label}</div>
      <div className="mt-3">
        <StatusChip status={stat.status} asOf={stat.asOf} />
      </div>
      {showSource && <p className="mt-3 text-xs text-muted-foreground leading-relaxed">{stat.source}</p>}
    </div>
  );
}

/** Documented figures first, then the organizer's own reach counts with a clear label. */
export function ImpactStrip({ showSource = false }: { showSource?: boolean }) {
  const stats = [...DOCUMENTED_STATS, ...SELF_REPORTED_STATS];
  return (
    <div>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
        {stats.map((s, i) => (
          <Reveal key={s.id} delay={i * 50}>
            <StatTile stat={s} showSource={showSource} />
          </Reveal>
        ))}
      </div>
      <p className="mt-4 max-w-3xl text-xs text-muted-foreground leading-relaxed">
        Documented figures are counted from the records on this site. Participants and countries are the
        organizer's own count as of {REPORTED_AS_OF} and have not yet been matched to per-session attendance.
      </p>
    </div>
  );
}
