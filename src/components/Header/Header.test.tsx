import { configure, takeSnapshot } from "@chromatic-com/vitest";
import { expect, test } from "vitest";
import { userEvent } from "vitest/browser";
import { renderScenario } from "../../test-setup";
import { theme } from "../../tokens/theme";
import Header, { type HeaderProps } from "./Header";
import { headerScenarios } from "./Header.scenarios";

configure({ title: "src/components/Header/Header" });

const cases = Object.entries<HeaderProps>(headerScenarios)
  .map(([name, props]) => ({ name, props }));

test.for(cases)("$name", async ({ name, props }) => {
  const screen = await renderScenario(<Header {...props} />, "fullscreen");
  const banner = screen.getByRole("banner");
  const brand = props.brandHref
    ? banner.getByRole("link", { name: props.brand, exact: true })
    : banner.getByText(props.brand, { exact: true });
  await expect.element(banner).toHaveStyle({
    backgroundColor: props.inverted ? theme.color.slate900 : theme.color.white,
    position: props.sticky ? "sticky" : "relative",
  });
  await expect.element(brand).toHaveStyle({
    fontSize: props.size === "compact" ? "16px" : "20px",
  });
  if (props.brandHref) {
    await expect.element(brand).toHaveAttribute("href", props.brandHref);
  }
  if (props.logo) {
    expect(banner.element().querySelector("[aria-hidden='true']")).toHaveTextContent(String(props.logo));
  }

  const navigation = banner.getByRole("navigation", {
    name: props.navigationLabel ?? "Main navigation",
  });
  if (props.links?.length) {
    expect(navigation.getByRole("link").elements()).toHaveLength(props.links.length);
    for (const { label, href, current } of props.links) {
      const link = navigation.getByRole("link", { name: label, exact: true });
      await expect.element(link).toHaveAttribute("href", href);
      expect(link.element().getAttribute("aria-current")).toBe(current ? "page" : null);
    }
  } else {
    await expect.element(navigation).not.toBeInTheDocument();
  }
  if (props.actions) {
    await expect.element(banner.getByRole(
      name === "WithTwoActions" ? "link" : "button",
      { name: name === "WithTwoActions" ? "Cart" : name === "WithActions" ? "Create report" : "Sign in" },
    )).toBeVisible();
  }
  await takeSnapshot(`Header - ${name}`);

  if (props.brandHref && props.links?.length) {
    await userEvent.tab();
    await expect.element(brand).toHaveFocus();
    await userEvent.tab();
    await expect.element(navigation.getByRole("link").first()).toHaveFocus();
  }
});
