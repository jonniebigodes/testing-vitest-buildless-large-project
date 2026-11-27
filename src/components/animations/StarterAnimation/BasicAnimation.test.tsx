import { configure, takeSnapshot } from "@chromatic-com/vitest";
import { describe, expect, test } from "vitest";
import { renderScenario } from "../../../test-setup";
import { BasicAnimation } from "./BasicAnimation";

configure({ title: "PolarizedBasicAnimation" });

describe("BasicAnimation", () => {
  test("Default", async () => {
    const screen = await renderScenario(<BasicAnimation />);
    const bar = screen.container.querySelector<HTMLDivElement>('[style*="width:"]');
    await expect.element(bar).toHaveStyle({
      height: "80px",
      backgroundColor: "rgb(0, 0, 0)",
    });
    await takeSnapshot("BasicAnimation - Default props");
  });

  /*
  test("Unstable - renders with random tickMs and widthMaxPx", async () => {
    const screen = await renderScenario(
      <BasicAnimation
        tickMs={Math.floor(Math.random() * 4500) + 500}
        widthMaxPx={Math.floor(Math.random() * 400) + 120}
      />,
    );
    expect(screen.container.firstChild).toBeTruthy();
    await takeSnapshot("BasicAnimation - Unstable rest with random options");
  });
  test("Unstable - Parameterized test with delay", async () => {
    const screen = await renderScenario(
      <BasicAnimation
        tickMs={Math.floor(Math.random() * 4500) + 500}
        widthMaxPx={Math.floor(Math.random() * 400) + 120}
      />,
    );
    await takeSnapshot(
      "BasicAnimation - Test with parameterized delay and random options - Initial Render",
    );
    expect(screen.container.firstChild).toBeTruthy();
    configure({
      delay: 1000 + Math.floor(Math.random() * 14001),
    });
    await takeSnapshot(
      "BasicAnimation - Test with parameterized delay and random options - After delay",
    );
  });
  */
});
