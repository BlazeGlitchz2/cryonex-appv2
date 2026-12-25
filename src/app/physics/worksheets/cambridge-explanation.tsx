"use client";

import type { ReactNode } from "react";
import { AlertTriangle, BookOpen, CheckCircle2, ChevronDown, HelpCircle, XCircle } from "lucide-react";
import type {
  McqDeepExplanation,
  StructuredPartDeepExplanation,
} from "@/lib/data/physics-workshop/explanations";
import s from "./chapter-worksheet.module.css";

/** Known Cambridge IGCSE Physics 0625 equations matched to clean display formulas. */
const KEY_EQUATION_PATTERNS: Array<{ test: RegExp; words: string; symbols: string }> = [
  {
    test: /principle of moments|anticlockwise moment|clockwise moment|ΣACW|ACW moment/i,
    words: "Total anticlockwise moment = Total clockwise moment",
    symbols: "Σ(F × d)_ACW = Σ(F × d)_CW",
  },
  {
    test: /\bM\s*=\s*F\s*[×x]\s*d\b|Moment\s*=\s*Force\s*[×x]/i,
    words: "Moment = Force × perpendicular distance from pivot",
    symbols: "M = F × d",
  },
  {
    test: /\bF\s*=\s*k\s*[×x]?\s*x\b|spring constant|Hooke/i,
    words: "Force = spring constant × extension",
    symbols: "F = k × x   (x = stretched length − original length)",
  },
  {
    test: /efficiency|useful.*output.*input/i,
    words: "Efficiency = (useful energy or power output ÷ total input) × 100%",
    symbols: "η = (E_useful ÷ E_total) × 100%",
  },
  {
    test: /E_?k\s*=|½\s*m\s*v²|0\.5\s*[×x]\s*m\s*[×x]\s*v²|kinetic energy.*½/i,
    words: "Kinetic energy = ½ × mass × speed²",
    symbols: "Eₖ = ½ m v²",
  },
  {
    test: /ΔE_?p|E_?p\s*=\s*m\s*g|m\s*[×x]\s*g\s*[×x]\s*[Δh|d]|gravitational potential energy.*m.*g/i,
    words: "Change in gravitational potential energy = mass × g × Δheight",
    symbols: "ΔEₚ = m g Δh",
  },
  {
    test: /\bP\s*=\s*F\s*[×x]\s*v\b|power\s*=\s*force\s*[×x]\s*speed/i,
    words: "Power = Force × constant speed",
    symbols: "P = F × v",
  },
  {
    test: /\bP\s*=\s*[WEΔ]\s*[÷/]\s*t\b|rate of doing work|joules.*every.*second/i,
    words: "Power = Work done (or Energy transferred) ÷ time",
    symbols: "P = W ÷ t = ΔE ÷ t",
  },
  {
    test: /\bW\s*=\s*F\s*[×x]\s*d\b|\bW\s*=\s*force\s*[×x]\s*distance|W\s*=\s*weight\s*[×x]/i,
    words: "Work done = Force × distance moved in direction of force",
    symbols: "W = F × d = ΔE",
  },
];

function detectKeyEquations(concept: string, steps: string[]): Array<{ words: string; symbols: string }> {
  const combined = `${concept} ${steps.join(" ")}`;
  const matched: Array<{ words: string; symbols: string }> = [];
  for (const eq of KEY_EQUATION_PATTERNS) {
    if (eq.test.test(combined)) {
      matched.push({ words: eq.words, symbols: eq.symbols });
      if (matched.length === 2) break;
    }
  }
  return matched;
}

/**
 * Splits a step like "Convert 600 mm into metres: d = 600 ÷ 1000 = 0.600 m."
 * into a concise Cambridge step heading + working body.
 */
function splitStep(raw: string): { heading?: string; body: string } {
  const colonIdx = raw.indexOf(":");
  if (colonIdx > 4 && colonIdx <= 66) {
    const before = raw.slice(0, colonIdx).trim();
    const after = raw.slice(colonIdx + 1).trim();
    if (after.length > 0 && !before.includes("=") && !before.includes("÷")) {
      return { heading: before, body: after };
    }
  }
  return { body: raw };
}

/**
 * Formats plain physics text into Cambridge Coursebook rich text:
 * - Equations & arithmetic chains become crisp monospace formula chips
 * - [1], [2] marks become Cambridge mark pills
 * - Numbers with SI units (e.g. 50 N m, 600 mm, 0.600 m, 75%, 1.1 kW) get highlighted
 * - Official IGCSE Physics Key Words are bolded in Cambridge teal/crimson style
 */
const KEY_TERMS_RE = new RegExp(
  "\\b(" +
    [
      "centre of gravity",
      "principle of moments",
      "resultant turning effect",
      "resultant force",
      "perpendicular distance",
      "anticlockwise moment",
      "clockwise moment",
      "turning effect",
      "in equilibrium",
      "equilibrium",
      "limit of proportionality",
      "spring constant",
      "Hooke's law",
      "elastic deformation",
      "plastic deformation",
      "gravitational potential energy",
      "kinetic energy",
      "elastic \\(strain\\)",
      "internal \\(thermal\\)",
      "conservation of energy",
      "useful energy output",
      "total energy input",
      "Sankey diagram",
      "non-renewable",
      "renewable",
      "nuclear fission",
      "nuclear fusion",
      "geothermal",
      "hydroelectric",
      "pumped storage",
      "photovoltaic",
      "work done",
      "efficiency",
      "extension",
      "kilowatts",
      "joules",
      "watts",
      "pivot",
    ].join("|") +
    ")\\b",
  "gi",
);

// Matches characters inside a math expression, allowing decimal points (0.600) and thousand separators (30,000) without stopping early
const EXPR_CHAR = "(?:[^.;,\\n'\"—]|\\.(?=\\d)|,(?=\\d{3}))";

const TOKEN_RE = new RegExp(
  [
    // [1], [2], [3] mark tags
    "(\\[[1-4]\\])",
    // Equations or calculation chains containing =
    `((?:Δ?E[_ₖₚkp]?|g\\.p\\.e\\.|k\\.e\\.|ACW moment|CW moment|Moment|Efficiency|Wasted|Total moment|Power|Work|Force|Extension|M|F|W|P|E|x|d|t|k|v|h|m|R|Q|S|η)\\s*=\\s*${EXPR_CHAR}{2,64})`,
    // Pure numeric arithmetic chains like "600 ÷ 1000 = 0.600 m" or "50 × 600 = 30,000 N = 30 kN"
    `(\\b\\d+(?:[.,]\\d+)?\\s*(?:N\\s*cm|N\\s*m|kJ|MJ|kW|MW|m/s|cm|mm|kg|g|m|s|N|J|W|%)?\\s*[×÷+−-]\\s*${EXPR_CHAR}{1,48}=\\s*${EXPR_CHAR}{1,32})`,
    // Numeric measurements with physics units
    "(\\b\\d+(?:[\\s,]\\d{3})*(?:\\.\\d+)?\\s*(?:N\\s*cm|N\\s*m|N/cm|N/mm|N/m|N/kg|m/s²|m/s|kW|MW|kJ|MJ|cm|mm|kg|km|°|%|Hz|N|J|W|m|s|g|h)(?![a-zA-Z]))",
  ].join("|"),
  "g",
);

function renderBoldTerms(chunk: string, keyPrefix: string): ReactNode[] {
  const out: ReactNode[] = [];
  let last = 0;
  let match: RegExpExecArray | null;
  KEY_TERMS_RE.lastIndex = 0;
  let idx = 0;
  while ((match = KEY_TERMS_RE.exec(chunk)) !== null) {
    if (match.index > last) {
      out.push(chunk.slice(last, match.index));
    }
    out.push(
      <strong key={`${keyPrefix}-t-${idx++}`} className={s.cbKeyTerm}>
        {match[0]}
      </strong>,
    );
    last = match.index + match[0].length;
  }
  if (last < chunk.length) {
    out.push(chunk.slice(last));
  }
  return out;
}

function CambridgeRichText({ text }: { text: string }) {
  const parts: ReactNode[] = [];
  let last = 0;
  let match: RegExpExecArray | null;
  TOKEN_RE.lastIndex = 0;
  let idx = 0;

  while ((match = TOKEN_RE.exec(text)) !== null) {
    if (match.index > last) {
      parts.push(...renderBoldTerms(text.slice(last, match.index), `p${idx++}`));
    }
    const [full, markTag, eqMatch, arithMatch, unitMatch] = match;
    if (markTag) {
      parts.push(
        <span key={`m-${idx++}`} className={s.cbMarkPill}>
          {markTag}
        </span>,
      );
    } else if (eqMatch || arithMatch) {
      let expr = full;
      let trailing = "";
      // Never swallow an unmatched closing parenthesis belonging to surrounding prose
      while (
        expr.endsWith(")") &&
        (expr.match(/\(/g)?.length ?? 0) < (expr.match(/\)/g)?.length ?? 0)
      ) {
        trailing = ")" + trailing;
        expr = expr.slice(0, -1);
      }
      parts.push(
        <code key={`eq-${idx++}`} className={s.cbFormulaChip}>
          {expr.trim()}
        </code>,
      );
      if (trailing) parts.push(trailing);
    } else if (unitMatch) {
      parts.push(
        <span key={`u-${idx++}`} className={s.cbUnitVal}>
          {full}
        </span>,
      );
    } else {
      parts.push(full);
    }
    last = match.index + full.length;
  }

  if (last < text.length) {
    parts.push(...renderBoldTerms(text.slice(last), `end-${idx}`));
  }

  return <>{parts}</>;
}

interface OptionVerdict {
  label: string;
  isCorrect: boolean;
  reason: string;
}

/**
 * Parses `whyRightAndWrong` into individual Cambridge Option Check rows (✓ A, ✗ B, ✗ C, ✗ D).
 * Falls back cleanly if a sentence doesn't start with an option letter.
 */
function parseOptionVerdicts(text: string, correct: "A" | "B" | "C" | "D"): OptionVerdict[] {
  // Split at sentence boundaries that begin a new option verdict (e.g. ". B is...", "! D (30 kN) makes...", ". A, C, and D are...")
  const segments = text
    .split(
      /(?<=[.!?])\s+(?=(?:Option\s+)?[ABCD](?:\s*\([^)]+\))?(?:,\s*[ABCD](?:,?\s+and\s+[ABCD])?|\s+and\s+[ABCD])?\s+[a-z])/g,
    )
    .map((seg) => seg.trim())
    .filter(Boolean);

  if (segments.length <= 1) {
    return [{ label: correct, isCorrect: true, reason: text }];
  }

  const verdicts: OptionVerdict[] = [];
  for (const seg of segments) {
    const head = /^(?:Option\s+)?([ABCD](?:\s*,\s*[ABCD](?:,?\s+and\s+[ABCD])?|\s+and\s+[ABCD])?)\b/.exec(seg);
    if (head) {
      const letters = head[1].replace(/\s+and\s+/g, ", ").replace(/\s*,\s*/g, ", ");
      const isRight = letters === correct;
      verdicts.push({
        label: letters,
        isCorrect: isRight,
        reason: seg,
      });
    } else if (verdicts.length > 0) {
      verdicts[verdicts.length - 1].reason += ` ${seg}`;
    } else {
      verdicts.push({ label: correct, isCorrect: true, reason: seg });
    }
  }

  // Always show the correct option first, then wrong options in order
  return [...verdicts.filter((v) => v.isCorrect), ...verdicts.filter((v) => !v.isCorrect)];
}

export function CambridgeMcqExplanation({
  questionNumber,
  correct,
  correctOptionText,
  deep,
}: {
  questionNumber: number;
  correct: "A" | "B" | "C" | "D";
  correctOptionText?: string;
  deep: McqDeepExplanation;
}) {
  const keyEquations = detectKeyEquations(deep.conceptFromZero, deep.steps);
  const verdicts = parseOptionVerdicts(deep.whyRightAndWrong, correct);

  return (
    <details className={s.cbExplainCard}>
      <summary className={s.cbExplainSummary}>
        <span className={s.cbExplainSummaryLeft}>
          <HelpCircle size={15} aria-hidden="true" />
          <span>
            Cambridge Worked Solution · Q{questionNumber}{" "}
            <small className={s.cbExplainSub}>(explained from zero, step-by-step)</small>
          </span>
        </span>
        <ChevronDown size={16} className={s.cbExplainChevron} aria-hidden="true" />
      </summary>

      <div className={s.cbWorkedShell}>
        <div className={s.cbWorkedTab}>
          <BookOpen size={14} aria-hidden="true" />
          <span>Worked solution · Question {questionNumber}</span>
        </div>

        <div className={s.cbWorkedBody}>
          {/* Plain-English translation */}
          <div className={s.cbGoalStrip}>
            <span className={s.cbBadgeGoal}>What it asks</span>
            <p>
              <CambridgeRichText text={deep.inPlainEnglish} />
            </p>
          </div>

          {/* Cambridge Orange Key Equation box (when applicable) */}
          {keyEquations.length > 0 && (
            <div className={s.cbKeyEqBox}>
              <span className={s.cbKeyEqLabel}>Key equation</span>
              <div className={s.cbKeyEqList}>
                {keyEquations.map((eq) => (
                  <div key={eq.symbols} className={s.cbKeyEqRow}>
                    <span className={s.cbKeyEqWords}>{eq.words}</span>
                    <code className={s.cbKeyEqSym}>{eq.symbols}</code>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Cambridge Teal Key Idea box */}
          <div className={s.cbKeyIdeaBox}>
            <span className={s.cbKeyIdeaLabel}>Key idea · From zero</span>
            <p>
              <CambridgeRichText text={deep.conceptFromZero} />
            </p>
          </div>

          {/* Cambridge Step 1 / Step 2 / Step 3 worked rows */}
          <div className={s.cbStepsWrap}>
            <span className={s.cbSectionKicker}>Step-by-step working</span>
            <ol className={s.cbStepList}>
              {deep.steps.map((rawStep, i) => {
                const { heading, body } = splitStep(rawStep);
                return (
                  <li key={i} className={s.cbStepRow}>
                    <span className={s.cbStepBadge}>Step {i + 1}</span>
                    <div className={s.cbStepContent}>
                      {heading && (
                        <strong className={s.cbStepHeading}>
                          <CambridgeRichText text={heading} />
                        </strong>
                      )}
                      <p>
                        <CambridgeRichText text={body} />
                      </p>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>

          {/* Cambridge Option-by-Option Check Table (A / B / C / D) */}
          <div className={s.cbVerdictWrap}>
            <span className={s.cbSectionKicker}>Option check · Why {correct} wins</span>
            <ul className={s.cbVerdictList}>
              {verdicts.map((v, i) => (
                <li
                  key={`${v.label}-${i}`}
                  className={s.cbVerdictRow}
                  data-correct={v.isCorrect ? "true" : "false"}
                >
                  <span className={s.cbVerdictPill}>
                    {v.isCorrect ? (
                      <CheckCircle2 size={13} aria-hidden="true" />
                    ) : (
                      <XCircle size={13} aria-hidden="true" />
                    )}
                    {v.label}
                  </span>
                  <p>
                    <CambridgeRichText text={v.reason} />
                  </p>
                </li>
              ))}
            </ul>
          </div>

          {/* Cambridge Answer Footer */}
          <div className={s.cbAnswerBar}>
            <strong>Answer</strong>
            <p>
              Option <strong>{correct}</strong>
              {correctOptionText ? ` — ${correctOptionText}` : ""}
            </p>
          </div>
        </div>
      </div>
    </details>
  );
}

export function CambridgeStructuredExplanation({
  partLabel,
  marks,
  finalAnswer,
  deep,
}: {
  partLabel: string;
  marks: number;
  finalAnswer: string;
  deep: StructuredPartDeepExplanation;
}) {
  const keyEquations = detectKeyEquations(deep.conceptFromZero, deep.steps);

  return (
    <details className={s.cbExplainCard}>
      <summary className={s.cbExplainSummary}>
        <span className={s.cbExplainSummaryLeft}>
          <HelpCircle size={15} aria-hidden="true" />
          <span>
            Cambridge Worked Solution · {partLabel}{" "}
            <small className={s.cbExplainSub}>(explained from zero, step-by-step)</small>
          </span>
        </span>
        <ChevronDown size={16} className={s.cbExplainChevron} aria-hidden="true" />
      </summary>

      <div className={s.cbWorkedShell}>
        <div className={s.cbWorkedTab}>
          <BookOpen size={14} aria-hidden="true" />
          <span>
            Worked solution · Part {partLabel} [{marks} {marks === 1 ? "mark" : "marks"}]
          </span>
        </div>

        <div className={s.cbWorkedBody}>
          {/* Plain-English translation */}
          <div className={s.cbGoalStrip}>
            <span className={s.cbBadgeGoal}>What {partLabel} asks</span>
            <p>
              <CambridgeRichText text={deep.inPlainEnglish} />
            </p>
          </div>

          {/* Cambridge Orange Key Equation box */}
          {keyEquations.length > 0 && (
            <div className={s.cbKeyEqBox}>
              <span className={s.cbKeyEqLabel}>Key equation</span>
              <div className={s.cbKeyEqList}>
                {keyEquations.map((eq) => (
                  <div key={eq.symbols} className={s.cbKeyEqRow}>
                    <span className={s.cbKeyEqWords}>{eq.words}</span>
                    <code className={s.cbKeyEqSym}>{eq.symbols}</code>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Cambridge Teal Key Idea box */}
          <div className={s.cbKeyIdeaBox}>
            <span className={s.cbKeyIdeaLabel}>Key idea &amp; why it works</span>
            <p>
              <CambridgeRichText text={deep.conceptFromZero} />
            </p>
          </div>

          {/* Cambridge Step 1 / Step 2 / Step 3 worked rows */}
          <div className={s.cbStepsWrap}>
            <span className={s.cbSectionKicker}>Step-by-step solution (how to earn every mark)</span>
            <ol className={s.cbStepList}>
              {deep.steps.map((rawStep, i) => {
                const { heading, body } = splitStep(rawStep);
                return (
                  <li key={i} className={s.cbStepRow}>
                    <span className={s.cbStepBadge}>Step {i + 1}</span>
                    <div className={s.cbStepContent}>
                      {heading && (
                        <strong className={s.cbStepHeading}>
                          <CambridgeRichText text={heading} />
                        </strong>
                      )}
                      <p>
                        <CambridgeRichText text={body} />
                      </p>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>

          {/* Cambridge Amber Exam Tip / Watch Out box */}
          <div className={s.cbExamTipBox}>
            <div className={s.cbExamTipHead}>
              <AlertTriangle size={14} aria-hidden="true" />
              <span>Exam tip · Watch out</span>
            </div>
            <p>
              <CambridgeRichText text={deep.watchOut} />
            </p>
          </div>

          {/* Cambridge Answer Footer */}
          <div className={s.cbAnswerBar}>
            <strong>Answer</strong>
            <p>
              <CambridgeRichText text={finalAnswer} />
            </p>
          </div>
        </div>
      </div>
    </details>
  );
}
