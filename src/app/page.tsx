import WorkerServices from "@/components/site/WorkerServices";
import { Commitment, ContactBlock, HomeHero, Process, RequestSection, Scope, Trust } from "@/components/site/Sections";

export default function Page() {
  return (
    <>
      <HomeHero />
      <WorkerServices />
      <RequestSection />
      <Commitment />
      <Scope regional />
      <Process />
      <Trust />
      <ContactBlock />
    </>
  );
}
