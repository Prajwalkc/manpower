import type { Metadata } from "next";
import InternationalPlacement from "@/screens/InternationalPlacement";

export const metadata: Metadata = {
  title: "International Placement",
  description:
    "Global job opportunities for skilled and semi-skilled Nepali workers.",
};

export default function Page() {
  return <InternationalPlacement />;
}
