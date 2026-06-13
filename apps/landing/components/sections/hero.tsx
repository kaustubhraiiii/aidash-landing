"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "motion/react";
import { Button } from "@/components/ds/button";
import { TerminalWindow } from "@/components/ds/terminal-window";
import { CostTable } from "@/components/ds/cost-table";
import { SparklineBar } from "@/components/ds/sparkline-bar";
import { Reveal } from "@/components/motion/reveal";

const rows = [
  { date: "2026-06-08", agent: "claude-code", input: "2.1M", output: "512K", cache: "11.4M", cost: "$12.40" },
  { date: "2026-06-09", agent: "claude-code", input: "1.6M", output: "407K", cache: "9.8M", cost: "$10.07" },
  { date: "2026-06-09", agent: "gemini-cli", input: "410K", output: "96K", cache: "—", cost: "$1.12" },
  { date: "2026-06-10", agent: "claude-code", input: "1.2M", output: "340K", cache: "8.1M", cost: "$8.41" },
  { date: "2026-06-10", agent: "codex", input: "233K", output: "61K", cache: "1.0M", cost: "$0.87" },
];

const spark = [
  { label: "06-06", value: 2.14, display: "$2.14" },
  { label: "06-07", value: 4.88, display: "$4.88" },
  { label: "06-08", value: 12.40, display: "$12.40" },
  { label: "06-09", value: 11.19, display: "$11.19" },
  { label: "06-10", value: 9.28, display: "$9.28" },
];

const COMMAND = "aidash cost --week";

/**
 * Types the command string in character-by-character after mount, then
 * settles into the colored final state. SSR renders the fully-typed colored
 * command (stable, no hydration mismatch); the typing animation only kicks in
 * client-side via useEffect when motion is allowed.
 */
function TypingCommand() {
  const reduced = useReducedMotion();
  // Start fully revealed for SSR + reduced-motion. We rewind to 0 in an effect
  // (client only) when animation should play.
  const [count, setCount] = useState(COMMAND.length);

  useEffect(() => {
    if (reduced) return;
    setCount(0);
    let i = 0;
    const id = setInterval(() => {
      i += 1;
      setCount(i);
      if (i >= COMMAND.length) clearInterval(id);
    }, 800 / COMMAND.length);
    return () => clearInterval(id);
  }, [reduced]);

  const done = count >= COMMAND.length;

  return (
    <div className="text-text-muted mb-2">
      <span className="select-none">$ </span>
      {done ? (
        <>
          <span className="text-brand-light">aidash</span>
          <span className="text-text-primary"> cost</span>
          <span> --week</span>
        </>
      ) : (
        <span className="text-text-primary">{COMMAND.slice(0, count)}</span>
      )}
    </div>
  );
}

export function Hero() {
  return (
    <header className="relative overflow-hidden border-b border-border">
      <img
        src="/logo-mark.svg"
        alt=""
        aria-hidden
        className="absolute right-[-60px] bottom-[-80px] w-[560px] h-[560px] opacity-5 pointer-events-none"
      />
      <div className="grid grid-cols-[minmax(380px,1.05fr)_minmax(420px,1fr)] gap-12 items-center max-w-[1280px] mx-auto pt-24 px-8 pb-16 relative max-[900px]:grid-cols-1">
        <div>
          <Reveal delay={0}>
            <h1 className="font-sans font-extrabold tracking-hero text-[clamp(40px,5vw,72px)] leading-[1.05] text-text-primary m-0">
              Know what your AI coding stack is{" "}
              <span className="text-gradient-brand">costing you.</span>
            </h1>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="font-sans text-[17px] leading-normal text-text-secondary max-w-[46ch] mt-6 mb-8">
              Track usage, costs, and efficiency across Claude Code, Gemini CLI,
              and OpenAI Codex. No API keys. No config. Just your terminal.
            </p>
          </Reveal>
          <Reveal delay={0.2}>
            <div className="flex gap-3 flex-wrap">
              <Button mono size="lg">
                pip install aidash
              </Button>
              <Button mono size="lg" variant="secondary">
                npm install -g aidash-ui
              </Button>
            </div>
          </Reveal>
          <Reveal delay={0.28}>
            <p className="font-mono text-[12px] text-text-muted mt-4">
              local · read-only · no API keys required ·{" "}
              <span className="text-purple-light">aidash-ui</span> for the live
              dashboard
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.15}>
          <TerminalWindow title="aidash — cost">
            <TypingCommand />
            <CostTable rows={rows} />
            <div className="mt-4">
              <SparklineBar rows={spark} maxChars={28} />
            </div>
          </TerminalWindow>
        </Reveal>
      </div>
    </header>
  );
}
