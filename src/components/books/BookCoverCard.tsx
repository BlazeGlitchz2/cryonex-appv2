"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { BookCatalogEntry } from "@/lib/types/cryonex";
import { SubjectPlate, subjectInk } from "@/components/ui/StudyMark";
import { SUBJECT_META } from "@/lib/data/alhussan-seed";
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
  const inner = (
    <article
      className={cn("book-plate", compact && "mini-book", className)}
      style={subjectInk(book.subjectCode)}
      title={book.title + " · " + book.authorOrPublisher}
    >
      <div className="flex items-center justify-between">
        <span>{book.badgeCode}{hasPdf ? " · PDF" : ""}</span>
        <ArrowUpRight size={18} aria-hidden="true" />
      </div>
      <SubjectPlate code={book.subjectCode} />
      <div>
        <h3>{SUBJECT_META[book.subjectCode].shortName}</h3>
        <div className="book-count">{readCount} of {totalCount} read <span>{masteredCount} ready</span></div>
        <div className="book-read" aria-hidden="true">
          {Array.from({length: totalCount}, (_, i) => <i key={i} className={i < readCount ? "done" : ""} />)}
        </div>
      </div>
    </article>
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
