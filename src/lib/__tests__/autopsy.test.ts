import { describe, expect, it } from "vitest";
import { evaluateFeynmanLocally, gradeAttemptLocally } from "../grader/local-autopsy";
import {
  AttemptSubmissionSchema,
  AutopsyResponseSchema,
  FeynmanDiffSchema,
  ScopeParseResponseSchema,
} from "../schemas/autopsy";
import { parseTeacherScopeText } from "../sync/scope-parser";

const forceQuestion = {
  variantId: "force-core",
  objectiveId: "force",
  commandWord: "CALCULATE",
  marks: 4,
  modelAnswer: "F = ma = 1200 * 2.5 = 3000 N + 400 N = 3400 N",
  rubric: [
    {
      code: "M1",
      type: "M",
      description: "Use F = ma.",
      expectedKeywords: ["F = ma"],
      errorIfMissed: "Wrong Formula",
    },
    {
      code: "M2",
      type: "M",
      description: "Substitute the mass and acceleration.",
      expectedKeywords: ["1200", "2.5"],
      errorIfMissed: "Wrong Formula",
    },
    {
      code: "B1",
      type: "B",
      description: "Include the 400 N resistive force.",
      expectedKeywords: [],
      numericTarget: 400,
      requiredUnit: "N",
      errorIfMissed: "Missing Keyword",
    },
    {
      code: "A1",
      type: "A",
      description: "Calculate the applied force in newtons.",
      expectedKeywords: [],
      numericTarget: 3400,
      requiredUnit: "N",
      errorIfMissed: "Algebra Slip",
    },
  ],
} satisfies Omit<Parameters<typeof gradeAttemptLocally>[0], "attemptText">;

describe("Cold-Attempt Gate", () => {
  const submission = { objectiveId: forceQuestion.objectiveId, variantId: forceQuestion.variantId };

  it("rejects client-supplied answers and rubrics", () => {
    expect(AttemptSubmissionSchema.safeParse({ ...forceQuestion, attemptText: "12345678" }).success).toBe(false);
  });

  it.each([undefined, "  ", " 1234567 "])("rejects insufficient typed work %j", (attemptText) => {
    const result = AttemptSubmissionSchema.safeParse({ ...submission, attemptText });

    expect(result.success).toBe(false);
    expect(result.error?.issues[0]?.path).toEqual(["attemptText"]);
  });

  it("accepts eight characters, handwriting, or a sufficiently long photo URL", () => {
    expect(AttemptSubmissionSchema.parse({ ...submission, attemptText: " 12345678 " }))
      .toMatchObject({ hasHandwritingInk: false });
    expect(AttemptSubmissionSchema.parse({ ...submission, hasHandwritingInk: true }))
      .toMatchObject({ attemptText: "" });
    expect(AttemptSubmissionSchema.safeParse({ ...submission, photoDataUrl: "x".repeat(20) }).success)
      .toBe(false);
    expect(AttemptSubmissionSchema.safeParse({ ...submission, photoDataUrl: "data:image/png;base64,AAAA" }).success)
      .toBe(true);
  });
});

describe("local Examiner Autopsy", () => {
  it("flags a correct value without its SI unit even when the unit appears elsewhere", () => {
    const bareAnswer = gradeAttemptLocally({ ...forceQuestion, attemptText: "3400" });
    const incompleteWorking = gradeAttemptLocally({
      ...forceQuestion,
      attemptText: "F = ma = 1200 * 2.5 = 3000 N + 400 N = 3400",
    });

    expect(bareAnswer.primaryErrorTag).toBe("Unit Error");
    expect(bareAnswer.missingUnitsAlert).toContain("N");
    expect(incompleteWorking).toMatchObject({
      marksAwarded: 3,
      primaryErrorTag: "Unit Error",
      verdict: "Almost Exam-Ready",
      loggedToLedger: true,
    });
  });

  it("awards all four rubric marks for the complete calculation", () => {
    const result = AutopsyResponseSchema.parse(gradeAttemptLocally({
      ...forceQuestion,
      attemptText: "F = ma = 1200 * 2.5 = 3000 N + 400 N = 3400 N",
    }));

    expect(result).toMatchObject({
      marksAwarded: 4,
      maxMarks: 4,
      verdict: "Exam-Ready",
      primaryErrorTag: null,
      missingUnitsAlert: null,
      loggedToLedger: false,
    });
    expect(result.rubricTicks.map(({ code, awarded }) => [code, awarded])).toEqual([
      ["[M1]", true], ["[M2]", true], ["[B1]", true], ["[A1]", true],
    ]);
    expect(Number.isFinite(Date.parse(result.nextReviewIso))).toBe(true);
  });

  it("records one provisional method mark for ink and prompts a self-check", () => {
    const result = gradeAttemptLocally({ ...forceQuestion, attemptText: "", hasHandwritingInk: true });

    expect(result.marksAwarded).toBe(1);
    expect(result.verdict).toBe("Needs Redo");
    expect(result.fixRule).toMatch(/self.check/i);
  });

  it("requires a causal link for EXPLAIN even when the expected concepts appear", () => {
    const massQuestion = {
      ...forceQuestion,
      commandWord: "EXPLAIN",
      modelAnswer: "The acceleration decreases because the same net force acts on a larger mass.",
      marks: 1,
      rubric: [{
        code: "B1",
        type: "B",
        description: "Link acceleration and mass at a fixed force.",
        expectedKeywords: ["acceleration", "mass"],
        errorIfMissed: "Missing Keyword",
      }],
    } satisfies Omit<Parameters<typeof gradeAttemptLocally>[0], "attemptText">;

    expect(gradeAttemptLocally({ ...massQuestion, attemptText: "Less acceleration. More mass." }))
      .toMatchObject({ marksAwarded: 0, primaryErrorTag: "Misread Command Word" });
    expect(gradeAttemptLocally({ ...massQuestion, attemptText: massQuestion.modelAnswer }))
      .toMatchObject({ marksAwarded: 1, commandWordAlert: null });
  });
});

describe("local Feynman Diff", () => {
  it("matches stems and synonyms and reports missing rubric keywords", () => {
    const result = FeynmanDiffSchema.parse(evaluateFeynmanLocally({
      objectiveTitle: "Newton's second law",
      rubricKeywords: ["acceleration", "net force", "mass"],
      explanationText: "The RESULTANT force causes objects to accelerate.",
    }));

    expect(result.nailedConcepts).toEqual(["acceleration", "net force"]);
    expect(result.missingKeywords).toEqual(["mass"]);
    expect(result.coveragePercent).toBe(67);
    expect(result.segments).toEqual(expect.arrayContaining([
      expect.objectContaining({ status: "green" }),
    ]));
  });

  it("marks a misconception red without counting its keyword as a nailed concept", () => {
    const result = evaluateFeynmanLocally({
      objectiveTitle: "Sound waves",
      rubricKeywords: ["vacuum"],
      explanationText: "Sound can travel through a vacuum.",
    });

    expect(result.misconceptions).toHaveLength(1);
    expect(result.segments[0]?.status).toBe("red");
    expect(result.coveragePercent).toBe(0);
  });
});

describe("teacher scope parser", () => {
  it("extracts unique objectives from bullets, numbered entries, and syllabus references", () => {
    const rawText = [
      "Mechanics:",
      "- 1.2 Speed and velocity",
      "2) 1.3 Acceleration; 1.4 Forces",
      "• 1.4 Forces",
    ].join("\n");
    const { objectives } = ScopeParseResponseSchema.parse({
      objectives: parseTeacherScopeText(rawText, "physics_0625", "nov-mock"),
    });

    expect(objectives.map(({ syllabusCode, title }) => [syllabusCode, title])).toEqual([
      ["1.2", "Speed and velocity"], ["1.3", "Acceleration"], ["1.4", "Forces"],
    ]);
    expect(new Set(objectives.map(({ id }) => id)).size).toBe(3);
    for (const objective of objectives) {
      expect(objective).toMatchObject({
        examWindowId: "nov-mock",
        subjectCode: "physics_0625",
        unitName: "Mechanics",
        mastery: "untested",
      });
      expect(objective.sniperCard.formulaOrDefinition).toBeTruthy();
      expect(objective.sniperCard.commonTrap).toBeTruthy();
      expect(objective.rubricKeywords.length).toBeGreaterThan(0);
      expect(objective.variants).toHaveLength(1);
      expect(objective.variants[0]).toMatchObject({ objectiveId: objective.id });
    }
  });
});
