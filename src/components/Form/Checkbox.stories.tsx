import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn } from "storybook/test";
import { useState } from "react";
import Checkbox from "./Checkbox";

const meta = {
  title: "Components/Form/Checkbox",
  component: Checkbox,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    checked: {
      control: "boolean",
      description: "The controlled checked state of the checkbox",
    },
    onCheckedChange: {
      description: "Callback invoked when the checked state changes",
    },
    disabled: {
      control: "boolean",
      description: "Whether the checkbox is disabled",
    },
    required: {
      control: "boolean",
      description: "Whether the checkbox is required",
    },
    name: {
      control: "text",
      description: "The name attribute for form submission",
    },
    value: {
      control: "text",
      description: "The value attribute for form submission",
    },
    readOnly: {
      control: "boolean",
      description: "Whether the checkbox is read-only",
    },
    children: {
      control: "text",
      description: "Content to be rendered as the checkbox label",
    },
  },
  args: {
    onCheckedChange: fn(),
  },
} satisfies Meta<typeof Checkbox>;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * Default checkbox with a label
 */
export const Default: Story = {
  args: {
    children: "Accept terms and conditions",
  },
};

/**
 * Checkbox in checked state
 */
export const Checked: Story = {
  args: {
    checked: true,
    children: "I agree to the terms",
  },
};

/**
 * Disabled checkbox
 */
export const Disabled: Story = {
  args: {
    disabled: true,
    children: "This option is disabled",
  },
};

/**
 * Disabled and checked checkbox
 */
export const DisabledChecked: Story = {
  args: {
    disabled: true,
    checked: true,
    children: "This option is disabled and checked",
  },
};

/**
 * Required checkbox
 */
export const Required: Story = {
  args: {
    required: true,
    children: "I agree to the terms (required)",
  },
};

/**
 * Checkbox with name and value attributes for form submission
 */
export const WithNameAndValue: Story = {
  args: {
    name: "terms",
    value: "accepted",
    children: "Accept terms (check the DOM for name and value)",
  },
};

/**
 * Read-only checkbox
 */
export const ReadOnly: Story = {
  args: {
    readOnly: true,
    checked: true,
    children: "This checkbox is read-only",
  },
};

/**
 * Checkbox without label
 */
export const WithoutLabel: Story = {
  args: {},
};

/**
 * Checkbox with custom label content
 */
export const CustomLabelContent: Story = {
  render: (args) => (
    <Checkbox {...args}>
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
    </Checkbox>
  ),
};

/**
 * Checkbox with long label text
 */
export const LongLabel: Story = {
  args: {
    children:
      "I agree to receive marketing communications, promotional offers, and newsletters from the company. I understand I can unsubscribe at any time.",
  },
  decorators: [
    (Story) => (
      <div css={{ maxWidth: "400px" }}>
        <Story />
      </div>
    ),
  ],
};

/**
 * Controlled checkbox with state management
 */
export const Controlled: Story = {
  render: () => {
    const ControlledCheckbox = () => {
      const [checked, setChecked] = useState(false);

      return (
        <div css={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <Checkbox
            checked={checked}
            onCheckedChange={(details) => {
              const checkedValue = typeof details.checked === "boolean" ? details.checked : details.checked === "on";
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
    };

    return <ControlledCheckbox />;
  },
};

/**
 * Multiple checkboxes in a form
 */
export const MultipleCheckboxes: Story = {
  render: () => (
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
    </div>
  ),
};

/**
 * Checkbox with onCheckedChange handler
 */
export const WithChangeHandler: Story = {
  render: () => {
    const CheckboxWithHandler = () => {
      const [message, setMessage] = useState("");

      return (
        <div css={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <Checkbox
            onCheckedChange={(details) => {
              setMessage(
                `Checkbox is now ${details.checked ? "checked" : "unchecked"}`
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
    };

    return <CheckboxWithHandler />;
  },
};

/**
 * Checkbox in a form context
 */
export const InFormContext: Story = {
  render: () => (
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
        <h3 css={{ margin: "0 0 16px 0", fontSize: "16px" }}>
          Sign Up Form
        </h3>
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
    </form>
  ),
};

// Prop permutations
export const LightOptionalEditableUnchecked: Story = {
  args: {
    name: "notifications",
    value: "digest",
    children: "Receive the weekly digest",
    inverted: false,
    required: false,
    checked: false,
    onCheckedChange: fn(),
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Checkbox {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByText(String(args.children)));
    await expect(args.onCheckedChange).toHaveBeenCalledTimes(1);
    await expect(args.onCheckedChange).toHaveBeenCalledWith({ checked: true });
  },
};

export const LightOptionalEditableChecked: Story = {
  args: {
    name: "notifications",
    value: "digest",
    children: "Receive the weekly digest",
    inverted: false,
    required: false,
    checked: true,
    onCheckedChange: fn(),
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Checkbox {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByText(String(args.children)));
    await expect(args.onCheckedChange).toHaveBeenCalledTimes(1);
    await expect(args.onCheckedChange).toHaveBeenCalledWith({ checked: false });
  },
};

export const LightOptionalEditableMixed: Story = {
  args: {
    name: "notifications",
    value: "digest",
    children: "Receive the weekly digest",
    inverted: false,
    required: false,
    indeterminate: true,
    checked: false,
    onCheckedChange: fn(),
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Checkbox {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByRole("checkbox");
    await expect(input).toBePartiallyChecked();
    await userEvent.click(canvas.getByText(String(args.children)));
    await expect(args.onCheckedChange).toHaveBeenCalledTimes(1);
    await expect(args.onCheckedChange).toHaveBeenCalledWith({ checked: true });
  },
};

export const LightOptionalReadOnlyUnchecked: Story = {
  args: {
    name: "notifications",
    value: "digest",
    children: "Receive the weekly digest",
    inverted: false,
    required: false,
    readOnly: true,
    checked: false,
    onCheckedChange: fn(),
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Checkbox {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByText(String(args.children)));
    await expect(args.onCheckedChange).not.toHaveBeenCalled();
  },
};

export const LightOptionalReadOnlyChecked: Story = {
  args: {
    name: "notifications",
    value: "digest",
    children: "Receive the weekly digest",
    inverted: false,
    required: false,
    readOnly: true,
    checked: true,
    onCheckedChange: fn(),
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Checkbox {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByText(String(args.children)));
    await expect(args.onCheckedChange).not.toHaveBeenCalled();
  },
};

export const LightOptionalReadOnlyMixed: Story = {
  args: {
    name: "notifications",
    value: "digest",
    children: "Receive the weekly digest",
    inverted: false,
    required: false,
    readOnly: true,
    indeterminate: true,
    checked: false,
    onCheckedChange: fn(),
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Checkbox {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByRole("checkbox");
    await expect(input).toBePartiallyChecked();
    await userEvent.click(canvas.getByText(String(args.children)));
    await expect(args.onCheckedChange).not.toHaveBeenCalled();
  },
};

export const LightOptionalDisabledUnchecked: Story = {
  args: {
    name: "notifications",
    value: "digest",
    children: "Receive the weekly digest",
    inverted: false,
    required: false,
    disabled: true,
    checked: false,
    onCheckedChange: fn(),
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Checkbox {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByRole("checkbox");
    await expect(input).toBeDisabled();
    await userEvent.click(canvas.getByText(String(args.children)));
    await expect(args.onCheckedChange).not.toHaveBeenCalled();
  },
};

export const LightOptionalDisabledChecked: Story = {
  args: {
    name: "notifications",
    value: "digest",
    children: "Receive the weekly digest",
    inverted: false,
    required: false,
    disabled: true,
    checked: true,
    onCheckedChange: fn(),
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Checkbox {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByRole("checkbox");
    await expect(input).toBeDisabled();
    await userEvent.click(canvas.getByText(String(args.children)));
    await expect(args.onCheckedChange).not.toHaveBeenCalled();
  },
};

export const LightOptionalDisabledMixed: Story = {
  args: {
    name: "notifications",
    value: "digest",
    children: "Receive the weekly digest",
    inverted: false,
    required: false,
    disabled: true,
    indeterminate: true,
    checked: false,
    onCheckedChange: fn(),
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Checkbox {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByRole("checkbox");
    await expect(input).toBePartiallyChecked();
    await expect(input).toBeDisabled();
    await userEvent.click(canvas.getByText(String(args.children)));
    await expect(args.onCheckedChange).not.toHaveBeenCalled();
  },
};

export const LightRequiredEditableUnchecked: Story = {
  args: {
    name: "notifications",
    value: "digest",
    children: "Receive the weekly digest",
    inverted: false,
    required: true,
    checked: false,
    onCheckedChange: fn(),
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Checkbox {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByText(String(args.children)));
    await expect(args.onCheckedChange).toHaveBeenCalledTimes(1);
    await expect(args.onCheckedChange).toHaveBeenCalledWith({ checked: true });
  },
};

export const LightRequiredEditableChecked: Story = {
  args: {
    name: "notifications",
    value: "digest",
    children: "Receive the weekly digest",
    inverted: false,
    required: true,
    checked: true,
    onCheckedChange: fn(),
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Checkbox {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByText(String(args.children)));
    await expect(args.onCheckedChange).toHaveBeenCalledTimes(1);
    await expect(args.onCheckedChange).toHaveBeenCalledWith({ checked: false });
  },
};

export const LightRequiredEditableMixed: Story = {
  args: {
    name: "notifications",
    value: "digest",
    children: "Receive the weekly digest",
    inverted: false,
    required: true,
    indeterminate: true,
    checked: false,
    onCheckedChange: fn(),
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Checkbox {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByRole("checkbox");
    await expect(input).toBePartiallyChecked();
    await userEvent.click(canvas.getByText(String(args.children)));
    await expect(args.onCheckedChange).toHaveBeenCalledTimes(1);
    await expect(args.onCheckedChange).toHaveBeenCalledWith({ checked: true });
  },
};

export const LightRequiredReadOnlyUnchecked: Story = {
  args: {
    name: "notifications",
    value: "digest",
    children: "Receive the weekly digest",
    inverted: false,
    required: true,
    readOnly: true,
    checked: false,
    onCheckedChange: fn(),
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Checkbox {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByText(String(args.children)));
    await expect(args.onCheckedChange).not.toHaveBeenCalled();
  },
};

export const LightRequiredReadOnlyChecked: Story = {
  args: {
    name: "notifications",
    value: "digest",
    children: "Receive the weekly digest",
    inverted: false,
    required: true,
    readOnly: true,
    checked: true,
    onCheckedChange: fn(),
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Checkbox {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByText(String(args.children)));
    await expect(args.onCheckedChange).not.toHaveBeenCalled();
  },
};

export const LightRequiredReadOnlyMixed: Story = {
  args: {
    name: "notifications",
    value: "digest",
    children: "Receive the weekly digest",
    inverted: false,
    required: true,
    readOnly: true,
    indeterminate: true,
    checked: false,
    onCheckedChange: fn(),
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Checkbox {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByRole("checkbox");
    await expect(input).toBePartiallyChecked();
    await userEvent.click(canvas.getByText(String(args.children)));
    await expect(args.onCheckedChange).not.toHaveBeenCalled();
  },
};

export const LightRequiredDisabledUnchecked: Story = {
  args: {
    name: "notifications",
    value: "digest",
    children: "Receive the weekly digest",
    inverted: false,
    required: true,
    disabled: true,
    checked: false,
    onCheckedChange: fn(),
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Checkbox {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByRole("checkbox");
    await expect(input).toBeDisabled();
    await userEvent.click(canvas.getByText(String(args.children)));
    await expect(args.onCheckedChange).not.toHaveBeenCalled();
  },
};

export const LightRequiredDisabledChecked: Story = {
  args: {
    name: "notifications",
    value: "digest",
    children: "Receive the weekly digest",
    inverted: false,
    required: true,
    disabled: true,
    checked: true,
    onCheckedChange: fn(),
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Checkbox {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByRole("checkbox");
    await expect(input).toBeDisabled();
    await userEvent.click(canvas.getByText(String(args.children)));
    await expect(args.onCheckedChange).not.toHaveBeenCalled();
  },
};

export const LightRequiredDisabledMixed: Story = {
  args: {
    name: "notifications",
    value: "digest",
    children: "Receive the weekly digest",
    inverted: false,
    required: true,
    disabled: true,
    indeterminate: true,
    checked: false,
    onCheckedChange: fn(),
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Checkbox {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByRole("checkbox");
    await expect(input).toBePartiallyChecked();
    await expect(input).toBeDisabled();
    await userEvent.click(canvas.getByText(String(args.children)));
    await expect(args.onCheckedChange).not.toHaveBeenCalled();
  },
};

export const InvertedOptionalEditableUnchecked: Story = {
  args: {
    name: "notifications",
    value: "digest",
    children: "Receive the weekly digest",
    inverted: true,
    required: false,
    checked: false,
    onCheckedChange: fn(),
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Checkbox {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByText(String(args.children)));
    await expect(args.onCheckedChange).toHaveBeenCalledTimes(1);
    await expect(args.onCheckedChange).toHaveBeenCalledWith({ checked: true });
  },
};

export const InvertedOptionalEditableChecked: Story = {
  args: {
    name: "notifications",
    value: "digest",
    children: "Receive the weekly digest",
    inverted: true,
    required: false,
    checked: true,
    onCheckedChange: fn(),
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Checkbox {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByText(String(args.children)));
    await expect(args.onCheckedChange).toHaveBeenCalledTimes(1);
    await expect(args.onCheckedChange).toHaveBeenCalledWith({ checked: false });
  },
};

export const InvertedOptionalEditableMixed: Story = {
  args: {
    name: "notifications",
    value: "digest",
    children: "Receive the weekly digest",
    inverted: true,
    required: false,
    indeterminate: true,
    checked: false,
    onCheckedChange: fn(),
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Checkbox {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByRole("checkbox");
    await expect(input).toBePartiallyChecked();
    await userEvent.click(canvas.getByText(String(args.children)));
    await expect(args.onCheckedChange).toHaveBeenCalledTimes(1);
    await expect(args.onCheckedChange).toHaveBeenCalledWith({ checked: true });
  },
};

export const InvertedOptionalReadOnlyUnchecked: Story = {
  args: {
    name: "notifications",
    value: "digest",
    children: "Receive the weekly digest",
    inverted: true,
    required: false,
    readOnly: true,
    checked: false,
    onCheckedChange: fn(),
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Checkbox {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByText(String(args.children)));
    await expect(args.onCheckedChange).not.toHaveBeenCalled();
  },
};

export const InvertedOptionalReadOnlyChecked: Story = {
  args: {
    name: "notifications",
    value: "digest",
    children: "Receive the weekly digest",
    inverted: true,
    required: false,
    readOnly: true,
    checked: true,
    onCheckedChange: fn(),
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Checkbox {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByText(String(args.children)));
    await expect(args.onCheckedChange).not.toHaveBeenCalled();
  },
};

export const InvertedOptionalReadOnlyMixed: Story = {
  args: {
    name: "notifications",
    value: "digest",
    children: "Receive the weekly digest",
    inverted: true,
    required: false,
    readOnly: true,
    indeterminate: true,
    checked: false,
    onCheckedChange: fn(),
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Checkbox {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByRole("checkbox");
    await expect(input).toBePartiallyChecked();
    await userEvent.click(canvas.getByText(String(args.children)));
    await expect(args.onCheckedChange).not.toHaveBeenCalled();
  },
};

export const InvertedOptionalDisabledUnchecked: Story = {
  args: {
    name: "notifications",
    value: "digest",
    children: "Receive the weekly digest",
    inverted: true,
    required: false,
    disabled: true,
    checked: false,
    onCheckedChange: fn(),
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Checkbox {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByRole("checkbox");
    await expect(input).toBeDisabled();
    await userEvent.click(canvas.getByText(String(args.children)));
    await expect(args.onCheckedChange).not.toHaveBeenCalled();
  },
};

export const InvertedOptionalDisabledChecked: Story = {
  args: {
    name: "notifications",
    value: "digest",
    children: "Receive the weekly digest",
    inverted: true,
    required: false,
    disabled: true,
    checked: true,
    onCheckedChange: fn(),
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Checkbox {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByRole("checkbox");
    await expect(input).toBeDisabled();
    await userEvent.click(canvas.getByText(String(args.children)));
    await expect(args.onCheckedChange).not.toHaveBeenCalled();
  },
};

export const InvertedOptionalDisabledMixed: Story = {
  args: {
    name: "notifications",
    value: "digest",
    children: "Receive the weekly digest",
    inverted: true,
    required: false,
    disabled: true,
    indeterminate: true,
    checked: false,
    onCheckedChange: fn(),
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Checkbox {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByRole("checkbox");
    await expect(input).toBePartiallyChecked();
    await expect(input).toBeDisabled();
    await userEvent.click(canvas.getByText(String(args.children)));
    await expect(args.onCheckedChange).not.toHaveBeenCalled();
  },
};

export const InvertedRequiredEditableUnchecked: Story = {
  args: {
    name: "notifications",
    value: "digest",
    children: "Receive the weekly digest",
    inverted: true,
    required: true,
    checked: false,
    onCheckedChange: fn(),
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Checkbox {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByText(String(args.children)));
    await expect(args.onCheckedChange).toHaveBeenCalledTimes(1);
    await expect(args.onCheckedChange).toHaveBeenCalledWith({ checked: true });
  },
};

export const InvertedRequiredEditableChecked: Story = {
  args: {
    name: "notifications",
    value: "digest",
    children: "Receive the weekly digest",
    inverted: true,
    required: true,
    checked: true,
    onCheckedChange: fn(),
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Checkbox {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByText(String(args.children)));
    await expect(args.onCheckedChange).toHaveBeenCalledTimes(1);
    await expect(args.onCheckedChange).toHaveBeenCalledWith({ checked: false });
  },
};

export const InvertedRequiredEditableMixed: Story = {
  args: {
    name: "notifications",
    value: "digest",
    children: "Receive the weekly digest",
    inverted: true,
    required: true,
    indeterminate: true,
    checked: false,
    onCheckedChange: fn(),
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Checkbox {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByRole("checkbox");
    await expect(input).toBePartiallyChecked();
    await userEvent.click(canvas.getByText(String(args.children)));
    await expect(args.onCheckedChange).toHaveBeenCalledTimes(1);
    await expect(args.onCheckedChange).toHaveBeenCalledWith({ checked: true });
  },
};

export const InvertedRequiredReadOnlyUnchecked: Story = {
  args: {
    name: "notifications",
    value: "digest",
    children: "Receive the weekly digest",
    inverted: true,
    required: true,
    readOnly: true,
    checked: false,
    onCheckedChange: fn(),
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Checkbox {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByText(String(args.children)));
    await expect(args.onCheckedChange).not.toHaveBeenCalled();
  },
};

export const InvertedRequiredReadOnlyChecked: Story = {
  args: {
    name: "notifications",
    value: "digest",
    children: "Receive the weekly digest",
    inverted: true,
    required: true,
    readOnly: true,
    checked: true,
    onCheckedChange: fn(),
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Checkbox {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByText(String(args.children)));
    await expect(args.onCheckedChange).not.toHaveBeenCalled();
  },
};

export const InvertedRequiredReadOnlyMixed: Story = {
  args: {
    name: "notifications",
    value: "digest",
    children: "Receive the weekly digest",
    inverted: true,
    required: true,
    readOnly: true,
    indeterminate: true,
    checked: false,
    onCheckedChange: fn(),
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Checkbox {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByRole("checkbox");
    await expect(input).toBePartiallyChecked();
    await userEvent.click(canvas.getByText(String(args.children)));
    await expect(args.onCheckedChange).not.toHaveBeenCalled();
  },
};

export const InvertedRequiredDisabledUnchecked: Story = {
  args: {
    name: "notifications",
    value: "digest",
    children: "Receive the weekly digest",
    inverted: true,
    required: true,
    disabled: true,
    checked: false,
    onCheckedChange: fn(),
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Checkbox {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByRole("checkbox");
    await expect(input).toBeDisabled();
    await userEvent.click(canvas.getByText(String(args.children)));
    await expect(args.onCheckedChange).not.toHaveBeenCalled();
  },
};

export const InvertedRequiredDisabledChecked: Story = {
  args: {
    name: "notifications",
    value: "digest",
    children: "Receive the weekly digest",
    inverted: true,
    required: true,
    disabled: true,
    checked: true,
    onCheckedChange: fn(),
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Checkbox {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByRole("checkbox");
    await expect(input).toBeDisabled();
    await userEvent.click(canvas.getByText(String(args.children)));
    await expect(args.onCheckedChange).not.toHaveBeenCalled();
  },
};

export const InvertedRequiredDisabledMixed: Story = {
  args: {
    name: "notifications",
    value: "digest",
    children: "Receive the weekly digest",
    inverted: true,
    required: true,
    disabled: true,
    indeterminate: true,
    checked: false,
    onCheckedChange: fn(),
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Checkbox {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByRole("checkbox");
    await expect(input).toBePartiallyChecked();
    await expect(input).toBeDisabled();
    await userEvent.click(canvas.getByText(String(args.children)));
    await expect(args.onCheckedChange).not.toHaveBeenCalled();
  },
};
