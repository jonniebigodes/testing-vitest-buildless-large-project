import { configure, takeSnapshot } from "@chromatic-com/vitest";
import { expect, test } from "vitest";
import { renderScenario } from "../../test-setup";
import { theme } from "../../tokens/theme";
import Badge, { type BadgeProps } from "./Badge";
import { badgeScenarios } from "./Badge.scenarios";

configure({ title: "src/components/Badge/Badge" });

const cases = Object.entries<BadgeProps>(badgeScenarios)
  .map(([name, props]) => ({ name, props }));

test.for(cases)("$name", async ({ name, props }) => {
  const screen = await renderScenario(
    <div css={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
      {props.count !== undefined && <span>Inbox</span>}
      <Badge {...props} />
    </div>,
    "centered",
  );
  const count = props.count === undefined ? undefined : Math.max(0, Math.floor(props.count));
  const max = props.max ?? 99;
  const hidden = count === 0 && !props.showZero;
  const frame = screen.container.firstElementChild;
  expect(frame).toBeInTheDocument();
  if (hidden) {
    expect(frame?.children).toHaveLength(props.announce ? 2 : 1);
    expect(frame).toHaveTextContent("Inbox");
    if (props.announce) {
      await expect.element(screen.getByRole("status")).toHaveTextContent(`0 ${props.label}`);
    }
  } else {
    const display = count === undefined ? props.label : count > max ? `${max}+` : String(count);
    const badge = screen.getByText(display, { exact: true });
    await expect.element(badge).toBeVisible();
    const surface = count === undefined ? badge.element() : badge.element().parentElement;
    const colors = {
      neutral: theme.color.slate200,
      info: theme.color.blue100,
      success: theme.color.green100,
      warning: theme.color.yellow100,
      danger: theme.color.pink600,
    };
    expect(surface).toHaveStyle({
      backgroundColor: colors[props.tone ?? "neutral"],
      minHeight: props.size === "small" ? "16px" : "20px",
    });
    if (count !== undefined) {
      await expect.element(badge).toHaveAttribute("aria-hidden", "true");
      await expect.element(screen.getByText(`${count} ${props.label}`, { exact: true })).toBeInTheDocument();
    }
  }

  const status = screen.getByRole("status");
  if (props.announce) {
    await expect.element(status).toBeInTheDocument();
  } else {
    await expect.element(status).not.toBeInTheDocument();
  }
  await takeSnapshot(`Badge - ${name}`);
});
