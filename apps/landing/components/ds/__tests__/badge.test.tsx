import { render, screen } from "@testing-library/react";
import { Badge } from "../badge";

test("agent badge renders mono pill", () => {
  render(<Badge>claude_code</Badge>);
  const el = screen.getByText("claude_code");
  expect(el.className).toContain("font-mono");
  expect(el.className).toContain("rounded-full");
});
