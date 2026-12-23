import { calculationsQuiz } from "./chemistry-quiz-calculations";
import { matterQuiz } from "./chemistry-quiz-matter";
import { reactionsQuiz } from "./chemistry-quiz-reactions";
import { skillsQuiz } from "./chemistry-quiz-skills";

export type Question = readonly [prompt: string, answer: string, distractorA: string, distractorB: string, explanation: string];
export const CHEMISTRY_QUIZ = { ...matterQuiz, ...calculationsQuiz, ...reactionsQuiz, ...skillsQuiz };
export type QuizTopic = keyof typeof CHEMISTRY_QUIZ;
export type QuizAttempt = { answers: string[]; finished: boolean };

export function quizOptions(question: Question) {
  const [, answer, a, b] = question;
  let hash = 2166136261;
  for (const character of question[0]) hash = Math.imul(hash ^ character.charCodeAt(0), 16777619);
  switch ((hash >>> 0) % 6) {
    case 0: return [answer, a, b];
    case 1: return [a, answer, b];
    case 2: return [a, b, answer];
    case 3: return [answer, b, a];
    case 4: return [b, answer, a];
    default: return [b, a, answer];
  }
}

export function readQuizAttempt(raw: string | null, questions: readonly Question[]): QuizAttempt {
  const empty = { answers: [], finished: false };
  try {
    const saved: unknown = JSON.parse(raw ?? "null");
    if (!saved || typeof saved !== "object" || !("answers" in saved) || !("finished" in saved)
      || !Array.isArray(saved.answers) || typeof saved.finished !== "boolean") return empty;
    if (saved.answers.length > questions.length || saved.answers.some((answer, i) =>
      typeof answer !== "string" || !quizOptions(questions[i]).includes(answer))) return empty;
    return { answers: saved.answers, finished: saved.finished && saved.answers.length === questions.length };
  } catch { return empty; }
}

export function gradeQuiz(attempt: QuizAttempt, questions: readonly Question[]) {
  const missed = attempt.answers.flatMap((answer, i) => answer === questions[i][1] ? [] : [i]);
  return { score: attempt.answers.length - missed.length, missed };
}
