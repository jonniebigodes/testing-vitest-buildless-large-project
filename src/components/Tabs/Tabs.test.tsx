import { configure, takeSnapshot } from "@chromatic-com/vitest";
import { describe, expect, test, vi } from "vitest";
import { userEvent } from "vitest/browser";
import { renderScenario } from "../../test-setup";
import Tabs, { type TabsProps } from "./Tabs";
import { scenarios } from "./scenarios";

configure({ title: "src/components/Tabs/Tabs" });

const cases = Object.entries<TabsProps>(scenarios).map(([name, props]) => ({
  name,
  props,
}));
const keyboardCases: Record<string, { key: string; index: number }> = {
  KeyboardNext: { key: "{ArrowRight}", index: 1 },
  KeyboardPrevious: { key: "{ArrowLeft}", index: 0 },
  KeyboardHome: { key: "{Home}", index: 0 },
  KeyboardEnd: { key: "{End}", index: 4 },
  KeyboardWrap: { key: "{ArrowRight}", index: 0 },
  KeyboardSkipDisabled: { key: "{ArrowRight}", index: 3 },
  KeyboardVertical: { key: "{ArrowDown}", index: 1 },
};

describe("Tabs", () => {
  test.for(cases)("$name", async ({ name, props }) => {
    const onValueChange = vi.fn();
    const screen = await renderScenario(
      <Tabs {...props} onValueChange={onValueChange} />,
      "centered",
    );
    const list = screen.getByRole("tablist", {
      name: props.label,
      exact: true,
    });
    const tab = (label: string) =>
      list.getByRole("tab", { name: label, exact: true });
    const panel = (label: string) =>
      screen.getByRole("tabpanel", { name: label, exact: true });
    const enabled = props.tabs.filter((item) => !item.disabled);
    const current =
      enabled.find((item) => item.id === (props.value ?? props.defaultValue)) ??
      enabled[0];

    await expect
      .element(list)
      .toHaveAttribute("aria-orientation", props.orientation ?? "horizontal");
    await expect.element(list.getByRole("tab")).toHaveLength(props.tabs.length);
    for (const item of props.tabs) {
      await expect
        .element(tab(item.label))
        .toHaveAttribute("aria-selected", String(item === current));
      if (item.disabled) await expect.element(tab(item.label)).toBeDisabled();
    }
    if (!current) {
      await expect.element(screen.getByText("No tabs available")).toBeVisible();
      await expect.element(screen.getByRole("tabpanel")).toHaveLength(0);
      await takeSnapshot(`Tabs - ${name}`);
      return;
    }

    await expect.element(tab(current.label)).toHaveAttribute("tabindex", "0");
    await expect.element(panel(current.label)).toBeVisible();
    await expect.element(screen.getByRole("tabpanel")).toHaveLength(1);
    if (typeof current.panel === "string")
      await expect
        .element(panel(current.label))
        .toHaveTextContent(current.panel);
    expect(tab(current.label).element().getAttribute("aria-controls")).toBe(
      panel(current.label).element().id,
    );
    await takeSnapshot(`Tabs - ${name}`);

    if (name === "CurrentNoChange" || enabled.length === 1) {
      await tab(current.label).click();
      expect(onValueChange).not.toHaveBeenCalled();
      return;
    }

    const steps = keyboardCases[name];
    let target = enabled[(enabled.indexOf(current) + 1) % enabled.length];
    if (steps) {
      target = props.tabs[steps.index];
      tab(current.label).element().focus();
      await userEvent.keyboard(steps.key);
      await expect.element(tab(target.label)).toHaveFocus();
    } else if (props.activationMode === "manual") {
      tab(current.label).element().focus();
      await userEvent.keyboard(
        props.orientation === "vertical" ? "{ArrowDown}" : "{ArrowRight}",
      );
      await expect.element(tab(target.label)).toHaveFocus();
      await expect
        .element(tab(current.label))
        .toHaveAttribute("aria-selected", "true");
      await expect.element(panel(current.label)).toBeVisible();
      expect(onValueChange).not.toHaveBeenCalled();
      await userEvent.keyboard(name === "ManualSpace" ? "[Space]" : "{Enter}");
    } else {
      await tab(target.label).click();
    }
    expect(onValueChange).toHaveBeenCalledExactlyOnceWith(target.id);
    const selection = props.value === undefined ? target : current;
    await expect
      .element(tab(selection.label))
      .toHaveAttribute("aria-selected", "true");
    await expect.element(panel(selection.label)).toBeVisible();
  });
});
