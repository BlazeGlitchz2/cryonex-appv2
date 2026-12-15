import "server-only";
import { SCIENCE_OBJECTIVES } from "@/lib/data/g9-british-sem1/sciences";
import { CORE_OBJECTIVES } from "@/lib/data/g9-british-sem1/core-subjects";
import { LANGUAGE_OBJECTIVES } from "@/lib/data/g9-british-sem1/languages";
import { EXPLANATION_ENRICHMENT } from "@/lib/data/g9-british-sem1/explanation-enrichment";
import type { StudyObjective } from "@/lib/types/cryonex";

const rawObjectives: StudyObjective[] = [
  ...SCIENCE_OBJECTIVES,
  ...CORE_OBJECTIVES,
  ...LANGUAGE_OBJECTIVES,
];

export const SEED_OBJECTIVES: StudyObjective[] = rawObjectives.map((objective) => {
  const extra = EXPLANATION_ENRICHMENT[objective.id];
  if (!objective.explanation || !extra) return objective;
  return {
    ...objective,
    explanation: {
      ...objective.explanation,
      overview: `${objective.explanation.overview} ${extra.overviewAddendum}`,
      keyPoints: [...objective.explanation.keyPoints, ...extra.keyPoints],
      workedExample: {
        ...objective.explanation.workedExample,
        steps: [...objective.explanation.workedExample.steps, ...extra.steps],
      },
    },
  };
});
