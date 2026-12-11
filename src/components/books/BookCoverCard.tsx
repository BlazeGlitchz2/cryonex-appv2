"use client";

import Link from "next/link";
import { BookOpen, ArrowUpRight, CheckCircle2, FileText } from "lucide-react";
import type { BookCatalogEntry } from "@/lib/types/cryonex";
import { cn } from "@/lib/utils";

export interface BookCoverCardProps {
  book: BookCatalogEntry;
  masteredCount?: number;
  readCount?: number;
  totalCount?: number;
  href?: string;
  compact?: boolean;
  hasPdf?: boolean;
  onSelect?: () => void;
  className?: string;
}

export default function BookCoverCard({
  book,
  masteredCount = 0,
  readCount = 0,
  totalCount = book.chapters.reduce((sum, ch) => sum + ch.objectiveIds.length, 0),
  href = `/books/${book.id}`,
  compact = false,
  hasPdf = false,
  onSelect,
  className,
}: BookCoverCardProps) {
  const safeTotal = Math.max(1, totalCount);
  const pct = Math.round((Math.min(masteredCount, safeTotal) / safeTotal) * 100);
  const readPct = Math.round((Math.min(readCount, safeTotal) / safeTotal) * 100);

  const inner = (
    <div
      className={cn(
        "book-spine-shadow group relative flex h-full flex-col justify-between overflow-hidden rounded-[22px] border border-black/[0.09] transition duration-300 hover:-translate-y-0.5",
        compact ? "min-w-[238px] max-w-[254px] p-4" : "p-5",
        className,
      )}
      style={{ backgroundColor: book.coverBg }}
    >
      {/* Tactile matte hardcover spine groove */}
      <span
        aria-hidden="true"
        className="absolute inset-y-0 left-0 w-4 border-r border-black/[0.1]"
        style={{ backgroundColor: book.spineColor }}
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-4 w-px bg-white/60"
      />
      {/* Top bookmark ribbon tab when at least one lesson is read */}
      {readCount > 0 ? (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-5 top-0 h-5 w-3 rounded-b-[4px] bg-ink/85"
        />
      ) : (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-4 top-2.5 h-1.5 w-12 rounded-full bg-white/75"
        />
      )}

      <div className="relative pl-4">
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5">
            <span
              className="inline-flex items-center rounded-full border border-black/[0.08] px-2.5 py-0.5 font-mono text-[10px] font-semibold text-ink"
              style={{ backgroundColor: book.coverAccent }}
            >
              {book.badgeCode}
            </span>
            {hasPdf ? (
              <span
                className="inline-flex items-center gap-1 rounded-full border border-black/[0.14] bg-white/70 px-2 py-0.5 font-mono text-[9px] font-bold uppercase tracking-[0.06em] text-ink"
                title="Full textbook PDF bundled — opens in the Book Studio reader"
              >
                <FileText className="h-2.5 w-2.5" aria-hidden="true" />
                PDF
              </span>
            ) : null}
          </span>
          <span className="font-mono text-[11px] font-medium text-ink-muted tabular-nums">
            {totalCount} {totalCount === 1 ? "lesson" : "lessons"}
          </span>
        </div>

        <h3
          dir={book.rtl ? "rtl" : "ltr"}
          className={cn(
            "mt-3.5 font-semibold leading-snug tracking-tight text-ink",
            compact ? "line-clamp-2 text-[15px]" : "text-[17px]",
          )}
        >
          {book.title}
        </h3>

        <p className="mt-1 line-clamp-1 text-xs text-ink-muted">
          {book.authorOrPublisher}
          {book.edition ? ` · ${book.edition}` : ""}
        </p>
      </div>

      <div className={cn("relative pl-4", compact ? "mt-4" : "mt-5")}>
        <div className="flex items-center justify-between text-[11px] font-medium text-ink-muted tabular-nums">
          <span className="inline-flex items-center gap-1">
            {readCount > 0 ? (
              <>
                <CheckCircle2 className="h-3 w-3 text-status-pass" aria-hidden="true" />
                {readCount}/{totalCount} read
              </>
            ) : (
              `${masteredCount} / ${totalCount} mastered`
            )}
          </span>
          <span>{masteredCount > 0 ? `${pct}% ready` : `${readPct}% read`}</span>
        </div>
        <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-black/[0.08]">
          <div
            className="h-full rounded-full bg-ink transition-all duration-300"
            style={{ width: `${Math.max(pct, readPct > 0 ? Math.max(8, readPct) : 0)}%` }}
          />
        </div>

        <div className="mt-3.5 flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-ink px-3.5 py-1.5 text-xs font-medium text-surface transition group-hover:bg-ink/90">
            <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
            {compact ? "Open Book" : "Lessons & Explain"}
          </span>
          <ArrowUpRight
            className="h-4 w-4 text-ink-muted transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink"
            aria-hidden="true"
          />
        </div>
      </div>
    </div>
  );

  if (onSelect) {
    return (
      <button type="button" onClick={onSelect} className="block h-full w-full text-left">
        {inner}
      </button>
    );
  }

  return (
    <Link href={href} className="block h-full">
      {inner}
    </Link>
  );
}
