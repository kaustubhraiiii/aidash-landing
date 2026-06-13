"use client";

import { motion, useReducedMotion } from "motion/react";
import { TerminalWindow } from "@/components/ds/terminal-window";
import { Reveal } from "@/components/motion/reveal";

const EASE: [number, number, number, number] = [0.21, 0.47, 0.32, 0.98];

// ── aidash (CLI) — Cost Dashboard, recreated from `aidash cost` ──────────
const cliRows = [
  { date: "2026-06-11", proj: "aidash-cli", model: "sonnet-4-6", in: "40", out: "21.4K", cost: "$1.2413" },
  { date: "2026-06-08", proj: "aidash-cli", model: "sonnet-4-6", in: "16.2K", out: "360.3K", cost: "$30.5104" },
  { date: "2026-06-06", proj: "pricing-page-analysis", model: "sonnet-4-6", in: "34", out: "7.2K", cost: "$0.5774" },
  { date: "2026-06-06", proj: "aidash-cli", model: "opus-4-8", in: "101.4K", out: "108.7K", cost: "$4.4426" },
  { date: "2026-06-06", proj: "aidash-cli", model: "opus-4-8", in: "94.1K", out: "574.6K", cost: "$27.8288" },
  { date: "2026-05-28", proj: "code", model: "opus-4-7", in: "180", out: "27.9K", cost: "$2.8957" },
  { date: "2026-05-26", proj: "pricing-page-analysis", model: "opus-4-7", in: "53.5K", out: "134.8K", cost: "$4.3817" },
  { date: "2026-05-25", proj: "pricing-page-analysis", model: "opus-4-7", in: "358", out: "409.4K", cost: "$21.2455" },
];

function CliDashboard() {
  return (
    <table className="font-mono border-collapse w-full text-text-secondary">
      <thead>
        <tr>
          <th className="px-3 py-[5px] text-left font-semibold text-[12px] text-text-primary border-b border-border-strong whitespace-nowrap">Date</th>
          <th className="px-3 py-[5px] text-left font-semibold text-[12px] text-text-primary border-b border-border-strong whitespace-nowrap">Agent</th>
          <th className="px-3 py-[5px] text-left font-semibold text-[12px] text-text-primary border-b border-border-strong whitespace-nowrap">Project</th>
          <th className="px-3 py-[5px] text-left font-semibold text-[12px] text-text-primary border-b border-border-strong whitespace-nowrap">Model</th>
          <th className="px-3 py-[5px] text-right font-semibold text-[12px] text-text-primary border-b border-border-strong whitespace-nowrap">Input</th>
          <th className="px-3 py-[5px] text-right font-semibold text-[12px] text-text-primary border-b border-border-strong whitespace-nowrap">Output</th>
          <th className="px-3 py-[5px] text-right font-semibold text-[12px] text-text-primary border-b border-border-strong whitespace-nowrap">Cost</th>
        </tr>
      </thead>
      <tbody>
        {cliRows.map((r, i) => (
          <tr key={i} className="border-b border-border">
            <td className="px-3 py-1 whitespace-nowrap text-[12.5px] text-text-secondary">{r.date}</td>
            <td className="px-3 py-1 whitespace-nowrap text-[12.5px] text-text-muted">claude_code</td>
            <td className="px-3 py-1 whitespace-nowrap text-[12.5px] text-brand-light">{r.proj}</td>
            <td className="px-3 py-1 whitespace-nowrap text-[12.5px] text-text-muted">{r.model}</td>
            <td className="px-3 py-1 whitespace-nowrap text-[12.5px] text-right">{r.in}</td>
            <td className="px-3 py-1 whitespace-nowrap text-[12.5px] text-right">{r.out}</td>
            <td className="px-3 py-1 whitespace-nowrap text-[12.5px] text-right text-cost font-medium">{r.cost}</td>
          </tr>
        ))}
      </tbody>
      <tfoot>
        <tr>
          <td colSpan={4} className="px-3 py-1 pt-2.5 whitespace-nowrap text-[12.5px] text-brand-light font-semibold">38 sessions</td>
          <td className="px-3 py-1 pt-2.5 whitespace-nowrap text-[12.5px] text-right text-text-primary font-semibold">322.1K</td>
          <td className="px-3 py-1 pt-2.5 whitespace-nowrap text-[12.5px] text-right text-text-primary font-semibold">3.3M</td>
          <td className="px-3 py-1 pt-2.5 whitespace-nowrap text-[12.5px] text-right text-brand-deep font-bold">$192.8822</td>
        </tr>
      </tfoot>
    </table>
  );
}

// ── aidash-ui — Cost view, recreated from `aidash-ui cost` ───────────────
const heat = [
  { day: "6/5", v: 0, disp: "$0" },
  { day: "6/6", v: 4.44, disp: "$4.44" },
  { day: "6/7", v: 0, disp: "$0" },
  { day: "6/8", v: 30.51, disp: "$30.51" },
  { day: "6/9", v: 0, disp: "$0" },
  { day: "6/10", v: 1.24, disp: "$1.24" },
  { day: "6/11", v: 1.35, disp: "$1.35" },
];
const heatMax = Math.max(...heat.map((h) => h.v), 1);

const trend = [
  { label: "W20", value: 42, display: "42" },
  { label: "W21", value: 58, display: "58" },
  { label: "W22", value: 66, display: "66" },
  { label: "W23", value: 60, display: "60" },
  { label: "W24", value: 42, display: "42" },
];
const PURPLE_RAMP = [
  "var(--color-purple-faint)",
  "var(--color-purple-light)",
  "var(--color-purple-mid)",
  "var(--color-purple-deep)",
];

function UiDashboard() {
  const reduced = useReducedMotion();
  return (
    <div className="font-mono">
      <div className="font-bold text-text-primary text-[14px]">Cost — all</div>
      <div className="text-text-muted text-[12.5px] mb-3">
        38 sessions · 329.4M tokens ·{" "}
        <span className="text-text-primary font-semibold">$192.99</span>
      </div>
      <span className="inline-block px-3 py-[3px] rounded-sm border border-purple-mid text-purple-light text-[12px] mb-4 whitespace-nowrap">
        Claude Code
      </span>

      <div className="text-purple-light font-bold text-[12.5px] mb-1.5">7-day spending</div>
      <div className="flex flex-col gap-[3px] mb-[18px]">
        {heat.map((h, i) => {
          const frac = h.v / heatMax;
          const bg = `linear-gradient(90deg, rgba(124,58,237,${0.18 + frac * 0.5}) 0%, rgba(139,92,246,${0.1 + frac * 0.82}) 100%)`;
          return (
            <div
              key={h.day}
              className="grid grid-cols-[34px_1fr_56px] gap-2.5 items-center"
            >
              <span className="text-text-secondary text-[12px]">{h.day}</span>
              <motion.span
                className="h-4 rounded-[3px] outline outline-[rgba(139,92,246,0.18)]"
                style={{ background: bg, transformOrigin: "left" }}
                initial={reduced ? false : { scaleX: 0 }}
                whileInView={reduced ? undefined : { scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, ease: EASE, delay: i * 0.05 }}
              />
              <span className="text-text-muted text-[12px] text-right">{h.disp}</span>
            </div>
          );
        })}
      </div>

      <div className="text-purple-light font-bold text-[12.5px] mb-1.5">Score trend (last 8 weeks)</div>
      <div className="flex flex-col gap-0.5">
        {trend.map((t, i) => {
          const frac = t.value / 100;
          const chars = Math.max(1, Math.round(frac * 26));
          const color = PURPLE_RAMP[Math.min(3, Math.floor(frac * 4))];
          return (
            <div
              key={t.label}
              className="grid grid-cols-[52px_1fr_32px] gap-2.5 items-center"
            >
              <span className="text-text-muted text-[12px]">{t.label}</span>
              <motion.span
                className="tracking-[-1px] whitespace-nowrap overflow-hidden inline-block"
                style={{ color, transformOrigin: "left" }}
                initial={reduced ? false : { scaleX: 0 }}
                whileInView={reduced ? undefined : { scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, ease: EASE, delay: i * 0.05 }}
              >
                {"█".repeat(chars)}
              </motion.span>
              <span className="text-text-secondary text-[12px] text-right">{t.display}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ── aidash-ui rates --compare ────────────────────────────────────────────
const cmpHead = ["Agent", "Sessions", "Actual", "Claude", "Gemini", "Codex", "Cheapest"];
const cmpRows = [
  ["Claude Code", "38", "$192.99", "$192.99", "$132.41", "$848.68", "Gemini"],
  ["Gemini CLI", "12", "$41.20", "$58.90", "$41.20", "$190.44", "Gemini"],
  ["Codex", "6", "$22.10", "$19.80", "$14.60", "$22.10", "Gemini"],
];

function RatesCompare() {
  return (
    <>
      <div className="font-mono font-bold text-purple-light text-[13px] mb-3">
        Rates — compare — all
      </div>
      <table className="font-mono border-collapse w-full">
        <thead>
          <tr>
            {cmpHead.map((h, i) => (
              <th
                key={h}
                className={`px-[14px] py-[5px] text-purple-light font-bold text-[12px] border-b border-border-strong whitespace-nowrap ${i === 0 ? "text-left" : "text-right"}`}
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {cmpRows.map((row, ri) => (
            <tr key={ri} className="border-b border-border">
              {row.map((cell, ci) => {
                const isAgent = ci === 0;
                const isActual = ci === 2;
                const isCheapest = ci === cmpHead.length - 1;
                const color = isAgent
                  ? "text-text-primary"
                  : isActual
                    ? "text-cost"
                    : isCheapest
                      ? "text-purple-light"
                      : "text-text-secondary";
                const weight = isActual || isCheapest ? "font-semibold" : "font-normal";
                return (
                  <td
                    key={ci}
                    className={`px-[14px] py-1.5 text-[12.5px] whitespace-nowrap ${isAgent ? "text-left" : "text-right"} ${color} ${weight}`}
                  >
                    {cell}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
      <div className="font-mono text-[12px] text-text-muted mt-3">
        actual vs. the same sessions repriced against each provider · cheapest column is advisory only
      </div>
    </>
  );
}

const labelCls = "font-mono text-[11px] tracking-[0.08em] uppercase mb-2.5";

export function Dashboard() {
  return (
    <section id="surfaces" className="border-t border-border bg-bg-surface">
      <div className="max-w-[1280px] mx-auto py-16 px-8">
        <Reveal>
          <h2 className="font-sans font-bold text-[48px] tracking-h1 text-text-primary m-0">
            Two surfaces. <span className="text-gradient-brand">One dataset.</span>
          </h2>
          <p className="text-text-secondary max-w-[60ch] mt-3 mb-8">
            The{" "}
            <span className="font-mono text-brand-light text-[14px]">aidash</span> CLI
            prints straight to your terminal.{" "}
            <span className="font-mono text-purple-light text-[14px]">aidash-ui</span>{" "}
            renders the same local sessions as a live dashboard. Same numbers, two
            readings.
          </p>
        </Reveal>

        <div className="grid grid-cols-[1.15fr_1fr] gap-6 items-start max-[900px]:grid-cols-1">
          <Reveal>
            <div className={`${labelCls} text-brand-light`}>
              aidash · the CLI · green
            </div>
            <TerminalWindow title="aidash — cost">
              <div className="text-text-muted mb-2.5">
                <span className="select-none">$ </span>
                <span className="text-brand-light">aidash</span>
                <span className="text-text-primary"> cost</span>
              </div>
              <CliDashboard />
            </TerminalWindow>
          </Reveal>

          <Reveal>
            <div className={`${labelCls} text-purple-light`}>
              aidash-ui · the live UI · purple
            </div>
            <TerminalWindow title="aidash-ui — cost">
              <UiDashboard />
            </TerminalWindow>
          </Reveal>
        </div>

        <div className="mt-8">
          <Reveal>
            <div className={`${labelCls} text-purple-light`}>
              aidash-ui rates --compare · what each agent would cost elsewhere
            </div>
            <TerminalWindow title="aidash-ui — rates --compare">
              <RatesCompare />
            </TerminalWindow>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
