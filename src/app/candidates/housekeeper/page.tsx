import type { Metadata } from "next";
import Housekeeper from "@/screens/candidates/Housekeeper";

export const metadata: Metadata = {
  title: "Housekeeper Candidates",
  description:
    "Experienced housekeeping staff available for international placement.",
};

export default function Page() {
  return <Housekeeper />;
}
