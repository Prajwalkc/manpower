import { Commitment, ContactBlock, HomeHero, Process, RequestSection, Scope, Trust } from "@/components/site/Sections";

export default function Page() {
  return (
    <>
      <HomeHero />
      <RequestSection />
      <Commitment />
      <Scope />
      <Process />
      <Trust />
      <ContactBlock />
    </>
  );
}
