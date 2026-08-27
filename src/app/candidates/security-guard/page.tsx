import type { Metadata } from "next";
import SecurityGuard from "@/screens/candidates/SecurityGuard";

export const metadata: Metadata = {
  title: "Security Guard Candidates",
  description:
    "Trained security guards available for international placement.",
};

export default function Page() {
  return <SecurityGuard />;
}
