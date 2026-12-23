export type ChemistryDiagramId =
  | "bond-ionic" | "bond-covalent" | "bond-structures"
  | "formula-charge" | "formula-balance" | "formula-ionic" | "formula-model" | "formula-group"
  | "calc-mass" | "calc-ratio" | "calc-volume" | "calc-composition" | "calc-yield";

export interface ChemistryStep {
  id: string;
  title: string;
  goal: string;
  pages: string;
  diagram: ChemistryDiagramId;
  explanation: { heading: string; body: string }[];
  worked: { prompt: string; steps: string[]; answer: string };
  check: { prompt: string; choices: string[]; correct: number; feedback: string[] };
  takeaway: string;
}

export interface ChemistryGuidedLesson {
  title: string;
  steps: ChemistryStep[];
}
