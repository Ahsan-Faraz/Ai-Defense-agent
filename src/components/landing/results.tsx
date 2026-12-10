import { Reveal } from "@/components/shared/reveal";
import { campaign, campaignTotals, outcomeInfo } from "@/data/alpha";

const before = campaignTotals("before");
const after = campaignTotals("after");
const total = campaign.length;
const keys = ["stopped", "detected", "missed"] as const;

function Bar({ label, t }: { label: string; t: typeof before }) {
  return (
    <div>
      <div className="flex items-baseline justify-between text-sm">
        <span className="text-muted">{label}</span>
        <span className="font-mono text-fg">
          {t.stopped} of {total} stopped
        </span>
      </div>
      <div className="clay-well mt-3 flex h-5 gap-0.5 overflow-hidden rounded-full p-0.5">
        {keys.map((k) =>
          t[k] ? <span key={k} className="h-full rounded-full" style={{ width: `${(t[k] / total) * 100}%`, background: outcomeInfo[k].color }} /> : null,
        )}
      </div>
    </div>
  );
}

/** Honest proof: the replayable lab campaign, before and after the last change. */
export function Results() {
  const stats = [
    { value: `${before.missed} → ${after.missed}`, label: "attack scenarios missed, out of 25" },
    { value: "6.9 s", label: "median from first packet to router block" },
    { value: `${before.detected + before.stopped} → ${after.detected + after.stopped}`, label: "attacks seen by the sensor or audit rules" },
  ];
  return (
    <section id="results" className="mx-auto max-w-7xl px-6 py-20 md:py-28">
      <Reveal className="grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-end">
        <div>
          <p className="font-mono text-xs text-brand">/ results</p>
          <h2 className="mt-4 text-4xl leading-[1.05] font-semibold tracking-[-0.03em] sm:text-5xl">
            Tested against 25 attacks.
            <br />
            <span className="text-subtle">Not a slide deck.</span>
          </h2>
        </div>
        <p className="max-w-md text-muted lg:justify-self-end">
          Every change is checked by replaying the same attack campaign in the lab. Here is the last run, before and
          after, with the misses left in.
        </p>
      </Reveal>

      <Reveal delay={100} className="mt-10 grid gap-4 md:mt-14 lg:grid-cols-[1.3fr_1fr]">
        <div className="clay flex flex-col justify-center gap-8 !rounded-[28px] p-6 sm:p-10">
          <Bar label="9 Dec · before" t={before} />
          <Bar label="10 Dec · after" t={after} />
          <ul className="flex flex-wrap gap-x-5 gap-y-2 pt-1 text-xs text-muted">
            {keys.map((k) => (
              <li key={k} className="flex items-center gap-2">
                <span className="size-2 rounded-full" style={{ background: outcomeInfo[k].color }} />
                {outcomeInfo[k].label}
              </li>
            ))}
          </ul>
        </div>
        <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
          {stats.map((s) => (
            <div key={s.label} className="clay flex flex-col justify-center !rounded-[24px] p-6">
              <p className="text-3xl font-medium tracking-[-0.03em] text-fg tabular-nums">{s.value}</p>
              <p className="mt-1.5 text-sm text-muted">{s.label}</p>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
