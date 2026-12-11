"use client";

import { useMemo, type ReactNode } from "react";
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

type BlockSegment =
  | { kind: "inline"; value: string }
  | { kind: "block"; value: string };

const BLOCK_SPLIT = /(\$\$[\s\S]+?\$\$)/g;

function parseBlocks(text: string): BlockSegment[] {
  const segments: BlockSegment[] = [];
  for (const part of text.split(BLOCK_SPLIT)) {
    if (!part) continue;
    if (part.length > 4 && part.startsWith("$$") && part.endsWith("$$")) {
      segments.push({ kind: "block", value: part.slice(2, -2) });
    } else {
      segments.push({ kind: "inline", value: part });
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

function renderRichInline(src: string, keyPrefix: string, allowBold = true): ReactNode[] {
  const nodes: ReactNode[] = [];
  let i = 0;
  let tok = 0;

  const pushText = (txt: string) => {
    if (txt) {
      nodes.push(<span key={`${keyPrefix}-t-${tok++}`}>{txt}</span>);
    }
  };

  while (i < src.length) {
    const boldIdx = allowBold ? src.indexOf("**", i) : -1;
    const codeIdx = src.indexOf("`", i);
    const mathIdx = src.indexOf("$", i);

    const candidates = [boldIdx, codeIdx, mathIdx].filter((n) => n !== -1);
    if (candidates.length === 0) {
      pushText(src.slice(i));
      break;
    }

    const nextIdx = Math.min(...candidates);
    if (nextIdx > i) {
      pushText(src.slice(i, nextIdx));
      i = nextIdx;
    }

    const nlIdx = src.indexOf("\n", i);
    const lineEnd = nlIdx === -1 ? src.length : nlIdx;

    if (allowBold && src.startsWith("**", i)) {
      const close = src.indexOf("**", i + 2);
      if (close !== -1 && close > i + 2 && close < lineEnd) {
        const inner = src.slice(i + 2, close);
        nodes.push(
          <strong key={`${keyPrefix}-b-${tok++}`} className="font-semibold text-ink">
            {renderRichInline(inner, `${keyPrefix}-b${tok}`, false)}
          </strong>,
        );
        i = close + 2;
        continue;
      }
      pushText("**");
      i += 2;
      continue;
    }

    if (src[i] === "`") {
      const close = src.indexOf("`", i + 1);
      if (close !== -1 && close > i + 1 && close < lineEnd) {
        nodes.push(
          <code
            key={`${keyPrefix}-c-${tok++}`}
            className="rounded bg-black/[0.05] px-1.5 py-0.5 font-mono text-[0.9em] text-ink"
          >
            {src.slice(i + 1, close)}
          </code>,
        );
        i = close + 1;
        continue;
      }
      pushText("`");
      i += 1;
      continue;
    }

    if (src[i] === "$") {
      const close = src.indexOf("$", i + 1);
      if (close !== -1 && close > i + 1 && close < lineEnd) {
        const expr = src.slice(i + 1, close);
        nodes.push(
          <span
            key={`${keyPrefix}-m-${tok++}`}
            className="mx-[0.1em] inline-block align-baseline"
            dangerouslySetInnerHTML={{ __html: renderMath(expr, false) }}
          />,
        );
        i = close + 1;
        continue;
      }
      pushText("$");
      i += 1;
    }
  }

  return nodes;
}

export function MathText({ text, className }: MathTextProps) {
  const rendered = useMemo(() => {
    return parseBlocks(text).map((segment, index) => {
      if (segment.kind === "block") {
        return (
          <span
            key={`blk-${index}`}
            className="my-2 block overflow-x-auto text-center [&_.katex-display]:my-0"
            dangerouslySetInnerHTML={{ __html: renderMath(segment.value, true) }}
          />
        );
      }
      return <span key={`seg-${index}`}>{renderRichInline(segment.value, `s${index}`)}</span>;
    });
  }, [text]);

  return <span className={cn("whitespace-pre-wrap break-words", className)}>{rendered}</span>;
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
