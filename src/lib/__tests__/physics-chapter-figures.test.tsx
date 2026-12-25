import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { PhysicsWorkedFigure } from "@/components/study/PhysicsWorkedFigure";
import { QuestionFigure } from "@/app/physics/worksheets/question-figure";
import { GUIDED_LESSONS } from "@/lib/data/g9-british-sem1/guided-lessons";
import { PHYSICS_PATHS } from "@/lib/data/g9-british-sem1/physics-path";
import { chapterTopics } from "@/lib/data/g9-british-sem1/physics-chapter-topics";
import { scenes } from "@/lib/data/g9-british-sem1/physics-scenes";
import { physicsSheets } from "@/lib/data/physics-workshop";
import { getNarrationText } from "@/lib/study-narration";
import { narrationChunks } from "@/lib/study-audio";

describe("Physics figures", () => {
  it("links every part to a labelled frame and narrates the illustrated chapter", () => {
    expect(Object.keys(chapterTopics)).toEqual(Object.keys(PHYSICS_PATHS));
    for (const [id,topics] of Object.entries(chapterTopics)) {
      const covered = new Set<number>();
      const passage = getNarrationText(id, "chapter");
      expect(narrationChunks(passage).length).toBeLessThanOrEqual(65);
      expect(getNarrationText(id, "chapter", 1)).toBe("");
      for (const topic of topics) {
        expect(passage).toContain(topic.title);
        expect(topic.figures.length).toBeGreaterThan(0);
        for (const [scene,frame,caption,part] of topic.figures) {
          expect(scenes[scene][frame+1]).toBeTruthy();
          expect(caption).toBeTruthy();
          expect(PHYSICS_PATHS[id].parts[part]).toBeDefined();
          covered.add(part);
        }
      }
      expect(covered.size).toBe(PHYSICS_PATHS[id].parts.length);
      GUIDED_LESSONS[id].steps.forEach((_,step) => {
        const html = renderToStaticMarkup(<PhysicsWorkedFigure id={id} step={step}/>);
        expect(html).toContain('<svg');
        expect(html).toContain('<figcaption>');
      });
    }
  });

  it("keeps the labelled worksheet diagrams on the right questions", () => {
    let illustrated=0;
    for(const sheet of physicsSheets) {
      sheet.questions.forEach((q,index)=>{
        const html=renderToStaticMarkup(<QuestionFigure sheet={sheet.number} index={index}/>);
        if (!html) return;
        illustrated++;
        expect(html).toContain('role="img"');
        expect(html).not.toMatch(/NaN|undefined/);
        if (q.label==="Q4(c)(ii)" && sheet.number===5) expect(html).toContain("60°");
        if (q.label==="Q5(a–b)" && sheet.number===11) expect(html).toContain("190 N");
      });
    }
    expect(illustrated).toBe(40);
  });
});
