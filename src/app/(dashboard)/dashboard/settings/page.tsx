import type { Metadata } from "next";
import { Plug, Users } from "lucide-react";
import { PageHeader } from "@/components/dashboard/page-header";
import { Card, CardHeader } from "@/components/ui/card";
import { integrations, team } from "@/data/platform";

export const metadata: Metadata = { title: "Settings" };

export default function SettingsPage() {
  return (
    <div className="mx-auto max-w-[1200px] space-y-6">
      <PageHeader href="/dashboard/settings" />

      <Card>
        <CardHeader title="Workspace" />
        <dl className="grid gap-px bg-border sm:grid-cols-3">
          {[
            ["Workspace name", "Acme Security"],
            ["Region", "EU (Frankfurt)"],
            ["Data retention", "90 days"],
          ].map(([k, v]) => (
            <div key={k} className="bg-surface px-5 py-4">
              <dt className="text-xs text-subtle">{k}</dt>
              <dd className="mt-1 text-sm">{v}</dd>
            </div>
          ))}
        </dl>
      </Card>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader title="Integrations" icon={<Plug className="size-4" />} />
          <ul className="divide-y divide-border">
            {integrations.map((i) => (
              <li key={i.name} className="flex items-center justify-between px-5 py-3.5">
                <div>
                  <p className="text-sm">{i.name}</p>
                  <p className="text-xs text-subtle">{i.category}</p>
                </div>
                {i.connected ? (
                  <span className="flex items-center gap-1.5 text-xs text-muted"><span className="size-1.5 rounded-full bg-ok" />Connected</span>
                ) : (
                  <button className="rounded-md border border-border-strong px-3 py-1 text-xs text-fg hover:bg-surface-2">Connect</button>
                )}
              </li>
            ))}
          </ul>
        </Card>
        <Card>
          <CardHeader title="Team" icon={<Users className="size-4" />} />
          <ul className="divide-y divide-border">
            {team.map((m) => (
              <li key={m.email} className="flex items-center justify-between px-5 py-3.5">
                <div className="flex items-center gap-3">
                  <span className="grid size-8 place-items-center rounded-full border border-border-strong bg-surface-2 text-xs text-silver">
                    {m.name.split(" ").map((n) => n[0]).join("")}
                  </span>
                  <div>
                    <p className="text-sm">{m.name}</p>
                    <p className="text-xs text-subtle">{m.email}</p>
                  </div>
                </div>
                <span className="text-xs text-muted">{m.role}</span>
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </div>
  );
}
