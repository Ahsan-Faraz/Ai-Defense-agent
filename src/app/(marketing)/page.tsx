import { Hero } from "@/components/landing/hero";
import { TrustBar } from "@/components/landing/trust-bar";
import { Platform } from "@/components/landing/platform";
import { DefenseLoop } from "@/components/landing/defense-loop";
import { CommandCenter } from "@/components/landing/command-center";
import { Results } from "@/components/landing/results";
import { Cta } from "@/components/landing/cta";

export default function LandingPage() {
  return (
    <>
      <Hero />
      <TrustBar />
      <Platform />
      <DefenseLoop />
      <CommandCenter />
      <Results />
      <Cta />
    </>
  );
}
