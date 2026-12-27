import { Commitment, ContactBlock, HomeHero, Process, RequestSection, Scope, SeekersBand, Trust } from "@/components/site/Sections";

export default function Page() {
  return (
    <>
      <HomeHero />
      <RequestSection />
      <Commitment />
      <Scope regional />
      <Process />
      <Trust />
      <SeekersBand />
      <ContactBlock />
    </>
  );
}
