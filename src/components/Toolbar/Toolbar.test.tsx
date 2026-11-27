import { configure, takeSnapshot } from "@chromatic-com/vitest";
import { expect, test, vi } from "vitest";
import { userEvent } from "vitest/browser";
import { renderScenario } from "../../test-setup";
import { theme } from "../../tokens/theme";
import Toolbar, { type ToolbarProps } from "./Toolbar";
import { toolbarScenarios } from "./Toolbar.scenarios";

configure({ title: "src/components/Toolbar/Toolbar" });

const cases = Object.entries<ToolbarProps>(toolbarScenarios)
  .map(([name, props]) => ({ name, props }));

test.for(cases)("$name", async ({ name, props }) => {
  const onAction = vi.fn();
  const onPressedChange = vi.fn();
  const screen = await renderScenario(
    <Toolbar {...props} onAction={onAction} onPressedChange={onPressedChange} />,
    "centered",
  );
  const toolbar = screen.getByRole("toolbar", { name: props.label });
  const orientation = props.orientation ?? "horizontal";
  const enabled = props.items.filter((item) => item.kind !== "separator").filter((item) => !item.disabled);
  await expect.element(toolbar).toHaveAttribute("aria-orientation", orientation);
  await expect.element(toolbar).toHaveStyle({
    backgroundColor: props.inverted ? theme.color.slate800 : theme.color.white,
    flexDirection: orientation === "vertical" ? "column" : "row",
  });
  const separators = props.items.filter((item) => item.kind === "separator");
  expect(toolbar.getByRole("separator").elements()).toHaveLength(separators.length);
  for (const separator of toolbar.getByRole("separator").elements()) {
    expect(separator).toHaveAttribute("aria-orientation", orientation === "vertical" ? "horizontal" : "vertical");
  }
  for (const item of props.items) {
    if (item.kind === "separator") continue;
    const button = toolbar.getByRole("button", { name: item.label, exact: true });
    await expect.element(button).toHaveAttribute("tabindex", item === enabled[0] ? "0" : "-1");
    await expect.element(button).toHaveStyle({ minHeight: props.size === "compact" ? "24px" : "32px" });
    expect(button.element()).toHaveProperty("disabled", Boolean(item.disabled));
    expect(button.element().getAttribute("aria-pressed")).toBe(
      item.kind === "toggle" ? String(item.pressed ?? item.defaultPressed ?? false) : null,
    );
  }
  await takeSnapshot(`Toolbar - ${name}`);

  if (!enabled.length) return;
  const [first, next = first] = enabled;
  const last = enabled[enabled.length - 1];
  const firstButton = toolbar.getByRole("button", { name: first.label, exact: true });
  const nextButton = toolbar.getByRole("button", { name: next.label, exact: true });
  const lastButton = toolbar.getByRole("button", { name: last.label, exact: true });
  firstButton.element().focus();
  const forwardKey = orientation === "vertical" ? "ArrowDown" : props.dir === "rtl" ? "ArrowLeft" : "ArrowRight";
  await userEvent.keyboard(`{${forwardKey}}`);
  await expect.element(nextButton).toHaveFocus();
  await expect.element(nextButton).toHaveAttribute("tabindex", "0");
  await userEvent.keyboard("{End}");
  await expect.element(lastButton).toHaveFocus();
  await userEvent.keyboard(`{${forwardKey}}`);
  await expect.element(firstButton).toHaveFocus();
  await userEvent.keyboard("{End}{Home}");
  await expect.element(firstButton).toHaveFocus();
  await userEvent.keyboard("{Enter}");
  if (first.kind === "toggle") {
    const initial = first.pressed ?? first.defaultPressed ?? false;
    expect(onPressedChange).toHaveBeenCalledExactlyOnceWith(first.id, !initial);
    await expect.element(firstButton).toHaveAttribute("aria-pressed", String(first.pressed ?? !initial));
  } else {
    expect(onAction).toHaveBeenCalledExactlyOnceWith(first.id);
  }
});
