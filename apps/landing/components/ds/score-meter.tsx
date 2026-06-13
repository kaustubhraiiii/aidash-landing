import { cn } from "@/lib/utils";

export interface ScoreMeterProps
  extends React.HTMLAttributes<HTMLDivElement> {
  score?: number;
  label?: string;
  size?: "sm" | "md" | "lg";
}

export function ScoreMeter({
  score = 0,
  label,
  size = "md",
  className,
  ...props
}: ScoreMeterProps) {
  const clamped = Math.max(0, Math.min(100, score));
  const color =
    clamped < 50
      ? "var(--color-error)"
      : clamped <= 75
        ? "var(--color-warning)"
        : "var(--color-brand-deep)";

  const numSize = size === "lg" ? 64 : size === "sm" ? 28 : 44;

  return (
    <div
      className={cn(
        "inline-flex flex-col gap-2 min-w-[140px]",
        className
      )}
      {...props}
    >
      <div
        className="font-mono font-semibold"
        style={{ fontSize: numSize, color, lineHeight: 1 }}
      >
        {clamped}
        <span
          className="text-text-muted font-normal"
          style={{ fontSize: Math.round(numSize * 0.4) }}
        >
          /100
        </span>
      </div>
      <div className="h-[3px] rounded-full bg-bg-card overflow-hidden">
        <div className="h-full" style={{ width: `${clamped}%`, background: color }} />
      </div>
      {label && (
        <div className="font-mono text-[11px] text-text-muted">{label}</div>
      )}
    </div>
  );
}
