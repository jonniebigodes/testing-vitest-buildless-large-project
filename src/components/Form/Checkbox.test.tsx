import { configure, takeSnapshot } from "@chromatic-com/vitest";
import { useState, type ReactNode } from "react";
import { describe, expect, test, vi } from "vitest";
import { renderScenario } from "../../test-setup";
import Checkbox from "./Checkbox";

configure({ title: "src/components/Form/Checkbox" });

const render = (ui: ReactNode) => renderScenario(ui, "centered");

function ControlledCheckbox() {
  const [checked, setChecked] = useState(false);

  return (
    <div css={{ display: "flex", flexDirection: "column", gap: "16px" }}>
      <Checkbox
        checked={checked}
        onCheckedChange={(details) => {
          const checkedValue =
            typeof details.checked === "boolean"
              ? details.checked
              : details.checked === "on";
          setChecked(checkedValue);
        }}
      >
        Controlled checkbox (currently: {checked ? "checked" : "unchecked"})
      </Checkbox>
      <button
        onClick={() => setChecked(!checked)}
        css={{
          padding: "8px 16px",
          backgroundColor: "#3b82f6",
          color: "white",
          border: "none",
          borderRadius: "4px",
          cursor: "pointer",
        }}
      >
        Toggle from outside
      </button>
    </div>
  );
}

function CheckboxWithHandler() {
  const [message, setMessage] = useState("");

  return (
    <div css={{ display: "flex", flexDirection: "column", gap: "16px" }}>
      <Checkbox
        onCheckedChange={(details) => {
          setMessage(
            `Checkbox is now ${details.checked ? "checked" : "unchecked"}`,
          );
        }}
      >
        Click me to trigger the handler
      </Checkbox>
      {message && (
        <div
          css={{
            padding: "8px 12px",
            backgroundColor: "#e0f2fe",
            color: "#0c4a6e",
            borderRadius: "4px",
            fontSize: "14px",
          }}
        >
          {message}
        </div>
      )}
    </div>
  );
}

describe("Checkbox", () => {
  test("Default", async () => {
    const onCheckedChange = vi.fn();

    const screen = await render(
      <Checkbox onCheckedChange={onCheckedChange}>
        Accept terms and conditions
      </Checkbox>,
    );

    const checkbox = screen.getByRole("checkbox", {
      name: "Accept terms and conditions",
    });
    await expect.element(checkbox).not.toBeChecked();

    await takeSnapshot("Checkbox - Default");

    await screen.getByText("Accept terms and conditions").click();
    await expect.element(checkbox).toBeChecked();
    expect(onCheckedChange).toHaveBeenCalledWith({ checked: true });
  });

  test("Checked", async () => {
    const screen = await render(
      <Checkbox checked>I agree to the terms</Checkbox>,
    );

    await expect
      .element(screen.getByRole("checkbox", { name: "I agree to the terms" }))
      .toBeChecked();

    await takeSnapshot("Checkbox - Checked");
  });

  test("Disabled", async () => {
    const onCheckedChange = vi.fn();

    const screen = await render(
      <Checkbox disabled onCheckedChange={onCheckedChange}>
        This option is disabled
      </Checkbox>,
    );

    const checkbox = screen.getByRole("checkbox", {
      name: "This option is disabled",
    });
    await expect.element(checkbox).toBeDisabled();

    await takeSnapshot("Checkbox - Disabled");

    await screen.getByText("This option is disabled").click({ force: true });
    await expect.element(checkbox).not.toBeChecked();
    expect(onCheckedChange).not.toHaveBeenCalled();
  });

  test("DisabledChecked", async () => {
    const screen = await render(
      <Checkbox disabled checked>
        This option is disabled and checked
      </Checkbox>,
    );

    const checkbox = screen.getByRole("checkbox", {
      name: "This option is disabled and checked",
    });
    await expect.element(checkbox).toBeChecked();
    await expect.element(checkbox).toBeDisabled();

    await takeSnapshot("Checkbox - DisabledChecked");
  });

  test("Required", async () => {
    const screen = await render(
      <Checkbox required>I agree to the terms (required)</Checkbox>,
    );

    await expect
      .element(
        screen.getByRole("checkbox", {
          name: "I agree to the terms (required)",
        }),
      )
      .toBeRequired();

    await takeSnapshot("Checkbox - Required");
  });

  test("WithNameAndValue", async () => {
    const screen = await render(
      <Checkbox name="terms" value="accepted">
        Accept terms (check the DOM for name and value)
      </Checkbox>,
    );

    const checkbox = screen.getByRole("checkbox", { name: /accept terms/i });
    await expect.element(checkbox).toHaveAttribute("name", "terms");
    await expect.element(checkbox).toHaveAttribute("value", "accepted");

    await takeSnapshot("Checkbox - WithNameAndValue");
  });

  test("ReadOnly", async () => {
    const screen = await render(
      <Checkbox readOnly checked>
        This checkbox is read-only
      </Checkbox>,
    );

    const checkbox = screen.getByRole("checkbox", {
      name: "This checkbox is read-only",
    });
    await expect.element(checkbox).toHaveAttribute("readonly");
    await expect.element(checkbox).toBeChecked();

    await takeSnapshot("Checkbox - ReadOnly");
  });

  test("WithoutLabel", async () => {
    const screen = await render(<Checkbox />);

    await expect.element(screen.getByRole("checkbox")).toHaveAccessibleName("");

    await takeSnapshot("Checkbox - WithoutLabel");
  });

  test("CustomLabelContent", async () => {
    const screen = await render(
      <Checkbox>
        <span>
          I agree to the{" "}
          <a
            href="#"
            css={{ color: "#3b82f6", textDecoration: "underline" }}
            onClick={(e) => e.preventDefault()}
          >
            terms and conditions
          </a>
        </span>
      </Checkbox>,
    );

    await expect
      .element(screen.getByRole("link", { name: "terms and conditions" }))
      .toBeVisible();
    await expect
      .element(
        screen.getByRole("checkbox", {
          name: "I agree to the terms and conditions",
        }),
      )
      .not.toBeChecked();

    await takeSnapshot("Checkbox - CustomLabelContent");
  });

  test("LongLabel", async () => {
    const screen = await render(
      <div css={{ maxWidth: "400px" }}>
        <Checkbox>
          I agree to receive marketing communications, promotional offers, and
          newsletters from the company. I understand I can unsubscribe at any
          time.
        </Checkbox>
      </div>,
    );

    const label = screen.getByText(
      /I agree to receive marketing communications/,
    );
    await expect.element(label).toBeVisible();
    expect(screen.container.firstElementChild).toHaveStyle({
      maxWidth: "400px",
    });

    await takeSnapshot("Checkbox - LongLabel");
  });

  test("Controlled", async () => {
    const screen = await render(<ControlledCheckbox />);

    await expect
      .element(screen.getByRole("checkbox", { name: /currently: unchecked/ }))
      .not.toBeChecked();

    await takeSnapshot("Checkbox - Controlled");

    await screen.getByRole("button", { name: "Toggle from outside" }).click();
    await expect
      .element(screen.getByRole("checkbox", { name: /currently: checked/ }))
      .toBeChecked();
  });

  test("MultipleCheckboxes", async () => {
    const screen = await render(
      <div css={{ display: "flex", flexDirection: "column", gap: "12px" }}>
        <Checkbox name="newsletter" value="yes">
          Subscribe to newsletter
        </Checkbox>
        <Checkbox name="marketing" value="yes">
          Receive marketing emails
        </Checkbox>
        <Checkbox name="updates" value="yes" checked>
          Get product updates
        </Checkbox>
        <Checkbox name="notifications" value="yes" disabled>
          Push notifications (coming soon)
        </Checkbox>
      </div>,
    );

    await expect
      .element(
        screen.getByRole("checkbox", { name: "Subscribe to newsletter" }),
      )
      .not.toBeChecked();
    await expect
      .element(
        screen.getByRole("checkbox", { name: "Receive marketing emails" }),
      )
      .not.toBeChecked();
    await expect
      .element(screen.getByRole("checkbox", { name: "Get product updates" }))
      .toBeChecked();
    await expect
      .element(screen.getByRole("checkbox", { name: /push notifications/i }))
      .toBeDisabled();

    await takeSnapshot("Checkbox - MultipleCheckboxes");
  });

  test("WithChangeHandler", async () => {
    const screen = await render(<CheckboxWithHandler />);

    await expect
      .element(
        screen.getByRole("checkbox", {
          name: "Click me to trigger the handler",
        }),
      )
      .not.toBeChecked();

    await takeSnapshot("Checkbox - WithChangeHandler");

    await screen.getByText("Click me to trigger the handler").click();
    await expect
      .element(screen.getByText("Checkbox is now checked"))
      .toBeVisible();
  });

  test("InFormContext", async () => {
    const screen = await render(
      <form
        onSubmit={(e) => {
          e.preventDefault();
          const formData = new FormData(e.currentTarget);
          const data = Object.fromEntries(formData);
          alert(JSON.stringify(data, null, 2));
        }}
        css={{
          display: "flex",
          flexDirection: "column",
          gap: "16px",
          padding: "20px",
          border: "1px solid #e5e7eb",
          borderRadius: "8px",
          maxWidth: "400px",
        }}
      >
        <div>
          <h3 css={{ margin: "0 0 16px 0", fontSize: "16px" }}>Sign Up Form</h3>
          <div css={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            <Checkbox name="terms" value="accepted" required>
              I accept the terms and conditions *
            </Checkbox>
            <Checkbox name="privacy" value="accepted" required>
              I accept the privacy policy *
            </Checkbox>
            <Checkbox name="newsletter" value="yes">
              Subscribe to newsletter (optional)
            </Checkbox>
          </div>
        </div>
        <button
          type="submit"
          css={{
            padding: "10px 16px",
            backgroundColor: "#3b82f6",
            color: "white",
            border: "none",
            borderRadius: "4px",
            cursor: "pointer",
            fontSize: "14px",
            fontWeight: "500",
          }}
        >
          Submit Form
        </button>
      </form>,
    );

    await expect
      .element(screen.getByRole("heading", { name: "Sign Up Form" }))
      .toBeVisible();
    await expect
      .element(screen.getByRole("checkbox", { name: /accept the terms/ }))
      .toBeRequired();
    await expect
      .element(
        screen.getByRole("checkbox", { name: /accept the privacy policy/ }),
      )
      .toBeRequired();
    await expect
      .element(
        screen.getByRole("checkbox", { name: "Subscribe to newsletter (optional)" }),
      )
      .not.toBeRequired();

    await takeSnapshot("Checkbox - InFormContext");
  });
});
