import { configure, takeSnapshot } from "@chromatic-com/vitest";
import { describe, expect, test } from "vitest";
import { renderScenario } from "../../test-setup";
import { theme } from "../../tokens/theme";
import Tag, { type TagProps } from "./Tag";
import { scenarios } from "./Tag.scenarios";

configure({ title: "src/components/Tag/Tag" });

const cases = Object.entries<TagProps>(scenarios).map(([name, props]) => ({ name, props }));
const fontSizes = { small: "11px", medium: "12px", large: "14px" };
const backgrounds = {
  neutral: theme.color.slate100,
  info: theme.color.blue100,
  success: theme.color.green100,
  accent: theme.color.purple100,
};

describe("Tag", () => {
  test.for(cases)("$name", async ({ name, props }) => {
    const screen = await renderScenario(<Tag {...props} />, "centered");
    const label = screen.getByText(props.label, { exact: true });
    await expect.element(label).toBeVisible();
    const tag = label.element().parentElement;
    await expect.element(tag).toHaveStyle({
      fontSize: fontSizes[props.size ?? "medium"],
      backgroundColor: backgrounds[props.tone ?? "neutral"],
      borderRadius: "4px",
    });

    const prefix = tag?.querySelector('span[aria-hidden="true"]');
    expect(prefix?.textContent).toBe(props.showHash ? "#" : undefined);
    const count = label.element().nextElementSibling;
    const countText = props.count === undefined
      ? undefined
      : `${props.count} ${props.count === 1 ? "item" : "items"}`;
    expect(count?.textContent).toBe(countText);

    if (props.href) {
      const accessibleName = countText ? `${props.label}, ${countText}` : props.label;
      const link = screen.getByRole("link", { name: accessibleName });
      await expect.element(link).toHaveAttribute("href", props.href);
      await expect.element(link).toHaveAccessibleName(accessibleName);
    } else {
      await expect.element(screen.getByRole("link")).not.toBeInTheDocument();
    }

    await takeSnapshot(`Tag - ${name}`);
  });
});
