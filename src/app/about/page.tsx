import type { Metadata } from "next";
import About from "@/screens/About";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Over 20 years connecting skilled Nepali professionals with trusted employers worldwide.",
};

export default function Page() {
  return <About />;
}
