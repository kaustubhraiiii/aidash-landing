"use client";

import { CommandBlock } from "@/components/ds/command-block";
import { Reveal } from "@/components/motion/reveal";

export function Install() {
  return (
    <section className="border-t border-border bg-bg-surface">
      <Reveal>
        <div className="max-w-[880px] mx-auto py-16 px-8 text-center">
          <h2 className="font-sans font-bold text-[48px] tracking-h1 text-text-primary mt-0 mb-8">
            Install in one line.
          </h2>
          <div className="grid grid-cols-2 gap-4 text-left max-[900px]:grid-cols-1">
            <div>
              <CommandBlock command="pip install aidash" />
              <p className="text-sm text-text-muted mt-2">
                The CLI — cost, replay, score, rates, search.
              </p>
            </div>
            <div>
              <CommandBlock command="npm install -g aidash-ui" />
              <p className="text-sm text-text-muted mt-2">
                The terminal UI — same data, live dashboard in your terminal.
              </p>
            </div>
          </div>
          <p className="mt-8">
            <a
              href="#"
              className="font-mono text-[14px] text-text-secondary no-underline border-b border-border-strong"
            >
              github.com/aidash/aidash ↗
            </a>
          </p>
        </div>
      </Reveal>

      <footer className="border-t border-border px-8 py-6 flex items-center gap-3">
        <img src="/logo-mark.svg" width={16} height={16} alt="" />
        <span className="font-mono text-[12px] text-text-muted">
          aidash — local, read-only, no API keys. MIT license.
        </span>
      </footer>
    </section>
  );
}
