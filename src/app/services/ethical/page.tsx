import type { Metadata } from "next";
import EthicalRecruitment from "@/screens/EthicalRecruitment";

export const metadata: Metadata = {
  title: "Ethical Recruitment",
  description:
    "Fair, transparent and compliant hiring practices at every step.",
};

export default function Page() {
  return <EthicalRecruitment />;
}
