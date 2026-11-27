import { configure, takeSnapshot } from "@chromatic-com/vitest";
import type { FormEvent, ReactNode } from "react";
import { describe, expect, test, vi } from "vitest";
import { renderScenario } from "../../test-setup";
import Form from "./Form";
import Input from "./Input";
import Label from "./Label";

configure({ title: "PolarizedForm" });

const render = (ui: ReactNode) => renderScenario(ui, "centered");

async function fillField(
  screen: Awaited<ReturnType<typeof render>>,
  label: string,
  value: string,
) {
  const field = screen.getByLabelText(label, { exact: true });
  await field.fill(value);
  await expect.element(field).toHaveValue(value);
}

describe("Form", () => {
  test("Default", async () => {
    const screen = await render(
      <Form gap="16px">
        <div>
          <Label htmlFor="name">Full Name</Label>
          <Input id="name" type="text" placeholder="John Doe" />
        </div>
        <div>
          <Label htmlFor="email">Email Address</Label>
          <Input id="email" type="email" placeholder="john@example.com" />
        </div>
        <button
          type="submit"
          css={{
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
      </Form>,
    );

    await fillField(screen, "Full Name", "John Doe");
    await fillField(screen, "Email Address", "john@example.com");

    await takeSnapshot("Form - Default");
  });

  test("SmallGap", async () => {
    const screen = await render(
      <Form gap="8px">
        <div>
          <Label htmlFor="name-small">Full Name</Label>
          <Input id="name-small" type="text" placeholder="John Doe" />
        </div>
        <div>
          <Label htmlFor="email-small">Email Address</Label>
          <Input id="email-small" type="email" placeholder="john@example.com" />
        </div>
        <div>
          <Label htmlFor="phone-small">Phone Number</Label>
          <Input id="phone-small" type="tel" placeholder="+1 (555) 000-0000" />
        </div>
        <button
          type="submit"
          css={{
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
      </Form>,
    );

    await expect.element(screen.getByLabelText("Phone Number")).toBeVisible();
    expect(screen.container.querySelector("form")).toHaveStyle({ gap: "8px" });

    await takeSnapshot("Form - SmallGap");
  });

  test("LargeGap", async () => {
    const screen = await render(
      <Form gap="24px">
        <div>
          <Label htmlFor="name-large">Full Name</Label>
          <Input id="name-large" type="text" placeholder="John Doe" />
        </div>
        <div>
          <Label htmlFor="email-large">Email Address</Label>
          <Input id="email-large" type="email" placeholder="john@example.com" />
        </div>
        <div>
          <Label htmlFor="message">Message</Label>
          <textarea
            id="message"
            placeholder="Enter your message"
            rows={4}
            css={{
              width: "100%",
              padding: "10px 12px",
              border: "1px solid #d1d5db",
              borderRadius: "6px",
              fontSize: "14px",
              outline: "none",
              resize: "vertical",
            }}
          />
        </div>
        <button
          type="submit"
          css={{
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
      </Form>,
    );

    await expect.element(screen.getByLabelText("Message")).toBeVisible();
    expect(screen.container.querySelector("form")).toHaveStyle({ gap: "24px" });

    await takeSnapshot("Form - LargeGap");
  });

  test("Inverted", async () => {
    const screen = await render(
      <Form inverted gap="16px">
        <div>
          <Label htmlFor="name-inverted" inverted>
            Full Name
          </Label>
          <Input
            id="name-inverted"
            type="text"
            placeholder="John Doe"
            inverted
          />
        </div>
        <div>
          <Label htmlFor="email-inverted" inverted>
            Email Address
          </Label>
          <Input
            id="email-inverted"
            type="email"
            placeholder="john@example.com"
            inverted
          />
        </div>
        <button
          type="submit"
          css={{
            padding: "10px 16px",
            backgroundColor: "#60a5fa",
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
      </Form>,
    );

    await expect
      .element(screen.getByText("Full Name"))
      .toHaveStyle({ color: "rgb(255, 255, 255)" });
    await fillField(screen, "Full Name", "Alice");
    await fillField(screen, "Email Address", "alice@example.com");

    await takeSnapshot("Form - Inverted");
  });

  test("InvertedWithLargeGap", async () => {
    const screen = await render(
      <Form inverted gap="24px">
        <div>
          <Label htmlFor="username" inverted>
            Username
          </Label>
          <Input id="username" type="text" placeholder="username" inverted />
        </div>
        <div>
          <Label htmlFor="password-inverted" inverted>
            Password
          </Label>
          <Input
            id="password-inverted"
            type="password"
            placeholder="••••••••"
            inverted
          />
        </div>
        <div>
          <Label htmlFor="confirm-password" inverted>
            Confirm Password
          </Label>
          <Input
            id="confirm-password"
            type="password"
            placeholder="••••••••"
            inverted
          />
        </div>
        <button
          type="submit"
          css={{
            padding: "10px 16px",
            backgroundColor: "#60a5fa",
            color: "#ffffff",
            border: "none",
            borderRadius: "6px",
            fontSize: "14px",
            fontWeight: "500",
            cursor: "pointer",
          }}
        >
          Create Account
        </button>
      </Form>,
    );

    await expect
      .element(screen.getByLabelText("Confirm Password"))
      .toBeVisible();
    await expect
      .element(screen.getByText("Username"))
      .toHaveStyle({ color: "rgb(255, 255, 255)" });
    expect(screen.container.querySelector("form")).toHaveStyle({ gap: "24px" });

    await takeSnapshot("Form - InvertedWithLargeGap");
  });

  test("RegistrationForm", async () => {
    const screen = await render(
      <Form gap="16px" css={{ minWidth: "400px" }}>
        <h2
          css={{
            margin: "0 0 8px 0",
            fontSize: "20px",
            fontWeight: "600",
            color: "#1f2937",
          }}
        >
          Create Account
        </h2>
        <div>
          <Label htmlFor="reg-name">Full Name</Label>
          <Input id="reg-name" type="text" placeholder="John Doe" />
        </div>
        <div>
          <Label htmlFor="reg-email">Email Address</Label>
          <Input id="reg-email" type="email" placeholder="john@example.com" />
        </div>
        <div>
          <Label htmlFor="reg-password">Password</Label>
          <Input id="reg-password" type="password" placeholder="••••••••" />
        </div>
        <div>
          <Label htmlFor="reg-confirm">Confirm Password</Label>
          <Input id="reg-confirm" type="password" placeholder="••••••••" />
        </div>
        <div css={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <input id="terms" type="checkbox" css={{ cursor: "pointer" }} />
          <Label htmlFor="terms">I agree to the Terms and Conditions</Label>
        </div>
        <button
          type="submit"
          css={{
            padding: "12px 16px",
            backgroundColor: "#3b82f6",
            color: "#ffffff",
            border: "none",
            borderRadius: "6px",
            fontSize: "14px",
            fontWeight: "500",
            cursor: "pointer",
          }}
        >
          Sign Up
        </button>
      </Form>,
    );

    await expect
      .element(screen.getByRole("heading", { name: "Create Account" }))
      .toBeVisible();
    await fillField(screen, "Full Name", "John Doe");
    await fillField(screen, "Email Address", "john@example.com");
    await fillField(screen, "Password", "hunter2");
    await fillField(screen, "Confirm Password", "hunter2");
    const terms = screen.getByRole("checkbox", {
      name: /terms and conditions/i,
    });
    await terms.click();
    await expect.element(terms).toBeChecked();

    await takeSnapshot("Form - RegistrationForm");
  });

  test("LoginForm", async () => {
    const onSubmit = vi.fn((event: FormEvent<HTMLFormElement>) =>
      event.preventDefault(),
    );

    const screen = await render(
      <Form gap="16px" onSubmit={onSubmit}>
        <h2
          css={{
            margin: "0 0 8px 0",
            fontSize: "20px",
            fontWeight: "600",
            color: "#1f2937",
          }}
        >
          Login
        </h2>
        <div>
          <Label htmlFor="login-email">Email</Label>
          <Input id="login-email" type="email" placeholder="your@email.com" />
        </div>
        <div>
          <Label htmlFor="login-password">Password</Label>
          <Input id="login-password" type="password" placeholder="••••••••" />
        </div>
        <button
          type="submit"
          css={{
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
          Sign In
        </button>
      </Form>,
    );

    const email = screen.getByLabelText("Email", { exact: true });
    const password = screen.getByLabelText("Password", { exact: true });
    const signIn = screen.getByRole("button", { name: "Sign In" });
    await expect.element(email).toHaveValue("");
    await expect.element(password).toHaveValue("");
    await expect.element(signIn).toBeEnabled();
    await fillField(screen, "Email", "user@example.com");
    await fillField(screen, "Password", "p@ssw0rd");

    await takeSnapshot("Form - LoginForm");

    await fillField(screen, "Email", "corrected@example.com");
    await signIn.click();
    expect(onSubmit).toHaveBeenCalledTimes(1);
  });

  test("ContactForm", async () => {
    const screen = await render(
      <Form gap={20} css={{ minWidth: "400px" }}>
        <h2
          css={{
            margin: "0 0 8px 0",
            fontSize: "20px",
            fontWeight: "600",
            color: "#1f2937",
          }}
        >
          Contact Us
        </h2>
        <div>
          <Label htmlFor="contact-name">Name</Label>
          <Input id="contact-name" type="text" placeholder="Your name" />
        </div>
        <div>
          <Label htmlFor="contact-email">Email</Label>
          <Input id="contact-email" type="email" placeholder="your@email.com" />
        </div>
        <div>
          <Label htmlFor="subject">Subject</Label>
          <Input id="subject" type="text" placeholder="How can we help?" />
        </div>
        <div>
          <Label htmlFor="contact-message">Message</Label>
          <textarea
            id="contact-message"
            placeholder="Your message"
            rows={5}
            css={{
              width: "100%",
              padding: "10px 12px",
              border: "1px solid #d1d5db",
              borderRadius: "6px",
              fontSize: "14px",
              outline: "none",
              resize: "vertical",
            }}
          />
        </div>
        <button
          type="submit"
          css={{
            padding: "12px 16px",
            backgroundColor: "#10b981",
            color: "#ffffff",
            border: "none",
            borderRadius: "6px",
            fontSize: "14px",
            fontWeight: "500",
            cursor: "pointer",
          }}
        >
          Send Message
        </button>
      </Form>,
    );

    await fillField(screen, "Name", "Jane");
    await fillField(screen, "Email", "jane@example.com");
    await fillField(screen, "Subject", "Question");
    await fillField(screen, "Message", "Hello Team");
    expect(screen.container.querySelector("form")).toHaveStyle({ gap: "20px" });

    await takeSnapshot("Form - ContactForm");
  });
});
