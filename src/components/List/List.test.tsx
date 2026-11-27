import { configure, takeSnapshot } from "@chromatic-com/vitest";
import { describe, expect, test } from "vitest";
import { renderScenario } from "../../test-setup";
import List, { type ListProps } from "./List";
import { scenarios } from "./List.scenarios";

configure({ title: "src/components/List/List" });

const cases = Object.entries<ListProps>(scenarios).map(([name, props]) => ({ name, props }));
const rowPaddings = { compact: "4px", normal: "8px", relaxed: "12px" };

describe("List", () => {
  test.for(cases)("$name", async ({ name, props }) => {
    const screen = await renderScenario(<List {...props} />, "centered");
    const list = screen.getByRole("list", { name: props.label });
    const ordered = props.type === "ordered";
    const marker = props.type === "plain" ? "none" : (props.marker ?? (ordered ? "decimal" : "disc"));
    await expect.element(list).toHaveStyle({ listStyleType: marker });
    expect(list.element().tagName).toBe(ordered ? "OL" : "UL");
    if (ordered && props.start !== undefined) {
      await expect.element(list).toHaveAttribute("start", String(props.start));
    }
    if (ordered && props.reversed) {
      await expect.element(list).toHaveAttribute("reversed");
    }

    const rows = list.getByRole("listitem");
    expect(rows.elements()).toHaveLength(props.items.length);
    for (const [index, { label, description, href }] of props.items.entries()) {
      const row = rows.nth(index);
      const rowStyle = getComputedStyle(row.element());
      const hasDivider = props.dividers && index < props.items.length - 1;
      expect(rowStyle.paddingBlockStart).toBe(rowPaddings[props.density ?? "normal"]);
      expect(rowStyle.borderBlockEndWidth).toBe(hasDivider ? "1px" : "0px");
      expect(rowStyle.borderBlockEndStyle).toBe(hasDivider ? "solid" : "none");
      await expect.element(row.getByText(label, { exact: true })).toBeVisible();
      if (description) {
        await expect.element(row.getByText(description)).toBeVisible();
      }
      if (href) {
        await expect.element(row.getByRole("link", { name: label })).toHaveAttribute("href", href);
      } else {
        await expect.element(row.getByRole("link")).not.toBeInTheDocument();
      }
    }

    await takeSnapshot(`List - ${name}`);
  });
});
