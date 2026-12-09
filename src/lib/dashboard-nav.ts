import {
  Bot,
  Boxes,
  Crosshair,
  LayoutDashboard,
  Radar,
  ScrollText,
  Settings,
  ShieldHalf,
  type LucideIcon,
} from "lucide-react";

export interface DashboardNavItem {
  label: string;
  href: string;
  icon: LucideIcon;
  description: string;
}

/** Single source of truth for dashboard routes (sidebar, topbar titles, page headers). */
export const dashboardNav: DashboardNavItem[] = [
  { label: "Overview", href: "/dashboard", icon: LayoutDashboard, description: "Security posture across every AI asset" },
  { label: "Discovery", href: "/dashboard/discovery", icon: Radar, description: "Inventory of LLM apps, models, agents and endpoints" },
  { label: "Runtime Protection", href: "/dashboard/runtime", icon: ShieldHalf, description: "Live detections on prompts, responses and tool calls" },
  { label: "Supply Chain", href: "/dashboard/supply-chain", icon: Boxes, description: "Model and dataset scans before deployment" },
  { label: "Defense Agents", href: "/dashboard/agents", icon: Bot, description: "Status and actions of the autonomous agents" },
  { label: "Attack Simulation", href: "/dashboard/simulation", icon: Crosshair, description: "Continuous red-team campaigns against your AI" },
  { label: "Policies", href: "/dashboard/policies", icon: ScrollText, description: "Guardrails enforced at runtime" },
];

export const settingsNav: DashboardNavItem = {
  label: "Settings",
  href: "/dashboard/settings",
  icon: Settings,
  description: "Workspace, integrations and team",
};

export function findNavItem(pathname: string) {
  return [...dashboardNav, settingsNav].find((i) => i.href === pathname);
}
