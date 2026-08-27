import type { Metadata } from "next";
import DocumentationSupport from "@/screens/DocumentationSupport";

export const metadata: Metadata = {
  title: "Documentation Support",
  description:
    "Visa, permits and paperwork handled end to end for workers and employers.",
};

export default function Page() {
  return <DocumentationSupport />;
}
