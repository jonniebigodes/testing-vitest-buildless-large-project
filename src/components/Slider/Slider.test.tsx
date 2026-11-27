import { configure, takeSnapshot } from "@chromatic-com/vitest";
import { describe, expect, test, vi } from "vitest";
import { userEvent } from "vitest/browser";
import { renderScenario } from "../../test-setup";
import Slider, { type SliderProps } from "./Slider";
import { scenarios } from "./scenarios";

configure({ title: "src/components/Slider/Slider" });

const cases = Object.entries<SliderProps>(scenarios).map(([name, props]) => ({
  name,
  props,
}));
const normalizedValues: Record<string, number> = {
  ReversedBounds: 8,
  ClampedMinimum: 10,
  ClampedMaximum: 90,
  SnappedDefault: 15,
  PartialStepAtMaximum: 9,
};

describe("Slider", () => {
  test.for(cases)("$name", async ({ name, props }) => {
    const onValueChange = vi.fn();
    const screen = await renderScenario(
      <Slider {...props} onValueChange={onValueChange} />,
      "centered",
    );
    const slider = screen.getByRole("slider", {
      name: props.label,
      exact: true,
    });
    const min = props.min ?? 0;
    const max = name === "ReversedBounds" ? min : (props.max ?? 100);
    const step = name === "InvalidStepFallback" ? 1 : (props.step ?? 1);
    const initial =
      normalizedValues[name] ??
      props.value ??
      props.defaultValue ??
      (min + max) / 2;
    const unit = props.unit ?? "";

    await expect.element(slider).toBeVisible();
    await expect.element(slider).toHaveValue(String(initial));
    await expect.element(slider).toHaveAttribute("min", String(min));
    await expect.element(slider).toHaveAttribute("max", String(max));
    await expect.element(slider).toHaveAttribute("step", String(step));
    await expect
      .element(slider)
      .toHaveAttribute("aria-orientation", props.orientation ?? "horizontal");
    if (props.name)
      await expect.element(slider).toHaveAttribute("name", props.name);
    if (unit)
      await expect
        .element(slider)
        .toHaveAttribute("aria-valuetext", `${initial}${unit}`);
    if (props.showValue) {
      await expect
        .element(screen.getByText(`${initial}${unit}`, { exact: true }).first())
        .toBeVisible();
    }
    if (props.showBounds) {
      await expect
        .element(screen.getByText(`${min}${unit}`, { exact: true }).first())
        .toBeVisible();
      await expect
        .element(screen.getByText(`${max}${unit}`, { exact: true }).first())
        .toBeVisible();
    }

    await takeSnapshot(`Slider - ${name}`);

    if (props.disabled) {
      await expect.element(slider).toBeDisabled();
      return;
    }

    slider.element().focus();
    await expect.element(slider).toHaveFocus();
    if (min === max) {
      await userEvent.keyboard("{End}");
      await expect.element(slider).toHaveValue(String(min));
      expect(onValueChange).not.toHaveBeenCalled();
      return;
    }

    let next: number;
    if (props.orientation === "vertical") {
      const atMin = initial === min;
      await userEvent.keyboard(atMin ? "{End}" : "{Home}");
      next = atMin ? max : min;
    } else {
      const increment = initial + step <= max + 1e-10;
      await userEvent.keyboard(increment ? "{ArrowRight}" : "{ArrowLeft}");
      next = Number((initial + (increment ? step : -step)).toFixed(10));
    }

    expect(onValueChange).toHaveBeenCalledExactlyOnceWith(next);
    const expected = props.value === undefined ? next : initial;
    await expect.element(slider).toHaveValue(String(expected));
    if (unit)
      await expect
        .element(slider)
        .toHaveAttribute("aria-valuetext", `${expected}${unit}`);
  });
});
