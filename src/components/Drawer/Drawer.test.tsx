import { configure, takeSnapshot } from "@chromatic-com/vitest";
import { describe, expect, test, vi } from "vitest";
import { userEvent } from "vitest/browser";
import { renderScenario } from "../../test-setup";
import Drawer, { type DrawerProps } from "./Drawer";
import { scenarios } from "./scenarios";

configure({ title: "src/components/Drawer/Drawer" });

const cases = Object.entries<DrawerProps>(scenarios).map(([name, props]) => ({
  name,
  props,
}));

describe("Drawer", () => {
  test.for(cases)("$name", async ({ name, props }) => {
    const onOpenChange = vi.fn();
    const screen = await renderScenario(
      <Drawer {...props} onOpenChange={onOpenChange} />,
      "centered",
    );
    const trigger = screen.getByRole("button", {
      name: props.triggerLabel,
      exact: true,
    });
    const dialog = screen.getByRole("dialog", {
      name: props.label,
      exact: true,
    });
    const close = dialog.getByRole("button", {
      name: props.closeLabel ?? "Close drawer",
      exact: true,
    });
    const initiallyOpen = props.open ?? props.defaultOpen ?? false;

    async function expectOpenDrawer() {
      await expect.element(dialog).toBeVisible();
      await expect
        .element(
          dialog.getByRole("heading", { name: props.label, exact: true }),
        )
        .toBeVisible();
      if (typeof props.children === "string") {
        await expect
          .element(dialog.getByText(props.children, { exact: true }))
          .toBeInTheDocument();
      }
      if (props.description)
        await expect
          .element(dialog)
          .toHaveAccessibleDescription(props.description);
      const bounds = dialog.element().getBoundingClientRect();
      if (props.placement === "left") expect(bounds.left).toBe(0);
      else if (props.placement === "bottom")
        expect(bounds.bottom).toBe(window.innerHeight);
      else expect(bounds.right).toBe(window.innerWidth);
    }

    if (initiallyOpen) await expectOpenDrawer();
    else {
      await expect.element(trigger).toHaveAttribute("aria-expanded", "false");
      await expect.element(dialog).not.toBeInTheDocument();
    }
    await takeSnapshot(`Drawer - ${name}`);

    if (!initiallyOpen) {
      if (props.disabled) {
        await expect.element(trigger).toBeDisabled();
        return;
      }
      await trigger.click();
      expect(onOpenChange).toHaveBeenCalledExactlyOnceWith(true);
      if (props.open === false) {
        await expect.element(dialog).not.toBeInTheDocument();
        return;
      }
      await expectOpenDrawer();
      await expect.element(close).toHaveFocus();
      onOpenChange.mockClear();
    }

    if (name.startsWith("BackdropDismiss") || props.closeOnBackdrop === false) {
      const bounds = dialog.element().getBoundingClientRect();
      dialog.element().dispatchEvent(
        new MouseEvent("click", {
          bubbles: true,
          clientX: props.placement === "left" ? bounds.right + 1 : 0,
          clientY: props.placement === "bottom" ? bounds.top - 1 : 0,
        }),
      );
      if (props.closeOnBackdrop === false) {
        expect(onOpenChange).not.toHaveBeenCalled();
        await expect.element(dialog).toBeVisible();
        await close.click();
      }
    } else if (name.startsWith("EscapeDismiss")) {
      await userEvent.keyboard("{Escape}");
    } else {
      await close.click();
    }

    expect(onOpenChange).toHaveBeenCalledExactlyOnceWith(false);
    if (props.open === true) {
      await expect.element(dialog).toBeVisible();
    } else {
      await expect.element(dialog).not.toBeInTheDocument();
      await expect.element(trigger).toHaveAttribute("aria-expanded", "false");
      if (!initiallyOpen) await expect.element(trigger).toHaveFocus();
    }
  });
});
