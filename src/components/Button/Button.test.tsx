import { configure, takeSnapshot } from "@chromatic-com/vitest";
import { describe, expect, test, vi } from "vitest";
import { renderScenario } from "../../test-setup";
import Button, { type ButtonProps } from "./Button";

configure({ title: "src/components/Button/Button" });

const blue = "#3b82f6";
const sizes = [
  { size: "small", label: "Small", height: "24px" },
  { size: "medium", label: "Medium", height: "32px" },
  { size: "large", label: "Large", height: "40px" },
] satisfies { size: ButtonProps["size"]; label: string; height: string }[];

describe("Button", () => {
  test.for([
    { ...sizes[1], name: "Default", label: "Click me", color: blue },
    { name: "CustomBackgroundColor", ...sizes[1], label: "Red Button", color: "#ef4444" },
    { name: "GreenButton", ...sizes[1], label: "Green Button", color: "#10b981" },
    ...sizes.map(({ label, ...variant }) => ({
      name: label,
      label: `${label} Button`,
      color: blue,
      ...variant,
    })),
  ])("$name", async ({ name, label, color, size, height }) => {
    const screen = await renderScenario(
      <Button label={label} backgroundColor={color} size={size} />,
      "centered",
    );
    await expect.element(screen.getByRole("button", { name: label }))
      .toHaveStyle({ backgroundColor: color, height });
    await takeSnapshot(`Button - ${name}`);
  });

  test("AllSizes", async () => {
    const screen = await renderScenario(
      <div css={{ display: "flex", gap: "16px", alignItems: "center" }}>
        {sizes.map(({ size, label }) => (
          <Button key={size} label={label} size={size} backgroundColor={blue} />
        ))}
      </div>,
      "centered",
    );
    for (const { label, height } of sizes) {
      await expect.element(screen.getByRole("button", { name: label }))
        .toHaveStyle({ height });
    }
    await takeSnapshot("Button - AllSizes");
  });

  test("WithClickHandler", async () => {
    const onClick = vi.fn();
    const screen = await renderScenario(
      <Button label="Click to Alert" backgroundColor="#8b5cf6" size="medium" onClick={onClick} />,
      "centered",
    );
    const button = screen.getByRole("button", { name: "Click to Alert" });
    await expect.element(button).toBeVisible();
    await takeSnapshot("Button - WithClickHandler");
    await button.click();
    expect(onClick).toHaveBeenCalledTimes(1);
  });
});
