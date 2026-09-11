import { About } from "@/components/About";
import { CtaBand } from "@/components/CtaBand";
import { Credentials } from "@/components/Credentials";
import { Hero } from "@/components/Hero";
import { OfficesStrip } from "@/components/OfficesStrip";
import { ServicesOverview } from "@/components/ServicesOverview";

export default function Home() {
  return (
    <>
      <Hero />
      <Credentials />
      <About />
      <ServicesOverview />
      <OfficesStrip />
      <CtaBand />
    </>
  );
}
