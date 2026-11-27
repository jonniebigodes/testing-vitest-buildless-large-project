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

  /*
  test("Unstable - renders with random axis and durationMs", async () => {
    const screen = await renderScenario(
      <ParallaxLayers
        axis={Math.random() < 0.5 ? "horizontal" : "vertical"}
        durationMs={Math.floor(Math.random() * 9000) + 1200}
      />,
    );
    expect(screen.container.firstChild).toBeTruthy();
    await takeSnapshot("ParallaxLayers - Unstable rest with random options");
  });
  test("Unstable - Parameterized test with delay", async () => {
    const screen = await renderScenario(
      <ParallaxLayers
        axis={Math.random() < 0.5 ? "horizontal" : "vertical"}
        durationMs={Math.floor(Math.random() * 9000) + 1200}
      />,
    );
    await takeSnapshot(
      "ParallaxLayers - Test with parameterized delay and random options - Initial Render",
    );
    expect(screen.container.firstChild).toBeTruthy();
    configure({
      delay: 1000 + Math.floor(Math.random() * 14001),
    });
    await takeSnapshot(
      "ParallaxLayers - Test with parameterized delay and random options - After delay",
    );
  });
  */
});
