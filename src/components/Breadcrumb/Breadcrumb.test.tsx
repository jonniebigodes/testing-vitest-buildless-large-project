import { configure, takeSnapshot } from "@chromatic-com/vitest";
import { describe, expect, test } from "vitest";
import { renderScenario } from "../../test-setup";
import Breadcrumb, { type BreadcrumbProps } from "./Breadcrumb";
import { scenarios } from "./Breadcrumb.scenarios";

configure({ title: "src/components/Breadcrumb/Breadcrumb" });

const cases = Object.entries<BreadcrumbProps>(scenarios).map(([name, props]) => ({ name, props }));
const fontSizes = { small: "12px", medium: "14px", large: "16px" };

describe("Breadcrumb", () => {
  test.for(cases)("$name", async ({ name, props }) => {
    const screen = await renderScenario(<Breadcrumb {...props} />, "centered");
    const nav = screen.getByRole("navigation", { name: props.label ?? "Breadcrumb" });
    const list = nav.getByRole("list");
    const crumbs = list.getByRole("listitem");
    await expect.element(nav).toBeVisible();
    await expect.element(list).toHaveStyle({
      fontSize: fontSizes[props.size ?? "medium"],
      flexWrap: props.wrap === false ? "nowrap" : "wrap",
    });
    expect(crumbs.elements()).toHaveLength(props.items.length);
    if (props.dir) {
      await expect.element(nav).toHaveAttribute("dir", props.dir);
    }

    for (const [index, { label, href }] of props.items.entries()) {
      const crumb = crumbs.nth(index);
      const target = crumb.getByText(label, { exact: true });
      await expect.element(target).toBeVisible();
      if (href) {
        await expect.element(crumb.getByRole("link", { name: label })).toHaveAttribute("href", href);
      } else {
        await expect.element(crumb.getByRole("link")).not.toBeInTheDocument();
      }
      if (index === props.items.length - 1) {
        await expect.element(target).toHaveAttribute("aria-current", "page");
      } else {
        await expect.element(target).not.toHaveAttribute("aria-current");
      }
    }

    const separator = { slash: "/", chevron: props.dir === "rtl" ? "‹" : "›", dot: "·" }[props.separator ?? "chevron"];
    const separators = nav.element().querySelectorAll('li > [aria-hidden="true"]');
    expect(Array.from(separators, (element) => element.textContent))
      .toEqual(Array(props.items.length - 1).fill(separator));

    await takeSnapshot(`Breadcrumb - ${name}`);
  });
});
