import { configure, takeSnapshot } from "@chromatic-com/vitest";
import { describe, expect, test } from "vitest";
import { renderScenario } from "../../../test-setup";
import { SpringOscillator } from "./SpringOscillator";

configure({ title: "PolarizedSpringOscillator" });

describe("SpringOscillator", () => {
  test("Default", async () => {
    const screen = await renderScenario(<SpringOscillator />);
    const ball = screen.container.querySelector<HTMLDivElement>('[style*="translateX("]');
    await expect.element(ball).toHaveStyle({ width: "40px", height: "40px" });
    await takeSnapshot("SpringOscillator - Default props");
  });

  test("WiderSpan", async () => {
    const screen = await renderScenario(<SpringOscillator spanPx={80} />);
    const ball = screen.container.querySelector<HTMLDivElement>('[style*="translateX("]');
    await expect.element(ball).toBeVisible();
    await takeSnapshot("SpringOscillator - WiderSpan props");
  });
});
