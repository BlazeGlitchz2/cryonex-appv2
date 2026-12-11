"use client";

import { useMemo } from "react";
import katex from "katex";

import { cn } from "@/lib/utils";

export interface MathTextProps {
  text: string;
  className?: string;
}

export interface MathSymbolBarProps {
  onInsert: (token: string) => void;
  className?: string;
}

type Segment =
  | { kind: "text"; value: string }
  | { kind: "inline"; value: string }
  | { kind: "block"; value: string };

/** Splits on $$...$$ first, then $...$ (single line only). */
const MATH_SPLIT = /(\$\$[\s\S]+?\$\$|\$[^$\n]+?\$)/g;

function parseSegments(text: string): Segment[] {
  const segments: Segment[] = [];

  for (const part of text.split(MATH_SPLIT)) {
    if (!part) continue;

    if (part.length > 4 && part.startsWith("$$") && part.endsWith("$$")) {
      segments.push({ kind: "block", value: part.slice(2, -2) });
    } else if (part.length > 2 && part.startsWith("$") && part.endsWith("$")) {
      segments.push({ kind: "inline", value: part.slice(1, -1) });
    } else {
      segments.push({ kind: "text", value: part });
    }
  }

  return segments;
}

function renderMath(value: string, displayMode: boolean): string {
  return katex.renderToString(value, {
    displayMode,
    throwOnError: false,
    strict: false,
  });
}

function renderInlineFormatting(value: string) {
  // Support **bold** and `code` inside non-math segments without raw markdown leaks.
  const parts = value.split(/(\*\*[^*\n]+?\*\*|`[^`\n]+?`)/g);
  return parts.map((part, idx) => {
    if (part.length > 4 && part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={idx} className="font-semibold text-ink">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.length > 2 && part.startsWith("`") && part.endsWith("`")) {
      return (
        <code
          key={idx}
          className="rounded-md bg-black/[0.05] px-1.5 py-0.5 font-mono text-[0.9em] text-ink"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    return <span key={idx}>{part}</span>;
  });
}

export function MathText({ text, className }: MathTextProps) {
  const blocks = useMemo(() => {
    return parseSegments(text).map((segment, index) => {
      if (segment.kind === "text") {
        return { key: index, kind: segment.kind, value: segment.value, html: "" };
      }
      return {
        key: index,
        kind: segment.kind,
        value: segment.value,
        html: renderMath(segment.value, segment.kind === "block"),
      };
    });
  }, [text]);

  return (
    <span className={cn("whitespace-pre-wrap break-words", className)}>
      {blocks.map((block) => {
        if (block.kind === "text") {
          return <span key={block.key}>{renderInlineFormatting(block.value)}</span>;
        }

        if (block.kind === "block") {
          return (
            <span
              key={block.key}
              className="my-2 block overflow-x-auto text-center [&_.katex-display]:my-0"
              dangerouslySetInnerHTML={{ __html: block.html }}
            />
          );
        }

        return (
          <span
            key={block.key}
            className="mx-[0.1em] inline-block align-baseline"
            dangerouslySetInnerHTML={{ __html: block.html }}
          />
        );
      })}
    </span>
  );
}

const SYMBOL_TOKENS = ["Δ", "Ω", "×10^n", "m/s²", "→", "°", "√", "½", "="] as const;

export function MathSymbolBar({ onInsert, className }: MathSymbolBarProps) {
  return (
    <div
      className={cn("flex flex-wrap items-center gap-1.5", className)}
      role="toolbar"
      aria-label="Math symbols"
    >
      {SYMBOL_TOKENS.map((token) => (
        <button
          key={token}
          type="button"
          onClick={() => onInsert(token)}
          aria-label={`Insert ${token}`}
          className="inline-flex h-8 min-w-8 items-center justify-center rounded-full border border-black/[0.07] bg-surface px-3 font-mono text-[12px] font-medium text-ink-muted transition-colors hover:border-black/[0.14] hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink/20 active:bg-ink active:text-white"
        >
          {token}
        </button>
      ))}
    </div>
  );
}

export default MathText;
