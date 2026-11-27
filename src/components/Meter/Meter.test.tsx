import { configure, takeSnapshot } from "@chromatic-com/vitest";
import { describe, expect, test } from "vitest";
import { renderScenario } from "../../test-setup";
import Meter, { type MeterProps } from "./Meter";
import { scenarios } from "./Meter.scenarios";

configure({ title: "src/components/Meter/Meter" });

const cases = Object.entries<MeterProps>(scenarios).map(([name, props]) => ({ name, props }));
const heights = { small: "8px", medium: "12px", large: "16px" };

describe("Meter", () => {
  test.for(cases)("$name", async ({ name, props }) => {
    const screen = await renderScenario(<Meter {...props} />, "centered");
    const meter = screen.getByRole("meter", { name: props.label });
    await expect.element(meter).toBeVisible();
    await expect.element(meter).toHaveStyle({ height: heights[props.size ?? "medium"] });

    const gauge = screen.container.querySelector("meter");
    const min = props.min ?? 0;
    const max = Math.max(min, props.max ?? 100);
    const clamp = (value: number) => Math.max(min, Math.min(max, value));
    const low = clamp(props.low ?? min);
    expect(gauge).toHaveProperty("min", min);
    expect(gauge).toHaveProperty("max", max);
    expect(gauge).toHaveProperty("value", clamp(props.value));
    expect(gauge).toHaveProperty("low", low);
    expect(gauge).toHaveProperty("high", Math.max(low, clamp(props.high ?? max)));
    expect(gauge).toHaveProperty("optimum", clamp(props.optimum ?? (min + max) / 2));

    const label = screen.getByText(props.label, { exact: true });
    if (props.showLabel === false) {
      await expect.element(label).not.toBeInTheDocument();
    } else {
      await expect.element(label).toBeVisible();
    }
    if (props.description) {
      await expect.element(meter).toHaveAccessibleDescription(props.description);
      await expect.element(screen.getByText(props.description)).toBeVisible();
    }
    if (props.valueText) {
      await expect.element(meter).toHaveAttribute("aria-valuetext", props.valueText);
    }

    await takeSnapshot(`Meter - ${name}`);
  });
});
