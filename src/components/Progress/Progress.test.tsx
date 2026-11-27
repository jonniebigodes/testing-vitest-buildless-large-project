import { configure, takeSnapshot } from "@chromatic-com/vitest";
import { describe, expect, test } from "vitest";
import { renderScenario } from "../../test-setup";
import { theme } from "../../tokens/theme";
import Progress, { type ProgressProps } from "./Progress";
import { scenarios } from "./Progress.scenarios";

configure({ title: "src/components/Progress/Progress" });

const cases = Object.entries<ProgressProps>(scenarios).map(([name, props]) => ({ name, props }));
const heights = { small: "8px", medium: "12px", large: "16px" };
const accents = {
  neutral: theme.color.blue600,
  success: theme.color.green600,
  warning: theme.color.yellow500,
  danger: theme.color.orange600,
};

describe("Progress", () => {
  test.for(cases)("$name", async ({ name, props }) => {
    const screen = await renderScenario(<Progress {...props} />, "centered");
    const bar = screen.getByRole("progressbar", { name: props.label });
    await expect.element(bar).toBeVisible();
    await expect.element(bar).toHaveStyle({
      height: heights[props.size ?? "medium"],
      accentColor: accents[props.tone ?? "neutral"],
    });

    const progress = screen.container.querySelector("progress");
    const max = props.max !== undefined && props.max <= 0 ? 1 : (props.max ?? 100);
    expect(progress).toHaveProperty("max", max);
    if (props.value === undefined) {
      await expect.element(bar).not.toHaveAttribute("value");
      expect(progress).toHaveProperty("position", -1);
    } else {
      const value = Math.max(0, Math.min(max, props.value));
      await expect.element(bar).toHaveAttribute("value", String(props.value));
      expect(progress).toHaveProperty("value", value);
      expect(progress).toHaveProperty("position", value / max);
    }

    const label = screen.getByText(props.label, { exact: true });
    if (props.showLabel === false) {
      await expect.element(label).not.toBeInTheDocument();
    } else {
      await expect.element(label).toBeVisible();
    }
    if (props.description) {
      await expect.element(bar).toHaveAccessibleDescription(props.description);
      await expect.element(screen.getByText(props.description)).toBeVisible();
    }
    if (props.valueText) {
      await expect.element(bar).toHaveAttribute("aria-valuetext", props.valueText);
    }

    await takeSnapshot(`Progress - ${name}`);
  });
});
