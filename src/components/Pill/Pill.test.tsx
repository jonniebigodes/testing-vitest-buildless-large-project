import { configure, takeSnapshot } from "@chromatic-com/vitest";
import { describe, expect, test, vi } from "vitest";
import { renderScenario } from "../../test-setup";
import { theme } from "../../tokens/theme";
import Pill, { type PillProps } from "./Pill";
import { scenarios } from "./Pill.scenarios";

configure({ title: "src/components/Pill/Pill" });

const cases = Object.entries<PillProps>(scenarios).map(([name, props]) => ({ name, props }));
const heights = { small: "24px", medium: "32px", large: "40px" };
const colors = {
  neutral: [theme.color.slate100, theme.color.slate800],
  info: [theme.color.blue100, theme.color.blue600],
  success: [theme.color.green100, theme.color.green500],
  warning: [theme.color.yellow100, theme.color.yellow500],
  danger: [theme.color.orange100, theme.color.orange500],
  accent: [theme.color.purple100, theme.color.purple600],
};

describe("Pill", () => {
  test.for(cases)("$name", async ({ name, props }) => {
    const onDismiss = vi.fn();
    const screen = await renderScenario(
      <Pill {...props} onDismiss={props.onDismiss ? onDismiss : undefined} />,
      "centered",
    );
    const label = screen.getByText(props.label, { exact: true });
    await expect.element(label).toBeVisible();

    const pill = label.element().parentElement;
    const [soft, solid] = colors[props.tone ?? "neutral"];
    const variantStyles = {
      soft: { backgroundColor: soft, borderColor: "transparent" },
      solid: { backgroundColor: solid, borderColor: "transparent" },
      outline: { backgroundColor: "transparent", borderColor: solid },
    }[props.variant ?? "soft"];
    await expect.element(pill).toHaveStyle({
      minHeight: heights[props.size ?? "medium"],
      ...variantStyles,
    });
    const statusDot = pill?.querySelector<HTMLSpanElement>(':scope > span[aria-hidden="true"]') ?? null;
    if (props.dot) {
      await expect.element(statusDot).toHaveStyle({ width: "8px", height: "8px" });
    } else {
      expect(statusDot).toBeNull();
    }

    const dismiss = screen.getByRole("button", {
      name: props.dismissLabel ?? `Remove ${props.label}`,
    });
    if (!props.onDismiss) {
      await expect.element(screen.getByRole("button")).not.toBeInTheDocument();
    } else if (props.disabled) {
      await expect.element(dismiss).toBeDisabled();
    } else {
      await expect.element(dismiss).toBeEnabled();
    }
    await takeSnapshot(`Pill - ${name}`);

    if (props.onDismiss && !props.disabled) {
      await dismiss.click();
      expect(onDismiss).toHaveBeenCalledOnce();
    } else {
      expect(onDismiss).not.toHaveBeenCalled();
    }
  });
});
