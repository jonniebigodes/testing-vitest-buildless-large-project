import { configure, takeSnapshot } from "@chromatic-com/vitest";
import { expect, test } from "vitest";
import { renderScenario } from "../../test-setup";
import Loading, { type LoadingProps } from "./Loading";
import { loadingScenarios } from "./Loading.scenarios";

configure({ title: "src/components/Loading/Loading" });

const cases = Object.entries<LoadingProps>(loadingScenarios)
  .map(([name, props]) => ({ name, props }));

test.for(cases)("$name", async ({ name, props }) => {
  const screen = await renderScenario(<Loading {...props} />, "centered");
  const status = screen.getByRole("status", { name: props.label });
  if (props.loading === false) {
    await expect.element(status).not.toBeInTheDocument();
    await expect.element(screen.getByText(String(props.children))).toBeVisible();
  } else {
    await expect.element(status).toBeVisible();
    await expect.element(status.getByText(props.label)).toBeVisible();
    await expect.element(status).toHaveStyle({ justifyItems: props.align ?? "center" });
    if (props.description) {
      await expect.element(status.getByText(props.description)).toBeVisible();
    }
    if (props.children) {
      await expect.element(screen.getByText(String(props.children))).not.toBeInTheDocument();
    }
    if (props.variant === "progress") {
      const progress = status.getByRole("progressbar", { name: props.label });
      await expect.element(progress).toBeVisible();
      expect(progress.element()).toHaveProperty("position", props.progress === undefined
        ? -1
        : Math.min(100, Math.max(0, props.progress)) / 100);
    } else if (props.variant === "skeleton") {
      const placeholders = status.element().querySelectorAll("div[aria-hidden='true'] > span");
      expect(placeholders).toHaveLength(3);
    } else {
      const indicator = status.element().querySelector("span[aria-hidden='true'] > span[aria-hidden='true']");
      expect(indicator).toBeInTheDocument();
      if (props.animated === false) expect(indicator).toHaveStyle({ animationName: "none" });
    }
  }
  await takeSnapshot(`Loading - ${name}`);

  if (name === "PendingContent") {
    await screen.rerender(<Loading {...props} loading={false} />);
    await expect.element(status).not.toBeInTheDocument();
    await expect.element(screen.getByText(String(props.children))).toBeVisible();
  }
});
