"use client";

import type { ReactNode } from "react";
import { CommandBlock } from "@/components/ds/command-block";
import { Badge } from "@/components/ds/badge";
import { ScoreMeter } from "@/components/ds/score-meter";
import { Reveal } from "@/components/motion/reveal";

const MONO = "font-mono text-[13px] text-text-secondary leading-[1.7]";

function Row({
  command,
  comment,
  title,
  desc,
  children,
}: {
  command: string;
  comment: string;
  title: string;
  desc: string;
  children: ReactNode;
}) {
  return (
    <Reveal>
      <div className="grid grid-cols-[minmax(300px,5fr)_minmax(300px,6fr)] gap-8 py-8 border-b border-border items-start max-[900px]:grid-cols-1">
        <div>
          <CommandBlock command={command} comment={comment} />
          <h3 className="text-[20px] font-semibold tracking-h3 text-text-primary mt-4 mb-2">
            {title}
          </h3>
          <p className="text-sm text-text-secondary max-w-[44ch] m-0">{desc}</p>
        </div>
        <div className="bg-bg-surface border border-border rounded-md p-4 overflow-x-auto">
          {children}
        </div>
      </div>
    </Reveal>
  );
}

export function Commands() {
  return (
    <section id="commands" className="max-w-[1280px] mx-auto py-16 px-8">
      <Reveal>
        <h2 className="font-sans font-bold text-[48px] tracking-h1 text-text-primary m-0">
          Five commands.
        </h2>
        <p className="text-text-secondary mt-3 mb-6">
          Each one reads local session files and prints. That&apos;s the whole
          product.
        </p>
      </Reveal>

      <Row
        command="aidash cost --month --by-agent"
        comment="spend, grouped however you ask"
        title="cost"
        desc="Costs by day, week, month, model, or agent. Computed against live model pricing, not estimates."
      >
        <div className={`${MONO} whitespace-pre`}>
          <div>
            <span className="text-text-muted">JUNE 2026</span>
          </div>
          <div>
            claude-code{" "}
            <span className="text-brand-deep">██████████████████</span>{" "}
            <span className="text-brand-light">$127.40</span>
          </div>
          <div>
            gemini-cli{"  "}
            <span className="text-brand-light">███</span>{" "}
            <span className="text-brand-light">$14.92</span>
          </div>
          <div>
            codex{"       "}
            <span className="text-brand-faint">█</span>{" "}
            <span className="text-brand-light">$4.88</span>
          </div>
        </div>
      </Row>

      <Row
        command="aidash replay 9f3a-22c1"
        comment="step through any past session"
        title="replay"
        desc="Re-reads a session turn by turn: prompts, tool calls, tokens in and out, cost per turn."
      >
        <div className={MONO}>
          <div>
            <span className="text-text-muted">turn 12/38</span> · user →
            assistant
          </div>
          <div>
            tools: <span className="text-text-primary">Edit, Bash</span> · 14.2K
            in / 1.8K out
          </div>
          <div>
            cost this turn: <span className="text-brand-light">$0.21</span> ·
            cumulative: <span className="text-brand-light">$2.07</span>
          </div>
        </div>
      </Row>

      <Row
        command="aidash score --last"
        comment="0–100 efficiency, with the math shown"
        title="score"
        desc="Four weighted metrics, one number. Compare sessions, agents, or your own habits over time."
      >
        <div className="flex gap-6 items-center">
          <ScoreMeter score={52} label="session e511961b" size="sm" />
          <div className="font-mono text-[12px] text-text-secondary leading-[1.7] whitespace-pre">
            <div>
              prompt ratio{"    "}
              <span className="text-text-primary">0.79</span>{" "}
              <span className="text-warning">73</span>
            </div>
            <div>
              tool efficiency{" "}
              <span className="text-text-primary">0.12</span>{" "}
              <span className="text-error">{" "}6</span>
            </div>
            <div>
              token density{"   "}
              <span className="text-text-primary">765</span>{" "}
              <span className="text-warning">74</span>
            </div>
          </div>
        </div>
      </Row>

      <Row
        command="aidash rates"
        comment="current model pricing, cached locally"
        title="rates"
        desc="The pricing table aidash computes against. Updated from public price lists; works offline once cached."
      >
        <div className={`${MONO} whitespace-pre`}>
          <div>
            <span className="text-text-muted">MODEL</span>
            {"         "}
            <span className="text-text-muted">IN / OUT 1M</span>
            {"  "}
            <span className="text-text-muted">CACHE%</span>
          </div>
          <div>
            claude-opus-4-8{"  "}
            <span className="text-brand-light">$3.00 / $15.00</span>
            {"  "}
            <span className="text-purple-light">95.6%</span>
          </div>
          <div>
            claude-sonnet-4-6{" "}
            <span className="text-brand-light">$3.00 / $15.00</span>
            {"  "}
            <span className="text-purple-light">95.7%</span>
          </div>
        </div>
      </Row>

      <Row
        command={'aidash search "auth"'}
        comment="full-text search across every session"
        title="search"
        desc="Find that session where it finally worked — or where it broke. Searches prompts and outputs across all agents."
      >
        <div className={MONO}>
          <div>
            <span className="text-brand-light">1 result</span> for &ldquo;auth&rdquo;
          </div>
          <div>
            3812a027 <Badge>claude_code</Badge>{" "}
            <span className="text-text-muted">05-23</span>{" "}
            <span className="text-brand-light">pricing-page-analysis</span>
          </div>
          <div className="text-text-muted">
            &ldquo;…Failed to clone marketplace repo: SSH{" "}
            <span className="text-warning">auth</span>…&rdquo;
          </div>
        </div>
      </Row>
    </section>
  );
}
