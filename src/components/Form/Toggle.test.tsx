import { configure, takeSnapshot } from "@chromatic-com/vitest";
import { describe, expect, test, vi } from "vitest";
import { userEvent } from "vitest/browser";
import { renderScenario } from "../../test-setup";
import Toggle, { type ToggleProps } from "./Toggle";
import { scenarios } from "./Toggle.scenarios";

configure({ title: "src/components/Form/Toggle" });

const cases = Object.entries<ToggleProps>(scenarios).map(([name, props]) => ({
  name,
  props,
}));

describe("Toggle", () => {
  test.for(cases)("$name", async ({ name, props }) => {
    const onPressedChange = vi.fn();
    const screen = await renderScenario(
      <Toggle {...props} onPressedChange={onPressedChange} />,
      "centered",
    );
    const button = screen.getByRole("button", {
      name: props.label,
      exact: true,
    });
    const initial = props.pressed ?? props.defaultPressed ?? false;
    await expect.element(button).toBeVisible();
    await expect.element(button).toHaveAttribute("type", "button");
    await expect
      .element(button)
      .toHaveAttribute("aria-pressed", String(initial));
    if (props.iconOnly && props.icon != null) {
      await expect.element(button).not.toHaveTextContent(props.label);
      await expect.element(button).toHaveAttribute("aria-label", props.label);
    } else {
      await expect.element(button).toHaveTextContent(props.label);
    }
    if (typeof props.icon === "string") {
      await expect
        .element(button.getByText(props.icon, { exact: true }))
        .toBeVisible();
    }

    await takeSnapshot(`Toggle - ${name}`);

    if (props.disabled) {
      await expect.element(button).toBeDisabled();
      screen.container.querySelector("button")?.click();
      expect(onPressedChange).not.toHaveBeenCalled();
      return;
    }

    if (name === "SpaceActivation" || name === "EnterActivation") {
      button.element().focus();
      await userEvent.keyboard(
        name === "SpaceActivation" ? "[Space]" : "{Enter}",
      );
    } else {
      await button.click();
    }

    expect(onPressedChange).toHaveBeenCalledExactlyOnceWith(!initial);
    const expected = props.pressed === undefined ? !initial : initial;
    await expect
      .element(button)
      .toHaveAttribute("aria-pressed", String(expected));
  });
});
