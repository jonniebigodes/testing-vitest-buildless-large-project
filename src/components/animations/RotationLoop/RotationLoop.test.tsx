import { configure, takeSnapshot } from "@chromatic-com/vitest";
import { describe, expect, test } from "vitest";
import { renderScenario } from "../../../test-setup";
import { RotationLoop } from "./RotationLoop";

configure({ title: "PolarizedRotationLoop" });

describe("RotationLoop", () => {
  test("Default", async () => {
    const screen = await renderScenario(<RotationLoop />);
    const tile = screen.container.querySelector<HTMLDivElement>('[style*="animation-duration"]');
    await expect.element(tile).toHaveStyle({ animationDuration: "3.2s" });
    await takeSnapshot("RotationLoop - Default props");
  });

  test("Slower", async () => {
    const screen = await renderScenario(<RotationLoop durationMs={6000} />);
    const tile = screen.container.querySelector<HTMLDivElement>('[style*="animation-duration"]');
    await expect.element(tile).toHaveStyle({ animationDuration: "6s" });
    await takeSnapshot("RotationLoop - Slower props");
  });

  /*
  test("Unstable - renders with random durationMs", async () => {
    const screen = await renderScenario(
      <RotationLoop durationMs={Math.floor(Math.random() * 14000) + 400} />,
    );
    expect(screen.container.firstChild).toBeTruthy();
    await takeSnapshot("RotationLoop - Unstable rest with random options");
  });
  test("Unstable - Parameterized test with delay", async () => {
    const screen = await renderScenario(
      <RotationLoop durationMs={Math.floor(Math.random() * 14000) + 400} />,
    );
    await takeSnapshot(
      "RotationLoop - Test with parameterized delay and random options - Initial Render",
    );
    expect(screen.container.firstChild).toBeTruthy();
    configure({
      delay: 1000 + Math.floor(Math.random() * 14001),
    });
    await takeSnapshot(
      "RotationLoop - Test with parameterized delay and random options - After delay",
    );
  });
  */
});
