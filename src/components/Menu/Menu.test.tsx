import { configure, takeSnapshot } from "@chromatic-com/vitest";
import { describe, expect, test, vi } from "vitest";
import { userEvent } from "vitest/browser";
import { renderScenario } from "../../test-setup";
import Menu, { type MenuProps } from "./Menu";
import { scenarios } from "./scenarios";

configure({ title: "src/components/Menu/Menu" });

const cases = Object.entries<MenuProps>(scenarios).map(([name, props]) => ({
  name,
  props,
}));
const focusCases: Record<
  string,
  { origin: number; key: string; target: number }
> = {
  KeyboardNext: { origin: 0, key: "{ArrowDown}", target: 1 },
  KeyboardPrevious: { origin: 0, key: "{ArrowUp}", target: 2 },
  KeyboardHome: { origin: 1, key: "{Home}", target: 0 },
  KeyboardEnd: { origin: 1, key: "{End}", target: 7 },
  Typeahead: { origin: 1, key: "a", target: 2 },
  TypeaheadRepeatingPrefix: { origin: 0, key: "p", target: 1 },
};

describe("Menu", () => {
  test.for(cases)("$name", async ({ name, props }) => {
    const onOpenChange = vi.fn();
    const onSelect = vi.fn();
    const screen = await renderScenario(
      <Menu {...props} onOpenChange={onOpenChange} onSelect={onSelect} />,
      "centered",
    );
    const trigger = screen.getByRole("button", {
      name: props.label,
      exact: true,
    });
    const menu = screen.getByRole("menu", { name: props.label, exact: true });
    const itemLocator = (label: string) =>
      menu.getByRole("menuitem", { name: label, exact: true });
    const initiallyOpen = props.open ?? props.defaultOpen ?? false;

    async function expectVisibleMenu() {
      await expect.element(menu).toBeVisible();
      await expect
        .element(menu.getByRole("menuitem"))
        .toHaveLength(props.items.length);
      const separators = props.items
        .slice(1)
        .filter((item) => item.separatorBefore).length;
      await expect
        .element(menu.getByRole("separator"))
        .toHaveLength(separators);
      for (const item of props.items) {
        const button = itemLocator(item.label);
        await expect.element(button).toBeVisible();
        if (item.disabled)
          await expect.element(button).toHaveAttribute("aria-disabled", "true");
        if (item.description)
          await expect
            .element(button)
            .toHaveAccessibleDescription(item.description);
      }
    }

    await expect.element(trigger).toHaveAttribute("aria-haspopup", "menu");
    await expect
      .element(trigger)
      .toHaveAttribute("aria-expanded", String(initiallyOpen));
    if (initiallyOpen) await expectVisibleMenu();
    else await expect.element(menu).not.toBeInTheDocument();
    await takeSnapshot(`Menu - ${name}`);

    if (props.disabled) {
      await expect.element(trigger).toBeDisabled();
      return;
    }
    if (!initiallyOpen) {
      if (name === "KeyboardOpenDown" || name === "KeyboardOpenUp") {
        trigger.element().focus();
        await userEvent.keyboard(
          name === "KeyboardOpenUp" ? "{ArrowUp}" : "{ArrowDown}",
        );
      } else {
        await trigger.click();
      }
      expect(onOpenChange).toHaveBeenCalledExactlyOnceWith(true);
      if (props.open === false) {
        await expect.element(menu).not.toBeInTheDocument();
        return;
      }
      await expectVisibleMenu();
      if (props.items.length > 0) {
        const focused =
          name === "KeyboardOpenUp" ? props.items.at(-1)! : props.items[0];
        await expect.element(itemLocator(focused.label)).toHaveFocus();
      }
      onOpenChange.mockClear();
    }

    const focusCase = focusCases[name];
    if (focusCase) {
      itemLocator(props.items[focusCase.origin].label).element().focus();
      await userEvent.keyboard(focusCase.key);
      await expect
        .element(itemLocator(props.items[focusCase.target].label))
        .toHaveFocus();
      expect(onSelect).not.toHaveBeenCalled();
      expect(onOpenChange).not.toHaveBeenCalled();
      return;
    }

    if (name === "OutsideDismiss") {
      document.body.dispatchEvent(
        new PointerEvent("pointerdown", { bubbles: true }),
      );
    } else if (name === "EscapeDismiss" || name === "EscapeFromTrigger") {
      (name === "EscapeFromTrigger"
        ? trigger
        : itemLocator(props.items[0].label)
      )
        .element()
        .focus();
      await userEvent.keyboard("{Escape}");
      await expect.element(trigger).toHaveFocus();
    } else {
      const disabled = props.items.find((item) => item.disabled);
      if (disabled) {
        itemLocator(disabled.label)
          .element()
          .dispatchEvent(new MouseEvent("click", { bubbles: true }));
        expect(onSelect).not.toHaveBeenCalled();
        await expect.element(menu).toBeVisible();
      }
      const target = props.items.find((item) => !item.disabled);
      if (!target) {
        if (props.items.length === 0)
          await expect
            .element(menu.getByText("No actions available"))
            .toBeVisible();
        await trigger.click();
      } else {
        const option = itemLocator(target.label);
        if (name === "KeyboardSelection") {
          option.element().focus();
          await userEvent.keyboard("{Enter}");
        } else {
          await option.click();
        }
        expect(onSelect).toHaveBeenCalledExactlyOnceWith(target);
        await expect.element(trigger).toHaveFocus();
      }
    }

    expect(onOpenChange).toHaveBeenCalledExactlyOnceWith(false);
    if (props.open === true) await expect.element(menu).toBeVisible();
    else await expect.element(menu).not.toBeInTheDocument();
  });
});
