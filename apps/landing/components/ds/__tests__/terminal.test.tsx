import { render, screen } from "@testing-library/react";
import { TerminalWindow } from "../terminal-window";
import { CostTable } from "../cost-table";
import { SparklineBar } from "../sparkline-bar";
import { CommandBlock } from "../command-block";
import { ScoreMeter } from "../score-meter";

const rows = [
  { date: "2026-06-08", agent: "claude-code", input: "2.1M", output: "512K", cache: "11.4M", cost: "$12.40" },
  { date: "2026-06-09", agent: "gemini-cli", input: "410K", output: "96K", cache: "—", cost: "$1.12" },
];
const spark = [
  { label: "06-08", value: 12.4, display: "$12.40" },
  { label: "06-09", value: 11.19, display: "$11.19" },
];

test("TerminalWindow shows its title and children", () => {
  render(<TerminalWindow title="aidash — cost">hello</TerminalWindow>);
  expect(screen.getByText("aidash — cost")).toBeTruthy();
  expect(screen.getByText("hello")).toBeTruthy();
});

test("CostTable renders cost cell and a $ total", () => {
  const { container } = render(<CostTable rows={rows} />);
  expect(screen.getByText("$12.40")).toBeTruthy();
  expect(screen.getByText("TOTAL")).toBeTruthy();
  expect(container.textContent).toContain("$13.52");
});

test("SparklineBar renders █ characters and labels", () => {
  const { container } = render(<SparklineBar rows={spark} />);
  expect(container.textContent).toContain("█");
  expect(screen.getByText("06-08")).toBeTruthy();
});

test("CommandBlock shows first token and a copy button", () => {
  render(<CommandBlock command="aidash cost --month" comment="monthly costs" />);
  expect(screen.getByText("aidash")).toBeTruthy();
  expect(screen.getByRole("button", { name: "copy" })).toBeTruthy();
});

test("ScoreMeter score=52 shows 52 and /100", () => {
  const { container } = render(<ScoreMeter score={52} label="efficiency" />);
  expect(container.textContent).toContain("52");
  expect(container.textContent).toContain("/100");
});
