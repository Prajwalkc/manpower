import type { Metadata } from "next";
import SkillsTraining from "@/screens/SkillsTraining";

export const metadata: Metadata = {
  title: "Skills Training",
  description:
    "Professional development and pre-departure training for placed candidates.",
};

export default function Page() {
  return <SkillsTraining />;
}
