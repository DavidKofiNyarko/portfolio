import { ScrollProgressBar } from "@/components/layout/ScrollProgressBar";
import { ScrollTopButton } from "@/components/layout/ScrollTopButton";
import { SideNav } from "@/components/layout/SideNav";
import { Cover } from "@/components/sections/Cover";
import { ExecutiveSummary } from "@/components/sections/ExecutiveSummary";
import { Competencies } from "@/components/sections/Competencies";
import { TechStack } from "@/components/sections/TechStack";
import { Process } from "@/components/sections/Process";
import { OmniMediaPlatform } from "@/components/sections/projects/OmniMediaPlatform";
import { OmniMediaAPI } from "@/components/sections/projects/OmniMediaAPI";
import { BuzzPlatform } from "@/components/sections/projects/BuzzPlatform";
import { PaymentEngine } from "@/components/sections/projects/PaymentEngine";
import { AgriPath } from "@/components/sections/projects/AgriPath";
import { Clinic } from "@/components/sections/projects/Clinic";
import { ArchitecturePrinciples } from "@/components/sections/ArchitecturePrinciples";
import { Infrastructure } from "@/components/sections/Infrastructure";
import { Highlights } from "@/components/sections/Highlights";
import { Contact } from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <ScrollProgressBar />
      <SideNav />
      <ScrollTopButton />

      <main>
        <Cover />
        <ExecutiveSummary />
        <Competencies />
        <TechStack />
        <Process />
        <OmniMediaPlatform />
        <OmniMediaAPI />
        <BuzzPlatform />
        <PaymentEngine />
        <AgriPath />
        <Clinic />
        <ArchitecturePrinciples />
        <Infrastructure />
        <Highlights />
        <Contact />
      </main>
    </>
  );
}
