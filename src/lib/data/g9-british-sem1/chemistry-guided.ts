import { bondingSteps } from "./chemistry-bonding";
import { equationSteps } from "./chemistry-equations";
import { calculationSteps } from "./chemistry-calculations";
import type { ChemistryGuidedLesson } from "./chemistry-guided-types";

const chemistryGuided: ReadonlyMap<string, ChemistryGuidedLesson> = new Map([
  ["chem-ch3-bonding", { title: "Chemical bonding", steps: bondingSteps }],
  ["chem-ch4-formulae", { title: "Chemical formulae and equations", steps: equationSteps }],
  ["chem-ch5-calc", { title: "Chemical calculations", steps: calculationSteps }],
]);

export function getChemistryLesson(lessonId: string): ChemistryGuidedLesson | undefined {
  return chemistryGuided.get(lessonId);
}
