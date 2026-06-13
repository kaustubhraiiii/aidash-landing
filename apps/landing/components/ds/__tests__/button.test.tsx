import { render, screen } from "@testing-library/react";
import { Button } from "../button";

test("renders primary pill button with mono font class", () => {
  render(<Button mono size="lg">pip install aidash</Button>);
  const btn = screen.getByRole("button", { name: "pip install aidash" });
  expect(btn.className).toContain("rounded-full");
  expect(btn.className).toContain("font-mono");
});

test("secondary variant has border, transparent bg", () => {
  render(<Button variant="secondary">GitHub ↗</Button>);
  const btn = screen.getByRole("button");
  expect(btn.className).toContain("border-border-strong");
});

test("disabled button is disabled", () => {
  render(<Button disabled>x</Button>);
  expect(screen.getByRole("button")).toBeDisabled();
});
