import { buttonVariants } from "@/components/ds/button";

const links: [string, string][] = [
  ["Commands", "#commands"],
  ["Surfaces", "#surfaces"],
  ["How it works", "#architecture"],
  ["Scoring", "#scoring"],
];

export function Nav() {
  return (
    <nav className="flex items-center gap-6 px-8 py-4 border-b border-border sticky top-0 z-10 bg-black/85 backdrop-blur-[12px]">
      <a href="#" className="flex items-center gap-2.5 no-underline">
        <img src="/logo-mark.svg" width={22} height={22} alt="" />
        <span className="font-sans font-extrabold text-[18px] tracking-[-0.03em]">
          <span className="text-brand-deep">ai</span>
          <span className="text-purple-light">dash</span>
        </span>
      </a>
      <div className="flex-1" />
      <div className="flex gap-6 max-[900px]:hidden">
        {links.map(([label, href]) => (
          <a
            key={label}
            href={href}
            className="text-text-secondary no-underline font-sans text-sm hover:text-text-primary transition-colors [transition-duration:120ms]"
          >
            {label}
          </a>
        ))}
      </div>
      <a
        href="https://github.com/kaustubhraiiii/aidash-cli"
        target="_blank"
        rel="noreferrer noopener"
        className={`${buttonVariants({ size: "sm", variant: "secondary", mono: true })} no-underline`}
      >
        GitHub ↗
      </a>
    </nav>
  );
}
