import type { Metadata } from "next";
import { MathWorksheetDesk } from "./math-worksheet-desk";

export const metadata: Metadata = {
  title: "Mathematics Past-Paper Worksheets (Ch. 3 & 5) · Cryonex Study",
  description:
    "Cambridge IGCSE Mathematics 0580 past-paper non-calculator drills and Paper 2/4 Extended structured questions for Chapters 3 & 5 with worked solutions, self-marking rubrics, and Fish Audio.",
};

export default function MathWorksheetsPage() {
  return <MathWorksheetDesk />;
}
