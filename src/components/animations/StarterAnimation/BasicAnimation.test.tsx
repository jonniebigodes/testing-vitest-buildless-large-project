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
});
