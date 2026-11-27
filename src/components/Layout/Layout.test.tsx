import { configure, takeSnapshot } from "@chromatic-com/vitest";
import { expect, test } from "vitest";
import { userEvent } from "vitest/browser";
import { renderScenario } from "../../test-setup";
import { theme } from "../../tokens/theme";
import Layout, { type LayoutProps } from "./Layout";
import { layoutScenarios } from "./Layout.scenarios";

configure({ title: "src/components/Layout/Layout" });

const cases = Object.entries<LayoutProps>(layoutScenarios)
  .map(([name, props]) => ({ name, props }));

test.for(cases)("$name", async ({ name, props }) => {
  const screen = await renderScenario(<Layout {...props} />, "fullscreen");
  const header = screen.getByRole("banner");
  const main = screen.getByRole("main", { name: props.mainLabel });
  const footer = screen.getByRole("contentinfo");
  await expect.element(header.getByRole("link", { name: props.header.brand })).toHaveAttribute("href", props.header.brandHref);
  await expect.element(header).toHaveStyle({
    position: props.header.sticky ? "sticky" : "relative",
    backgroundColor: props.inverted ? theme.color.slate900 : theme.color.white,
  });
  await expect.element(main.getByRole("heading", { level: 1 })).toBeVisible();
  await expect.element(main).toHaveStyle({
    maxWidth: { narrow: "600px", standard: "1200px", full: "none" }[props.contentWidth ?? "standard"],
  });
  await expect.element(footer.getByText(props.footer.label ?? "", { exact: true })).toBeVisible();
  const sections = [...(screen.container.firstElementChild?.children ?? [])];
  expect(sections.indexOf(header.element())).toBeLessThan(sections.indexOf(main.element()));
  expect(sections.indexOf(main.element())).toBeLessThan(sections.indexOf(footer.element()));
  const skip = screen.getByRole("link", { name: props.skipLabel ?? "Skip to main content" });
  await expect.element(skip).toHaveAttribute("href", `#${main.element().id}`);
  await takeSnapshot(`Layout - ${name}`);

  if (props.skipLabel || name === "Default") {
    skip.element().focus();
    await userEvent.keyboard("{Enter}");
    await expect.element(main).toHaveFocus();
  }
});
