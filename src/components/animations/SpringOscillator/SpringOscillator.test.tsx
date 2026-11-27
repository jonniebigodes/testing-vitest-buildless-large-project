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

  /*
  test("Unstable - renders with random spanPx", async () => {
    const screen = await renderScenario(
      <SpringOscillator spanPx={Math.floor(Math.random() * 100) + 24} />,
    );
    expect(screen.container.firstChild).toBeTruthy();
    await takeSnapshot("SpringOscillator - Unstable rest with random options");
  });
  test("Unstable - Parameterized test with delay", async () => {
    const screen = await renderScenario(
      <SpringOscillator spanPx={Math.floor(Math.random() * 100) + 24} />,
    );
    await takeSnapshot(
      "SpringOscillator - Test with parameterized delay and random options - Initial Render",
    );
    expect(screen.container.firstChild).toBeTruthy();
    configure({
      delay: 1000 + Math.floor(Math.random() * 14001),
    });
    await takeSnapshot(
      "SpringOscillator - Test with parameterized delay and random options - After delay",
    );
  });
  */
});
