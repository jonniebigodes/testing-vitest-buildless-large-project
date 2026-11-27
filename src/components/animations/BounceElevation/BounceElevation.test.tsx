import { configure, takeSnapshot } from "@chromatic-com/vitest";
import { describe, expect, test } from "vitest";
import { renderScenario } from "../../../test-setup";
import { BounceElevation } from "./BounceElevation";

configure({ title: "PolarizedBounceElevation" });

describe("BounceElevation", () => {
  test("Default", async () => {
    const screen = await renderScenario(<BounceElevation />);
    const ball = screen.container.querySelector<HTMLDivElement>('[style*="translateY("]');
    await expect.element(ball).toHaveStyle({ width: "92px", height: "92px" });
    await takeSnapshot("BounceElevation - Default props");
  });

  test("HigherLift", async () => {
    const screen = await renderScenario(<BounceElevation liftPx={52} cycleMs={1800} />);
    const shadow = screen.container.querySelector<HTMLDivElement>('[style*="scaleX("]');
    const ball = screen.container.querySelector<HTMLDivElement>('[style*="translateY("]');
    await expect.element(shadow).toHaveStyle({ width: "100px", height: "16px" });
    await expect.element(ball).toBeVisible();
    await takeSnapshot("BounceElevation - Custom liftPx and cycleMs");
  });

  /*
  test("Unstable - renders with random liftPx and cycleMs", async () => {
    const screen = await renderScenario(
      <BounceElevation
        liftPx={Math.floor(Math.random() * 60) + 20}
        cycleMs={Math.floor(Math.random() * 3500) + 800}
      />,
    );
    expect(screen.container.firstChild).toBeTruthy();
    await takeSnapshot("BounceElevation - Unstable rest with random options");
  });
  test("Unstable - Parameterized test with delay", async () => {
    const screen = await renderScenario(
      <BounceElevation
        liftPx={Math.floor(Math.random() * 60) + 20}
        cycleMs={Math.floor(Math.random() * 3500) + 800}
      />,
    );
    await takeSnapshot(
      "BounceElevation - Test with parameterized delay and random options - Initial Render",
    );
    expect(screen.container.firstChild).toBeTruthy();
    configure({
      delay: 1000 + Math.floor(Math.random() * 14001),
    });
    await takeSnapshot(
      "BounceElevation - Test with parameterized delay and random options - After delay",
    );
  });
  */
});
