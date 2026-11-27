import { describe, expect, test, vi } from "vitest";
import { useState, type ReactNode } from "react";
import { configure, takeSnapshot } from "@chromatic-com/vitest";
import { renderScenario } from "../../test-setup";
import Collapsible from "./Collapsible";

configure({ title: "src/components/Collapsible/Collapsible" });

function renderExample(ui: ReactNode) {
  return renderScenario(
    <div css={{ width: "500px", maxWidth: "100%" }}>{ui}</div>,
    "centered",
  );
}

function ControlledExample() {
  const [open, setOpen] = useState(false);

  return (
    <div css={{ display: "flex", flexDirection: "column", gap: "16px" }}>
      <Collapsible
        open={open}
        onOpenChange={(details) => setOpen(details.open)}
        label={`Controlled Collapsible (${open ? "Open" : "Closed"})`}
      >
        <p css={{ margin: 0 }}>
          This collapsible is controlled by external state. The state is
          currently: <strong>{open ? "open" : "closed"}</strong>
        </p>
      </Collapsible>
      <button
        onClick={() => setOpen(!open)}
        css={{
          padding: "8px 16px",
          backgroundColor: "#3b82f6",
          color: "white",
          border: "none",
          borderRadius: "4px",
          cursor: "pointer",
          fontSize: "14px",
          fontWeight: "500",
        }}
      >
        Toggle from outside
      </button>
    </div>
  );
}

function WithChangeHandlerExample() {
  const [message, setMessage] = useState("");

  return (
    <div css={{ display: "flex", flexDirection: "column", gap: "16px" }}>
      <Collapsible
        label="Click to trigger the handler"
        onOpenChange={(details) => {
          setMessage(`Collapsible is now ${details.open ? "open" : "closed"}`);
        }}
      >
        <p css={{ margin: 0 }}>
          When you toggle this collapsible, a message will appear below showing
          the current state.
        </p>
      </Collapsible>
      {message && (
        <div
          css={{
            padding: "12px",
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

describe("Collapsible", () => {
  test("Default", async () => {
    const onOpenChange = vi.fn();
    const screen = await renderExample(
      <Collapsible label="Click to expand" onOpenChange={onOpenChange}>
        This is the collapsible content that can be shown or hidden.
      </Collapsible>,
    );
    await expect
      .element(
        screen.getByRole("button", { name: "Click to expand", exact: true }),
      )
      .toHaveAttribute("aria-expanded", "false");
    await takeSnapshot("Collapsible - Default");

    await screen
      .getByRole("button", { name: "Click to expand", exact: true })
      .click();
    await expect.element(screen.getByRole("region")).toBeVisible();
    expect(onOpenChange).toHaveBeenCalledWith({ open: true });
  });

  test("Open", async () => {
    const screen = await renderExample(
      <Collapsible open label="This collapsible is open">
        This content is visible by default because the collapsible is in an open
        state.
      </Collapsible>,
    );
    await expect
      .element(
        screen.getByRole("button", {
          name: "This collapsible is open",
          exact: true,
        }),
      )
      .toHaveAttribute("aria-expanded", "true");
    await expect.element(screen.getByRole("region")).toBeVisible();
    await takeSnapshot("Collapsible - Open");
  });

  test("Closed", async () => {
    const screen = await renderExample(
      <Collapsible open={false} label="This collapsible is closed">
        This content is hidden by default.
      </Collapsible>,
    );
    await expect
      .element(
        screen.getByRole("button", {
          name: "This collapsible is closed",
          exact: true,
        }),
      )
      .toHaveAttribute("aria-expanded", "false");
    await expect.element(screen.getByRole("region")).not.toBeInTheDocument();
    await takeSnapshot("Collapsible - Closed");
  });

  test("Disabled", async () => {
    const screen = await renderExample(
      <Collapsible disabled label="This collapsible is disabled">
        This content cannot be toggled because the collapsible is disabled.
      </Collapsible>,
    );
    await expect
      .element(
        screen.getByRole("button", {
          name: "This collapsible is disabled",
          exact: true,
        }),
      )
      .toHaveAttribute("aria-expanded", "false");
    await expect
      .element(
        screen.getByRole("button", {
          name: "This collapsible is disabled",
          exact: true,
        }),
      )
      .toBeDisabled();
    await takeSnapshot("Collapsible - Disabled");
  });

  test("DisabledOpen", async () => {
    const screen = await renderExample(
      <Collapsible disabled open label="This is disabled and open">
        This content is visible but cannot be toggled because the collapsible is
        disabled.
      </Collapsible>,
    );
    await expect
      .element(
        screen.getByRole("button", {
          name: "This is disabled and open",
          exact: true,
        }),
      )
      .toHaveAttribute("aria-expanded", "true");
    await expect
      .element(
        screen.getByRole("button", {
          name: "This is disabled and open",
          exact: true,
        }),
      )
      .toBeDisabled();
    await expect.element(screen.getByRole("region")).toBeVisible();
    await takeSnapshot("Collapsible - DisabledOpen");
  });

  test("CustomLabel", async () => {
    const screen = await renderExample(
      <Collapsible
        label={
          <div css={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <span
              css={{
                width: "8px",
                height: "8px",
                borderRadius: "50%",
                backgroundColor: "#10b981",
              }}
            />
            <span css={{ fontWeight: "600" }}>Advanced Settings</span>
            <span
              css={{
                marginLeft: "auto",
                fontSize: "12px",
                color: "#6b7280",
                fontWeight: "normal",
              }}
            >
              5 options
            </span>
          </div>
        }
      >
        <div css={{ display: "flex", flexDirection: "column", gap: "8px" }}>
          <div>Option 1: Enable feature A</div>
          <div>Option 2: Enable feature B</div>
          <div>Option 3: Enable feature C</div>
          <div>Option 4: Enable feature D</div>
          <div>Option 5: Enable feature E</div>
        </div>
      </Collapsible>,
    );
    await expect
      .element(screen.getByText("Advanced Settings", { exact: true }))
      .toBeVisible();
    await expect
      .element(screen.getByText("5 options", { exact: true }))
      .toBeVisible();
    await takeSnapshot("Collapsible - CustomLabel");

    await screen.getByRole("button", { name: /Advanced Settings/ }).click();
    await expect
      .element(screen.getByText("Option 5: Enable feature E", { exact: true }))
      .toBeVisible();
  });

  test("RichContent", async () => {
    const screen = await renderExample(
      <Collapsible label="Product Details">
        <div css={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          <div>
            <strong>Name:</strong> Premium Widget
          </div>
          <div>
            <strong>Price:</strong> $99.99
          </div>
          <div>
            <strong>Description:</strong> A high-quality widget with advanced
            features and exceptional durability.
          </div>
          <div>
            <strong>Features:</strong>
            <ul css={{ margin: "8px 0 0 0", paddingLeft: "20px" }}>
              <li>Feature 1</li>
              <li>Feature 2</li>
              <li>Feature 3</li>
            </ul>
          </div>
        </div>
      </Collapsible>,
    );
    await expect
      .element(
        screen.getByRole("button", { name: "Product Details", exact: true }),
      )
      .toHaveAttribute("aria-expanded", "false");
    await takeSnapshot("Collapsible - RichContent");

    await screen
      .getByRole("button", { name: "Product Details", exact: true })
      .click();
    await expect.element(screen.getByRole("listitem")).toHaveLength(3);
  });

  test("LongContent", async () => {
    const screen = await renderExample(
      <Collapsible label="Terms and Conditions">
        <div css={{ maxHeight: "200px", overflowY: "auto" }}>
          <p css={{ margin: "0 0 12px 0" }}>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim
            ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut
            aliquip ex ea commodo consequat.
          </p>
          <p css={{ margin: "0 0 12px 0" }}>
            Duis aute irure dolor in reprehenderit in voluptate velit esse
            cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat
            cupidatat non proident, sunt in culpa qui officia deserunt mollit
            anim id est laborum.
          </p>
          <p css={{ margin: "0" }}>
            Sed ut perspiciatis unde omnis iste natus error sit voluptatem
            accusantium doloremque laudantium, totam rem aperiam, eaque ipsa
            quae ab illo inventore veritatis et quasi architecto beatae vitae
            dicta sunt explicabo.
          </p>
        </div>
      </Collapsible>,
    );
    await expect
      .element(
        screen.getByRole("button", {
          name: "Terms and Conditions",
          exact: true,
        }),
      )
      .toHaveAttribute("aria-expanded", "false");
    await takeSnapshot("Collapsible - LongContent");

    await screen
      .getByRole("button", { name: "Terms and Conditions", exact: true })
      .click();
    await expect
      .element(screen.getByText(/^Lorem ipsum dolor sit amet/))
      .toBeVisible();
  });

  test("Controlled", async () => {
    const screen = await renderExample(<ControlledExample />);
    await expect
      .element(
        screen.getByRole("button", {
          name: "Controlled Collapsible (Closed)",
          exact: true,
        }),
      )
      .toBeVisible();
    await takeSnapshot("Collapsible - Controlled");

    await screen
      .getByRole("button", { name: "Toggle from outside", exact: true })
      .click();
    await expect
      .element(
        screen.getByRole("button", {
          name: "Controlled Collapsible (Open)",
          exact: true,
        }),
      )
      .toBeVisible();
    await expect.element(screen.getByRole("region")).toBeVisible();
  });

  test("WithChangeHandler", async () => {
    const screen = await renderExample(<WithChangeHandlerExample />);
    await expect
      .element(
        screen.getByRole("button", {
          name: "Click to trigger the handler",
          exact: true,
        }),
      )
      .toBeVisible();
    await takeSnapshot("Collapsible - WithChangeHandler");

    await screen
      .getByRole("button", {
        name: "Click to trigger the handler",
        exact: true,
      })
      .click();
    await expect
      .element(screen.getByText("Collapsible is now open", { exact: true }))
      .toBeVisible();
  });

  test("MultipleCollapsibles", async () => {
    const screen = await renderExample(
      <div css={{ display: "flex", flexDirection: "column", gap: "12px" }}>
        <Collapsible label="Section 1" open>
          <p css={{ margin: 0 }}>Content for section 1</p>
        </Collapsible>
        <Collapsible label="Section 2">
          <p css={{ margin: 0 }}>Content for section 2</p>
        </Collapsible>
        <Collapsible label="Section 3">
          <p css={{ margin: 0 }}>Content for section 3</p>
        </Collapsible>
        <Collapsible label="Section 4 (Disabled)" disabled>
          <p css={{ margin: 0 }}>Content for section 4</p>
        </Collapsible>
      </div>,
    );
    await expect.element(screen.getByRole("button")).toHaveLength(4);
    await expect
      .element(screen.getByText("Content for section 1", { exact: true }))
      .toBeVisible();
    await expect
      .element(
        screen.getByRole("button", {
          name: "Section 4 (Disabled)",
          exact: true,
        }),
      )
      .toBeDisabled();
    await takeSnapshot("Collapsible - MultipleCollapsibles");
  });

  test("FAQ", async () => {
    const screen = await renderExample(
      <div css={{ display: "flex", flexDirection: "column", gap: "12px" }}>
        <Collapsible label="What is this component?">
          <p css={{ margin: 0 }}>
            This is a Collapsible component built with Ark UI. It allows you to
            show and hide content with smooth animations.
          </p>
        </Collapsible>
        <Collapsible label="How do I use it?">
          <p css={{ margin: 0 }}>
            Simply import the component and pass your content as children. You
            can control the open state and handle state changes with props.
          </p>
        </Collapsible>
        <Collapsible label="Can it be disabled?">
          <p css={{ margin: 0 }}>
            Yes! You can set the <code>disabled</code> prop to true to prevent
            the collapsible from being toggled.
          </p>
        </Collapsible>
        <Collapsible label="Is it accessible?">
          <p css={{ margin: 0 }}>
            Yes! Ark UI components are built with accessibility in mind,
            including proper ARIA attributes and keyboard navigation support.
          </p>
        </Collapsible>
      </div>,
    );
    await expect.element(screen.getByRole("button")).toHaveLength(4);
    await takeSnapshot("Collapsible - FAQ");

    await screen
      .getByRole("button", { name: "What is this component?", exact: true })
      .click();
    await expect.element(screen.getByRole("region")).toBeVisible();
  });

  test("Nested", async () => {
    const screen = await renderExample(
      <Collapsible label="Parent Collapsible">
        <div css={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          <p css={{ margin: "0 0 8px 0" }}>
            This is the parent content. Below are nested collapsibles:
          </p>
          <Collapsible label="Child Collapsible 1">
            <p css={{ margin: 0 }}>Content for child 1</p>
          </Collapsible>
          <Collapsible label="Child Collapsible 2">
            <p css={{ margin: 0 }}>Content for child 2</p>
          </Collapsible>
        </div>
      </Collapsible>,
    );
    await expect
      .element(
        screen.getByRole("button", { name: "Parent Collapsible", exact: true }),
      )
      .toBeVisible();
    await takeSnapshot("Collapsible - Nested");

    await screen
      .getByRole("button", { name: "Parent Collapsible", exact: true })
      .click();
    await screen
      .getByRole("button", { name: "Child Collapsible 1", exact: true })
      .click();
    await expect
      .element(screen.getByText("Content for child 1", { exact: true }))
      .toBeVisible();
  });

  test("WithForm", async () => {
    const screen = await renderExample(
      <Collapsible label="Edit Profile Settings">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            alert("Form submitted!");
          }}
          css={{ display: "flex", flexDirection: "column", gap: "12px" }}
        >
          <div>
            <label
              htmlFor="username"
              css={{ display: "block", marginBottom: "4px", fontSize: "12px" }}
            >
              Username
            </label>
            <input
              id="username"
              type="text"
              placeholder="Enter username"
              css={{
                width: "100%",
                padding: "8px",
                border: "1px solid #d1d5db",
                borderRadius: "4px",
                fontSize: "14px",
              }}
            />
          </div>
          <div>
            <label
              htmlFor="email"
              css={{ display: "block", marginBottom: "4px", fontSize: "12px" }}
            >
              Email
            </label>
            <input
              id="email"
              type="email"
              placeholder="Enter email"
              css={{
                width: "100%",
                padding: "8px",
                border: "1px solid #d1d5db",
                borderRadius: "4px",
                fontSize: "14px",
              }}
            />
          </div>
          <button
            type="submit"
            css={{
              padding: "8px 16px",
              backgroundColor: "#3b82f6",
              color: "white",
              border: "none",
              borderRadius: "4px",
              cursor: "pointer",
              fontSize: "14px",
              fontWeight: "500",
            }}
          >
            Save Changes
          </button>
        </form>
      </Collapsible>,
    );
    await expect
      .element(
        screen.getByRole("button", {
          name: "Edit Profile Settings",
          exact: true,
        }),
      )
      .toBeVisible();
    await takeSnapshot("Collapsible - WithForm");

    await screen
      .getByRole("button", { name: "Edit Profile Settings", exact: true })
      .click();
    await expect
      .element(screen.getByRole("textbox", { name: "Username", exact: true }))
      .toBeVisible();
    await expect
      .element(screen.getByRole("textbox", { name: "Email", exact: true }))
      .toBeVisible();
    await expect
      .element(
        screen.getByRole("button", { name: "Save Changes", exact: true }),
      )
      .toBeVisible();
  });
});
