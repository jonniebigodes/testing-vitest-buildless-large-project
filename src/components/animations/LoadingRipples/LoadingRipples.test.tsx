import { configure, takeSnapshot } from "@chromatic-com/vitest";
import { describe, expect, test } from "vitest";
import { renderScenario } from "../../../test-setup";
import { LoadingRipples } from "./LoadingRipples";

configure({ title: "PolarizedLoadingRipples" });

describe("LoadingRipples", () => {
  test("Default", async () => {
    const screen = await renderScenario(<LoadingRipples />);
    const rings = screen.container.querySelectorAll<HTMLDivElement>('[style*="animation-duration"]');
    expect(rings).toHaveLength(3);
    await expect.element(rings[0]).toHaveStyle({ animationDuration: "2.4s" });
    await takeSnapshot("LoadingRipples - Default props");
  });

  test("WarmTone", async () => {
    const screen = await renderScenario(
      <LoadingRipples color="#ea580c" ringCount={4} cycleMs={3000} />,
    );
    const rings = screen.container.querySelectorAll<HTMLDivElement>('[style*="animation-duration"]');
    expect(rings).toHaveLength(4);
    await expect.element(rings[0]).toHaveStyle({
      animationDuration: "3s",
      borderColor: "rgb(234, 88, 12)",
    });
    await takeSnapshot("LoadingRipples - WarmTone props");
  });
});
