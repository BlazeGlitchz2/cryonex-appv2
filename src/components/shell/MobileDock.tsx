"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import {
  BookOpen,
  CalendarDays,
  Library,
  NotebookPen,
  Sparkles,
  Swords,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface DockTab {
  href: string;
  label: string;
  Icon: LucideIcon;
}

const DOCK_TABS: readonly DockTab[] = [
  { href: "/books", label: "Books", Icon: Library },
  { href: "/dashboard", label: "Study List", Icon: BookOpen },
  { href: "/predict", label: "Predict", Icon: Sparkles },
  { href: "/arena", label: "Arena", Icon: Swords },
  { href: "/mistakes", label: "Ledger", Icon: NotebookPen },
];

export function isDockTabActive(pathname: string, href: string): boolean {
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function MobileDock() {
  const pathname = usePathname() ?? "/";

  return (
    <nav
      aria-label="Primary"
      className="glass-dock fixed bottom-4 left-1/2 z-40 flex -translate-x-1/2 items-center gap-1 rounded-full p-1.5 md:hidden"
    >
      {DOCK_TABS.map(({ href, label, Icon }) => {
        const active = isDockTabActive(pathname, href);
        return (
          <Link
            key={href}
            href={href}
            aria-current={active ? "page" : undefined}
            className={cn(
              "relative flex min-w-[70px] flex-col items-center justify-center gap-1 rounded-full px-3 py-2 text-[10px] font-medium leading-none transition-colors",
              active ? "text-surface" : "text-ink-muted",
            )}
          >
            {active ? (
              <motion.span
                layoutId="mobile-dock-pill"
                className="absolute inset-0 rounded-full bg-ink"
                transition={{ type: "spring", stiffness: 420, damping: 34 }}
              />
            ) : null}
            <Icon
              aria-hidden="true"
              strokeWidth={1.75}
              className="relative z-10 h-[18px] w-[18px]"
            />
            <span className="relative z-10 tracking-tight">{label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
