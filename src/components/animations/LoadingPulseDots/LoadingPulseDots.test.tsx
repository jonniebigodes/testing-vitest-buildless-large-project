import { configure, takeSnapshot } from "@chromatic-com/vitest";
import { describe, expect, test } from "vitest";
import { renderScenario } from "../../../test-setup";
import { LoadingPulseDots } from "./LoadingPulseDots";

configure({ title: "PolarizedLoadingPulseDots" });

describe("LoadingPulseDots", () => {
  test("Default", async () => {
    const screen = await renderScenario(<LoadingPulseDots />);
    const dots = screen.container.querySelectorAll<HTMLDivElement>('[style*="animation-duration"]');
    expect(dots).toHaveLength(5);
    await expect.element(dots[0]).toHaveStyle({ animationDuration: "1.4s" });
    await takeSnapshot("LoadingPulseDots - Default props");
  });

  test("Compact", async () => {
    const screen = await renderScenario(
      <LoadingPulseDots dotCount={7} cycleMs={1000} color="#0d9488" />,
    );
    const dots = screen.container.querySelectorAll<HTMLDivElement>('[style*="animation-duration"]');
    expect(dots).toHaveLength(7);
    await expect.element(dots[0]).toHaveStyle({
      animationDuration: "1s",
      backgroundColor: "rgb(13, 148, 136)",
    });
    await takeSnapshot("LoadingPulseDots - Compact props");
  });

  /*
  test("Unstable - renders with random dotCount, cycleMs, and color", async () => {
    const screen = await renderScenario(
      <LoadingPulseDots
        dotCount={Math.floor(Math.random() * 10) + 3}
        cycleMs={Math.floor(Math.random() * 4000) + 400}
        color={`#${Math.floor(Math.random() * 0xffffff)
          .toString(16)
          .padStart(6, "0")}`}
      />,
    );
    expect(screen.container.firstChild).toBeTruthy();
    await takeSnapshot("LoadingPulseDots - Unstable rest with random options");
  });
  test("Unstable - Parameterized test with delay", async () => {
    const screen = await renderScenario(
      <LoadingPulseDots
        dotCount={Math.floor(Math.random() * 10) + 3}
        cycleMs={Math.floor(Math.random() * 4000) + 400}
        color={`#${Math.floor(Math.random() * 0xffffff)
          .toString(16)
          .padStart(6, "0")}`}
      />,
    );
    await takeSnapshot(
      "LoadingPulseDots - Test with parameterized delay and random options - Initial Render",
    );
    expect(screen.container.firstChild).toBeTruthy();
    configure({
      delay: 1000 + Math.floor(Math.random() * 14001),
    });
    await takeSnapshot(
      "LoadingPulseDots - Test with parameterized delay and random options - After delay",
    );
  });
  */
});
