import { configure, takeSnapshot } from "@chromatic-com/vitest";
import { describe, expect, test } from "vitest";
import { renderScenario } from "../../../test-setup";
import { ColorInterpolation } from "./ColorInterpolation";

configure({ title: "PolarizedColorInterpolation" });

describe("ColorInterpolation", () => {
  test("Default", async () => {
    const screen = await renderScenario(<ColorInterpolation />);
    const swatch = screen.container.querySelector<HTMLDivElement>('[style*="background-color"]');
    await expect.element(swatch).toHaveStyle({ width: "120px", height: "120px" });
    await takeSnapshot("ColorInterpolation - Default props");
  });

  test("SlowerSweep", async () => {
    const screen = await renderScenario(<ColorInterpolation durationMs={6000} />);
    const swatch = screen.container.querySelector<HTMLDivElement>('[style*="background-color"]');
    await expect.element(swatch).toBeVisible();
    await takeSnapshot("ColorInterpolation - SlowerSweep props");
  });

  /*
  test("Unstable - renders with random durationMs", async () => {
    const screen = await renderScenario(
      <ColorInterpolation
        durationMs={Math.floor(Math.random() * 12000) + 800}
      />,
    );
    expect(screen.container.firstChild).toBeTruthy();
    await takeSnapshot(
      "ColorInterpolation - Unstable rest with random options",
    );
  });
  test("Unstable - Parameterized test with delay", async () => {
    const screen = await renderScenario(
      <ColorInterpolation
        durationMs={Math.floor(Math.random() * 12000) + 800}
      />,
    );
    await takeSnapshot(
      "ColorInterpolation - Test with parameterized delay and random options - Initial Render",
    );
    expect(screen.container.firstChild).toBeTruthy();
    configure({
      delay: 1000 + Math.floor(Math.random() * 14001),
    });
    await takeSnapshot(
      "ColorInterpolation - Test with parameterized delay and random options - After delay",
    );
  });
  */
});
