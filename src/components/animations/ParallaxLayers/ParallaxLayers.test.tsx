import { configure, takeSnapshot } from "@chromatic-com/vitest";
import { describe, expect, test } from "vitest";
import { renderScenario } from "../../../test-setup";
import { ParallaxLayers } from "./ParallaxLayers";

configure({ title: "PolarizedParallaxLayers" });

describe("ParallaxLayers", () => {
  test("Horizontal", async () => {
    const screen = await renderScenario(<ParallaxLayers axis="horizontal" />);
    const layers = screen.container.querySelectorAll<HTMLDivElement>('[style*="translateX("]');
    expect(layers).toHaveLength(3);
    await expect.element(layers[0].parentElement).toHaveStyle({
      width: "260px",
      height: "110px",
    });
    await takeSnapshot("ParallaxLayers - Default props");
  });

  test("Vertical", async () => {
    const screen = await renderScenario(
      <ParallaxLayers axis="vertical" durationMs={4200} />,
    );
    const layers = screen.container.querySelectorAll<HTMLDivElement>('[style*="translateY("]');
    expect(layers).toHaveLength(3);
    await expect.element(layers[0].parentElement).toHaveStyle({
      width: "140px",
      height: "200px",
    });
    await takeSnapshot("ParallaxLayers - Vertical props");
  });
});
