import { configure, takeSnapshot } from "@chromatic-com/vitest";
import { describe, expect, test } from "vitest";
import { renderScenario } from "../../../test-setup";
import { ScrambleTextReveal } from "./ScrambleTextReveal";

configure({ title: "PolarizedScrambleTextReveal" });

describe("ScrambleTextReveal", () => {
  test("Default", async () => {
    const screen = await renderScenario(<ScrambleTextReveal />);
    await expect.element(screen.getByText("Hello", { exact: true })).toBeVisible();
    await takeSnapshot("ScrambleTextReveal - Default props");
  });

  test("StatusLabels", async () => {
    const screen = await renderScenario(
      <ScrambleTextReveal
        words={["Idle", "Fetching", "Ready"]}
        wordHoldMs={2800}
        scrambleTickMs={40}
      />,
    );
    await expect.element(screen.getByText("Idle", { exact: true })).toBeVisible();
    await takeSnapshot("ScrambleTextReveal - StatusLabels props");
  });
});
