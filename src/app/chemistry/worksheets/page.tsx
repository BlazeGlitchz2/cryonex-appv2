import type { Metadata } from "next";
import { ChemistryWorksheetDesk } from "./chemistry-worksheet-desk";

export const metadata: Metadata = {
  title: "Chemistry Past-Paper Worksheets (Ch. 3–5) · Cryonex Study",
  description:
    "Cambridge IGCSE Chemistry 0620 past-paper MCQs and Paper 4 Extended structured questions for Chapters 3–5 with worked solutions, self-marking rubrics, and Fish Audio.",
};

export default function ChemistryWorksheetsPage() {
  return <ChemistryWorksheetDesk />;
}
