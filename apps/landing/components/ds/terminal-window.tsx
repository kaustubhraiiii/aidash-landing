import { cn } from "@/lib/utils";

export interface TerminalWindowProps
  extends React.HTMLAttributes<HTMLDivElement> {
  title?: string;
  children?: React.ReactNode;
}

export function TerminalWindow({
  title = "aidash — cost",
  children,
  className,
  ...props
}: TerminalWindowProps) {
  return (
    <div
      className={cn(
        "bg-bg-surface border border-border rounded-lg overflow-hidden shadow-[0_24px_64px_rgba(0,0,0,0.6)]",
        className
      )}
      {...props}
    >
      <div className="flex items-center gap-2 px-[14px] py-[10px] bg-bg-elevated border-b border-border">
        <span className="h-[11px] w-[11px] rounded-full bg-[#FF5F57]" />
        <span className="h-[11px] w-[11px] rounded-full bg-[#FEBC2E]" />
        <span className="h-[11px] w-[11px] rounded-full bg-[#28C840]" />
        <span className="flex-1 text-center font-mono text-[12px] text-text-muted mr-[49px]">
          {title}
        </span>
      </div>
      <div className="p-4 font-mono text-[14px] leading-[1.6] text-text-secondary overflow-x-auto">
        {children}
      </div>
    </div>
  );
}
