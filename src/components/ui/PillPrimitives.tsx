"use client";

import * as React from "react";
import Link from "next/link";
import { cva, type VariantProps } from "class-variance-authority";
import { Search } from "lucide-react";
import { cn } from "@/lib/utils";

const pillButtonVariants = cva(
  "inline-flex select-none items-center justify-center gap-2 whitespace-nowrap rounded-full font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink/25 focus-visible:ring-offset-2 focus-visible:ring-offset-canvas disabled:pointer-events-none disabled:opacity-40",
  {
    variants: {
      variant: {
        solid: "bg-ink text-surface hover:bg-ink/90",
        secondary:
          "border border-black/[0.07] bg-surface text-ink hover:bg-surface-subtle",
        ghost: "text-ink-muted hover:bg-black/[0.04] hover:text-ink",
      },
      size: {
        sm: "h-8 px-3 text-xs",
        md: "h-10 px-4 text-sm",
        lg: "h-12 px-6 text-[15px]",
      },
    },
    defaultVariants: {
      variant: "solid",
      size: "md",
    },
  },
);

type PillButtonBaseProps = VariantProps<typeof pillButtonVariants> & {
  className?: string;
  children?: React.ReactNode;
};

type PillButtonAsButton = PillButtonBaseProps &
  Omit<React.ComponentPropsWithoutRef<"button">, "className" | "children"> & {
    href?: undefined;
  };

type PillButtonAsLink = PillButtonBaseProps &
  Omit<React.ComponentPropsWithoutRef<typeof Link>, "className" | "children" | "href"> & {
    href: string;
  };

export type PillButtonProps = PillButtonAsButton | PillButtonAsLink;

export function PillButton(props: PillButtonProps) {
  const classes = cn(
    pillButtonVariants({ variant: props.variant, size: props.size }),
    props.className,
  );

  if (props.href !== undefined) {
    const {
      variant: _variant,
      size: _size,
      className: _className,
      children,
      ...linkProps
    } = props;
    return (
      <Link {...linkProps} className={classes}>
        {children}
      </Link>
    );
  }

  const {
    variant: _variant,
    size: _size,
    className: _className,
    href: _href,
    children,
    ...buttonProps
  } = props;
  return (
    <button type="button" {...buttonProps} className={classes}>
      {children}
    </button>
  );
}

export type StatusTone = "synced" | "pass" | "warn" | "fail" | "neutral";

const statusToneStyles: Record<
  StatusTone,
  { pill: string; dot: string; defaultLabel: string }
> = {
  synced: {
    pill: "border-black/[0.07] bg-surface text-ink-muted",
    dot: "bg-status-synced",
    defaultLabel: "Synced",
  },
  pass: {
    pill: "border-status-pass/20 bg-status-pass-bg text-status-pass",
    dot: "bg-status-pass",
    defaultLabel: "Pass",
  },
  warn: {
    pill: "border-status-warn/20 bg-status-warn-bg text-status-warn",
    dot: "bg-status-warn",
    defaultLabel: "Warn",
  },
  fail: {
    pill: "border-status-fail/20 bg-status-fail-bg text-status-fail",
    dot: "bg-status-fail",
    defaultLabel: "Fail",
  },
  neutral: {
    pill: "border-black/[0.07] bg-surface-subtle text-ink-muted",
    dot: "bg-ink-subtle",
    defaultLabel: "",
  },
};

export interface StatusBadgeProps {
  status: StatusTone;
  label?: string;
  showDot?: boolean;
  pulse?: boolean;
  size?: "sm" | "md";
  className?: string;
}

export function StatusBadge({
  status,
  label,
  showDot = true,
  pulse = false,
  size = "sm",
  className,
}: StatusBadgeProps) {
  const tone = statusToneStyles[status];
  const text = label ?? tone.defaultLabel;

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border font-medium",
        size === "sm" ? "px-2.5 py-1 text-[10px]" : "px-3 py-1.5 text-xs",
        tone.pill,
        className,
      )}
    >
      {showDot ? (
        <span className="relative flex h-1.5 w-1.5">
          {pulse ? (
            <span
              className={cn(
                "absolute inline-flex h-full w-full animate-ping rounded-full opacity-60",
                tone.dot,
              )}
            />
          ) : null}
          <span
            className={cn("relative inline-flex h-1.5 w-1.5 rounded-full", tone.dot)}
          />
        </span>
      ) : null}
      {text ? <span>{text}</span> : null}
    </span>
  );
}

const ringToneStyles = {
  ink: "text-ink",
  pass: "text-status-pass",
  warn: "text-status-warn",
  fail: "text-status-fail",
} as const;

const RING_RADIUS = 17;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

export interface ReadinessRingProps {
  value: number;
  size?: number;
  strokeWidth?: number;
  tone?: keyof typeof ringToneStyles;
  label?: string;
  showValue?: boolean;
  className?: string;
}

export function ReadinessRing({
  value,
  size = 56,
  strokeWidth = 3.5,
  tone = "ink",
  label = "Readiness",
  showValue = true,
  className,
}: ReadinessRingProps) {
  const pct = Math.max(0, Math.min(100, Math.round(value)));
  const dashOffset = RING_CIRCUMFERENCE * (1 - pct / 100);

  return (
    <div
      role="img"
      aria-label={`${label}: ${pct} percent`}
      className={cn(
        "relative inline-grid shrink-0 place-items-center",
        ringToneStyles[tone],
        className,
      )}
      style={{ width: size, height: size }}
    >
      <svg
        viewBox="0 0 40 40"
        className="absolute inset-0 h-full w-full -rotate-90"
        aria-hidden="true"
      >
        <circle
          cx="20"
          cy="20"
          r={RING_RADIUS}
          fill="none"
          strokeWidth={strokeWidth}
          className="stroke-black/[0.08]"
        />
        <circle
          cx="20"
          cy="20"
          r={RING_RADIUS}
          fill="none"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={RING_CIRCUMFERENCE}
          strokeDashoffset={dashOffset}
          className="stroke-current transition-[stroke-dashoffset] duration-500"
        />
      </svg>
      {showValue ? (
        <span
          aria-hidden="true"
          className="font-semibold tabular-nums leading-none"
          style={{ fontSize: Math.max(10, Math.round(size * 0.24)) }}
        >
          {pct}%
        </span>
      ) : null}
    </div>
  );
}

export interface SearchCommandPillProps
  extends Omit<React.ComponentPropsWithoutRef<"input">, "className" | "size"> {
  className?: string;
  containerClassName?: string;
  shortcutLabel?: string;
  bindShortcut?: boolean;
  onEnter?: (value: string) => void;
  icon?: React.ReactNode;
}

export function SearchCommandPill({
  className,
  containerClassName,
  shortcutLabel = "",
  bindShortcut = false,
  onEnter,
  icon,
  placeholder = "Search study lists, objectives, mistakes…",
  ...inputProps
}: SearchCommandPillProps) {
  const inputRef = React.useRef<HTMLInputElement>(null);

  React.useEffect(() => {
    if (!bindShortcut) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        inputRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [bindShortcut]);

  return (
    <form
      role="search"
      onSubmit={(event) => {
        event.preventDefault();
        onEnter?.(inputRef.current?.value ?? "");
      }}
      className={cn(
        "flex items-center gap-2 rounded-full border border-black/[0.07] bg-surface py-1.5 pl-3.5 pr-2 transition-colors focus-within:border-ink/25",
        containerClassName,
      )}
    >
      <span className="shrink-0 text-ink-subtle" aria-hidden="true">
        {icon ?? <Search className="h-4 w-4" strokeWidth={1.75} />}
      </span>
      <input
        ref={inputRef}
        type="search"
        placeholder={placeholder}
        className={cn(
          "min-w-0 flex-1 bg-transparent text-sm text-ink placeholder:text-ink-subtle focus:outline-none [&::-webkit-search-cancel-button]:appearance-none",
          className,
        )}
        {...inputProps}
      />
      {shortcutLabel ? (
        <kbd className="hidden shrink-0 rounded-full border border-black/[0.07] bg-surface-subtle px-2 py-0.5 font-mono text-[10px] font-medium text-ink-subtle sm:inline-block">
          {shortcutLabel}
        </kbd>
      ) : null}
    </form>
  );
}
