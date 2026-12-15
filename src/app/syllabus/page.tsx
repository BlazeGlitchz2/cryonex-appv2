"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  ArrowRight,
  BookOpen,
  ExternalLink,
  FileText,
  GraduationCap,
  Layers,
  Target,
} from "lucide-react";
import { AppShell } from "@/components/shell/AppShell";
import { StatusBadge } from "@/components/ui/PillPrimitives";
import { G9_BOOKS_CATALOG } from "@/lib/data/g9-british-sem1/books-catalog";
import { G9_SYLLABUS, SYLLABUS_BY_SUBJECT, syllabusWeightingSummary } from "@/lib/data/g9-british-sem1/syllabus-catalog";
import { SUBJECT_META } from "@/lib/data/alhussan-seed";
import type { SubjectCategory, SubjectCode } from "@/lib/types/cryonex";
import { cn } from "@/lib/utils";

type CategoryTab = "all" | SubjectCategory;

const CATEGORY_TABS: { id: CategoryTab; label: string }[] = [
  { id: "all", label: "All 12 Subjects" },
  { id: "core", label: "Core" },
  { id: "sciences", label: "Sciences" },
  { id: "languages", label: "Languages" },
  { id: "tech_business", label: "ICT & Business" },
];

const BOOK_BY_SUBJECT = new Map(G9_BOOKS_CATALOG.map((book) => [book.subjectCode, book]));

export default function SyllabusPage() {
  const [category, setCategory] = useState<CategoryTab>("all");
  const [selected, setSelected] = useState<SubjectCode>("english_0500");

  const visible = useMemo(
    () =>
      G9_SYLLABUS.filter((entry) => {
        if (category === "all") return true;
        return SUBJECT_META[entry.subjectCode]?.category === category;
      }),
    [category],
  );

  const entry = SYLLABUS_BY_SUBJECT[selected] ?? G9_SYLLABUS[0];
  const meta = SUBJECT_META[entry.subjectCode];
  const book = BOOK_BY_SUBJECT.get(entry.subjectCode);
  const school = entry.syllabusCode === "School";

  return (
    <AppShell>
      <div className="mx-auto w-full max-w-6xl px-4 pb-20 pt-6 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <StatusBadge status="synced" label="Grade 9 · Semester 1" />
            <h1 className="mt-2.5 text-2xl font-bold tracking-tight text-ink sm:text-[34px] sm:leading-[1.1]">
              Syllabus &amp; exam routes
            </h1>
            <p className="mt-1.5 max-w-2xl text-sm text-ink-muted">
              First check your subject code and exam year. These are reference documents,
              not your exam entry. Your school’s study list covers selected topics only.
            </p>
          </div>
          <Link
            href="/predict"
            className="inline-flex items-center gap-1.5 rounded-full bg-ink px-4 py-2 text-xs font-medium text-surface transition hover:bg-ink/90"
          >
            <Target className="h-3.5 w-3.5" aria-hidden="true" />
            Try practice questions
          </Link>
        </div>

        {/* Category rail + subject picker */}
        <div className="mt-6 space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            {CATEGORY_TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setCategory(tab.id);
                  if (tab.id !== "all" && meta?.category !== tab.id) {
                    const first = G9_SYLLABUS.find((item) => SUBJECT_META[item.subjectCode]?.category === tab.id);
                    if (first) setSelected(first.subjectCode);
                  }
                }}
                className={cn(
                  "rounded-full border px-4 py-1.5 text-xs font-medium transition",
                  category === tab.id
                    ? "border-ink bg-ink text-surface"
                    : "border-black/[0.08] bg-surface text-ink-muted hover:text-ink",
                )}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0">
            {visible.map((option) => {
              const optionMeta = SUBJECT_META[option.subjectCode];
              const active = option.subjectCode === entry.subjectCode;
              return (
                <button
                  key={option.subjectCode}
                  type="button"
                  onClick={() => setSelected(option.subjectCode)}
                  style={
                    !active
                      ? {
                          backgroundColor: optionMeta?.blockHex,
                          borderColor: optionMeta?.borderHex,
                        }
                      : undefined
                  }
                  className={cn(
                    "shrink-0 rounded-full border px-3.5 py-1.5 text-xs font-medium transition",
                    active ? "border-ink bg-ink text-surface" : "text-ink hover:opacity-90",
                  )}
                >
                  {optionMeta?.shortName ?? option.subjectCode} · {option.syllabusCode}
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected subject — 65 / 35 */}
        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-8">
            <section
              className="rounded-[24px] border border-black/[0.07] bg-surface p-5 sm:p-6"
              style={{ backgroundColor: meta?.cardGradient }}
            >
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className="rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-semibold text-ink"
                  style={{
                    backgroundColor: meta?.blockHex ?? "#E6E8FB",
                    borderColor: meta?.borderHex ?? "#D4D7F5",
                  }}
                >
                  {entry.syllabusCode}
                </span>
                <span className="rounded-full border border-black/[0.08] bg-white/70 px-2.5 py-0.5 text-[11px] text-ink">
                  {entry.governs}
                </span>
                <span className="font-mono text-[11px] text-ink-muted">
                  {syllabusWeightingSummary(entry)}
                </span>
              </div>
              <h2 className="mt-3 text-xl font-bold tracking-tight text-ink sm:text-2xl">
                {entry.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                {entry.routeGuide}
              </p>
            </section>

            {!school && (
            <section className="rounded-[24px] border border-black/[0.07] bg-surface p-5 sm:p-6">
              <div className="flex items-center gap-2">
                <Layers className="h-4 w-4 text-ink-muted" aria-hidden="true" />
                <h3 className="text-sm font-semibold text-ink">Paper structure</h3>
              </div>
              <div className="mt-3 overflow-x-auto">
                <table className="w-full min-w-[520px] border-collapse text-left text-xs">
                  <thead>
                    <tr className="border-b border-black/[0.1]">
                      <th className="py-2 pr-3 font-semibold text-ink">Paper</th>
                      <th className="py-2 pr-3 font-semibold text-ink">Title</th>
                      <th className="py-2 pr-3 font-semibold text-ink">Time</th>
                      <th className="py-2 pr-3 font-semibold text-ink">Marks</th>
                      <th className="py-2 pr-3 font-semibold text-ink">Weight</th>
                      <th className="py-2 font-semibold text-ink">Notes</th>
                    </tr>
                  </thead>
                  <tbody>
                    {entry.papers.map((paper) => (
                      <tr key={paper.paper + paper.title} className="border-b border-black/[0.05] last:border-0">
                        <td className="py-2.5 pr-3 font-mono text-[11px] font-semibold text-ink">{paper.paper}</td>
                        <td className="py-2.5 pr-3 text-ink">{paper.title}</td>
                        <td className="py-2.5 pr-3 tabular-nums text-ink-muted">{typeof paper.durationMin === "number" ? `${paper.durationMin} min` : paper.durationMin}</td>
                        <td className="py-2.5 pr-3 tabular-nums text-ink-muted">{paper.marks}</td>
                        <td className="py-2.5 pr-3 tabular-nums text-ink-muted">{paper.weighting}</td>
                        <td className="py-2.5 text-ink-muted">{paper.notes}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
            )}

            <section className="rounded-[24px] border border-black/[0.07] bg-surface p-5 sm:p-6">
              <div className="flex items-center gap-2">
                <Target className="h-4 w-4 text-ink-muted" aria-hidden="true" />
                <h3 className="text-sm font-semibold text-ink">{school ? "Study goals" : "Assessment objectives"}</h3>
              </div>
              <ul className="mt-3 space-y-2.5">
                {entry.assessmentObjectives.map((objective) => (
                  <li key={objective.code} className="flex gap-3 text-xs leading-relaxed">
                    <span className="mt-0.5 inline-flex h-5 shrink-0 items-center rounded-full bg-ink px-2 font-mono text-[10px] font-bold text-surface">
                      {objective.code}
                    </span>
                    <span className="text-ink-muted">{objective.statement}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="rounded-[24px] border border-black/[0.07] bg-surface p-5 sm:p-6">
              <div className="flex items-center gap-2">
                <GraduationCap className="h-4 w-4 text-ink-muted" aria-hidden="true" />
                <h3 className="text-sm font-semibold text-ink">
                  School topics, not the full syllabus
                </h3>
              </div>
              <ol className="mt-3 space-y-2">
                {entry.studyListTopics.map((topic, index) => (
                  <li key={topic} className="flex gap-2.5 text-xs leading-relaxed text-ink">
                    <span className="mt-0.5 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full border border-black/[0.14] font-mono text-[9px] font-bold text-ink-muted">
                      {index + 1}
                    </span>
                    <span>{topic}</span>
                  </li>
                ))}
              </ol>
              {book ? (
                <Link
                  href={`/books/${book.id}`}
                  className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-black/[0.1] bg-surface-subtle px-3.5 py-1.5 text-xs font-medium text-ink transition hover:border-ink"
                >
                  <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                  Open {book.title}
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              ) : null}
            </section>
          </div>

          {/* Right rail */}
          <aside className="space-y-4 lg:col-span-4">
            {entry.localPath && (
              <section className="rounded-[22px] border border-black/[0.09] bg-surface p-4">
                <a href={entry.localPath} target="_blank" rel="noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-ink underline underline-offset-4">
                  <FileText className="h-4 w-4" aria-hidden="true" />
                  Open {entry.syllabusCode} syllabus PDF
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
                {entry.localPath.startsWith("/") && (
                  <div className="mt-3 overflow-hidden rounded-[14px] border border-black/[0.08] bg-surface-subtle">
                    <iframe src={`${entry.localPath}#view=FitH`} title={`${entry.title} syllabus`}
                      loading="lazy" className="h-[340px] w-full" />
                  </div>
                )}
              </section>
            )}
            {!school && (
              <section className="rounded-[22px] border border-black/[0.09] bg-surface p-4">
                <h3 className="text-sm font-semibold text-ink">Check your year</h3>
                <p className="mt-2 text-xs leading-relaxed text-ink-muted">
                  Only use the paper details above for the years shown. Older questions can follow different rules.
                </p>
                <a href={entry.officialUrl} target="_blank" rel="noreferrer"
                  className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-ink underline underline-offset-2">
                  Cambridge syllabuses and past papers
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
              </section>
            )}

            {book ? (
              <section className="rounded-[22px] border border-black/[0.09] bg-surface p-4">
                <h3 className="text-xs font-semibold text-ink">Page references · check your edition</h3>
                <ul className="mt-3 space-y-2">
                  {book.chapters.map((chapter) => (
                    <li key={chapter.title} className="text-[11px] leading-relaxed">
                      <p className="font-medium text-ink">{chapter.title}</p>
                      <p className="mt-0.5 font-mono text-[10px] text-ink-muted">{chapter.pages}</p>
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}
          </aside>
        </div>
      </div>
    </AppShell>
  );
}
