import type { Metadata } from "next";
import { Presentation } from "@/components/Presentation";

export const metadata: Metadata = {
  title: "Gyansurya — Presentation",
  description: "A grand dance-drama on the life of Dr. B. R. Ambedkar. Presentation by IndoStage.",
  robots: { index: false, follow: false },
};

export default function GyansuryaPage() {
  return <Presentation />;
}
