import { configure, takeSnapshot } from "@chromatic-com/vitest";
import { describe, expect, test } from "vitest";
import { renderScenario } from "../../../test-setup";
import { FillTextLoading } from "./FillTextLoading";

configure({ title: "PolarizedFillTextLoading" });

describe("FillTextLoading", () => {
  test("Default", async () => {
    const screen = await renderScenario(<FillTextLoading />);
    await expect
      .element(screen.getByText("Loading", { exact: true }).first())
      .toBeVisible();
    await takeSnapshot("FillTextLoading - Default props");
  });

  test("LongLabel", async () => {
    const screen = await renderScenario(
      <FillTextLoading label="Synchronizing" cycleMs={3000} />,
    );
    await expect
      .element(screen.getByText("Synchronizing", { exact: true }).first())
      .toBeVisible();
    await takeSnapshot("FillTextLoading - LongLabel props");
  });

  /*
  test("Unstable - renders with random label and cycleMs", async () => {
    const UNSTABLE_LABELS = [
      "Loading",
      "Synchronizing",
      "Rendering",
      "Processing",
      "Stand by",
    ];
    const label =
      UNSTABLE_LABELS[Math.floor(Math.random() * UNSTABLE_LABELS.length)] ??
      "Loading";
    const screen = await renderScenario(
      <FillTextLoading
        label={label}
        cycleMs={Math.floor(Math.random() * 5000) + 600}
      />,
    );
    expect(screen.container.firstChild).toBeTruthy();
    await expect.element(screen.getByText(label).first()).toBeVisible();
    await takeSnapshot("FillTextLoading - Unstable rest with random options");
  });
  test("Unstable - Parameterized test with delay", async () => {
    const UNSTABLE_LABELS = [
      "Loading",
      "Synchronizing",
      "Rendering",
      "Processing",
      "Stand by",
    ];
    const label =
      UNSTABLE_LABELS[Math.floor(Math.random() * UNSTABLE_LABELS.length)] ??
      "Loading";
    const screen = await renderScenario(
      <FillTextLoading
        label={label}
        cycleMs={Math.floor(Math.random() * 5000) + 600}
      />,
    );
    await takeSnapshot(
      "FillTextLoading - Test with parameterized delay and random options - Initial Render",
    );
    expect(screen.container.firstChild).toBeTruthy();
    configure({
      delay: 1000 + Math.floor(Math.random() * 14001),
    });
    await expect.element(screen.getByText(label).first()).toBeVisible();
    await takeSnapshot(
      "FillTextLoading - Test with parameterized delay and random options - After delay",
    );
  });
  */
});
