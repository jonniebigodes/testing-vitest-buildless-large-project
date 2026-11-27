import { configure, takeSnapshot } from "@chromatic-com/vitest";
import { describe, expect, test, vi } from "vitest";
import { userEvent } from "vitest/browser";
import { renderScenario } from "../../test-setup";
import TreeView, { type TreeNode, type TreeViewProps } from "./TreeView";
import { scenarios } from "./scenarios";

configure({ title: "src/components/TreeView/TreeView" });

const cases = Object.entries<TreeViewProps>(scenarios).map(([name, props]) => ({
  name,
  props,
}));
const focusCases: Record<string, { from: string; key: string; to: string }> = {
  KeyboardDown: {
    from: "Project plan",
    key: "{ArrowDown}",
    to: "Meeting notes",
  },
  KeyboardUp: { from: "Project scope", key: "{ArrowUp}", to: "Meeting notes" },
  KeyboardHome: { from: "Review summary", key: "{Home}", to: "Project plan" },
  KeyboardEnd: { from: "Project plan", key: "{End}", to: "Review summary" },
  KeyboardEnterChild: { from: "Source", key: "{ArrowRight}", to: "App.tsx" },
  KeyboardReturnToParent: { from: "App.tsx", key: "{ArrowLeft}", to: "Source" },
};

function flattenVisible(
  nodes: readonly TreeNode[],
  expanded: Set<string>,
): TreeNode[] {
  return nodes.flatMap((node) => [
    node,
    ...(node.children && expanded.has(node.id)
      ? flattenVisible(node.children, expanded)
      : []),
  ]);
}

describe("TreeView", () => {
  test.for(cases)("$name", async ({ name, props }) => {
    const onSelect = vi.fn();
    const onExpandedChange = vi.fn();
    const screen = await renderScenario(
      <TreeView
        {...props}
        onSelect={onSelect}
        onExpandedChange={onExpandedChange}
      />,
      "centered",
    );
    const tree = screen.getByRole("tree", { name: props.label, exact: true });
    const getItem = (label: string) =>
      tree.getByRole("treeitem", { name: label, exact: true });
    const expanded = new Set(props.expandedIds ?? props.defaultExpandedIds);
    const selection =
      props.selectedId === undefined
        ? props.defaultSelectedId
        : props.selectedId;
    const visible = flattenVisible(props.nodes, expanded);

    if (visible.length === 0) {
      await expect
        .element(screen.getByText("No items available"))
        .toBeVisible();
      await expect.element(tree).not.toBeInTheDocument();
      await takeSnapshot(`TreeView - ${name}`);
      return;
    }
    await expect.element(tree).toBeVisible();
    await expect
      .element(tree.getByRole("treeitem"))
      .toHaveLength(visible.length);
    for (const node of visible) {
      const item = getItem(node.label);
      await expect
        .element(item)
        .toHaveAttribute("aria-selected", String(node.id === selection));
      if (node.children?.length)
        await expect
          .element(item)
          .toHaveAttribute("aria-expanded", String(expanded.has(node.id)));
      if (node.disabled)
        await expect.element(item).toHaveAttribute("aria-disabled", "true");
    }
    if (props.showIcons === false) {
      expect(
        tree.element().querySelectorAll("span[aria-hidden=true]"),
      ).toHaveLength(0);
    }
    await takeSnapshot(`TreeView - ${name}`);

    const focus = focusCases[name];
    if (focus) {
      getItem(focus.from).element().focus();
      await userEvent.keyboard(focus.key);
      const next = getItem(focus.to);
      await expect.element(next).toHaveFocus();
      await expect.element(next).toHaveAttribute("tabindex", "0");
      expect(onSelect).not.toHaveBeenCalled();
      await userEvent.keyboard("{Enter}");
      const target = visible.find((node) => node.label === focus.to)!;
      expect(onSelect).toHaveBeenCalledExactlyOnceWith(target.id);
      await expect.element(next).toHaveAttribute("aria-selected", "true");
      return;
    }
    if (name === "KeyboardExpand" || name === "KeyboardCollapse") {
      const branch = getItem("Source");
      branch.element().focus();
      const opening = name === "KeyboardExpand";
      await userEvent.keyboard(opening ? "{ArrowRight}" : "{ArrowLeft}");
      expect(onExpandedChange).toHaveBeenCalledExactlyOnceWith(
        opening ? ["src"] : [],
      );
      await expect
        .element(branch)
        .toHaveAttribute("aria-expanded", String(opening));
      await expect
        .element(tree.getByRole("treeitem"))
        .toHaveLength(opening ? 5 : 3);
      expect(onSelect).not.toHaveBeenCalled();
      return;
    }

    const disabled = visible.find((node) => node.disabled);
    if (disabled) {
      getItem(disabled.label)
        .getByText(disabled.label, { exact: true })
        .element()
        .dispatchEvent(new MouseEvent("click", { bubbles: true }));
      expect(onSelect).not.toHaveBeenCalled();
      expect(onExpandedChange).not.toHaveBeenCalled();
    }
    const target = visible.find(
      (node) => !node.disabled && node.id !== selection,
    );
    if (!target) return;
    const targetItem = getItem(target.label);
    await targetItem.getByText(target.label, { exact: true }).click();
    expect(onSelect).toHaveBeenCalledExactlyOnceWith(target.id);
    await expect
      .element(targetItem)
      .toHaveAttribute("aria-selected", String(props.selectedId === undefined));
    if (target.children?.length) {
      const hasExpanded = expanded.has(target.id);
      const next = hasExpanded
        ? [...expanded].filter((id) => id !== target.id)
        : [...expanded, target.id];
      expect(onExpandedChange).toHaveBeenCalledExactlyOnceWith(next);
      await expect
        .element(targetItem)
        .toHaveAttribute(
          "aria-expanded",
          String(props.expandedIds === undefined ? !hasExpanded : hasExpanded),
        );
    }
  });
});
