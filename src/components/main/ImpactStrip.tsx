import { Reveal } from "../Reveal";
import { useAnimeCounter } from "../../hooks/useAnimeCounter";
import { DOCUMENTED_STATS, SELF_REPORTED_STATS, type Stat } from "../../data/impactStats";

export function StatTile({ stat }: { stat: Stat }) {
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
      {stat.note && <p className="mt-2 text-[11px] text-muted-foreground/80">{stat.note}</p>}
    </div>
  );
}

export function ImpactStrip() {
  const stats = [...DOCUMENTED_STATS, ...SELF_REPORTED_STATS];
  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
      {stats.map((s, i) => (
        <Reveal key={s.id} delay={i * 50}>
          <StatTile stat={s} />
        </Reveal>
      ))}
    </div>
  );
}
