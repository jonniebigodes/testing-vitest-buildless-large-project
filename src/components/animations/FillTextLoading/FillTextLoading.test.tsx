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
});
