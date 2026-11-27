import { configure, takeSnapshot } from "@chromatic-com/vitest";
import type { ReactNode } from "react";
import { describe, expect, test } from "vitest";
import { renderScenario } from "../../test-setup";
import Input from "./Input";
import Label from "./Label";

configure({ title: "src/components/Form/Input" });

const render = (ui: ReactNode) => renderScenario(ui, "centered");

describe("Input", () => {
  test("Default", async () => {
    const screen = await render(
      <div css={{ minWidth: "300px", padding: "16px" }}>
        <Input type="text" />
      </div>,
    );

    await expect
      .element(screen.getByRole("textbox"))
      .toHaveAttribute("placeholder", "");

    await takeSnapshot("Input - Default");
  });

  test("WithPlaceholder", async () => {
    const screen = await render(
      <div css={{ minWidth: "300px", padding: "16px" }}>
        <Input placeholder="Enter your email" type="email" />
      </div>,
    );

    const input = screen.getByPlaceholder("Enter your email");
    await expect.element(input).toHaveAttribute("type", "email");

    await takeSnapshot("Input - WithPlaceholder");

    await input.fill("jane@example.com");
    await expect.element(input).toHaveValue("jane@example.com");
  });

  test("Inverted", async () => {
    const screen = await render(
      <div
        css={{
          minWidth: "300px",
          padding: "32px",
          backgroundColor: "#111827",
          borderRadius: "8px",
        }}
      >
        <Input placeholder="Enter text" inverted type="text" />
      </div>,
    );

    await expect
      .element(screen.getByPlaceholder("Enter text"))
      .toHaveStyle({ color: "rgb(255, 255, 255)" });

    await takeSnapshot("Input - Inverted");
  });

  test("PasswordInput", async () => {
    const screen = await render(
      <div css={{ minWidth: "300px", padding: "16px" }}>
        <Input placeholder="Enter your password" type="password" />
      </div>,
    );

    await expect
      .element(screen.getByPlaceholder("Enter your password"))
      .toHaveAttribute("type", "password");

    await takeSnapshot("Input - PasswordInput");
  });

  test("NumberInput", async () => {
    const screen = await render(
      <div css={{ minWidth: "300px", padding: "16px" }}>
        <Input placeholder="Enter a number" type="number" />
      </div>,
    );

    await expect
      .element(screen.getByRole("spinbutton"))
      .toHaveAttribute("placeholder", "Enter a number");

    await takeSnapshot("Input - NumberInput");
  });

  test("WithLabel", async () => {
    const screen = await render(
      <div css={{ minWidth: "300px", padding: "16px" }}>
        <Label htmlFor="email-input">Email Address</Label>
        <Input id="email-input" placeholder="john@example.com" type="email" />
      </div>,
    );

    await expect
      .element(screen.getByLabelText("Email Address"))
      .toHaveAttribute("placeholder", "john@example.com");

    await takeSnapshot("Input - WithLabel");
  });

  test("InvertedWithLabel", async () => {
    const screen = await render(
      <div
        css={{
          minWidth: "300px",
          padding: "32px",
          backgroundColor: "#111827",
          borderRadius: "8px",
        }}
      >
        <Label htmlFor="username-input" inverted>
          Username
        </Label>
        <Input
          id="username-input"
          placeholder="Enter your username"
          type="text"
          inverted
        />
      </div>,
    );

    await expect
      .element(screen.getByLabelText("Username"))
      .toHaveStyle({ color: "rgb(255, 255, 255)" });

    await takeSnapshot("Input - InvertedWithLabel");
  });

  test("FormExample", async () => {
    const screen = await render(
      <form
        css={{
          minWidth: "400px",
          padding: "24px",
          backgroundColor: "#ffffff",
          borderRadius: "8px",
          border: "1px solid #e5e7eb",
        }}
      >
        <div css={{ marginBottom: "16px" }}>
          <Label htmlFor="name">Full Name</Label>
          <Input id="name" type="text" placeholder="John Doe" />
        </div>

        <div css={{ marginBottom: "16px" }}>
          <Label htmlFor="email">Email Address</Label>
          <Input id="email" type="email" placeholder="john@example.com" />
        </div>

        <div css={{ marginBottom: "16px" }}>
          <Label htmlFor="phone">Phone Number</Label>
          <Input id="phone" type="tel" placeholder="+1 (555) 000-0000" />
        </div>

        <div css={{ marginBottom: "16px" }}>
          <Label htmlFor="password">Password</Label>
          <Input id="password" type="password" placeholder="••••••••" />
        </div>

        <button
          type="submit"
          css={{
            width: "100%",
            padding: "10px 16px",
            backgroundColor: "#3b82f6",
            color: "#ffffff",
            border: "none",
            borderRadius: "6px",
            fontSize: "14px",
            fontWeight: "500",
            cursor: "pointer",
          }}
        >
          Submit
        </button>
      </form>,
    );

    await expect.element(screen.getByLabelText("Full Name")).toBeVisible();
    await expect
      .element(screen.getByLabelText("Email Address"))
      .toHaveAttribute("type", "email");
    await expect
      .element(screen.getByLabelText("Phone Number"))
      .toHaveAttribute("type", "tel");
    await expect
      .element(screen.getByLabelText("Password"))
      .toHaveAttribute("type", "password");
    await expect
      .element(screen.getByRole("button", { name: "Submit" }))
      .toBeVisible();

    await takeSnapshot("Input - FormExample");
  });

  test("Disabled", async () => {
    const screen = await render(
      <div css={{ minWidth: "300px", padding: "16px" }}>
        <Label htmlFor="disabled-input">Disabled Field</Label>
        <Input
          id="disabled-input"
          placeholder="Disabled input"
          type="text"
          disabled
        />
      </div>,
    );

    await expect
      .element(screen.getByLabelText("Disabled Field"))
      .toBeDisabled();

    await takeSnapshot("Input - Disabled");
  });

  test("WithValue", async () => {
    const screen = await render(
      <div css={{ minWidth: "300px", padding: "16px" }}>
        <Label htmlFor="value-input">Pre-filled Input</Label>
        <Input
          id="value-input"
          placeholder="Enter text"
          type="text"
          defaultValue="Pre-filled value"
        />
      </div>,
    );

    await expect
      .element(screen.getByLabelText("Pre-filled Input"))
      .toHaveValue("Pre-filled value");

    await takeSnapshot("Input - WithValue");
  });
});
