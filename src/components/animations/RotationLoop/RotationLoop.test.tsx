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
});
