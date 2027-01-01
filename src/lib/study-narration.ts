import { guidePassage } from "./data/physics-workshop/guided-notes";
import { worksheetPassage } from "./data/physics-workshop";
import { biologyWorksheetPassage } from "./data/biology-workshop/chapter-worksheets";
import { chemistryWorksheetPassage } from "./data/chemistry-workshop/chapter-worksheets";
import { mathWorksheetPassage } from "./data/math-workshop/chapter-worksheets";
import { SEED_OBJECTIVES } from "@/lib/data/alhussan-seed";
import { getBookWalkthrough } from "@/lib/data/g9-british-sem1/book-walkthroughs";
import { FIRST_STEPS } from "@/lib/data/g9-british-sem1/first-steps";
import { FOCUS_LESSONS } from "@/lib/data/g9-british-sem1/focus-lessons";
import { GUIDED_LESSONS } from "@/lib/data/g9-british-sem1/guided-lessons";
import { getLessonEnhancement } from "@/lib/data/g9-british-sem1/lesson-enhancements";
import { chapterTopics } from "./data/g9-british-sem1/physics-chapter-topics";
import { BIOLOGY_COURSEBOOK_GUIDES } from "./data/g9-british-sem1/biology-coursebook-guide";
import { CHEMISTRY_COURSEBOOK_GUIDES } from "./data/g9-british-sem1/chemistry-coursebook-guide";
import { MATH_COURSEBOOK_GUIDES } from "./data/g9-british-sem1/math-coursebook-guide";
import { PHYSICS_PATHS } from "@/lib/data/g9-british-sem1/physics-path";
import { VOICE_SAMPLE, type NarrationSection } from "./study-audio";
export type { NarrationSection } from "./study-audio";

import { speakNotation } from "./study-spoken-notation";
export { speakNotation } from "./study-spoken-notation";

function lines(...parts: (string | undefined)[]) {
  return parts.filter((part): part is string => !!part).map(s => /[.?!؟۔]$/.test(s) ? s : s + ".").join(" ");
}

/** Same approved selection in the lesson view and the server. No user inputs,
 * grading data, spoilers for hidden steps, or answers to practice questions. */
export function getNarrationText(lessonId: string, section: NarrationSection, step = 0): string {
  if (section === "notes" && lessonId.startsWith("guide-")) return speakNotation(guidePassage(lessonId, step));
  if (section === "worksheet") {
    if (lessonId.startsWith("bio-ws-")) return speakNotation(biologyWorksheetPassage(lessonId, step));
    if (lessonId.startsWith("chem-ws-")) return speakNotation(chemistryWorksheetPassage(lessonId, step));
    if (lessonId.startsWith("math-ws-")) return speakNotation(mathWorksheetPassage(lessonId, step));
    return speakNotation(worksheetPassage(lessonId, step));
  }
  const obj = SEED_OBJECTIVES.find(o => o.id === lessonId);
  if (!obj || !Number.isInteger(step) || step < 0) return "";
  const first = FIRST_STEPS[lessonId];
  const guide = GUIDED_LESSONS[lessonId];
  const exercise = obj.explanation?.workedExample;
  let text = "";
  switch (section) {
    case "chapter": {
      const bioGuide =
        BIOLOGY_COURSEBOOK_GUIDES[lessonId] ??
        CHEMISTRY_COURSEBOOK_GUIDES[lessonId] ??
        MATH_COURSEBOOK_GUIDES[lessonId];
      if (bioGuide) {
        if (step === 0) {
          text = bioGuide.chapterAudioScript;
        } else {
          const sec = bioGuide.sections[step - 1];
          text = sec ? sec.audioScript : "";
        }
        break;
      }
      const topics = chapterTopics[lessonId];
      if (topics && step === 0) {
        text = lines(...topics.flatMap(topic => [
          topic.title, topic.text, topic.equation, ...topic.figures.map(([, , caption]) => caption),
        ]));
      }
      break;
    }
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
