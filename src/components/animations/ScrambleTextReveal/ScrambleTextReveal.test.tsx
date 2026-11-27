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

  /*
  test("Unstable - renders with random words and timing", async () => {
    const SCRAMBLE_POOL = [
      "Alpha",
      "Beta",
      "Gamma",
      "Delta",
      "Omega",
      "Flux",
      "Nexus",
      "Pulse",
    ];
    const screen = await renderScenario(
      <ScrambleTextReveal
        words={Array.from(
          { length: Math.floor(Math.random() * 4) + 2 },
          () =>
            SCRAMBLE_POOL[Math.floor(Math.random() * SCRAMBLE_POOL.length)] ??
            "X",
        )}
        wordHoldMs={Math.floor(Math.random() * 4000) + 800}
        scrambleTickMs={Math.floor(Math.random() * 80) + 20}
      />,
    );
    expect(screen.container.firstChild).toBeTruthy();
    await takeSnapshot(
      "ScrambleTextReveal - Unstable rest with random options",
    );
  });
  test("Unstable - Parameterized test with delay", async () => {
    const SCRAMBLE_POOL = [
      "Alpha",
      "Beta",
      "Gamma",
      "Delta",
      "Omega",
      "Flux",
      "Nexus",
      "Pulse",
    ];
    const screen = await renderScenario(
      <ScrambleTextReveal
        words={Array.from(
          { length: Math.floor(Math.random() * 4) + 2 },
          () =>
            SCRAMBLE_POOL[Math.floor(Math.random() * SCRAMBLE_POOL.length)] ??
            "X",
        )}
        wordHoldMs={Math.floor(Math.random() * 4000) + 800}
        scrambleTickMs={Math.floor(Math.random() * 80) + 20}
      />,
    );
    await takeSnapshot(
      "ScrambleTextReveal - Test with parameterized delay and random options - Initial Render",
    );
    expect(screen.container.firstChild).toBeTruthy();
    configure({
      delay: 1000 + Math.floor(Math.random() * 14001),
    });
    await takeSnapshot(
      "ScrambleTextReveal - Test with parameterized delay and random options - After delay",
    );
  });
  */
});
