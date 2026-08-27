import type { Metadata } from "next";
import RecruitmentAndSelection from "@/screens/RecruitmentAndSelection";

export const metadata: Metadata = {
  title: "Recruitment & Selection",
  description:
    "Sourcing, screening and placing the right talent for your organisation.",
};

export default function Page() {
  return <RecruitmentAndSelection />;
}
