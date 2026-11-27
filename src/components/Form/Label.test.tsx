import { configure, takeSnapshot } from "@chromatic-com/vitest";
import type { ReactNode } from "react";
import { describe, expect, test } from "vitest";
import { renderScenario } from "../../test-setup";
import Label from "./Label";

configure({ title: "src/components/Form/Label" });

const render = (ui: ReactNode) => renderScenario(ui, "centered");

describe("Label", () => {
  test("Default", async () => {
    const screen = await render(
      <div css={{ padding: "16px" }}>
        <Label>Email Address</Label>
      </div>,
    );

    await expect.element(screen.getByText("Email Address")).toBeVisible();

    await takeSnapshot("Label - Default");
  });

  test("WithHtmlFor", async () => {
    const screen = await render(
      <div css={{ padding: "16px" }}>
        <Label htmlFor="email-input">Email Address</Label>
        <input
          id="email-input"
          type="email"
          placeholder="Enter your email"
          css={{
            display: "block",
            width: "100%",
            padding: "10px 12px",
            border: "1px solid #d1d5db",
            borderRadius: "6px",
            fontSize: "14px",
            outline: "none",
          }}
        />
      </div>,
    );

    await expect
      .element(screen.getByLabelText("Email Address"))
      .toHaveAttribute("id", "email-input");

    await takeSnapshot("Label - WithHtmlFor");
  });

  test("Inverted", async () => {
    const screen = await render(
      <div
        css={{
          padding: "32px",
          backgroundColor: "#f9fafb",
          borderRadius: "8px",
        }}
      >
        <Label inverted>Username</Label>
      </div>,
    );

    await expect
      .element(screen.getByText("Username"))
      .toHaveStyle({ color: "rgb(255, 255, 255)" });

    await takeSnapshot("Label - Inverted");
  });

  test("InvertedWithInput", async () => {
    const screen = await render(
      <div
        css={{
          padding: "32px",
          backgroundColor: "#111827",
          borderRadius: "8px",
          minWidth: "300px",
        }}
      >
        <Label htmlFor="username-input" inverted>
          Username
        </Label>
        <input
          id="username-input"
          type="text"
          placeholder="Enter your username"
          css={{
            display: "block",
            width: "100%",
            padding: "10px 12px",
            border: "1px solid #374151",
            borderRadius: "6px",
            fontSize: "14px",
            outline: "none",
            backgroundColor: "#1f2937",
            color: "#ffffff",
          }}
        />
      </div>,
    );

    await expect
      .element(screen.getByLabelText("Username"))
      .toHaveAttribute("id", "username-input");
    await expect
      .element(screen.getByText("Username"))
      .toHaveStyle({ color: "rgb(255, 255, 255)" });

    await takeSnapshot("Label - InvertedWithInput");
  });

  test("WithCustomContent", async () => {
    const screen = await render(
      <div css={{ padding: "16px" }}>
        <Label htmlFor="terms">
          <span>
            I agree to the{" "}
            <a href="#" css={{ color: "#3b82f6", textDecoration: "underline" }}>
              Terms and Conditions
            </a>
          </span>
        </Label>
        <input
          id="terms"
          type="checkbox"
          css={{
            marginLeft: "8px",
            cursor: "pointer",
          }}
        />
      </div>,
    );

    await expect
      .element(screen.getByRole("link", { name: "Terms and Conditions" }))
      .toBeVisible();
    await expect
      .element(
        screen.getByRole("checkbox", {
          name: "I agree to the Terms and Conditions",
        }),
      )
      .toBeVisible();

    await takeSnapshot("Label - WithCustomContent");
  });

  test("RequiredField", async () => {
    const screen = await render(
      <div css={{ padding: "16px" }}>
        <Label htmlFor="required-email">
          Email Address <span css={{ color: "#ef4444" }}>*</span>
        </Label>
        <input
          id="required-email"
          type="email"
          placeholder="Enter your email"
          required
          css={{
            display: "block",
            width: "100%",
            padding: "10px 12px",
            border: "1px solid #d1d5db",
            borderRadius: "6px",
            fontSize: "14px",
            outline: "none",
          }}
        />
      </div>,
    );

    await expect
      .element(screen.getByLabelText(/email address/i))
      .toBeRequired();
    await expect.element(screen.getByText("*", { exact: true })).toBeVisible();

    await takeSnapshot("Label - RequiredField");
  });
});
