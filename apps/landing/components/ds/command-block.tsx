"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

export interface CommandBlockProps
  extends React.HTMLAttributes<HTMLDivElement> {
  command?: string;
  comment?: string;
}

export function CommandBlock({
  command = "",
  comment,
  className,
  ...props
}: CommandBlockProps) {
  const [hover, setHover] = useState(false);
  const [copied, setCopied] = useState(false);

  const copy = () => {
    try {
      navigator.clipboard.writeText(command);
    } catch {
      /* clipboard unavailable in some sandboxes */
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1200);
  };

  return (
    <div
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      className={cn(
        "relative bg-bg-surface border border-border rounded-md px-4 py-[14px] font-mono text-[14px] leading-normal",
        className
      )}
      {...props}
    >
      {comment && (
        <div className="text-text-muted text-[12px] mb-1"># {comment}</div>
      )}
      <div className="whitespace-nowrap overflow-x-auto pr-[56px]">
        <span className="text-text-muted select-none">$ </span>
        {command.split(" ").map((tok, i) => (
          <span
            key={i}
            className={cn(
              i === 0
                ? "text-brand-light"
                : tok.startsWith("-")
                  ? "text-text-muted"
                  : "text-text-primary"
            )}
          >
            {tok}{" "}
          </span>
        ))}
      </div>
      <button
        type="button"
        onClick={copy}
        className={cn(
          "absolute top-2 right-2 transition-opacity [transition-duration:120ms] bg-bg-elevated border border-border-strong rounded-sm text-[11px] px-2 py-1 font-mono cursor-pointer",
          hover || copied ? "opacity-100" : "opacity-0",
          copied ? "text-brand-light" : "text-text-secondary"
        )}
      >
        {copied ? "copied" : "copy"}
      </button>
    </div>
  );
}
