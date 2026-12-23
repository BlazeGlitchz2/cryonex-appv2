"use client";

import { useEffect, useId, useRef, useState } from "react";
import { BiologyProcessScene, type BiologySceneId } from "./BiologyProcessScene";

export const BIOLOGY_VISUALS = {
  "bio-ch4-molecules": {
    title: "DNA: read across the ladder",
    start: "DNA is a molecule that carries instructions in cells. A, C, G and T are its four chemical letters, called bases. Picture two strings with letter pairs holding them together like the rungs of a ladder.",
    caption: "The bonds join partners across the two strands. A pairs with T; C pairs with G.",
    question: "22% of all bases are G. What percentage are T?",
    answer: "28%. C also makes up 22%, so G + C = 44%. The other 56% splits equally between A and T.",
    trap: "Don't split 100% by four. Only the two bases in each pair must have equal percentages.",
  },
  "bio-ch5-enzymes": {
    title: "Enzymes: same substrate, different fit",
    start: "An enzyme is a protein that speeds up a chemical change. The substance it works on is the substrate (the gold shape). The active site is the groove where that shape fits.",
    caption: "Cold slows the collisions. Strong heating can change the active site itself, so the substrate no longer fits.",
    question: "Two tubes react slowly, one chilled and one boiled. Which is likely to recover at its usual temperature?",
    answer: "The chilled tube. Its enzyme still has the right shape. The boiled enzyme may have denatured and may not recover on cooling.",
    trap: "Cold does not normally denature an enzyme. An optimum depends on the enzyme and conditions.",
  },
  "bio-ch6-plant": {
    title: "Leaf cross-section: trace three routes",
    start: "Imagine cutting a leaf and looking at the thin cut edge. You’re seeing layers stacked like a sandwich. A stoma is a tiny opening; xylem is a tube that brings water into the leaf.",
    caption: "Light comes through the upper surface. CO₂ diffuses in through a stoma. Water arrives through xylem.",
    question: "In bright light, what happens to water loss and CO₂ entry when the stoma closes?",
    answer: "Both decrease. Closing the pore saves water, but less CO₂ enters and photosynthesis may slow down.",
    trap: "The stoma is a pore. The two guard cells control its opening.",
  },
  "bio-ch7-human": {
    title: "A villus: two routes out of the gut",
    start: "After food is broken down, it is still inside the gut. To reach the blood or lymph, the small products of digestion must cross the gut lining. A villus is a tiny finger-shaped bump on that wall. Capillaries are small blood vessels; a lacteal is a small vessel carrying lymph, a different fluid.",
    caption: "Glucose and amino acids enter blood capillaries. Most absorbed fat leaves through the lacteal in lymph.",
    question: "Why does a one-cell-thick lining speed up absorption?",
    answer: "It makes the distance across the lining shorter. Microvilli help in a different way: they increase the surface area available.",
    trap: "Bile makes fat droplets smaller; lipase chemically digests fat. Absorption is a separate step.",
  },
} as const;

type Frame = readonly [name: string, explain: string];
type Check = { question: string; options: readonly [string,string]; right: number; retry: string; why: string };
type Guide = { frames: readonly [Frame,Frame,Frame,Frame]; check: Check };

const GUIDES: Record<BiologySceneId, Guide> = {
  "bio-ch4-molecules": {
    frames: [
      ["Find the letters", "The upright bars stand for the two sides of a DNA molecule. The diagram is a flattened, untwisted model. The spaces on the right hide the partners so you can work them out."],
      ["Complete one rung", "Read sideways. Opposite A goes T. The dashed line represents bonds holding the two bases together, not another letter."],
      ["Build the other rungs", "C pairs with G, T with A and G with C. Reading DOWN strand 1 gives A C T G. Read ACROSS to find a partner, then move down to the next rung."],
      ["Count both sides", "The two outlined rungs each have one C and one G. In a whole double-stranded DNA molecule the total number of C bases equals the number of G bases, even when a single strand has different counts."],
    ],
    check: {question:"One strand reads A G C. Which letters sit directly opposite, in that order?",options:["T C G","G C T"],right:0,retry:"Start at the first A and look across the rung, not down the ladder or backwards.",why:"A is opposite T, G is opposite C, and C is opposite G."},
  },
  "bio-ch5-enzymes": {
    frames: [
      ["Spot the two shapes", "The green shape is one enzyme. Its groove is the active site. In this example, the gold substrate is a molecule that can be split into smaller products."],
      ["Fit into the groove", "When the right substrate collides with the active site, its shape fits. The two temporarily form an enzyme–substrate complex: that means they are joined for the reaction."],
      ["Release and reuse", "The enzyme helps break a bond in the substrate. The two products leave; the same active site can take another substrate. The enzyme does not get used up."],
      ["Compare after heating", "Strong heating can change the enzyme's shape. The same substrate no longer fits: this is denaturation. Cooling a working enzyme usually just slows collisions, without changing the fit."],
    ],
    check:{question:"The reaction has just finished. What should you still find unchanged?",options:["The original substrate","The enzyme and its active site"],right:1,retry:"Look at step 3: the gold shape has split. Which shape is ready to work again?",why:"The substrate changed into products. The enzyme can catalyse the same reaction again."},
  },
  "bio-ch6-plant": {
    frames: [
      ["Catch light", "This is a slice through a leaf. The tightly packed green cells near the top contain chloroplasts. Their green pigment, chlorophyll, absorbs light energy. Light is energy, not food."],
      ["Let carbon dioxide in", "The gap underneath is a stoma, a tiny opening. Carbon dioxide (CO₂) moves from the air through the pore into air spaces and then into photosynthesising cells."],
      ["Deliver water", "Water absorbed by the roots travels in tubes called xylem. The blue oval is a simplified cut through a tube inside a leaf vein. Water moves from the vein to surrounding cells."],
      ["Make sugar", "Inside chloroplasts, light energy lets cells make glucose, a sugar, from carbon dioxide and water. Oxygen is also produced and can diffuse out through stomata. The glucose stores chemical energy."],
    ],
    check:{question:"The roots have water and the leaf has light. Why can closing every stoma slow sugar production?",options:["Less CO₂ enters","Less light enters the leaf"],right:0,retry:"Trace step 2. Which gas passes through the pore underneath, rather than through the top of the leaf?",why:"Closing the pores restricts access to carbon dioxide, one of the raw materials needed to make glucose."},
  },
  "bio-ch7-human": {
    frames: [
      ["Locate the boundary", "The yellow line is the surface of a villus. On the outside is the hollow space inside the small intestine. The dots are soluble products of digestion. Until they cross the lining, they are still in the gut."],
      ["Trace a sugar", "Glucose crosses the lining and enters a blood capillary, the thin loop shown here. Amino acids, the small products of protein digestion, also enter the blood."],
      ["Trace most absorbed fat", "Fat digestion products enter cells of the lining first. Most fats are reassembled and packaged inside those cells, then enter the central lacteal. It carries lymph, which later returns to the bloodstream."],
      ["Explain the shape", "Look at the short arrow across the lining: there is only one layer of cells between gut contents and the inside of the villus. A thin lining shortens the diffusion distance; many villi give a large surface area."],
    ],
    check:{question:"A starch molecule is broken into glucose, but the glucose is still in the gut. Has it been absorbed?",options:["Yes, because it is small","No, it has not crossed the lining"],right:1,retry:"Digestion changes the size of molecules. Absorption is about their location. Where is the glucose now?",why:"Being small makes absorption possible. Crossing the lining is what makes it absorption."},
  },
};
function GuidedVisual({ id }: { id: BiologySceneId }) {
  const [step, setStep] = useState(0);
  const [choice, setChoice] = useState<number | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [ready,setReady] = useState(false);
  const heading=useRef<HTMLHeadingElement>(null);
  useEffect(()=>setReady(true),[]);
  function move(next:number) {
    setStep(next);
    if(typeof requestAnimationFrame==="function") requestAnimationFrame(()=>{
      const h=heading.current;
      if(!h || typeof h.scrollIntoView!=="function") return;
      h.focus({preventScroll:true});
      if(h.getBoundingClientRect().top<162 || h.getBoundingClientRect().top>window.innerHeight-120)
        h.scrollIntoView({block:"start",behavior:"instant"});
    });
  }
  const uid=useId();
  const card=BIOLOGY_VISUALS[id], guide=GUIDES[id], frame=guide.frames[step];
  const btn="min-h-11 rounded-lg border border-black/20 px-3 py-2 text-sm text-ink focus-visible:outline-2 focus-visible:outline-offset-2";
  return (
    <section aria-label="Biology visual revision" className="min-w-0 space-y-3 rounded-2xl border border-black/10 bg-surface-subtle p-3 sm:p-4">
      <header><p className="text-xs font-semibold text-ink-muted">Visual walkthrough · Biology</p>
        <h3 className="mt-1 text-base font-semibold text-ink">{card.title}</h3>
      </header>
      <p className="text-sm leading-relaxed text-ink">{card.start}</p>
      <figure aria-labelledby={uid+"-phase"} className="min-w-0">
        <figcaption aria-live="polite" aria-atomic="true" className="mb-2 space-y-1.5">
          <h4 ref={heading} tabIndex={-1} style={{scrollMarginTop:"10.5rem"}} className="font-semibold text-ink" id={uid+"-phase"}>Step {step+1} of 4 · {frame[0]}</h4>
          <p className="text-sm leading-relaxed text-ink">{frame[1]}</p>
        </figcaption>
        <BiologyProcessScene id={id} step={step} label={frame[0]+". "+frame[1]}/>
      </figure>
      <div role="group" aria-label="Diagram steps" className="flex flex-wrap items-center justify-between gap-2">
        <button type="button" className={btn+" disabled:opacity-45"} disabled={!ready || !step} onClick={()=>move(step-1)}>← Back</button>
        {step<3 ? <button type="button" className={btn+" font-semibold disabled:opacity-60"} disabled={!ready} onClick={()=>move(step+1)}>{ready?"Next step →":"Loading diagram…"}</button> :
          <button type="button" className={btn} onClick={()=>{move(0);setChoice(null);setRevealed(false);}}>Start again</button>}
      </div>
      {step===3 && <div className="space-y-2 border-t border-black/10 pt-3 text-sm">
        <p className="font-semibold text-ink">Check your understanding</p>
        <fieldset><legend className="mb-2 leading-relaxed text-ink">{guide.check.question}</legend>
          <div className="flex flex-wrap gap-2">{guide.check.options.map((o,i)=><button key={o} type="button" className={btn} aria-pressed={choice===i} onClick={()=>setChoice(i)}>{o}</button>)}</div>
        </fieldset>
        <p role="status" className="text-sm leading-relaxed text-ink">{choice===null?"":choice===guide.check.right?"Yes. "+guide.check.why:"Not quite. "+guide.check.retry}</p>
      </div>}
      <details className="border-t border-black/10 pt-2 text-sm">
        <summary className="cursor-pointer py-2 font-semibold text-ink">Exam challenge</summary>
        <p className="mb-2 leading-relaxed text-ink">{card.question}</p>
        <button type="button" className={btn} disabled={!ready} aria-expanded={revealed} aria-controls={uid+"-answer"} onClick={()=>setRevealed(!revealed)}>{revealed?"Hide answer":"Reveal answer"}</button>
        <div id={uid+"-answer"} hidden={!revealed} className="mt-2 space-y-2 text-ink-muted"><p>{card.answer}</p><p><strong>Exam trap:</strong> {card.trap}</p></div>
      </details>
    </section>
  );
}
export default function BiologyVisualReview({objectiveId}:{objectiveId:string}) {
  return Object.hasOwn(GUIDES,objectiveId)?<GuidedVisual key={objectiveId} id={objectiveId as BiologySceneId}/>:null;
}
