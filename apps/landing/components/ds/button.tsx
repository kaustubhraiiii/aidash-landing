import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

export const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 rounded-full whitespace-nowrap box-border cursor-pointer transition-colors [transition-duration:120ms] ease-out active:translate-y-px disabled:opacity-40 disabled:cursor-not-allowed disabled:active:translate-y-0",
  {
    variants: {
      variant: {
        primary:
          "bg-brand-deep text-[#04130A] font-semibold border border-transparent hover:bg-brand-mid",
        secondary:
          "bg-transparent text-text-secondary font-medium border border-border-strong hover:bg-bg-elevated",
        ghost:
          "bg-transparent text-text-secondary font-medium border border-transparent hover:bg-bg-surface hover:text-text-primary",
      },
      size: {
        sm: "h-8 px-[14px] text-[13px]",
        md: "h-11 px-[22px] text-sm",
        lg: "h-[52px] px-7 text-base",
      },
      mono: { true: "font-mono", false: "font-sans" },
    },
    defaultVariants: { variant: "primary", size: "md", mono: false },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

export function Button({ className, variant, size, mono, ...props }: ButtonProps) {
  return (
    <button
      type="button"
      className={cn(buttonVariants({ variant, size, mono }), className)}
      {...props}
    />
  );
}
