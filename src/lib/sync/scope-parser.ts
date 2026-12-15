import type { QuestionVariant, StudyObjective, SubjectCode } from "../types/cryonex";

interface RecallTopic {
  matches: RegExp;
  code: string;
  unitName: string;
  prompt: string;
  answer: string;
  keywords: string[];
  trap: string;
  units?: string;
}

const recallTopics: Partial<Record<SubjectCode, RecallTopic[]>> = {
  physics_0625: [
    {
      matches: /^(?:speed|speed and velocity|average speed)$/,
      code: "1.2", unitName: "Motion",
      prompt: "State how to calculate the average speed of an entire journey.",
      answer: "Average speed = total distance travelled ÷ total time taken.",
      keywords: ["total distance", "total time"],
      trap: "Use the whole journey, including time spent stopped.",
      units: "m/s",
    },
    {
      matches: /^acceleration$/,
      code: "1.2", unitName: "Motion",
      prompt: "State how to calculate acceleration from a change in motion.",
      answer: "Acceleration = change in velocity ÷ time taken for that change.",
      keywords: ["change in velocity", "time"],
      trap: "Subtract the initial velocity from the final velocity.",
      units: "m/s²",
    },
    {
      matches: /^density$/,
      code: "1.4", unitName: "Density",
      prompt: "State the equation for density in words.",
      answer: "Density = mass ÷ volume.",
      keywords: ["mass", "volume"],
      trap: "Convert both measurements to consistent units before dividing.",
      units: "kg/m³",
    },
    {
      matches: /^(?:forces|resultant force|newton['’]s second law|f\s*=\s*ma)$/,
      code: "1.5.1", unitName: "Forces",
      prompt: "State Newton’s second law as an equation in words.",
      answer: "Resultant force = mass × acceleration.",
      keywords: ["mass", "acceleration"],
      trap: "Use the resultant force after combining forces in opposite directions.",
      units: "N",
    },
  ],
  math_0580: [
    {
      matches: /^(?:probability|simple probability)$/,
      code: "8", unitName: "Probability",
      prompt: "State how to find the probability of an event by counting outcomes, and when this method applies.",
      answer: "For equally likely outcomes, probability = favourable outcomes ÷ total possible outcomes.",
      keywords: ["equally likely", "favourable outcomes", "total"],
      trap: "Counting outcomes this way requires all outcomes to be equally likely.",
    },
    {
      matches: /^(?:pythagoras(?:['’]? theorem)?|pythagorean theorem)$/,
      code: "6", unitName: "Trigonometry",
      prompt: "State Pythagoras’ theorem in words and identify the type of triangle it applies to.",
      answer: "In a right triangle, the square of the hypotenuse equals the sum of the squares of the other two sides.",
      keywords: ["right triangle", "hypotenuse", "sum", "squares"],
      trap: "Find the hypotenuse opposite the right angle before substituting.",
    },
  ],
  english_0500: [
    {
      matches: /^(?:summary|summary writing|summarising|summarizing)$/,
      code: "Paper 1", unitName: "Reading",
      prompt: "State how to choose and phrase points for a summary.",
      answer: "Select relevant points from the passage and express them concisely in your own words.",
      keywords: ["relevant", "own words", "concise"],
      trap: "Leave out examples and details that do not answer the question.",
    },
    {
      matches: /^directed writing$/,
      code: "Paper 2", unitName: "Directed Writing and Composition",
      prompt: "State how to adapt source ideas and your tone for a directed writing task.",
      answer: "Use the source ideas to write in a form and tone suited to the intended audience and purpose.",
      keywords: ["source", "audience", "purpose", "tone"],
      trap: "Adapt source ideas to the task instead of copying sentences.",
    },
  ],
  chemistry_0620: [
    {
      matches: /^(?:atomic structure|structure of an? atom)$/,
      code: "2.2", unitName: "Atoms, elements and compounds",
      prompt: "State where the three subatomic particles are found in an atom.",
      answer: "Protons and neutrons are in the nucleus, with electrons in shells around it.",
      keywords: ["protons", "neutrons", "nucleus", "electrons", "shells"],
      trap: "Place electrons in shells outside the nucleus.",
    },
    {
      matches: /^isotopes?$/,
      code: "2.3", unitName: "Atoms, elements and compounds",
      prompt: "State how the nuclei of two isotopes of the same element compare.",
      answer: "Isotopes of an element have the same number of protons and different numbers of neutrons.",
      keywords: ["same", "protons", "different", "neutrons"],
      trap: "Compare neutron counts to distinguish isotopes of the same element.",
    },
    {
      matches: /^electrolysis$/,
      code: "4.1", unitName: "Electrochemistry",
      prompt: "State what electrolysis does, what makes it happen, and the two forms the compound can take.",
      answer: "Electrolysis uses an electric current to break down a molten or dissolved ionic compound.",
      keywords: ["electric current", "ionic compound", "molten", "dissolved"],
      trap: "The ions need to move, so a solid ionic compound needs to be melted or dissolved first.",
    },
  ],
};

const reference = /^(?:(?:0625|0580|0500|0620)[\s/:-]+)?(?:(?:syllabus(?: section)?|section|topic|unit|chapter)\s+)?[[(]?([CE]?\d+(?:\.\d+)+|[RW]\d+|(?:paper|component|section|topic|unit|chapter)\s+\d+)[\])]?(?=$|[\s.:–—-])/i;
const instruction = /^(?:calculate|define|explain|state|describe|show|write|recall|revise|review|know)\s+/i;
const listMarker = /^(?:[•●▪◦‣]\s*|(?:[-*–—]|\d+[.)]|\(\d+\))\s+)+/;
const scopeLabel = /^(?:teacher scope|scope|exam scope|exam portion|syllabus(?: sections?)?|topics)\s*:\s*/i;
const sectionHeading = /^(?:unit|chapter|topic|section|paper|component)\s+\d+(?:\.\d+)*(?:\s*:\s*|\s+[-–—]\s+)(.+)$/i;

function slug(text: string): string {
  return text.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "-").replace(/^-|-$/g, "");
}

function scopeKeywords(text: string): string[] {
  const words = text.toLowerCase().match(/\p{L}{3,}/gu) ?? [];
  const contentWords = words.filter((word) => !/^(?:and|are|the|for|when|with|from|into|this|that|has|have|per)$/.test(word));
  return [...new Set(contentWords)].slice(0, 3);
}

function makeObjective(
  title: string,
  notes: string,
  code: string | undefined,
  heading: string,
  subjectCode: SubjectCode,
  examWindowId: string,
): StudyObjective {
  const topicName = title.replace(instruction, "");
  const topic = (recallTopics[subjectCode] ?? []).find(({ matches }) => matches.test(topicName.toLowerCase()));
  const syllabusCode = code ?? topic?.code ?? `scope-${slug(title)}`;
  const id = `${examWindowId}-${subjectCode}-${slug(syllabusCode)}-${slug(title)}`;
  const answer = notes || topic?.answer;
  const expectedKeywords = notes ? scopeKeywords(notes) : topic?.keywords.slice() ?? [];
  const commandWordHint = "State the definition, rule, or formula directly.";
  const modelAnswer = answer ?? "Use your teacher’s notes to check your recalled definition or rule and the example.";
  const variant: QuestionVariant = {
    id: `${id}-recall`,
    objectiveId: id,
    difficulty: "core",
    marks: 1,
    commandWord: "STATE",
    promptMd: notes
      ? `State the key definition or rule for **${title}**.`
      : topic?.prompt ?? `State a definition or rule for **${title}** from memory and give one example.`,
    scalpelHint: answer
      ? "Recall which quantities or concepts the definition connects."
      : "Think of one example your teacher used to introduce the topic.",
    rubric: [{
      code: "B1",
      type: "B",
      description: expectedKeywords.length
        ? `Include ${expectedKeywords.join(", ")} in the recalled statement.`
        : "Compare the statement and example with your class notes.",
      expectedKeywords,
      errorIfMissed: "Missing Keyword",
    }],
    modelAnswer,
  };

  return {
    id,
    subjectCode,
    examWindowId,
    syllabusCode,
    unitName: heading || topic?.unitName || "Teacher scope",
    title,
    mastery: "untested",
    sniperCard: {
      formulaOrDefinition: answer ?? "Recall the definition or rule from your class notes.",
      siUnits: topic?.units ?? (answer ? "—" : "Check class notes"),
      commonTrap: topic?.trap ?? "Use a specific rule or example that you can verify against your notes.",
      commandWordHint,
    },
    rubricKeywords: expectedKeywords.length ? [...expectedKeywords] : scopeKeywords(topicName),
    variants: [variant],
  };
}

export function parseTeacherScopeText(rawText: string, subjectCode: SubjectCode, examWindowId: string): StudyObjective[] {
  const objectives = new Map<string, StudyObjective>();
  let heading = "";

  const fragments = rawText.split(/[\r\n;]+|(?=[•●▪◦‣])|[ \t]+(?=\d+[.)][ \t])/u);
  for (const [index, rawItem] of fragments.entries()) {
    if (objectives.size >= 200) break;
    const line = rawItem.trim().replace(listMarker, "").replace(/^#{1,6}\s+/, "").replace(scopeLabel, "").trim();
    if (!line) continue;

    const section = sectionHeading.exec(line);
    if (section && listMarker.test(fragments[index + 1]?.trim() ?? "")) {
      heading = section[1].trim();
      continue;
    }

    if (line.endsWith(":")) {
      heading = line.replace(reference, "").replace(/^[\s.:–—-]+/, "").slice(0, -1).trim() || line.slice(0, -1);
      continue;
    }

    const commaItems = line.split(/,\s*/);
    const items = commaItems.every((item) => reference.test(item))
      || (!instruction.test(line) && !/[:=]/.test(line) && commaItems.every((item) => item.split(/\s+/).length <= 6))
      ? commaItems
      : [line];

    for (const item of items) {
      const text = item.trim().replace(/^and\s+/i, "");
      if (!text) continue;

      const match = reference.exec(text);
      const code = match?.[1];
      const content = text.slice(match?.[0].length ?? 0).replace(/^[\s.:–—-]+/, "");
      const [label, ...details] = content.split(/:\s+|\s+[–—]\s+/);
      const title = label.replace(/[.!?]+$/, "").trim() || (code ? `Syllabus section ${code}` : "");
      if (!slug(title)) continue;

      const objective = makeObjective(title, details.join(": ").trim(), code, heading, subjectCode, examWindowId);
      if (!objectives.has(objective.id)) objectives.set(objective.id, objective);
    }
  }

  return [...objectives.values()];
}
