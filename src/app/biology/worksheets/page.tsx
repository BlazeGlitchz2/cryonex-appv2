import type { Metadata } from "next";
import { BiologyWorksheetDesk } from "./biology-worksheet-desk";

export const metadata: Metadata = {
  title: "Biology Past-Paper Worksheets (Ch. 4–7) · Cryonex Study",
  description:
    "Cambridge IGCSE Biology 0610 Chapter 4–7 MCQs and Paper 4 Extended Structured questions with step-by-step Cambridge Worked Solutions and Fish Audio narration.",
  robots: { index: false, follow: false },
};

export default function BiologyWorksheetsPage() {
  return <BiologyWorksheetDesk />;
}
