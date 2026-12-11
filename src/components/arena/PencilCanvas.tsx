"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from "react";
import { Camera, Eraser, Pencil, Trash2, Undo2, X } from "lucide-react";

import { cn } from "@/lib/utils";

export interface PencilCanvasProps {
  onInkChange?: (hasStrokes: boolean, strokeCount: number) => void;
  onPhotoChange?: (dataUrl: string | undefined) => void;
  photoPreviewUrl?: string;
}

type Tool = "pen" | "eraser";
type Mode = "ink" | "photo";

interface Point {
  x: number;
  y: number;
}

interface Stroke {
  tool: Tool;
  width: number;
  points: Point[];
}

const PEN_WIDTH = 2.25;
const ERASER_WIDTH = 18;
const INK_COLOR = "#121212";

function applyStrokeStyle(ctx: CanvasRenderingContext2D, stroke: Stroke) {
  ctx.save();
  ctx.globalCompositeOperation =
    stroke.tool === "eraser" ? "destination-out" : "source-over";
  ctx.strokeStyle = INK_COLOR;
  ctx.fillStyle = INK_COLOR;
  ctx.lineWidth = stroke.width;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
}

/** Paints only the newest slice of an in-progress stroke. */
function paintSegment(ctx: CanvasRenderingContext2D, stroke: Stroke) {
  const pts = stroke.points;
  const n = pts.length;
  applyStrokeStyle(ctx, stroke);

  if (n === 1) {
    ctx.beginPath();
    ctx.arc(pts[0].x, pts[0].y, stroke.width / 2, 0, Math.PI * 2);
    ctx.fill();
  } else if (n === 2) {
    ctx.beginPath();
    ctx.moveTo(pts[0].x, pts[0].y);
    ctx.lineTo(pts[1].x, pts[1].y);
    ctx.stroke();
  } else {
    const p0 = pts[n - 3];
    const p1 = pts[n - 2];
    const p2 = pts[n - 1];
    ctx.beginPath();
    ctx.moveTo((p0.x + p1.x) / 2, (p0.y + p1.y) / 2);
    ctx.quadraticCurveTo(p1.x, p1.y, (p1.x + p2.x) / 2, (p1.y + p2.y) / 2);
    ctx.stroke();
  }

  ctx.restore();
}

/** Paints a finished stroke with full midpoint smoothing. */
function paintStroke(ctx: CanvasRenderingContext2D, stroke: Stroke) {
  const pts = stroke.points;
  if (pts.length === 0) return;

  applyStrokeStyle(ctx, stroke);

  if (pts.length === 1) {
    ctx.beginPath();
    ctx.arc(pts[0].x, pts[0].y, stroke.width / 2, 0, Math.PI * 2);
    ctx.fill();
  } else {
    ctx.beginPath();
    ctx.moveTo(pts[0].x, pts[0].y);

    for (let i = 1; i < pts.length - 1; i += 1) {
      const midX = (pts[i].x + pts[i + 1].x) / 2;
      const midY = (pts[i].y + pts[i + 1].y) / 2;
      ctx.quadraticCurveTo(pts[i].x, pts[i].y, midX, midY);
    }

    const last = pts[pts.length - 1];
    ctx.lineTo(last.x, last.y);
    ctx.stroke();
  }

  ctx.restore();
}

function ToolButton({
  active,
  disabled,
  onClick,
  label,
  children,
}: {
  active?: boolean;
  disabled?: boolean;
  onClick: () => void;
  label: string;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      aria-pressed={active}
      disabled={disabled}
      className={cn(
        "inline-flex h-9 items-center gap-1.5 rounded-full px-3 text-[13px] font-medium transition-colors",
        active
          ? "bg-ink text-white"
          : "text-ink-muted hover:bg-surface-subtle hover:text-ink",
        disabled && "cursor-not-allowed opacity-40 hover:bg-transparent"
      )}
    >
      {children}
    </button>
  );
}

export function PencilCanvas({
  onInkChange,
  onPhotoChange,
  photoPreviewUrl,
}: PencilCanvasProps) {
  const [mode, setMode] = useState<Mode>("ink");
  const [tool, setTool] = useState<Tool>("pen");
  const [strokeCount, setStrokeCount] = useState(0);
  const [localPreview, setLocalPreview] = useState<string | undefined>(undefined);

  const wrapRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const strokesRef = useRef<Stroke[]>([]);
  const sizeRef = useRef({ width: 1, height: 1 });
  const drawingRef = useRef(false);
  const toolRef = useRef<Tool>("pen");
  const onInkChangeRef = useRef(onInkChange);

  useEffect(() => {
    toolRef.current = tool;
  }, [tool]);

  useEffect(() => {
    onInkChangeRef.current = onInkChange;
  }, [onInkChange]);

  const redraw = useCallback(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!ctx) return;
    const { width, height } = sizeRef.current;
    ctx.clearRect(0, 0, width, height);
    for (const stroke of strokesRef.current) paintStroke(ctx, stroke);
  }, []);

  const emitInk = useCallback(() => {
    const count = strokesRef.current.length;
    setStrokeCount(count);
    onInkChangeRef.current?.(count > 0, count);
  }, []);

  const resize = useCallback(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;

    const rect = wrap.getBoundingClientRect();
    const width = Math.max(1, Math.round(rect.width));
    const height = Math.max(1, Math.round(rect.height));
    const dpr = window.devicePixelRatio || 1;

    canvas.width = Math.max(1, Math.round(width * dpr));
    canvas.height = Math.max(1, Math.round(height * dpr));

    const ctx = canvas.getContext("2d");
    if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    sizeRef.current = { width, height };
    redraw();
  }, [redraw]);

  useEffect(() => {
    resize();

    const wrap = wrapRef.current;
    if (!wrap || typeof ResizeObserver === "undefined") return;

    const observer = new ResizeObserver(() => resize());
    observer.observe(wrap);
    return () => observer.disconnect();
  }, [resize]);

  const pointFromEvent = (
    event: ReactPointerEvent<HTMLCanvasElement>
  ): Point => {
    const rect = event.currentTarget.getBoundingClientRect();
    return { x: event.clientX - rect.left, y: event.clientY - rect.top };
  };

  const handlePointerDown = (
    event: ReactPointerEvent<HTMLCanvasElement>
  ) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;

    const activeTool = toolRef.current;
    const stroke: Stroke = {
      tool: activeTool,
      width: activeTool === "pen" ? PEN_WIDTH : ERASER_WIDTH,
      points: [pointFromEvent(event)],
    };

    strokesRef.current = [...strokesRef.current, stroke];
    drawingRef.current = true;
    event.currentTarget.setPointerCapture(event.pointerId);

    const ctx = event.currentTarget.getContext("2d");
    if (ctx) paintSegment(ctx, stroke);
  };

  const handlePointerMove = (
    event: ReactPointerEvent<HTMLCanvasElement>
  ) => {
    if (!drawingRef.current) return;

    const strokes = strokesRef.current;
    const stroke = strokes[strokes.length - 1];
    if (!stroke) return;

    const point = pointFromEvent(event);
    const last = stroke.points[stroke.points.length - 1];
    if (Math.hypot(point.x - last.x, point.y - last.y) < 1.2) return;

    stroke.points.push(point);

    const ctx = event.currentTarget.getContext("2d");
    if (ctx) paintSegment(ctx, stroke);
  };

  const handlePointerEnd = (
    event: ReactPointerEvent<HTMLCanvasElement>
  ) => {
    if (!drawingRef.current) return;
    drawingRef.current = false;

    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }

    redraw();
    emitInk();
  };

  const undo = () => {
    if (strokesRef.current.length === 0) return;
    strokesRef.current = strokesRef.current.slice(0, -1);
    redraw();
    emitInk();
  };

  const clear = () => {
    if (strokesRef.current.length === 0) return;
    strokesRef.current = [];
    redraw();
    emitInk();
  };

  const handlePhoto = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result !== "string") return;
      setLocalPreview(reader.result);
      onPhotoChange?.(reader.result);
      setMode("photo");
    };
    reader.readAsDataURL(file);
  };

  const removePhoto = () => {
    setLocalPreview(undefined);
    onPhotoChange?.(undefined);
  };

  const preview = photoPreviewUrl ?? localPreview;

  return (
    <section className="rounded-[20px] border border-black/[0.07] bg-surface p-3 sm:p-4">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-0.5 rounded-full bg-surface-subtle p-0.5">
          <ToolButton active={mode === "ink"} onClick={() => setMode("ink")} label="Ink canvas">
            <Pencil className="h-3.5 w-3.5" aria-hidden />
            Ink
          </ToolButton>
          <ToolButton
            active={mode === "photo"}
            onClick={() => setMode("photo")}
            label="Photo uploader"
          >
            <Camera className="h-3.5 w-3.5" aria-hidden />
            Photo
          </ToolButton>
        </div>

        {mode === "ink" ? (
          <div className="flex items-center gap-0.5">
            <ToolButton
              active={tool === "pen"}
              onClick={() => setTool("pen")}
              label="Pen"
            >
              <Pencil className="h-3.5 w-3.5" aria-hidden />
              Pen
            </ToolButton>
            <ToolButton
              active={tool === "eraser"}
              onClick={() => setTool("eraser")}
              label="Eraser"
            >
              <Eraser className="h-3.5 w-3.5" aria-hidden />
              Eraser
            </ToolButton>
            <ToolButton
              disabled={strokeCount === 0}
              onClick={undo}
              label="Undo last stroke"
            >
              <Undo2 className="h-3.5 w-3.5" aria-hidden />
              Undo
            </ToolButton>
            <ToolButton
              disabled={strokeCount === 0}
              onClick={clear}
              label="Clear canvas"
            >
              <Trash2 className="h-3.5 w-3.5" aria-hidden />
              Clear
            </ToolButton>
          </div>
        ) : (
          <div className="flex items-center gap-0.5">
            <ToolButton
              onClick={() => fileInputRef.current?.click()}
              label="Snap photo"
            >
              <Camera className="h-3.5 w-3.5" aria-hidden />
              {preview ? "Retake" : "Snap Photo"}
            </ToolButton>
            {preview ? (
              <ToolButton onClick={removePhoto} label="Remove photo">
                <X className="h-3.5 w-3.5" aria-hidden />
                Remove
              </ToolButton>
            ) : null}
          </div>
        )}
      </div>

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        capture="environment"
        onChange={handlePhoto}
        className="hidden"
        aria-hidden
        tabIndex={-1}
      />

      {mode === "ink" ? (
        <div
          ref={wrapRef}
          className="dot-grid-paper relative h-[300px] w-full overflow-hidden rounded-[14px] border border-black/[0.07] sm:h-[340px]"
        >
          <canvas
            ref={canvasRef}
            className="absolute inset-0 h-full w-full cursor-crosshair"
            style={{ touchAction: "none" }}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerEnd}
            onPointerCancel={handlePointerEnd}
            onPointerLeave={handlePointerEnd}
            aria-label="Dot grid working canvas"
            role="img"
          />
          {strokeCount === 0 ? (
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center px-6 text-center">
              <p className="text-[13px] font-medium text-ink-subtle">
                Work the method here. Panel lines, substitutions, units.
              </p>
            </div>
          ) : null}
        </div>
      ) : (
        <div className="relative flex h-[300px] w-full items-center justify-center overflow-hidden rounded-[14px] border border-dashed border-black/[0.12] bg-surface-subtle sm:h-[340px]">
          {preview ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={preview}
              alt="Snapped answer sheet preview"
              className="h-full w-full object-contain"
            />
          ) : (
            <div className="flex flex-col items-center gap-3 px-6 text-center">
              <Camera className="h-6 w-6 text-ink-subtle" aria-hidden />
              <p className="text-[13px] font-medium text-ink">
                Snap your handwritten working.
              </p>
              <p className="max-w-[260px] text-[12px] leading-relaxed text-ink-muted">
                Back camera opens straight into the file picker. Photo stays on
                this device until you submit.
              </p>
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex h-9 items-center gap-2 rounded-full bg-ink px-4 text-[13px] font-medium text-white transition-colors hover:bg-ink/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink/20"
              >
                <Camera className="h-3.5 w-3.5" aria-hidden />
                Snap Photo
              </button>
            </div>
          )}
        </div>
      )}
    </section>
  );
}

export default PencilCanvas;
