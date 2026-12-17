"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  BookOpen,
  Compass,
  GraduationCap,
  Library,
  Search,
  Sparkles,
  Swords,
  X,
} from "lucide-react";
import { G9_BOOKS_CATALOG } from "@/lib/data/g9-british-sem1/books-catalog";
import { SUBJECT_META } from "@/lib/data/alhussan-seed";
import { useCryonexStore } from "@/lib/data/store";
import { cn } from "@/lib/utils";

interface PaletteItem {
  id: string;
  kind: "page" | "book" | "lesson";
  title: string;
  subtitle: string;
  href: string;
  badge?: string;
  keywords: string;
}

export interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onOpen?: () => void;
  onStartTour?: () => void;
}

export default function CommandPalette({
  open,
  onClose,
  onOpen,
  onStartTour,
}: CommandPaletteProps) {
  const router = useRouter();
  const { objectives } = useCryonexStore();
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onGlobalKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (open) {
          onClose();
        } else {
          onOpen?.();
        }
      }
    };
    window.addEventListener("keydown", onGlobalKey);
    return () => window.removeEventListener("keydown", onGlobalKey);
  }, [open, onClose, onOpen]);

  useEffect(() => {
    if (!open) return;
    setQuery("");
    setActiveIndex(0);
    const id = window.setTimeout(() => inputRef.current?.focus(), 20);
    return () => window.clearTimeout(id);
  }, [open]);

  const allItems = useMemo<PaletteItem[]>(() => {
    const pages: PaletteItem[] = [
      {
        id: "page-books",
        kind: "page",
        title: "Library",
        subtitle: "Read full explanations, diagrams & textbook pages",
        href: "/books",
        badge: "Library",
        keywords: "books textbooks library lessons pdf",
      },
      {
        id: "page-dashboard",
        kind: "page",
        title: "My study plan",
        subtitle: "Choose a topic and check exam dates",
        href: "/dashboard",
        badge: "Home",
        keywords: "dashboard study list home",
      },
      {
        id: "page-predict",
        kind: "page",
        title: "Exam patterns",
        subtitle: "Find common questions by subject",
        href: "/predict",
        badge: "Forecasts",
        keywords: "predict forecast past papers exam",
      },
      {
        id: "page-arena",
        kind: "page",
        title: "Practice",
        subtitle: "Try a question, then check your working",
        href: "/arena",
        badge: "Drill",
        keywords: "arena recall drill questions practice",
      },
      {
        id: "page-mistakes",
        kind: "page",
        title: "My mistakes",
        subtitle: "See what cost you marks and try again",
        href: "/mistakes",
        badge: "Ledger",
        keywords: "mistakes errors leech fsrs",
      },
      {
        id: "page-personalize",
        kind: "page",
        title: "Personalize",
        subtitle: "Style, lesson layout, voice and focus sound",
        href: "/personalize",
        badge: "Settings",
        keywords: "preferences settings sound narration voice music focus appearance layout style dark light large text",
      },
      {
        id: "page-schedule",
        kind: "page",
        title: "Schedule",
        subtitle: "Study for 40 minutes, take a break and return",
        href: "/schedule",
        badge: "Planner",
        keywords: "schedule calendar plan",
      },
      {
        id: "page-feynman",
        kind: "page",
        title: "Explain it back",
        subtitle: "Spot missing ideas in your explanation",
        href: "/feynman",
        badge: "Memory",
        keywords: "feynman explain summary",
      },
      {
        id: "page-syllabus", kind: "page", title: "Syllabus & papers", subtitle: "See topics and past papers",
        href: "/syllabus", badge: "Library", keywords: "syllabus papers subjects",
      },
      {
        id: "page-sync", kind: "page", title: "Class updates", subtitle: "Review the topics your teacher listed",
        href: "/sync", badge: "Class", keywords: "rep sync class updates",
      },
      {
        id: "page-onboarding",
        kind: "page",
        title: "School setup",
        subtitle: "Update Al-Hussan campus, section & target grade",
        href: "/onboarding",
        badge: "Setup",
        keywords: "onboarding campus grade setup profile",
      },
    ];

    const books: PaletteItem[] = G9_BOOKS_CATALOG.map((book) => ({
      id: `book-${book.id}`,
      kind: "book",
      title: book.title,
      subtitle: `${book.badgeCode} · ${book.authorOrPublisher}`,
      href: `/books/${book.id}`,
      badge: `${book.chapters.length} ${book.chapters.length === 1 ? "unit" : "units"}`,
      keywords: `${book.title} ${book.badgeCode} ${book.authorOrPublisher} ${book.chapters.map((c) => c.title).join(" ")}`,
    }));

    const lessons: PaletteItem[] = objectives.map((obj) => {
      const meta = SUBJECT_META[obj.subjectCode];
      const bookId = meta?.bookId ?? "physics-david-sang-3e";
      return {
        id: `lesson-${obj.id}`,
        kind: "lesson",
        title: obj.title,
        subtitle: `${meta?.shortName ?? obj.subjectCode} · ${obj.syllabusCode}${obj.pages ? ` · ${obj.pages}` : ""}`,
        href: `/books/${bookId}?lesson=${obj.id}`,
        badge: "Lesson",
        keywords: `${obj.title} ${obj.syllabusCode} ${obj.unitName} ${meta?.shortName ?? ""} ${obj.pages ?? ""}`,
      };
    });

    return [...pages, ...books, ...lessons];
  }, [objectives]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      return [
        ...allItems.filter((i) => i.kind === "page").slice(0, 4),
        ...allItems.filter((i) => i.kind === "book").slice(0, 4),
        ...allItems.filter((i) => i.kind === "lesson").slice(0, 4),
      ];
    }
    return allItems
      .filter((item) => {
        const hay = `${item.title} ${item.subtitle} ${item.keywords}`.toLowerCase();
        return q.split(/\s+/).every((part) => hay.includes(part));
      })
      .slice(0, 14);
  }, [allItems, query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  function navigateTo(href: string) {
    onClose();
    router.push(href);
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Escape") {
      e.preventDefault();
      onClose();
      return;
    }
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((prev) => (filtered.length > 0 ? (prev + 1) % filtered.length : 0));
      return;
    }
    if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((prev) =>
        filtered.length > 0 ? (prev - 1 + filtered.length) % filtered.length : 0,
      );
      return;
    }
    if (e.key === "Enter" && filtered[activeIndex]) {
      e.preventDefault();
      navigateTo(filtered[activeIndex].href);
    }
  }

  return (
    <AnimatePresence>
      {open ? (
        <div
          className="fixed inset-0 z-[65] flex items-start justify-center bg-ink/35 px-4 pt-16 backdrop-blur-[3px] sm:pt-24"
          onClick={onClose}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Quick navigation and search"
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.98 }}
            transition={{ type: "spring", stiffness: 440, damping: 34 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl overflow-hidden rounded-[24px] border border-black/[0.09] bg-surface shadow-lg"
          >
            <div className="flex items-center gap-3 border-b border-black/[0.07] px-4 py-3.5">
              <Search className="h-4 w-4 shrink-0 text-ink-subtle" aria-hidden="true" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Jump to a book, lesson, syllabus code, or tool…"
                className="min-w-0 flex-1 bg-transparent text-sm text-ink placeholder:text-ink-subtle focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close quick jump"
                className="grid h-7 w-7 place-items-center rounded-full text-ink-muted transition hover:bg-surface-subtle hover:text-ink"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="max-h-[58vh] overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <div className="px-4 py-10 text-center text-sm text-ink-muted">
                  No books, lessons, or pages match &ldquo;{query}&rdquo;.
                </div>
              ) : (
                <ul className="space-y-0.5">
                  {filtered.map((item, idx) => {
                    const active = idx === activeIndex;
                    const Icon =
                      item.kind === "book"
                        ? Library
                        : item.kind === "lesson"
                          ? BookOpen
                          : item.href === "/predict"
                            ? Sparkles
                            : item.href === "/arena"
                              ? Swords
                              : item.href === "/onboarding"
                                ? GraduationCap
                                : Compass;

                    return (
                      <li key={item.id}>
                        <button
                          type="button"
                          onMouseEnter={() => setActiveIndex(idx)}
                          onClick={() => navigateTo(item.href)}
                          className={cn(
                            "flex w-full items-center justify-between gap-3 rounded-[16px] px-3 py-2.5 text-left transition",
                            active ? "bg-surface-subtle text-ink" : "text-ink-muted hover:bg-surface-subtle/60",
                          )}
                        >
                          <div className="flex min-w-0 items-center gap-3">
                            <span
                              className={cn(
                                "grid h-8 w-8 shrink-0 place-items-center rounded-full border transition",
                                active
                                  ? "border-ink bg-ink text-surface"
                                  : "border-black/[0.07] bg-canvas text-ink-muted",
                              )}
                            >
                              <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                            </span>
                            <div className="min-w-0">
                              <p className="truncate text-[13.5px] font-semibold text-ink">
                                {item.title}
                              </p>
                              <p className="truncate text-xs text-ink-muted">{item.subtitle}</p>
                            </div>
                          </div>

                          <div className="flex shrink-0 items-center gap-2">
                            {item.badge ? (
                              <span className="rounded-full border border-black/[0.07] bg-canvas px-2.5 py-0.5 font-mono text-[10px] font-medium text-ink-muted">
                                {item.badge}
                              </span>
                            ) : null}
                            <ArrowRight
                              className={cn(
                                "h-3.5 w-3.5 transition-opacity",
                                active ? "text-ink opacity-100" : "opacity-0",
                              )}
                              aria-hidden="true"
                            />
                          </div>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-black/[0.07] bg-surface-subtle px-4 py-2.5 text-[11px] text-ink-muted">
              <div className="flex items-center gap-3">
                <span>↑↓ Navigate</span>
                <span>↵ Open</span>
                <span>Esc Close</span>
              </div>
              {onStartTour ? (
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onStartTour();
                  }}
                  className="font-medium text-ink hover:underline"
                >
                  Open Quick Tour
                </button>
              ) : null}
            </div>
          </motion.div>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
