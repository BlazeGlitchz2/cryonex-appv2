"use client";

import { useEffect, useId, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Pause, Play, RotateCcw } from "lucide-react";
import { scenes, sceneScope, type SceneId } from "@/lib/data/g9-british-sem1/physics-scenes";
import { PhysicsArt } from "./PhysicsArt";

interface MotionProps {
  scene: SceneId;
  step?: number;
  total?: number;
}

export function PhysicsMotion({scene, step = 1, total = 4}: MotionProps) {
  const titleId = useId();
  const captionId = useId();
  const area = useRef<HTMLElement>(null);
  const [title,...captions] = scenes[scene];
  const [frame, setFrame] = useState(0);
  const [playing, play] = useState(false);
  const [reduced, reduce] = useState(false);
  const end = captions.length - 1;
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    function change() { reduce(media.matches); if (media.matches) play(false); }
    change();
    media.addEventListener("change", change);
    return () => media.removeEventListener("change", change);
  }, []);
  useEffect(() => {
    play(false);
    setFrame(Math.min(end, Math.max(0, Math.round((step-1)*end/Math.max(1,total-1)))));
  }, [scene, step, end, total]);
  useEffect(() => {
    if (!playing || reduced) return;
    if (frame === end) { play(false); return; }
    const stop = () => { if (document.hidden) play(false); };
    const observer = new IntersectionObserver(([item]) => { if (!item.isIntersecting) play(false); });
    if (area.current) observer.observe(area.current);
    const timer = window.setTimeout(() => {
      if (area.current?.getClientRects().length) setFrame(frame + 1);
      else play(false);
    }, 4250);
    document.addEventListener("visibilitychange", stop);
    return () => {
      observer.disconnect();
      window.clearTimeout(timer);
      document.removeEventListener("visibilitychange", stop);
    };
  }, [playing, frame, reduced, end]);
  function jump(to:number) { play(false); setFrame(to); }
  function toggle() {
    if (reduced || frame === end) setFrame(0);
    if (!reduced) play(!playing);
  }
  const action = reduced ? "Restart" : playing ? "Pause" : frame===end ? "Replay" : "Play";
  const Icon = reduced || frame===end ? RotateCcw : playing ? Pause : Play;

  return (
    <figure ref={area} className="physics-motion" aria-labelledby={titleId}
      data-scene={scene} data-frame={frame+1}>
      <div className="motion-heading">
        <strong id={titleId}>{title}</strong>
        <span>{frame+1} / {captions.length}</span>
      </div>
      <svg className="motion-art" viewBox="0 0 340 176" role="img" aria-labelledby={titleId} aria-describedby={captionId}>
        <PhysicsArt s={frame} scene={scene} />
      </svg>
      <div className="motion-frames" role="group" aria-label="Jump to a diagram frame">
        {captions.map((caption, i) => (
          <button key={caption} type="button" aria-label={`Frame ${i+1} of ${captions.length}`}
            aria-current={frame === i ? "step" : undefined} onClick={() => jump(i)}>
            {i+1}
          </button>
        ))}
      </div>
      <div className="motion-controls">
        <button type="button" onClick={toggle} disabled={reduced && frame===0}>
          <Icon size={16} aria-hidden />{action}
        </button>
        <button type="button" onClick={()=>jump(frame-1)} aria-label="Previous frame" disabled={frame===0}><ArrowLeft size={18} aria-hidden /></button>
        <button type="button" onClick={()=>jump(frame+1)} aria-label="Next frame" disabled={frame===end}>
          Next <ArrowRight size={16} aria-hidden />
        </button>
      </div>
      <figcaption id={captionId} aria-live="polite" aria-atomic="true">
        <span className="sr-only">Frame {frame+1}. </span>{captions[frame]}
      </figcaption>
      <div className="px-3 pb-3 text-xs leading-relaxed text-ink-muted" data-physics-scope={scene}>
        0625 · {sceneScope[scene]}
      </div>
    </figure>
  );
}

// Keep a meaningful frame on the page even before the reader starts playback.
const stillFrames: Partial<Record<SceneId, number>> = {
  stores:2, stretch:2, stiffness:2, school:2, work:1, steam:1, wind:1, drop:1, transfers:0,
};
export function VisualStill({scene}: {scene:SceneId}) {
  const frame = stillFrames[scene] ?? 3;
  const caption = scenes[scene][frame+1];
  return <figure className="course-still">
    <svg viewBox="0 0 340 176" role="img" aria-label={caption}><PhysicsArt scene={scene} s={frame}/></svg>
    <figcaption><b>{scenes[scene][0]}.</b> {caption}</figcaption>
  </figure>;
}

export function VisualNote({scene}: {scene?:SceneId}) {
  const [open, show] = useState(false);
  const id = useId();
  if (!scene) return null;
  return (
    <div className="visual-note">
      {!open && <VisualStill scene={scene}/>}
      <button type="button" aria-expanded={open} aria-controls={id} onClick={()=>show(!open)}>
        <Play size={15} aria-hidden/>{open ? "Back to still picture" : "Show the steps"}
      </button>
      <div id={id}>{open && <PhysicsMotion scene={scene} />}</div>
    </div>
  );
}
