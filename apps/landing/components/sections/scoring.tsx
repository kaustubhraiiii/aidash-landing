"use client";

import { motion, useReducedMotion } from "motion/react";
import { ScoreMeter } from "@/components/ds/score-meter";
import { Reveal } from "@/components/motion/reveal";

const metrics = [
  {
    name: "Prompt-to-completion ratio",
    weight: 30,
    desc: "Bad: ten prompts to land one change. Good: one prompt, one diff, done.",
  },
  {
    name: "Tool call efficiency",
    weight: 25,
    desc: "Bad: the agent rereads the same file six times. Good: each call advances the task.",
  },
  {
    name: "Token density",
    weight: 25,
    desc: "Bad: bloated context resent every turn. Good: lean turns, cached where possible.",
  },
  {
    name: "Session focus",
    weight: 20,
    desc: "Bad: one session wanders across four tasks. Good: one task, opened and closed.",
  },
];

export function Scoring() {
  const reduced = useReducedMotion();

  return (
    <section id="scoring" className="border-t border-border">
      <div className="grid grid-cols-[minmax(300px,1fr)_minmax(300px,1.4fr)] gap-12 max-w-[1280px] mx-auto py-16 px-8 max-[900px]:grid-cols-1">
        <Reveal>
          <h2 className="font-sans font-bold text-[48px] tracking-h1 text-text-primary m-0">
            The score shows its math.
          </h2>
          <p className="text-text-secondary mt-3 mb-8 max-w-[40ch]">
            Every session gets a 0–100 efficiency score from four weighted
            metrics. No black box — run
            <span className="font-mono text-[14px] text-purple-light">
              {" "}
              aidash score --last
            </span>{" "}
            and check the arithmetic yourself.
          </p>
          <ScoreMeter
            score={52}
            size="lg"
            label="session e511961b · room for improvement"
          />
        </Reveal>

        <Reveal delay={0.1} className="flex flex-col gap-6 justify-center">
          {metrics.map((m, i) => (
            <div key={m.name}>
              <div className="flex justify-between items-baseline mb-2">
                <span className="font-sans font-semibold text-[20px] tracking-h3 text-text-primary">
                  {m.name}
                </span>
                <span className="font-mono text-[13px] text-brand-light">
                  {m.weight}%
                </span>
              </div>
              <div className="h-1 rounded-full bg-bg-card overflow-hidden mb-2">
                <motion.div
                  className="h-full bg-brand-deep origin-left"
                  style={{ width: `${(m.weight / 30) * 100}%` }}
                  initial={reduced ? false : { scaleX: 0 }}
                  whileInView={reduced ? undefined : { scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.1 }}
                />
              </div>
              <p className="text-sm text-text-muted m-0">{m.desc}</p>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
