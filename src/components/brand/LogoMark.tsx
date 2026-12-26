import { useId } from "react";
import { cn } from "@/lib/cn";

type Props = {
  className?: string;
  /** "silver" for dark backgrounds, "ink" for light backgrounds. */
  tone?: "silver" | "ink";
  title?: string;
};

/**
 * The NexLayer ribbon mark, traced from the official logo.
 * Fixed 710 × 250 aspect ratio — size it with height (e.g. `h-7`) only,
 * never stretch it.
 */
export function LogoMark({ className, tone = "silver", title }: Props) {
  const uid = useId().replace(/:/g, "");
  const a = `${uid}-a`;
  const b = `${uid}-b`;
  const e = `${uid}-e`;

  const stopsA =
    tone === "silver"
      ? [
          [0, "#c3c7cb"],
          [0.22, "#9ca1a7"],
          [0.42, "#e8eaec"],
          [0.64, "#ffffff"],
          [0.82, "#b3b7bc"],
          [1, "#8a8f95"],
        ]
      : [
          [0, "#2a2c2f"],
          [0.22, "#5a5e63"],
          [0.42, "#1b1c1e"],
          [0.64, "#0b0c0e"],
          [0.82, "#3d4044"],
          [1, "#6b7077"],
        ];
  const stopsB =
    tone === "silver"
      ? [
          [0, "#1b1c1e"],
          [0.1, "#7a7e83"],
          [0.26, "#303235"],
          [0.44, "#f4f5f6"],
          [0.6, "#b9bdc1"],
          [0.78, "#e4e6e8"],
          [1, "#8d9298"],
        ]
      : [
          [0, "#0b0c0e"],
          [0.1, "#4a4e53"],
          [0.26, "#0f1012"],
          [0.44, "#6b7077"],
          [0.6, "#2a2c2f"],
          [0.78, "#55595e"],
          [1, "#1b1c1e"],
        ];

  return (
    <svg
      viewBox="0 0 710 250"
      className={cn("block h-auto", className)}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      focusable="false"
    >
      <defs>
        <linearGradient id={a} x1="27" y1="0" x2="440" y2="0" gradientUnits="userSpaceOnUse">
          {stopsA.map(([o, c]) => (
            <stop key={String(o)} offset={o} stopColor={c as string} />
          ))}
        </linearGradient>
        <linearGradient id={b} x1="252" y1="0" x2="678" y2="0" gradientUnits="userSpaceOnUse">
          {stopsB.map(([o, c]) => (
            <stop key={String(o)} offset={o} stopColor={c as string} />
          ))}
        </linearGradient>
        <linearGradient id={e} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity={tone === "silver" ? 0.9 : 0.35} />
          <stop offset="1" stopColor="#fff" stopOpacity={tone === "silver" ? 0.25 : 0.1} />
        </linearGradient>
      </defs>
      <path
        fill={`url(#${a})`}
        stroke={`url(#${e})`}
        strokeWidth=".9"
        strokeLinejoin="round"
        d="M27.5 225 L155 225 L268 128 C282 112 296 100 318 100 L439 99 L440 23.5 L285 23.5 C265 23.5 255.4 36.2 240 49 Z"
      />
      <path
        fill={`url(#${b})`}
        stroke={`url(#${e})`}
        strokeWidth=".9"
        strokeLinejoin="round"
        d="M677.5 23.5 L542.5 23.5 L410 129 C398 140 392 144 372 144.5 L252.5 145 L253.5 225 L385 225 C405 225 420 218 436 206 Z"
      />
    </svg>
  );
}
