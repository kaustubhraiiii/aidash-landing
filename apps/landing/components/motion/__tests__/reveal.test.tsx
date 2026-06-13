import { render, screen } from "@testing-library/react";
import { Reveal } from "../reveal";

describe("Reveal", () => {
  it("renders its children", () => {
    render(
      <Reveal>
        <span>hi</span>
      </Reveal>,
    );
    expect(screen.getByText("hi")).toBeInTheDocument();
  });
});
