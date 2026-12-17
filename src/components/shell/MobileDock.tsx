"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef } from "react";
import {
  BookOpen,
  CalendarDays,
  Library,
  NotebookPen,
  Sparkles, Brain, FileText, Users, Ellipsis, X,
  Swords, SlidersHorizontal,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface DockTab {
  href: string;
  label: string;
  Icon: LucideIcon;
}

const DOCK_TABS: readonly DockTab[] = [
  { href: "/dashboard", label: "Plan", Icon: BookOpen },
  { href: "/books", label: "Library", Icon: Library },
  { href: "/arena", label: "Practice", Icon: Swords },
  { href: "/personalize", label: "Personalize", Icon: SlidersHorizontal },
];

const more: DockTab[] = [
  { href: "/mistakes", label: "Mistakes", Icon: NotebookPen },
  { href: "/schedule", label: "Schedule", Icon: CalendarDays },
  { href: "/feynman", label: "Explain it back", Icon: Brain },
  { href: "/predict", label: "Exam patterns", Icon: Sparkles },
  { href: "/syllabus", label: "Syllabus & papers", Icon: FileText },
  { href: "/sync", label: "Class updates", Icon: Users },
];

export function isDockTabActive(pathname: string, href: string): boolean {
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function MobileDock() {
  const pathname = usePathname() ?? "/";

  const dialog = useRef<HTMLDialogElement>(null);
  const moreActive = more.some((item) => isDockTabActive(pathname, item.href));

  return (
    <nav aria-label="Primary" className="mobile-tabs md:hidden">
      {DOCK_TABS.map(({ href, label, Icon }) => (
        <Link key={href} href={href} aria-current={isDockTabActive(pathname, href) ? "page" : undefined}>
          <Icon size={20} aria-hidden="true" />{label}
        </Link>
      ))}
      <button type="button" onClick={() => dialog.current?.showModal()} aria-haspopup="dialog"
        className={cn(moreActive && "active")}>
        <Ellipsis aria-hidden="true" size={20} />More
      </button>
      <dialog ref={dialog} aria-label="More study tools" onClick={(e) => {
        if (e.target === e.currentTarget) dialog.current?.close();
      }}>
        <div className="p-4">
          <div className="flex items-center justify-between gap-3 pl-3">
            <strong>Study tools</strong>
            <button className="p-3" type="button" aria-label="Close menu" onClick={() => dialog.current?.close()}><X size={20} /></button>
          </div>
          {more.map(({ href, label, Icon }) => (
            <Link key={href} href={href} aria-current={isDockTabActive(pathname, href) ? "page" : undefined}
              onClick={() => dialog.current?.close()}>
              <Icon size={20} aria-hidden="true" />{label}
            </Link>
          ))}
        </div>
      </dialog>
    </nav>
  );
}
