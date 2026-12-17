import { SEED_OBJECTIVES } from "@/lib/data/alhussan-seed";
import { getBookWalkthrough } from "@/lib/data/g9-british-sem1/book-walkthroughs";
import { FIRST_STEPS } from "@/lib/data/g9-british-sem1/first-steps";
import { FOCUS_LESSONS } from "@/lib/data/g9-british-sem1/focus-lessons";
import { GUIDED_LESSONS } from "@/lib/data/g9-british-sem1/guided-lessons";
import { getLessonEnhancement } from "@/lib/data/g9-british-sem1/lesson-enhancements";
import { PHYSICS_PATHS } from "@/lib/data/g9-british-sem1/physics-path";
import { VOICE_SAMPLE, type NarrationSection } from "./study-audio";
export type { NarrationSection } from "./study-audio";

const units: Record<string, string> = {
  "N m": "newton metres", "N/m": "newtons per metre", "N/kg": "newtons per kilogram",
  "m/s²": "metres per second squared", "m/s": "metres per second", "g/mol": "grams per mole",
  "cm²": "square centimetres", "m²": "square metres", "cm³": "cubic centimetres", "m³": "cubic metres",
  N: "newtons", J: "joules", W: "watts", "kJ": "kilojoules", "kW": "kilowatts",
  cm: "centimetres", m: "metres", mm: "millimetres", s: "seconds", g: "grams", kg: "kilograms", mol: "moles",
};

// Read common notation from the published lessons; never send raw TeX to TTS.
export function speakNotation(text: string): string {
  return text
    .replace(/\$(.*?)\$/g, "$1")
    .replace(/\\(?:text|mathrm)\{([^{}]*)\}/g, " $1")
    .replace(/\\frac\{([^{}]+)\}\{([^{}]+)\}/g, " $1 divided by $2 ")
    .replace(/\\sqrt\{([^{}]+)\}/g, " square root of $1 ")
    .replace(/\\(?:times|cdot)|×/g, " times ").replace(/\\div|÷/g, " divided by ")
    .replace(/\\Sigma/g, "sum of ").replace(/\\approx|≈/g, " is about ")
    .replace(/\\Delta/g, "change in ").replace(/\\pi\b|π/g, " pi ").replace(/\\theta\b/g, " theta ")
    .replace(/\\eta\b/g, " efficiency ").replace(/\\le\b/g, " less than or equal to ")
    .replace(/\\to\b|→/g, " gives ").replace(/\^?\{?\\circ\}?|°/g, " degrees ")
    .replace(/_\{?\s*ACW\}?/g, " anticlockwise").replace(/_\{?\s*CW\}?/g, " clockwise")
    .replace(/\^\{?2\}?(?!\d)/g, "²").replace(/\^\{?3\}?(?!\d)/g, "³")
    .replace(/\\[,; ]|[{}$]/g, " ").replace(/\s+/g, " ")
    .replace(/(\d)\s*(N m|N\/m|N\/kg|m\/s²?|g\/mol|cm[²³]?|mm|m[²³]?|kg|kJ|kW|mol|[NJWsg])(?![a-zA-Z])/g,
      (_, n: string, unit: string) => n + " " + units[unit])
    .replace(/Mg²⁺/g, "magnesium two plus").replace(/Cl⁻/g, "chloride minus")
    .replace(/Al³⁺/g, "aluminium three plus").replace(/O²⁻/g, "oxide two minus")
    .replace(/Pb²⁺/g, "lead two plus").replace(/Na⁺/g, "sodium plus").replace(/2e⁻/g, "two electrons")
    .replace(/MgCl₂/g, "M G C L two").replace(/Al₂O₃/g, "A L two O three")
    .replace(/⁻/g, " minus ").replace(/⁺/g, " plus ").replace(/²/g, " squared ").replace(/³/g, " cubed ")
    .replace(/(\d)\^(-?\d+)/g, "$1 to the power of $2").replace(/___+/g, " blank ")
    .replace(/=/g, " equals ").replace(/\+/g, " plus ").replace(/−|(?<=\d)-(?=\d)/g, " minus ")
    .replace(/\s+/g, " ").replace(/ ([.,;!?])/g, "$1").trim();
}

function lines(...parts: (string | undefined)[]) {
  return parts.filter((part): part is string => !!part).map(s => /[.?!؟۔]$/.test(s) ? s : s + ".").join(" ");
}

/** Same approved selection in the lesson view and the server. No user inputs,
 * grading data, spoilers for hidden steps, or answers to practice questions. */
export function getNarrationText(lessonId: string, section: NarrationSection, step = 0): string {
  const obj = SEED_OBJECTIVES.find(o => o.id === lessonId);
  if (!obj || !Number.isInteger(step) || step < 0) return "";
  const first = FIRST_STEPS[lessonId];
  const guide = GUIDED_LESSONS[lessonId];
  const exercise = obj.explanation?.workedExample;
  let text = "";
  switch (section) {
    case "preview": return lessonId === "phys-ch4-moments" ? VOICE_SAMPLE : "";
    case "idea": if (first) text = lines(first.title, first.idea, first.example); break;
    case "prompt": text = first?.prompt ?? ""; break;
    case "recall": text = FOCUS_LESSONS[lessonId]?.recall ?? ""; break;
    case "guide": if (guide) text = lines(guide.title, guide.problem, ...guide.steps.flat()); break;
    case "notes": {
      const path = PHYSICS_PATHS[lessonId];
      const part = path?.parts[step];
      if (path) text = part ? lines(part.title, part.idea, part.example) : "";
      else text = getBookWalkthrough(lessonId)?.zeroToMastery?.bigPicture ?? obj.explanation?.overview ?? "";
      break;
    }
    case "example":
      if (exercise && step <= exercise.steps.length)
        text = lines(exercise.problem, ...exercise.steps.slice(0, step));
      break;
    case "traps": text = lines(obj.sniperCard.commonTrap, obj.sniperCard.commandWordHint); break;
    case "check": {
      const question = getLessonEnhancement(lessonId)?.quickCheck;
      if (question) text = lines(question.prompt, ...question.options.map((o, i) => String.fromCharCode(65 + i) + ". " + o));
      break;
    }
  }
  return obj.rtl || (lessonId.startsWith("fr-") && section !== "idea" && section !== "prompt")
    ? text : speakNotation(text);
}
