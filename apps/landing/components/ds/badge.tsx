import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full px-2.5 py-[3px] font-mono text-xs leading-4 whitespace-nowrap border",
  {
    variants: {
      variant: {
        agent: "text-text-secondary bg-bg-elevated border-border-strong",
        good: "text-brand-light bg-brand-deep/12 border-brand-deep/35",
        ok: "text-warning bg-warning/10 border-warning/30",
        poor: "text-error bg-error/10 border-error/30",
        terminal:
          "text-accent-terminal bg-accent-terminal/10 border-accent-terminal/30",
      },
    },
    defaultVariants: { variant: "agent" },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}
