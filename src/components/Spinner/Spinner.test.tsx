import { configure, takeSnapshot } from "@chromatic-com/vitest";
import { expect, test } from "vitest";
import { renderScenario } from "../../test-setup";
import { theme } from "../../tokens/theme";
import Spinner, { type SpinnerProps } from "./Spinner";
import { spinnerScenarios } from "./Spinner.scenarios";

configure({ title: "src/components/Spinner/Spinner" });

const cases = Object.entries<SpinnerProps>(spinnerScenarios)
  .map(([name, props]) => ({ name, props }));

test.for(cases)("$name", async ({ name, props }) => {
  const screen = await renderScenario(
    <div css={{ padding: 16, background: props.tone === "inverse" ? "#1f2937" : "transparent" }}>
      <Spinner {...props} />
    </div>,
    "centered",
  );
  const label = props.label ?? "Loading";
  const status = screen.getByRole("status", { name: label });
  if (props.decorative) {
    await expect.element(status).not.toBeInTheDocument();
  } else {
    await expect.element(status).toBeVisible();
  }
  const visibleLabel = screen.getByText(label, { exact: true });
  if (props.showLabel) {
    await expect.element(visibleLabel).toBeVisible();
  } else {
    await expect.element(visibleLabel).not.toBeInTheDocument();
  }
  const ring = screen.container.querySelector("span > span[aria-hidden='true']");
  const diameter = { small: 16, medium: 24, large: 40 }[props.size ?? "medium"];
  const colors = {
    neutral: theme.color.slate900,
    accent: theme.color.blue600,
    inverse: theme.color.white,
    success: theme.color.green600,
    warning: theme.color.orange600,
  };
  expect(ring).toHaveStyle({
    width: `${diameter}px`,
    height: `${diameter}px`,
    borderTopColor: colors[props.tone ?? "accent"],
  });
  const animated = props.animated !== false && !matchMedia("(prefers-reduced-motion: reduce)").matches;
  expect(ring && getComputedStyle(ring).animationName !== "none").toBe(animated);
  await takeSnapshot(`Spinner - ${name}`);
});
