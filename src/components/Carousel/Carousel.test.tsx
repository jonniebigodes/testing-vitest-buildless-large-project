import { configure, takeSnapshot } from "@chromatic-com/vitest";
import { describe, expect, test, vi } from "vitest";
import { userEvent } from "vitest/browser";
import { renderScenario } from "../../test-setup";
import Carousel, { type CarouselProps } from "./Carousel";
import { scenarios } from "./scenarios";

configure({ title: "src/components/Carousel/Carousel" });

const cases = Object.entries<CarouselProps>(scenarios).map(([name, props]) => ({
  name,
  props,
}));
const initialOverrides: Record<string, number> = {
  BelowRange: 0,
  AboveRange: 2,
  FractionalIndex: 1,
};
const keyboardCases: Record<string, { key: string; index: number }> = {
  KeyboardNext: { key: "{ArrowRight}", index: 1 },
  KeyboardPrevious: { key: "{ArrowLeft}", index: 0 },
  KeyboardHome: { key: "{Home}", index: 0 },
  KeyboardEnd: { key: "{End}", index: 4 },
  KeyboardLoop: { key: "{ArrowRight}", index: 0 },
};

describe("Carousel", () => {
  test.for(cases)("$name", async ({ name, props }) => {
    const onSlideChange = vi.fn();
    const screen = await renderScenario(
      <Carousel {...props} onSlideChange={onSlideChange} />,
      "centered",
    );
    const carousel = screen.getByRole("region", {
      name: props.label,
      exact: true,
    });
    await expect
      .element(carousel)
      .toHaveAttribute("aria-roledescription", "carousel");
    const count = props.slides.length;
    const current =
      initialOverrides[name] ?? props.activeIndex ?? props.defaultIndex ?? 0;
    const slide = props.slides[current];
    if (!slide) {
      await expect
        .element(carousel.getByText("No slides available"))
        .toBeVisible();
      await expect.element(carousel.getByRole("button")).toHaveLength(0);
      await takeSnapshot(`Carousel - ${name}`);
      return;
    }

    const currentPanel = carousel.getByRole("group", {
      name: `${current + 1} of ${count}`,
      exact: true,
    });
    await expect
      .element(
        currentPanel.getByRole("heading", { name: slide.title, exact: true }),
      )
      .toBeVisible();
    if (slide.description) {
      await expect
        .element(currentPanel.getByText(slide.description, { exact: true }))
        .toBeVisible();
    }
    const previous = carousel.getByRole("button", {
      name: "Previous slide",
      exact: true,
    });
    const next = carousel.getByRole("button", {
      name: "Next slide",
      exact: true,
    });
    const canGoBack = count > 1 && (props.loop || current > 0);
    const canGoForward = count > 1 && (props.loop || current < count - 1);
    await expect.element(previous).toHaveProperty("disabled", !canGoBack);
    await expect.element(next).toHaveProperty("disabled", !canGoForward);
    const indicators = carousel.getByRole("group", {
      name: "Choose slide",
      exact: true,
    });
    const selectedIndicator = indicators.getByRole("button", {
      name: `Go to slide ${current + 1}`,
      exact: true,
    });
    if (props.showIndicators !== false && count > 1) {
      await expect.element(indicators.getByRole("button")).toHaveLength(count);
      await expect
        .element(selectedIndicator)
        .toHaveAttribute("aria-current", "true");
    } else {
      await expect.element(indicators).not.toBeInTheDocument();
    }
    await takeSnapshot(`Carousel - ${name}`);

    if (count === 1) return;
    if (name === "IndicatorStaysSelected") {
      await selectedIndicator.click();
      expect(onSlideChange).not.toHaveBeenCalled();
      return;
    }

    let changedIndex: number;
    const keyboard = keyboardCases[name];
    if (keyboard) {
      (canGoForward ? next : previous).element().focus();
      await userEvent.keyboard(keyboard.key);
      changedIndex = keyboard.index;
    } else if (name === "IndicatorJump") {
      await indicators
        .getByRole("button", { name: "Go to slide 5", exact: true })
        .click();
      changedIndex = 4;
    } else if (canGoForward) {
      await next.click();
      changedIndex = current === count - 1 ? 0 : current + 1;
    } else {
      await previous.click();
      changedIndex = current - 1;
    }
    expect(onSlideChange).toHaveBeenCalledExactlyOnceWith(changedIndex);
    const expected = props.activeIndex === undefined ? changedIndex : current;
    await expect
      .element(
        carousel
          .getByRole("group", {
            name: `${expected + 1} of ${count}`,
            exact: true,
          })
          .getByRole("heading", {
            name: props.slides[expected].title,
            exact: true,
          }),
      )
      .toBeVisible();
  });
});
