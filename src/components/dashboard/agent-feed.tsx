import { agentEvents } from "@/data/mock";
import { cn } from "@/lib/utils";

const dot = {
  info: "bg-slate",
  success: "bg-ok",
  warn: "bg-medium",
  danger: "bg-critical",
} as const;

export function AgentFeed({ limit = agentEvents.length }: { limit?: number }) {
  return (
    <ol className="relative space-y-4 before:absolute before:top-1 before:bottom-1 before:left-[3px] before:w-px before:bg-border">
      {[...agentEvents].reverse().slice(0, limit).map((e) => (
        <li key={e.id} className="relative pl-5">
          <span className={cn("absolute top-1.5 left-0 size-[7px] rounded-full ring-4 ring-surface", dot[e.tone])} />
          <p className="text-xs">
            <span className="font-medium text-brand">{e.agent}</span>
            <span className="ml-2 font-mono text-subtle">{e.time}</span>
          </p>
          <p className="mt-0.5 text-xs leading-relaxed text-muted">{e.message}</p>
        </li>
      ))}
    </ol>
  );
}
