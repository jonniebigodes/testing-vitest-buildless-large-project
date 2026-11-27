import { configure, takeSnapshot } from "@chromatic-com/vitest";
import { expect, test } from "vitest";
import { renderScenario } from "../../test-setup";
import { theme } from "../../tokens/theme";
import Skeleton, { type SkeletonProps } from "./Skeleton";
import { skeletonScenarios } from "./Skeleton.scenarios";

configure({ title: "src/components/Skeleton/Skeleton" });

const cases = Object.entries<SkeletonProps>(skeletonScenarios)
  .map(([name, props]) => ({ name, props }));

test.for(cases)("$name", async ({ name, props }) => {
  const screen = await renderScenario(
    <div css={{ boxSizing: "border-box", width: "min(24rem, 85vw)", padding: 16, background: props.inverted ? "#1f2937" : "transparent" }}>
      <Skeleton {...props} />
    </div>,
    "centered",
  );
  const status = screen.getByRole("status", { name: props.label ?? "Loading" });
  const group = screen.container.firstElementChild?.firstElementChild;
  if (props.decorative) {
    await expect.element(status).not.toBeInTheDocument();
    expect(group).toHaveAttribute("aria-hidden", "true");
  } else {
    await expect.element(status).toBeVisible();
  }

  expect(group).toHaveStyle({ flexDirection: props.direction ?? "column" });
  const slots = [...(group?.children ?? [])];
  expect(slots).toHaveLength(Math.floor(props.count ?? 1));
  const shape = props.shape ?? "text";
  const height = props.height ?? { text: 12, rectangle: 128, circle: undefined }[shape];
  for (const slot of slots) {
    expect(slot).toHaveAttribute("aria-hidden", "true");
    expect(slot).toHaveStyle({
      borderRadius: shape === "circle" ? "50%" : "4px",
      backgroundColor: props.inverted ? theme.color.slate700 : theme.color.slate200,
    });
    if (height === undefined) {
      const bounds = slot.getBoundingClientRect();
      expect(bounds.height).toBeCloseTo(bounds.width, 1);
    } else {
      expect(slot).toHaveStyle({ height: typeof height === "number" ? `${height}px` : height });
    }
    const animated = props.animated !== false && !matchMedia("(prefers-reduced-motion: reduce)").matches;
    expect(getComputedStyle(slot).animationName !== "none").toBe(animated);
  }
  if (shape === "text" && !props.width && props.direction !== "row" && slots.length > 1) {
    const firstWidth = slots[0].getBoundingClientRect().width;
    expect(slots.at(-1)?.getBoundingClientRect().width).toBeCloseTo(firstWidth * 0.7, 1);
  }
  await takeSnapshot(`Skeleton - ${name}`);
});
