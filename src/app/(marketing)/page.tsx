import { Hero } from "@/components/landing/hero";
import { TrustBar } from "@/components/landing/trust-bar";
import { Platform } from "@/components/landing/platform";
import { DefenseLoop } from "@/components/landing/defense-loop";
import { CommandCenter } from "@/components/landing/command-center";
import { GlobeSection } from "@/components/landing/globe-section";
import { Testimonial } from "@/components/landing/testimonial";
import { Cta } from "@/components/landing/cta";
import { Reveal } from "@/components/shared/reveal";

export default function LandingPage() {
  return (
    <>
      <Hero />
      <TrustBar />
      <Platform />
      <DefenseLoop />
      <CommandCenter />
      <Reveal><GlobeSection /></Reveal>
      <Testimonial />
      <Cta />
    </>
  );
}
