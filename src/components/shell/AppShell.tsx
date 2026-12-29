"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BookOpen,
  Brain,
  CalendarDays,
  Compass,
  FileText,
  GraduationCap,
  Library,
  NotebookPen,
  Pause,
  Play,
  RotateCcw,
  Search,
  Sparkles,
  SlidersHorizontal,
  Swords,
  Users,
  type LucideIcon,
} from "lucide-react";
import { FocusAudioButton } from "@/components/study/StudyAudio";
import { SettingsButton, useStudyPreferences } from "@/components/ui/AppearanceSettings";
import { Wordmark } from "@/components/ui/StudyMark";
import { cn } from "@/lib/utils";
import { useCryonexStore } from "@/lib/data/store";
import { MobileDock, isDockTabActive } from "@/components/shell/MobileDock";
import CommandPalette from "@/components/shell/CommandPalette";
import { StudyTutorChat } from "@/components/shell/StudyTutorChat";
import WelcomeOnboardingModal from "@/components/onboarding/WelcomeOnboardingModal";

interface NavItem {
  href: string;
  label: string;
  Icon: LucideIcon;
}

const NAV_ITEMS: readonly NavItem[] = [
  { href: "/dashboard", label: "My study plan", Icon: BookOpen },
  { href: "/books", label: "Library", Icon: Library },
  { href: "/personalize", label: "Personalize", Icon: SlidersHorizontal },
  { href: "/schedule", label: "Schedule", Icon: CalendarDays },
  { href: "/arena", label: "Practice", Icon: Swords },
  { href: "/mistakes", label: "My mistakes", Icon: NotebookPen },
  { href: "/feynman", label: "Explain it back", Icon: Brain },
  { href: "/predict", label: "Exam patterns", Icon: Sparkles },
  { href: "/syllabus", label: "Syllabus & papers", Icon: FileText },
  { href: "/sync", label: "Class updates", Icon: Users },
];

const SPRINT_MODES = {
  study: { label: "Study", timerLabel: "Study block", seconds: 40 * 60 },
  reset: { label: "Break", timerLabel: "Screen-Free Reset", seconds: 10 * 60 },
} as const;

type SprintMode = keyof typeof SPRINT_MODES;

function formatClock(totalSeconds: number): string {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${minutes}:${seconds.toString().padStart(2, "0")}`;
}

function SprintTimer({ compact = false }: { compact?: boolean }) {
  const [mode, setMode] = React.useState<SprintMode>("study");
  const [remaining, setRemaining] = React.useState(SPRINT_MODES.study.seconds);
  const [running, setRunning] = React.useState(false);

  React.useEffect(() => {
    if (!running) return;
    // shortcut: wall-clock drift if the tab is backgrounded; swap to timestamp math if exactness matters.
    const intervalId = window.setInterval(() => {
      setRemaining((previous) => (previous > 0 ? previous - 1 : 0));
    }, 1000);
    return () => window.clearInterval(intervalId);
  }, [running]);

  React.useEffect(() => {
    if (remaining === 0) setRunning(false);
  }, [remaining]);

  const selectMode = (next: SprintMode) => {
    setMode(next);
    setRemaining(SPRINT_MODES[next].seconds);
    setRunning(false);
  };

  const reset = () => {
    setRemaining(SPRINT_MODES[mode].seconds);
    setRunning(false);
  };

  const progress = 1 - remaining / SPRINT_MODES[mode].seconds;
  const progressPercent = Math.round(Math.max(0, Math.min(1, progress)) * 100);

  if (compact) {
    return (
      <div className="rounded-2xl border border-black/[0.07] bg-surface p-1">
        <button
          type="button"
          onClick={() => selectMode(mode === "study" ? "reset" : "study")}
          title={`Sprint timer — switch to ${mode === "study" ? "10:00 Screen-Free Reset" : "40:00 Study"}`}
          aria-label={`Sprint timer ${formatClock(remaining)}. Switch to ${mode === "study" ? "screen-free reset" : "study"}`}
          className="h-11 w-full rounded-lg font-mono text-xs font-semibold tabular-nums text-ink transition-colors hover:bg-black/[0.04]"
        >
          {formatClock(remaining)}
        </button>
        <div className="mt-1 flex flex-col items-center gap-1">
          <button
            type="button"
            onClick={() => setRunning((previous) => !previous)}
            aria-label={running ? "Pause sprint timer" : "Start sprint timer"}
            className="grid size-11 place-items-center rounded-full bg-ink text-surface transition-colors hover:bg-ink/90"
          >
            {running ? (
              <Pause className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
            ) : (
              <Play className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
            )}
          </button>
          <button
            type="button"
            onClick={reset}
            aria-label="Reset sprint timer"
            className="grid size-11 place-items-center rounded-full text-ink-muted transition-colors hover:bg-black/[0.04] hover:text-ink"
          >
            <RotateCcw className="h-3 w-3" strokeWidth={2} aria-hidden="true" />
          </button>
        </div>
        <div className="mt-1 h-0.5 overflow-hidden rounded-full bg-black/[0.06]">
          <div
            className="h-full rounded-full bg-ink transition-[width] duration-1000 ease-linear"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-black/[0.07] bg-surface p-3">
      <div className="flex items-baseline justify-between gap-2">
        <span className="text-[11px] font-semibold text-ink-muted">
          Focus timer
        </span>
        <span className="font-mono text-xl font-semibold tabular-nums leading-none text-ink">
          {formatClock(remaining)}
        </span>
      </div>
      <p className="mt-1 text-[10px] text-ink-subtle">{SPRINT_MODES[mode].timerLabel}</p>

      <div
        role="group"
        aria-label="Sprint mode"
        className="mt-2 grid grid-cols-2 gap-1 rounded-full bg-black/[0.04] p-1"
      >
        {(Object.keys(SPRINT_MODES) as SprintMode[]).map((key) => (
          <button
            key={key}
            type="button"
            onClick={() => selectMode(key)}
            aria-pressed={mode === key}
            className={cn(
              "rounded-full px-2 py-1.5 text-[11px] font-medium transition-colors",
              mode === key
                ? "bg-ink text-surface"
                : "text-ink-muted hover:text-ink",
            )}
          >
            {SPRINT_MODES[key].label}
          </button>
        ))}
      </div>

      <div className="mt-2 flex items-center gap-2">
        <button
          type="button"
          onClick={() => setRunning((previous) => !previous)}
          aria-label={running ? "Pause sprint timer" : "Start sprint timer"}
          className="grid h-9 w-9 place-items-center rounded-full bg-ink text-surface transition-colors hover:bg-ink/90"
        >
          {running ? (
            <Pause className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
          ) : (
            <Play className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
          )}
        </button>
        <button
          type="button"
          onClick={reset}
          aria-label="Reset sprint timer"
          className="grid h-9 w-9 place-items-center rounded-full border border-black/[0.07] bg-surface text-ink-muted transition-colors hover:bg-surface-subtle hover:text-ink"
        >
          <RotateCcw className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
        </button>
        <span className="ml-auto font-mono text-[11px] tabular-nums text-ink-subtle">
          {progressPercent}%
        </span>
      </div>

      <div className="mt-2 h-1 overflow-hidden rounded-full bg-black/[0.06]">
        <div
          className="h-full rounded-full bg-ink transition-[width] duration-1000 ease-linear"
          style={{ width: `${progressPercent}%` }}
        />
      </div>
    </div>
  );
}

function RailHeader({
  compact,
  pathname,
  campusLabel,
  onOpenSearch,
}: {
  compact: boolean;
  pathname: string;
  campusLabel: string;
  onOpenSearch: () => void;
}) {
  const campusActive = pathname.startsWith("/onboarding");

  if (compact) {
    return (
      <div className="flex flex-col items-center gap-1">
        <Link
          href="/dashboard"
          aria-label="My study plan"
          className="grid size-11 place-items-center"
        >
          <Wordmark symbolOnly />
        </Link>
        <Link
          href="/onboarding"
          title={`${campusLabel} `}
          aria-label={`Campus ${campusLabel}. Change campus.`}
          aria-current={campusActive ? "page" : undefined}
          className="relative grid size-11 place-items-center rounded-full border border-black/[0.07] bg-surface text-ink-muted transition-colors hover:bg-surface-subtle hover:text-ink"
        >
          <GraduationCap className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
          <span
            aria-hidden="true"
            className="absolute right-1 top-1 h-1.5 w-1.5 rounded-full bg-status-synced ring-2 ring-surface"
          />
        </Link>
        <button
          type="button"
          onClick={onOpenSearch}
          title="Quick Jump (⌘K)"
          aria-label="Open quick search"
          className="grid size-11 place-items-center rounded-full border border-black/[0.07] bg-surface text-ink-muted transition-colors hover:bg-surface-subtle hover:text-ink"
        >
          <Search className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
        </button>
      </div>
    );
  }

  return (
    <div className="px-1">
      <Link
        href="/dashboard"
        className="inline-flex items-center gap-2 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink/25"
      >
        <Wordmark />
      </Link>

      <Link
        href="/onboarding"
        aria-label={`Campus ${campusLabel}. Change campus.`}
        aria-current={campusActive ? "page" : undefined}
        className="mt-3 flex items-center gap-1.5 rounded-full border border-black/[0.07] bg-surface py-1.5 pl-2.5 pr-2 transition-colors hover:bg-surface-subtle"
      >
        <GraduationCap
          className="h-3.5 w-3.5 shrink-0 text-ink-muted"
          strokeWidth={1.75}
          aria-hidden="true"
        />
        <span className="min-w-0 flex-1 truncate text-xs font-semibold text-ink">
          {campusLabel}
        </span>
      </Link>

      <button
        type="button"
        onClick={onOpenSearch}
        className="mt-2 flex w-full items-center justify-between gap-2 rounded-full border border-black/[0.07] bg-surface/80 px-3 py-1.5 text-xs text-ink-muted transition-colors hover:bg-surface hover:text-ink"
      >
        <span className="inline-flex items-center gap-1.5 truncate">
          <Search className="h-3.5 w-3.5 shrink-0 text-ink-subtle" aria-hidden="true" />
          <span className="truncate">Search lessons</span>
        </span>
        <kbd className="rounded-full border border-black/[0.07] bg-surface-subtle px-1.5 py-0.5 font-mono text-[10px] text-ink-subtle">
          ⌘K
        </kbd>
      </button>
    </div>
  );
}

function MobileTopBar({
  pathname,
  campusLabel,
  onOpenSearch,
}: {
  pathname: string;
  campusLabel: string;
  onOpenSearch: () => void;
}) {
  return (
    <header className="sticky top-0 z-20 border-b border-black/[0.07] bg-canvas/85 backdrop-blur-md md:hidden">
      <div className="flex items-center justify-between gap-2 px-4 py-3">
        <Link href="/dashboard" aria-label="My study plan" className="inline-flex shrink-0 items-center gap-1.5">
          <Wordmark />
        </Link>

        <div className="flex min-w-0 items-center gap-1.5">
          <FocusAudioButton />
          <SettingsButton />
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Open quick jump search"
            className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-black/[0.07] bg-surface text-ink-muted"
          >
            <Search className="h-3.5 w-3.5" aria-hidden="true" />
          </button>

          <Link
            href="/onboarding"
            aria-label={`Campus ${campusLabel}. Change campus.`}
            aria-current={pathname.startsWith("/onboarding") ? "page" : undefined}
            className="inline-flex min-w-0 items-center gap-1.5 rounded-full border border-black/[0.07] bg-surface px-2.5 py-1 text-[11px] font-semibold text-ink"
          >
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 shrink-0 rounded-full bg-status-synced"
            />
            <span className="truncate">{campusLabel}</span>
          </Link>
        </div>
      </div>
    </header>
  );
}

export interface AppShellProps {
  children: React.ReactNode;
  compact?: boolean;
}

const desktopRail = () => window.matchMedia("(min-width: 80rem)");
function subscribeRail(onChange: () => void) {
  const media = desktopRail();
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}

export function AppShell({ children, compact: forceCompact = false }: AppShellProps) {
  const pathname = usePathname() ?? "/";
  const { profile, campuses, hydrated, tourSeen, markTourSeen, reopenTour } = useCryonexStore();
  const [paletteOpen, setPaletteOpen] = React.useState(false);
  const { prefs } = useStudyPreferences();
  const desktop = React.useSyncExternalStore(subscribeRail, () => desktopRail().matches, () => false);
  const compact = forceCompact || !desktop;
  const grid = prefs.style === "grid" && !compact;

  const campusName = React.useMemo(() => {
    const campus = campuses.find((c) => c.id === profile.campusId);
    const shortCampus = campus?.name.replace(/International School/i, "").replace(/\s*[–—-]\s*Jubail/i, "").trim() ?? "Al-Hussan Jubail";
    const gradeNum = profile.grade.replace(/^Grade\s+/i, "");
    return `${shortCampus} · G${gradeNum}-${profile.section}`;
  }, [campuses, profile.campusId, profile.grade, profile.section]);

  const [requestedTour, setRequestedTour] = React.useState(false);
  const showTourModal = hydrated && !tourSeen && pathname !== "/onboarding" && (pathname !== "/personalize" || requestedTour);
  const startTour = () => { setRequestedTour(true); reopenTour(); };

  return (
    <div
      className={cn(
        "cx-app min-h-screen bg-canvas", grid && "cx-grid-rail", compact && "cx-compact",
        "md:pl-[72px]", !forceCompact && "xl:pl-[240px]",
      )}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-surface"
      >
        Skip to content
      </a>

      <aside
        className={cn(
          "cx-rail fixed inset-y-0 left-0 z-30 hidden flex-col overflow-y-auto border-r border-black/[0.07] bg-rail md:flex md:w-[72px]",
          !forceCompact && "xl:w-[240px]",
        )}
      >
        <RailHeader
          compact={compact || grid}
          pathname={pathname}
          campusLabel={campusName}
          onOpenSearch={() => setPaletteOpen(true)}
        />

        <nav
          aria-label="Primary"
          className={cn("flex min-h-24 flex-1 flex-col gap-1 overflow-y-auto", compact && "items-center")}
        >
          {NAV_ITEMS.map(({ href, label, Icon }) => {
            const active = isDockTabActive(pathname, href);
            return (
              <Link
                key={href}
                href={href}
                aria-current={active ? "page" : undefined}
                title={compact ? label : undefined}
                aria-label={label}
                className={cn(
                  "flex h-11 shrink-0 items-center gap-2.5 rounded-full text-sm font-medium transition-colors",
                  compact ? "w-11 justify-center" : "px-3",
                  active
                    ? "bg-ink text-surface"
                    : "text-ink-muted hover:bg-black/[0.04] hover:text-ink",
                )}
              >
                <Icon
                  aria-hidden="true"
                  strokeWidth={1.75}
                  className="h-[18px] w-[18px] shrink-0"
                />
                {!compact ? <span className="truncate">{label}</span> : null}
              </Link>
            );
          })}
        </nav>

        <div className="cx-rail-base space-y-2 pt-3">
          <div className="rail-settings">
            <FocusAudioButton />
            <SettingsButton label={!compact && !grid} />
            {!forceCompact ? (
            <button
              type="button"
              aria-label="Study tour"
              title="Study tour"
              onClick={startTour}
              className="settings-trigger"
            >
              <Compass className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              {!compact && !grid && <span className="truncate">Study tour</span>}
            </button>
            ) : null}
          </div>
          <SprintTimer compact={compact || grid} />
        </div>
      </aside>

      <div className="flex min-h-screen min-w-0 flex-col">
        <MobileTopBar
          pathname={pathname}
          campusLabel={campusName}
          onOpenSearch={() => setPaletteOpen(true)}
        />
        <main
          id="main-content"
          className="flex-1 min-w-0 px-4 pb-28 pt-5 md:px-6 md:pb-10 lg:pt-8 xl:px-10"
        >
          {children}
        </main>
      </div>

      <MobileDock />

      <StudyTutorChat />

      <CommandPalette
        open={paletteOpen}
        onOpen={() => setPaletteOpen(true)}
        onClose={() => setPaletteOpen(false)}
        onStartTour={startTour}
      />

      <WelcomeOnboardingModal
        open={showTourModal}
        campusLabel={campusName}
        onDismiss={markTourSeen}
      />
    </div>
  );
}
