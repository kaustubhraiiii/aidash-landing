import { cn } from "@/lib/utils";

export interface SparkRow {
  label: string;
  value: number;
  display: string;
}

export interface SparklineBarProps
  extends React.HTMLAttributes<HTMLDivElement> {
  rows?: SparkRow[];
  maxChars?: number;
  ramp?: "green" | "purple";
}

const ramps = {
  green: [
    "var(--color-brand-faint)",
    "var(--color-brand-light)",
    "var(--color-brand-mid)",
    "var(--color-brand-deep)",
  ],
  purple: [
    "var(--color-purple-faint)",
    "var(--color-purple-light)",
    "var(--color-purple-mid)",
    "var(--color-purple-deep)",
  ],
};

export function SparklineBar({
  rows = [],
  maxChars = 34,
  ramp = "green",
  className,
  ...props
}: SparklineBarProps) {
  const rampColors = ramps[ramp] || ramps.green;
  const max = Math.max(...rows.map((r) => r.value || 0), 1);

  return (
    <div
      className={cn("font-mono text-[13px] flex flex-col gap-[2px]", className)}
      {...props}
    >
      {rows.map((r, i) => {
        const frac = (r.value || 0) / max;
        const chars = Math.max(1, Math.round(frac * maxChars));
        const color = rampColors[Math.min(3, Math.floor(frac * 4))];
        return (
          <div
            key={i}
            className="grid grid-cols-[64px_1fr_72px] gap-4 items-center"
          >
            <span className="text-text-muted text-[12px]">{r.label}</span>
            <span
              className="whitespace-nowrap overflow-hidden"
              style={{ color, letterSpacing: "-1px" }}
            >
              {"█".repeat(chars)}
            </span>
            <span className="text-text-secondary text-[12px] text-right">
              {r.display}
            </span>
          </div>
        );
      })}
    </div>
  );
}
