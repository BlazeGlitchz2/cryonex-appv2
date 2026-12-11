"use client";

import type { ReactNode } from "react";
import { Sparkles } from "lucide-react";
import {
  ElectrolysisCellDiagram,
  EnergyOriginDiagram,
  EnzymeTemperatureDiagram,
  FoodTestsDiagram,
  HookesLawInteractiveDiagram,
  HumanDigestionDiagram,
  IonicCrossFormulaDiagram,
  IonicLatticeDiagram,
  MoleConverterDiagram,
  MomentsInteractiveDiagram,
  PhotosynthesisLimitingDiagram,
  SankeyEnergyDiagram,
  WorkDoneInteractiveDiagram,
} from "./diagrams/ScienceDiagrams";
import {
  BusinessHrmPyramidDiagram,
  BusinessStakeholdersDiagram,
  CircleSectorDiagram,
  DatabaseErDiagram,
  EnglishFigurativeDiagram,
  EnglishGrammarDiagram,
  EnglishReadingDiagram,
  EnglishVocabDiagram,
  EnglishWritingBlueprintDiagram,
  MicroprocessorLoopDiagram,
  NetworkSwitchRouterDiagram,
  OrgStructureDiagram,
  ParallelAnglesDiagram,
  ReversePercentageDiagram,
  StandardFormDiagram,
} from "./diagrams/CoreDiagrams";
import {
  ArabicAlifDecisionDiagram,
  ArabicHalTamyeezDiagram,
  ArabicSalmanChecklistDiagram,
  ArabicShartTafdeelDiagram,
  ArabicTabeerArchitectDiagram,
  AslHabitsDiagram,
  AslStoryArcDiagram,
  FrenchBodyPainDiagram,
  FrenchDemonstrativesDiagram,
  FrenchPartitiveDiagram,
  FrenchWritingMealsDiagram,
  UrduEssayDiagram,
  UrduTafheemDiagram,
} from "./diagrams/LanguageDiagrams";

const DIAGRAM_MAP: Record<string, () => ReactNode> = {
  // Physics (0625)
  "phys-ch4-moments": () => <MomentsInteractiveDiagram />,
  "phys-ch5-matter": () => <HookesLawInteractiveDiagram />,
  "phys-ch6-energy": () => <SankeyEnergyDiagram />,
  "phys-ch7-resources": () => <EnergyOriginDiagram />,
  "phys-ch8-workpower": () => <WorkDoneInteractiveDiagram />,

  // Biology (0610)
  "bio-ch4-molecules": () => <FoodTestsDiagram />,
  "bio-ch5-enzymes": () => <EnzymeTemperatureDiagram />,
  "bio-ch6-plant": () => <PhotosynthesisLimitingDiagram />,
  "bio-ch7-human": () => <HumanDigestionDiagram />,

  // Chemistry (0620)
  "chem-ch3-bonding": () => <IonicLatticeDiagram />,
  "chem-ch4-formulae": () => <IonicCrossFormulaDiagram />,
  "chem-ch5-calc": () => <MoleConverterDiagram />,

  // Combined Science (0653)
  "comb-p2-work": () => <WorkDoneInteractiveDiagram />,
  "comb-b45-bio": () => <EnzymeTemperatureDiagram />,
  "comb-c34-chem": () => <ElectrolysisCellDiagram />,

  // English (0500)
  "eng-reading": () => <EnglishReadingDiagram />,
  "eng-vocab": () => <EnglishVocabDiagram />,
  "eng-figurative": () => <EnglishFigurativeDiagram />,
  "eng-grammar": () => <EnglishGrammarDiagram />,
  "eng-writing": () => <EnglishWritingBlueprintDiagram />,

  // Mathematics (0580)
  "math-ch3-angles": () => <ParallelAnglesDiagram />,
  "math-ch3-circles": () => <CircleSectorDiagram />,
  "math-ch5-fractions": () => <ReversePercentageDiagram />,
  "math-ch5-stdform": () => <StandardFormDiagram />,

  // ICT (0417)
  "ict-ch4-networks": () => <NetworkSwitchRouterDiagram />,
  "ict-ch5-micro": () => <MicroprocessorLoopDiagram />,
  "ict-ch18-db": () => <DatabaseErDiagram />,

  // Business (0450)
  "bus-ch4-objectives": () => <BusinessStakeholdersDiagram />,
  "bus-ch5-hrm": () => <BusinessHrmPyramidDiagram />,
  "bus-ch6-org": () => <OrgStructureDiagram />,

  // French (0520)
  "fr-verbs-partitifs": () => <FrenchPartitiveDiagram />,
  "fr-aliments-corps": () => <FrenchBodyPainDiagram />,
  "fr-demonstratifs": () => <FrenchDemonstrativesDiagram />,
  "fr-writing-repas": () => <FrenchWritingMealsDiagram />,

  // Urdu (0539)
  "urdu-tafheem": () => <UrduTafheemDiagram />,
  "urdu-mazmoon": () => <UrduEssayDiagram />,

  // Arabic Saudi (Lughati G9)
  "ar-reading-salman": () => <ArabicSalmanChecklistDiagram />,
  "ar-hal-tamyeez": () => <ArabicHalTamyeezDiagram />,
  "ar-shart-tafdeel": () => <ArabicShartTafdeelDiagram />,
  "ar-alif-layyinah": () => <ArabicAlifDecisionDiagram />,
  "ar-tabeer": () => <ArabicTabeerArchitectDiagram />,

  // ASL (Al-Arabiyyah Lughat Al-Ghad 4)
  "asl-lesson9": () => <AslHabitsDiagram />,
  "asl-lesson10": () => <AslStoryArcDiagram />,
};

export function hasLessonDiagram(objectiveId: string): boolean {
  return objectiveId in DIAGRAM_MAP;
}

export default function LessonDiagram({ objectiveId }: { objectiveId: string }) {
  const renderDiagram = DIAGRAM_MAP[objectiveId];
  if (!renderDiagram) return null;

  return (
    <figure className="rounded-[22px] border border-black/[0.08] bg-surface-subtle p-4 sm:p-5">
      <div className="mb-3 flex items-center justify-between gap-2 border-b border-black/[0.06] pb-2">
        <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-ink-muted">
          <Sparkles className="h-3 w-3 text-ink" aria-hidden="true" />
          Interactive visual diagram
        </span>
        <span className="font-mono text-[10px] text-ink-subtle">Tap or slide to explore</span>
      </div>
      {renderDiagram()}
    </figure>
  );
}
