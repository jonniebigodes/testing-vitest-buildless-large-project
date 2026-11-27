import { configure, takeSnapshot } from "@chromatic-com/vitest";
import { describe, expect, test } from "vitest";
import { renderScenario } from "../../test-setup";
import Timeline, { type TimelineProps } from "./Timeline";
import { scenarios } from "./Timeline.scenarios";

configure({ title: "src/components/Timeline/Timeline" });

const cases = Object.entries<TimelineProps>(scenarios).map(([name, props]) => ({ name, props }));
const statuses = { completed: "Completed", current: "Current", upcoming: "Upcoming", failed: "Failed" };

describe("Timeline", () => {
  test.for(cases)("$name", async ({ name, props }) => {
    const screen = await renderScenario(<Timeline {...props} />, "centered");
    const timeline = screen.getByRole("list", { name: props.label ?? "Timeline" });
    await expect.element(timeline).toBeVisible();
    expect(timeline.element().tagName).toBe("OL");
    const events = timeline.getByRole("listitem");
    const items = props.reverse ? props.items.toReversed() : props.items;
    expect(events.elements()).toHaveLength(items.length);

    for (const [index, { title, description, time, status = "completed", action }] of items.entries()) {
      const event = events.nth(index);
      await expect.element(event.getByText(title, { exact: true })).toBeVisible();
      const padding = index === items.length - 1 ? "0px" : (props.density === "compact" ? "12px" : "24px");
      await expect.element(event).toHaveStyle({ paddingBlockEnd: padding });
      if (description) {
        await expect.element(event.getByText(description)).toBeVisible();
      }
      if (time) {
        const timestamp = event.getByText(time.label, { exact: true });
        await expect.element(timestamp).toBeVisible();
        await expect.element(timestamp).toHaveAttribute("datetime", time.dateTime);
      }
      if (action) {
        await expect.element(event.getByRole("link", { name: action.label })).toHaveAttribute("href", action.href);
      }
      if (status === "current") {
        await expect.element(event).toHaveAttribute("aria-current", "step");
      } else {
        await expect.element(event).not.toHaveAttribute("aria-current");
      }
      const statusText = event.getByText(statuses[status], { exact: true });
      if (props.showStatus) {
        await expect.element(statusText).toBeVisible();
      } else {
        await expect.element(statusText).toHaveStyle({ clipPath: "inset(50%)" });
      }
    }

    await takeSnapshot(`Timeline - ${name}`);
  });
});
