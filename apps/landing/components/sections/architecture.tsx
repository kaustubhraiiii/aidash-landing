"use client";

import type { ReactNode } from "react";
import { Reveal } from "@/components/motion/reveal";

function Step({
  n,
  title,
  body,
  children,
}: {
  n: string;
  title: string;
  body: string;
  children: ReactNode;
}) {
  return (
    <div className="bg-bg-surface border border-border rounded-md p-6 flex-1 min-w-[240px] w-full">
      <div className="font-mono text-[11px] text-brand-light tracking-[0.08em] mb-3">
        {n}
      </div>
      <h3 className="font-sans font-semibold text-[20px] tracking-h3 text-text-primary mt-0 mb-2">
        {title}
      </h3>
      <p className="text-sm text-text-secondary mt-0 mb-4">{body}</p>
      <div className="font-mono text-[12px] text-text-muted leading-[1.8]">
        {children}
      </div>
    </div>
  );
}

function Arrow() {
  return (
    <div className="font-mono text-border-strong text-[20px] self-center max-[900px]:hidden">
      →
    </div>
  );
}

export function Architecture() {
  return (
    <section id="architecture" className="border-t border-border bg-bg-surface">
      <div className="max-w-[1280px] mx-auto py-16 px-8">
        <Reveal>
          <h2 className="font-sans font-bold text-[48px] tracking-h1 text-text-primary m-0">
            Read-only. Local. Verifiable.
          </h2>
          <p className="text-text-secondary max-w-[62ch] mt-3 mb-8">
            aidash scans ~/.claude/, ~/.gemini/tmp/, and ~/.codex/ — whichever
            are present. Reads JSONL session files. Computes costs against live
            model pricing. Strictly read-only. Nothing leaves your machine.
          </p>
        </Reveal>

        <div className="flex gap-4 items-stretch flex-wrap max-[900px]:flex-col">
          <Reveal delay={0} className="flex-1 min-w-[240px] flex">
            <Step
              n="01 · DETECT"
              title="Detect"
              body="Finds whichever agent directories exist. Zero config, zero auth."
            >
              <div>~/.claude/projects/</div>
              <div>~/.gemini/tmp/</div>
              <div>~/.codex/sessions/</div>
            </Step>
          </Reveal>

          <Reveal delay={0.12} className="self-center max-[900px]:hidden">
            <Arrow />
          </Reveal>

          <Reveal delay={0.24} className="flex-1 min-w-[240px] flex">
            <Step
              n="02 · PARSE"
              title="Parse"
              body="Reads JSONL session logs and normalizes turns, tools, and token counts across agents."
            >
              <div>{'{"role":"assistant",'}</div>
              <div>{' "usage":{"input_tokens":'}</div>
              <div>{' 14200, …}}'}</div>
            </Step>
          </Reveal>

          <Reveal delay={0.36} className="self-center max-[900px]:hidden">
            <Arrow />
          </Reveal>

          <Reveal delay={0.48} className="flex-1 min-w-[240px] flex">
            <Step
              n="03 · ANALYZE"
              title="Analyze"
              body="Computes costs against live model pricing and scores each session 0–100."
            >
              <div className="whitespace-pre">
                cost  <span className="text-brand-light">$147.20</span>
              </div>
              <div className="whitespace-pre">
                sessions  <span className="text-text-primary">38</span>
              </div>
              <div className="whitespace-pre">
                avg score  <span className="text-warning">71</span>
              </div>
            </Step>
          </Reveal>
        </div>

        <Reveal delay={0.6} className="mt-6 flex gap-6 flex-wrap font-mono text-[12px] text-text-muted">
          <span>
            <span className="text-brand-light">✓</span> no network calls during
            analysis
          </span>
          <span>
            <span className="text-brand-light">✓</span> no auth, no API keys
          </span>
          <span>
            <span className="text-brand-light">✓</span> no tracking, no telemetry
          </span>
        </Reveal>
      </div>
    </section>
  );
}
