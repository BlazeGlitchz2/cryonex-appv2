"use client";

import { useState } from "react";
import styles from "./resources.module.css";

const questions = [
  { question: "An unstretched spring is 48 mm long. With a load it measures 64 mm. What is its extension?", options: ["16 mm", "64 mm", "112 mm"], correct: 0, reason: "Extension = new length − original length = 64 − 48 = 16 mm." },
  { question: "The vertical axis is extension in metres and the horizontal axis is force in newtons. What does the gradient represent in the proportional region?", options: ["The spring constant k", "The reciprocal of the spring constant, 1/k", "The original spring length"], correct: 1, reason: "F = kx, so x = F/k. The gradient of x against F is 1/k, with units m/N." },
  { question: "Several measurements are close to a straight line but not exactly on it. What should you draw?", options: ["A zigzag through every point", "A horizontal line", "A straight line of best fit"], correct: 2, reason: "The line of best fit represents the trend. Small random measurement differences need not be joined point to point." },
] as const;

export function SpringRecall() {
  const [responses, setResponses] = useState<Record<number, number>>({});
  const checked = Object.keys(responses).length;
  const score = questions.filter((q, i) => responses[i] === q.correct).length;
  return (
    <section aria-labelledby="recall-title">
      <div className={styles.recallHead}>
        <div><p className={styles.eyebrow}>Active recall</p><h2 id="recall-title">Close the video and try these.</h2></div>
        <button type="button" onClick={() => setResponses({})}>Reset</button>
      </div>
      {questions.map((q, i) => (
        <fieldset key={q.question} className={styles.question}>
          <legend>{i + 1}. {q.question}</legend>
          <div className={styles.options}>
            {q.options.map((option, j) => <button key={option} type="button" aria-pressed={responses[i] === j}
              onClick={() => setResponses(prev => ({ ...prev, [i]: j }))}>{option}</button>)}
          </div>
          {responses[i] !== undefined && <p className={styles.answer} role="status">
            <strong>{responses[i] === q.correct ? "Correct. " : "Not quite. "}</strong>{q.reason}
          </p>}
        </fieldset>
      ))}
      {checked === questions.length && <p className={styles.answer} role="status"><strong>{score}/3 correct.</strong> {score === 3 ? "Now explain why using extension matters without looking at the notes." : "Revisit the graph rules and retry."}</p>}
    </section>
  );
}
