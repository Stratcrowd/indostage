import type { Metadata } from "next";
import { Cinzel, Tiro_Devanagari_Marathi } from "next/font/google";
import { Presentation } from "@/components/Presentation";
import "./presentation.css";

const cinzel = Cinzel({ variable: "--font-cinzel", subsets: ["latin"], weight: ["500", "600", "700"] });
const tiro = Tiro_Devanagari_Marathi({ variable: "--font-tiro", subsets: ["devanagari", "latin"], weight: "400" });

export const metadata: Metadata = {
  title: "Gyansurya — Presentation",
  description: "A grand dance-drama on the life of Dr. B. R. Ambedkar. Presentation by IndoStage.",
  robots: { index: false, follow: false },
};

export default function GyansuryaPage() {
  return (
    <div className={`${cinzel.variable} ${tiro.variable}`}>
      <Presentation />
    </div>
  );
}
