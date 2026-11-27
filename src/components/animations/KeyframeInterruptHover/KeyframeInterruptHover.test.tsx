import { configure, takeSnapshot } from "@chromatic-com/vitest";
import { describe, expect, test } from "vitest";
import { renderScenario } from "../../../test-setup";
import { KeyframeInterruptHover } from "./KeyframeInterruptHover";

configure({ title: "PolarizedKeyframeInterruptHover" });

describe("KeyframeInterruptHover", () => {
  test("Default", async () => {
    const screen = await renderScenario(<KeyframeInterruptHover />);
    await expect.element(screen.getByText("Keyframe (remount)")).toBeVisible();
    await expect.element(screen.getByText("Hover-like")).toBeVisible();
    await expect.element(screen.getByText("Interruptible timing")).toBeVisible();
    await takeSnapshot("KeyframeInterruptHover - Default props");
  });

  test("FasterInterrupts", async () => {
    const screen = await renderScenario(
      <KeyframeInterruptHover keyframeCycleMs={1200} interruptCycleMs={320} />,
    );
    await expect.element(screen.getByText("Hover-like")).toBeVisible();
    await expect.element(screen.getByText("Interruptible timing")).toBeVisible();
    await takeSnapshot("KeyframeInterruptHover - FasterInterrupts props");
  });
});
