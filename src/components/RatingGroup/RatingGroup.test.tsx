import { configure, takeSnapshot } from "@chromatic-com/vitest";
import { describe, expect, test, vi } from "vitest";
import { userEvent } from "vitest/browser";
import { renderScenario } from "../../test-setup";
import RatingGroup, { type RatingGroupProps } from "./RatingGroup";
import { scenarios } from "./scenarios";

configure({ title: "src/components/RatingGroup/RatingGroup" });

const cases = Object.entries<RatingGroupProps>(scenarios).map(
  ([name, props]) => ({
    name,
    props,
  }),
);
const countOverrides: Record<string, number> = {
  RoundedOptionCount: 4,
  ZeroCountFallback: 1,
};
const valueOverrides: Record<string, number> = {
  AboveMaximum: 3,
  BelowMinimum: 0,
  RoundedRating: 3,
};
const filledIcons = { star: "★", heart: "♥", circle: "●" };

describe("RatingGroup", () => {
  test.for(cases)("$name", async ({ name, props }) => {
    const onValueChange = vi.fn();
    const screen = await renderScenario(
      <RatingGroup {...props} onValueChange={onValueChange} />,
      "centered",
    );
    const group = screen.getByRole("group", { name: props.label, exact: true });
    const count = countOverrides[name] ?? props.count ?? 5;
    const initial =
      valueOverrides[name] ?? props.value ?? props.defaultValue ?? 0;
    const options = group.getByRole("radio");
    const checked = group.getByRole("radio", { checked: true });

    await expect.element(group).toBeVisible();
    await expect.element(options).toHaveLength(count);
    await expect.element(checked).toHaveLength(initial === 0 ? 0 : 1);
    if (initial > 0) {
      await expect.element(checked).toHaveAttribute("value", String(initial));
    }
    await expect
      .element(
        group.getByText(filledIcons[props.shape ?? "star"], { exact: true }),
      )
      .toHaveLength(initial);
    if (props.showValue) {
      await expect
        .element(group.getByText(`${initial} / ${count}`, { exact: true }))
        .toBeVisible();
    }
    if (props.required) await expect.element(options.first()).toBeRequired();
    if (props.name)
      await expect.element(options.first()).toHaveAttribute("name", props.name);

    await takeSnapshot(`RatingGroup - ${name}`);

    if (props.disabled) {
      await expect.element(options.first()).toBeDisabled();
      screen.container.querySelector("input")?.click();
      expect(onValueChange).not.toHaveBeenCalled();
      return;
    }
    if (initial === 1 && count === 1) return;

    const next = initial === count ? 1 : initial + 1;
    const target = group.getByRole("radio", {
      name: `${next} of ${count}`,
      exact: true,
    });
    if (name === "KeyboardSelection" || name === "KeyboardWrap") {
      checked.element().focus();
      await userEvent.keyboard("{ArrowRight}");
    } else {
      await target.click();
    }
    expect(onValueChange).toHaveBeenCalledExactlyOnceWith(next);

    if (props.value === undefined) {
      await expect.element(target).toBeChecked();
      if (props.showValue) {
        await expect
          .element(group.getByText(`${next} / ${count}`, { exact: true }))
          .toBeVisible();
      }
    } else {
      await expect.element(target).not.toBeChecked();
    }
  });
});
