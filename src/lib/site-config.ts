/** Central brand + navigation config. Rename the product here. */
export const siteConfig = {
  name: "Aegis AI",
  tagline: "The autonomous defense agent for AI systems",
  description:
    "Aegis AI detects and neutralizes prompt injection, jailbreaks, data exfiltration, model theft and rogue agent behavior in real time.",
  nav: [
    { label: "Platform", href: "#platform" },
    { label: "How it works", href: "#how" },
    { label: "Command center", href: "#command" },
    { label: "Threat map", href: "#threats" },
  ],
} as const;
