import { configure, takeSnapshot } from "@chromatic-com/vitest";
import { expect, test, vi } from "vitest";
import { userEvent } from "vitest/browser";
import { renderScenario } from "../../test-setup";
import Tooltip from "./Tooltip";
import { tooltipDescriptionId, tooltipScenarios, type TooltipScenario } from "./Tooltip.scenarios";

configure({ title: "src/components/Tooltip/Tooltip" });

const cases = Object.entries<TooltipScenario>(tooltipScenarios)
  .map(([name, scenario]) => ({ name, scenario }));

test.for(cases)("$name", async ({ name, scenario }) => {
  const { props, triggerName, description, additionalDescription, interaction } = scenario;
  const onOpenChange = vi.fn();
  const screen = await renderScenario(
    <>
      {additionalDescription && <span id={tooltipDescriptionId} hidden>{additionalDescription}</span>}
      <Tooltip {...props} onOpenChange={onOpenChange} />
    </>,
    "centered",
  );
  const trigger = screen.getByRole(name === "LinkTrigger" ? "link" : "button", {
    name: triggerName,
    exact: true,
  });
  const tooltip = screen.getByRole("tooltip", { includeHidden: true });
  await expect.element(tooltip).toHaveTextContent(description);
  await expect.element(trigger).toHaveAccessibleDescription(
    props.disabled ? "" : [additionalDescription, description].filter(Boolean).join(" "),
  );
  const originallyOpen = Boolean(!props.disabled && (props.open ?? props.defaultOpen));
  if (originallyOpen) {
    await expect.element(tooltip).toBeVisible();
  } else {
    await expect.element(tooltip).not.toBeVisible();
  }

  if (interaction === "focus" || interaction === "blur") {
    trigger.element().focus();
    await expect.element(trigger).toHaveFocus();
  }
  if (interaction === "hover" || interaction === "pointerLeave" || interaction === "controlledClosed") {
    await trigger.hover();
  }
  if (interaction === "dismiss") {
    await trigger.hover();
  }
  if (interaction === "dismiss" || interaction === "controlled") {
    await userEvent.keyboard("{Escape}");
    expect(onOpenChange).toHaveBeenCalledExactlyOnceWith(false);
  }
  if (interaction === "disabled") {
    trigger.element().focus();
    await trigger.hover();
    expect(onOpenChange).not.toHaveBeenCalled();
  }
  if (interaction === "controlledClosed") {
    expect(onOpenChange).toHaveBeenCalledExactlyOnceWith(true);
  }
  if (interaction === "blur" || interaction === "pointerLeave") {
    await expect.element(tooltip).toBeVisible();
    if (interaction === "blur") trigger.element().blur();
    else await trigger.unhover({ position: { x: 1, y: 1 } });
    expect(onOpenChange.mock.calls).toEqual([[true], [false]]);
  }

  const visible = ["initial", "focus", "hover", "controlled"].includes(interaction);
  if (visible) {
    await expect.element(tooltip).toBeVisible();
    const anchor = trigger.element().getBoundingClientRect();
    const panel = tooltip.element().getBoundingClientRect();
    switch (props.placement ?? "top") {
      case "top": expect(panel.bottom).toBeLessThanOrEqual(anchor.top + 1); break;
      case "right": expect(panel.left).toBeGreaterThanOrEqual(anchor.right - 1); break;
      case "bottom": expect(panel.top).toBeGreaterThanOrEqual(anchor.bottom - 1); break;
      case "left": expect(panel.right).toBeLessThanOrEqual(anchor.left + 1); break;
    }
  } else {
    await expect.element(tooltip).not.toBeVisible();
  }
  await takeSnapshot(`Tooltip - ${name}`);
  await trigger.unhover({ position: { x: 1, y: 1 } });
});
