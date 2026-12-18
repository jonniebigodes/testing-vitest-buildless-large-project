import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";
import Input from "./Input";
import { Label } from "./index";

const meta = {
  title: "Components/Form/Input",
  component: Input,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    inverted: {
      control: "boolean",
      description: "Renders the input in inverted colors",
    },
    placeholder: {
      control: "text",
      description: "Placeholder text for the input",
    },
    type: {
      control: "select",
      options: ["text", "email", "password", "number", "tel", "url"],
      description: "Input type",
    },
  },
} satisfies Meta<typeof Input>;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * Default input with no placeholder
 */
export const Default: Story = {
  args: {
    inverted: false,
    type: "text",
  },
  render: (args) => (
    <div css={{ minWidth: "300px", padding: "16px" }}>
      <Input {...args} />
    </div>
  ),
};

/**
 * Input with placeholder text
 */
export const WithPlaceholder: Story = {
  args: {
    placeholder: "Enter your email",
    type: "email",
    inverted: false,
  },
  render: (args) => (
    <div css={{ minWidth: "300px", padding: "16px" }}>
      <Input {...args} />
    </div>
  ),
};

/**
 * Input with inverted colors (dark mode)
 */
export const Inverted: Story = {
  args: {
    placeholder: "Enter text",
    inverted: true,
    type: "text",
  },
  render: (args) => (
    <div
      css={{
        minWidth: "300px",
        padding: "32px",
        backgroundColor: "#111827",
        borderRadius: "8px",
      }}
    >
      <Input {...args} />
    </div>
  ),
};

/**
 * Password input with placeholder
 */
export const PasswordInput: Story = {
  args: {
    placeholder: "Enter your password",
    type: "password",
    inverted: false,
  },
  render: (args) => (
    <div css={{ minWidth: "300px", padding: "16px" }}>
      <Input {...args} />
    </div>
  ),
};

/**
 * Number input with placeholder
 */
export const NumberInput: Story = {
  args: {
    placeholder: "Enter a number",
    type: "number",
    inverted: false,
  },
  render: (args) => (
    <div css={{ minWidth: "300px", padding: "16px" }}>
      <Input {...args} />
    </div>
  ),
};

/**
 * Input with label
 */
export const WithLabel: Story = {
  args: {
    placeholder: "john@example.com",
    type: "email",
    inverted: false,
  },
  render: (args) => (
    <div css={{ minWidth: "300px", padding: "16px" }}>
      <Label htmlFor="email-input">Email Address</Label>
      <Input id="email-input" {...args} />
    </div>
  ),
};

/**
 * Inverted input with label
 */
export const InvertedWithLabel: Story = {
  args: {
    placeholder: "Enter your username",
    type: "text",
    inverted: true,
  },
  render: (args) => (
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
      <Input id="username-input" {...args} />
    </div>
  ),
};

/**
 * Multiple inputs in a form
 */
export const FormExample: Story = {
  render: () => (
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
    </form>
  ),
};

/**
 * Disabled input
 */
export const Disabled: Story = {
  args: {
    placeholder: "Disabled input",
    type: "text",
    disabled: true,
    inverted: false,
  },
  render: (args) => (
    <div css={{ minWidth: "300px", padding: "16px" }}>
      <Label htmlFor="disabled-input">Disabled Field</Label>
      <Input id="disabled-input" {...args} />
    </div>
  ),
};

/**
 * Input with default value
 */
export const WithValue: Story = {
  args: {
    placeholder: "Enter text",
    type: "text",
    defaultValue: "Pre-filled value",
    inverted: false,
  },
  render: (args) => (
    <div css={{ minWidth: "300px", padding: "16px" }}>
      <Label htmlFor="value-input">Pre-filled Input</Label>
      <Input id="value-input" {...args} />
    </div>
  ),
};

// Prop permutations
export const TextLightEditableOptional: Story = {
  args: {
    name: "field",
    "aria-label": "Workspace name",
    type: "text",
    placeholder: "Workspace name",
    inverted: false,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Input {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByLabelText(String(args["aria-label"]));
    await userEvent.type(input, "abcdef");
    await expect(input).toHaveValue("abcdef");
  },
};

export const TextLightEditableRequired: Story = {
  args: {
    name: "field",
    "aria-label": "Workspace name",
    type: "text",
    placeholder: "Workspace name",
    inverted: false,
    required: true,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Input {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByLabelText(String(args["aria-label"]));
    await expect(input).toBeRequired();
    await userEvent.type(input, "abcdef");
    await expect(input).toHaveValue("abcdef");
  },
};

export const TextLightReadOnlyOptional: Story = {
  args: {
    name: "field",
    "aria-label": "Workspace name",
    type: "text",
    placeholder: "Workspace name",
    inverted: false,
    readOnly: true,
    defaultValue: "example",
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Input {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByLabelText(String(args["aria-label"]));
    await userEvent.type(input, "abcdef");
    await expect(input).toHaveValue("example");
  },
};

export const TextLightReadOnlyRequired: Story = {
  args: {
    name: "field",
    "aria-label": "Workspace name",
    type: "text",
    placeholder: "Workspace name",
    inverted: false,
    readOnly: true,
    defaultValue: "example",
    required: true,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Input {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByLabelText(String(args["aria-label"]));
    await expect(input).toBeRequired();
    await userEvent.type(input, "abcdef");
    await expect(input).toHaveValue("example");
  },
};

export const TextLightDisabledOptional: Story = {
  args: {
    name: "field",
    "aria-label": "Workspace name",
    type: "text",
    placeholder: "Workspace name",
    inverted: false,
    disabled: true,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Input {...args} />
    </div>
  ),
  play: async ({ args, canvas }) => {
    const input = canvas.getByLabelText(String(args["aria-label"]));
    await expect(input).toBeDisabled();
  },
};

export const TextLightDisabledRequired: Story = {
  args: {
    name: "field",
    "aria-label": "Workspace name",
    type: "text",
    placeholder: "Workspace name",
    inverted: false,
    disabled: true,
    required: true,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Input {...args} />
    </div>
  ),
  play: async ({ args, canvas }) => {
    const input = canvas.getByLabelText(String(args["aria-label"]));
    await expect(input).toBeDisabled();
  },
};

export const TextLightLimitedLengthOptional: Story = {
  args: {
    name: "field",
    "aria-label": "Workspace name",
    type: "text",
    placeholder: "Workspace name",
    inverted: false,
    maxLength: 3,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Input {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByLabelText(String(args["aria-label"]));
    await expect(input).toHaveAttribute("maxlength", "3");
    await userEvent.type(input, "abcdef");
    await expect(input).toHaveValue("abc");
  },
};

export const TextLightLimitedLengthRequired: Story = {
  args: {
    name: "field",
    "aria-label": "Workspace name",
    type: "text",
    placeholder: "Workspace name",
    inverted: false,
    maxLength: 3,
    required: true,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Input {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByLabelText(String(args["aria-label"]));
    await expect(input).toBeRequired();
    await expect(input).toHaveAttribute("maxlength", "3");
    await userEvent.type(input, "abcdef");
    await expect(input).toHaveValue("abc");
  },
};

export const TextLightInvalidOptional: Story = {
  args: {
    name: "field",
    "aria-label": "Workspace name",
    type: "text",
    placeholder: "Workspace name",
    inverted: false,
    "aria-invalid": true,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Input {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByLabelText(String(args["aria-label"]));
    await userEvent.type(input, "abcdef");
    await expect(input).toHaveValue("abcdef");
  },
};

export const TextLightInvalidRequired: Story = {
  args: {
    name: "field",
    "aria-label": "Workspace name",
    type: "text",
    placeholder: "Workspace name",
    inverted: false,
    "aria-invalid": true,
    required: true,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Input {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByLabelText(String(args["aria-label"]));
    await expect(input).toBeRequired();
    await userEvent.type(input, "abcdef");
    await expect(input).toHaveValue("abcdef");
  },
};

export const TextInvertedEditableOptional: Story = {
  args: {
    name: "field",
    "aria-label": "Workspace name",
    type: "text",
    placeholder: "Workspace name",
    inverted: true,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Input {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByLabelText(String(args["aria-label"]));
    await userEvent.type(input, "abcdef");
    await expect(input).toHaveValue("abcdef");
  },
};

export const TextInvertedEditableRequired: Story = {
  args: {
    name: "field",
    "aria-label": "Workspace name",
    type: "text",
    placeholder: "Workspace name",
    inverted: true,
    required: true,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Input {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByLabelText(String(args["aria-label"]));
    await expect(input).toBeRequired();
    await userEvent.type(input, "abcdef");
    await expect(input).toHaveValue("abcdef");
  },
};

export const TextInvertedReadOnlyOptional: Story = {
  args: {
    name: "field",
    "aria-label": "Workspace name",
    type: "text",
    placeholder: "Workspace name",
    inverted: true,
    readOnly: true,
    defaultValue: "example",
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Input {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByLabelText(String(args["aria-label"]));
    await userEvent.type(input, "abcdef");
    await expect(input).toHaveValue("example");
  },
};

export const TextInvertedReadOnlyRequired: Story = {
  args: {
    name: "field",
    "aria-label": "Workspace name",
    type: "text",
    placeholder: "Workspace name",
    inverted: true,
    readOnly: true,
    defaultValue: "example",
    required: true,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Input {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByLabelText(String(args["aria-label"]));
    await expect(input).toBeRequired();
    await userEvent.type(input, "abcdef");
    await expect(input).toHaveValue("example");
  },
};

export const TextInvertedDisabledOptional: Story = {
  args: {
    name: "field",
    "aria-label": "Workspace name",
    type: "text",
    placeholder: "Workspace name",
    inverted: true,
    disabled: true,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Input {...args} />
    </div>
  ),
  play: async ({ args, canvas }) => {
    const input = canvas.getByLabelText(String(args["aria-label"]));
    await expect(input).toBeDisabled();
  },
};

export const TextInvertedDisabledRequired: Story = {
  args: {
    name: "field",
    "aria-label": "Workspace name",
    type: "text",
    placeholder: "Workspace name",
    inverted: true,
    disabled: true,
    required: true,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Input {...args} />
    </div>
  ),
  play: async ({ args, canvas }) => {
    const input = canvas.getByLabelText(String(args["aria-label"]));
    await expect(input).toBeDisabled();
  },
};

export const TextInvertedLimitedLengthOptional: Story = {
  args: {
    name: "field",
    "aria-label": "Workspace name",
    type: "text",
    placeholder: "Workspace name",
    inverted: true,
    maxLength: 3,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Input {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByLabelText(String(args["aria-label"]));
    await expect(input).toHaveAttribute("maxlength", "3");
    await userEvent.type(input, "abcdef");
    await expect(input).toHaveValue("abc");
  },
};

export const TextInvertedLimitedLengthRequired: Story = {
  args: {
    name: "field",
    "aria-label": "Workspace name",
    type: "text",
    placeholder: "Workspace name",
    inverted: true,
    maxLength: 3,
    required: true,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Input {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByLabelText(String(args["aria-label"]));
    await expect(input).toBeRequired();
    await expect(input).toHaveAttribute("maxlength", "3");
    await userEvent.type(input, "abcdef");
    await expect(input).toHaveValue("abc");
  },
};

export const TextInvertedInvalidOptional: Story = {
  args: {
    name: "field",
    "aria-label": "Workspace name",
    type: "text",
    placeholder: "Workspace name",
    inverted: true,
    "aria-invalid": true,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Input {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByLabelText(String(args["aria-label"]));
    await userEvent.type(input, "abcdef");
    await expect(input).toHaveValue("abcdef");
  },
};

export const TextInvertedInvalidRequired: Story = {
  args: {
    name: "field",
    "aria-label": "Workspace name",
    type: "text",
    placeholder: "Workspace name",
    inverted: true,
    "aria-invalid": true,
    required: true,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Input {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByLabelText(String(args["aria-label"]));
    await expect(input).toBeRequired();
    await userEvent.type(input, "abcdef");
    await expect(input).toHaveValue("abcdef");
  },
};

export const SearchLightEditableOptional: Story = {
  args: {
    name: "field",
    "aria-label": "Search files",
    type: "search",
    placeholder: "Search files",
    inverted: false,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Input {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByLabelText(String(args["aria-label"]));
    await userEvent.type(input, "abcdef");
    await expect(input).toHaveValue("abcdef");
  },
};

export const SearchLightEditableRequired: Story = {
  args: {
    name: "field",
    "aria-label": "Search files",
    type: "search",
    placeholder: "Search files",
    inverted: false,
    required: true,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Input {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByLabelText(String(args["aria-label"]));
    await expect(input).toBeRequired();
    await userEvent.type(input, "abcdef");
    await expect(input).toHaveValue("abcdef");
  },
};

export const SearchLightReadOnlyOptional: Story = {
  args: {
    name: "field",
    "aria-label": "Search files",
    type: "search",
    placeholder: "Search files",
    inverted: false,
    readOnly: true,
    defaultValue: "example",
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Input {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByLabelText(String(args["aria-label"]));
    await userEvent.type(input, "abcdef");
    await expect(input).toHaveValue("example");
  },
};

export const SearchLightReadOnlyRequired: Story = {
  args: {
    name: "field",
    "aria-label": "Search files",
    type: "search",
    placeholder: "Search files",
    inverted: false,
    readOnly: true,
    defaultValue: "example",
    required: true,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Input {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByLabelText(String(args["aria-label"]));
    await expect(input).toBeRequired();
    await userEvent.type(input, "abcdef");
    await expect(input).toHaveValue("example");
  },
};

export const SearchLightDisabledOptional: Story = {
  args: {
    name: "field",
    "aria-label": "Search files",
    type: "search",
    placeholder: "Search files",
    inverted: false,
    disabled: true,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Input {...args} />
    </div>
  ),
  play: async ({ args, canvas }) => {
    const input = canvas.getByLabelText(String(args["aria-label"]));
    await expect(input).toBeDisabled();
  },
};

export const SearchLightDisabledRequired: Story = {
  args: {
    name: "field",
    "aria-label": "Search files",
    type: "search",
    placeholder: "Search files",
    inverted: false,
    disabled: true,
    required: true,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Input {...args} />
    </div>
  ),
  play: async ({ args, canvas }) => {
    const input = canvas.getByLabelText(String(args["aria-label"]));
    await expect(input).toBeDisabled();
  },
};

export const SearchLightLimitedLengthOptional: Story = {
  args: {
    name: "field",
    "aria-label": "Search files",
    type: "search",
    placeholder: "Search files",
    inverted: false,
    maxLength: 3,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Input {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByLabelText(String(args["aria-label"]));
    await expect(input).toHaveAttribute("maxlength", "3");
    await userEvent.type(input, "abcdef");
    await expect(input).toHaveValue("abc");
  },
};

export const SearchLightLimitedLengthRequired: Story = {
  args: {
    name: "field",
    "aria-label": "Search files",
    type: "search",
    placeholder: "Search files",
    inverted: false,
    maxLength: 3,
    required: true,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Input {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByLabelText(String(args["aria-label"]));
    await expect(input).toBeRequired();
    await expect(input).toHaveAttribute("maxlength", "3");
    await userEvent.type(input, "abcdef");
    await expect(input).toHaveValue("abc");
  },
};

export const SearchLightInvalidOptional: Story = {
  args: {
    name: "field",
    "aria-label": "Search files",
    type: "search",
    placeholder: "Search files",
    inverted: false,
    "aria-invalid": true,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Input {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByLabelText(String(args["aria-label"]));
    await userEvent.type(input, "abcdef");
    await expect(input).toHaveValue("abcdef");
  },
};

export const SearchLightInvalidRequired: Story = {
  args: {
    name: "field",
    "aria-label": "Search files",
    type: "search",
    placeholder: "Search files",
    inverted: false,
    "aria-invalid": true,
    required: true,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Input {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByLabelText(String(args["aria-label"]));
    await expect(input).toBeRequired();
    await userEvent.type(input, "abcdef");
    await expect(input).toHaveValue("abcdef");
  },
};

export const SearchInvertedEditableOptional: Story = {
  args: {
    name: "field",
    "aria-label": "Search files",
    type: "search",
    placeholder: "Search files",
    inverted: true,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Input {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByLabelText(String(args["aria-label"]));
    await userEvent.type(input, "abcdef");
    await expect(input).toHaveValue("abcdef");
  },
};

export const SearchInvertedEditableRequired: Story = {
  args: {
    name: "field",
    "aria-label": "Search files",
    type: "search",
    placeholder: "Search files",
    inverted: true,
    required: true,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Input {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByLabelText(String(args["aria-label"]));
    await expect(input).toBeRequired();
    await userEvent.type(input, "abcdef");
    await expect(input).toHaveValue("abcdef");
  },
};

export const SearchInvertedReadOnlyOptional: Story = {
  args: {
    name: "field",
    "aria-label": "Search files",
    type: "search",
    placeholder: "Search files",
    inverted: true,
    readOnly: true,
    defaultValue: "example",
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Input {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByLabelText(String(args["aria-label"]));
    await userEvent.type(input, "abcdef");
    await expect(input).toHaveValue("example");
  },
};

export const SearchInvertedReadOnlyRequired: Story = {
  args: {
    name: "field",
    "aria-label": "Search files",
    type: "search",
    placeholder: "Search files",
    inverted: true,
    readOnly: true,
    defaultValue: "example",
    required: true,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Input {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByLabelText(String(args["aria-label"]));
    await expect(input).toBeRequired();
    await userEvent.type(input, "abcdef");
    await expect(input).toHaveValue("example");
  },
};

export const SearchInvertedDisabledOptional: Story = {
  args: {
    name: "field",
    "aria-label": "Search files",
    type: "search",
    placeholder: "Search files",
    inverted: true,
    disabled: true,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Input {...args} />
    </div>
  ),
  play: async ({ args, canvas }) => {
    const input = canvas.getByLabelText(String(args["aria-label"]));
    await expect(input).toBeDisabled();
  },
};

export const SearchInvertedDisabledRequired: Story = {
  args: {
    name: "field",
    "aria-label": "Search files",
    type: "search",
    placeholder: "Search files",
    inverted: true,
    disabled: true,
    required: true,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Input {...args} />
    </div>
  ),
  play: async ({ args, canvas }) => {
    const input = canvas.getByLabelText(String(args["aria-label"]));
    await expect(input).toBeDisabled();
  },
};

export const SearchInvertedLimitedLengthOptional: Story = {
  args: {
    name: "field",
    "aria-label": "Search files",
    type: "search",
    placeholder: "Search files",
    inverted: true,
    maxLength: 3,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Input {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByLabelText(String(args["aria-label"]));
    await expect(input).toHaveAttribute("maxlength", "3");
    await userEvent.type(input, "abcdef");
    await expect(input).toHaveValue("abc");
  },
};

export const SearchInvertedLimitedLengthRequired: Story = {
  args: {
    name: "field",
    "aria-label": "Search files",
    type: "search",
    placeholder: "Search files",
    inverted: true,
    maxLength: 3,
    required: true,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Input {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByLabelText(String(args["aria-label"]));
    await expect(input).toBeRequired();
    await expect(input).toHaveAttribute("maxlength", "3");
    await userEvent.type(input, "abcdef");
    await expect(input).toHaveValue("abc");
  },
};

export const SearchInvertedInvalidOptional: Story = {
  args: {
    name: "field",
    "aria-label": "Search files",
    type: "search",
    placeholder: "Search files",
    inverted: true,
    "aria-invalid": true,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Input {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByLabelText(String(args["aria-label"]));
    await userEvent.type(input, "abcdef");
    await expect(input).toHaveValue("abcdef");
  },
};

export const SearchInvertedInvalidRequired: Story = {
  args: {
    name: "field",
    "aria-label": "Search files",
    type: "search",
    placeholder: "Search files",
    inverted: true,
    "aria-invalid": true,
    required: true,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Input {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByLabelText(String(args["aria-label"]));
    await expect(input).toBeRequired();
    await userEvent.type(input, "abcdef");
    await expect(input).toHaveValue("abcdef");
  },
};

export const EmailLightEditableOptional: Story = {
  args: {
    name: "field",
    "aria-label": "Email address",
    type: "email",
    placeholder: "you@example.com",
    inverted: false,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Input {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByLabelText(String(args["aria-label"]));
    await userEvent.type(input, "abcdef");
    await expect(input).toHaveValue("abcdef");
  },
};

export const EmailLightEditableRequired: Story = {
  args: {
    name: "field",
    "aria-label": "Email address",
    type: "email",
    placeholder: "you@example.com",
    inverted: false,
    required: true,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Input {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByLabelText(String(args["aria-label"]));
    await expect(input).toBeRequired();
    await userEvent.type(input, "abcdef");
    await expect(input).toHaveValue("abcdef");
  },
};

export const EmailLightReadOnlyOptional: Story = {
  args: {
    name: "field",
    "aria-label": "Email address",
    type: "email",
    placeholder: "you@example.com",
    inverted: false,
    readOnly: true,
    defaultValue: "example",
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Input {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByLabelText(String(args["aria-label"]));
    await userEvent.type(input, "abcdef");
    await expect(input).toHaveValue("example");
  },
};

export const EmailLightReadOnlyRequired: Story = {
  args: {
    name: "field",
    "aria-label": "Email address",
    type: "email",
    placeholder: "you@example.com",
    inverted: false,
    readOnly: true,
    defaultValue: "example",
    required: true,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Input {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByLabelText(String(args["aria-label"]));
    await expect(input).toBeRequired();
    await userEvent.type(input, "abcdef");
    await expect(input).toHaveValue("example");
  },
};

export const EmailLightDisabledOptional: Story = {
  args: {
    name: "field",
    "aria-label": "Email address",
    type: "email",
    placeholder: "you@example.com",
    inverted: false,
    disabled: true,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Input {...args} />
    </div>
  ),
  play: async ({ args, canvas }) => {
    const input = canvas.getByLabelText(String(args["aria-label"]));
    await expect(input).toBeDisabled();
  },
};

export const EmailLightDisabledRequired: Story = {
  args: {
    name: "field",
    "aria-label": "Email address",
    type: "email",
    placeholder: "you@example.com",
    inverted: false,
    disabled: true,
    required: true,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Input {...args} />
    </div>
  ),
  play: async ({ args, canvas }) => {
    const input = canvas.getByLabelText(String(args["aria-label"]));
    await expect(input).toBeDisabled();
  },
};

export const EmailLightLimitedLengthOptional: Story = {
  args: {
    name: "field",
    "aria-label": "Email address",
    type: "email",
    placeholder: "you@example.com",
    inverted: false,
    maxLength: 3,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Input {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByLabelText(String(args["aria-label"]));
    await expect(input).toHaveAttribute("maxlength", "3");
    await userEvent.type(input, "abcdef");
    await expect(input).toHaveValue("abc");
  },
};

export const EmailLightLimitedLengthRequired: Story = {
  args: {
    name: "field",
    "aria-label": "Email address",
    type: "email",
    placeholder: "you@example.com",
    inverted: false,
    maxLength: 3,
    required: true,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Input {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByLabelText(String(args["aria-label"]));
    await expect(input).toBeRequired();
    await expect(input).toHaveAttribute("maxlength", "3");
    await userEvent.type(input, "abcdef");
    await expect(input).toHaveValue("abc");
  },
};

export const EmailLightInvalidOptional: Story = {
  args: {
    name: "field",
    "aria-label": "Email address",
    type: "email",
    placeholder: "you@example.com",
    inverted: false,
    "aria-invalid": true,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Input {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByLabelText(String(args["aria-label"]));
    await userEvent.type(input, "abcdef");
    await expect(input).toHaveValue("abcdef");
  },
};

export const EmailLightInvalidRequired: Story = {
  args: {
    name: "field",
    "aria-label": "Email address",
    type: "email",
    placeholder: "you@example.com",
    inverted: false,
    "aria-invalid": true,
    required: true,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Input {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByLabelText(String(args["aria-label"]));
    await expect(input).toBeRequired();
    await userEvent.type(input, "abcdef");
    await expect(input).toHaveValue("abcdef");
  },
};

export const EmailInvertedEditableOptional: Story = {
  args: {
    name: "field",
    "aria-label": "Email address",
    type: "email",
    placeholder: "you@example.com",
    inverted: true,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Input {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByLabelText(String(args["aria-label"]));
    await userEvent.type(input, "abcdef");
    await expect(input).toHaveValue("abcdef");
  },
};

export const EmailInvertedEditableRequired: Story = {
  args: {
    name: "field",
    "aria-label": "Email address",
    type: "email",
    placeholder: "you@example.com",
    inverted: true,
    required: true,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Input {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByLabelText(String(args["aria-label"]));
    await expect(input).toBeRequired();
    await userEvent.type(input, "abcdef");
    await expect(input).toHaveValue("abcdef");
  },
};

export const EmailInvertedReadOnlyOptional: Story = {
  args: {
    name: "field",
    "aria-label": "Email address",
    type: "email",
    placeholder: "you@example.com",
    inverted: true,
    readOnly: true,
    defaultValue: "example",
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Input {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByLabelText(String(args["aria-label"]));
    await userEvent.type(input, "abcdef");
    await expect(input).toHaveValue("example");
  },
};

export const EmailInvertedReadOnlyRequired: Story = {
  args: {
    name: "field",
    "aria-label": "Email address",
    type: "email",
    placeholder: "you@example.com",
    inverted: true,
    readOnly: true,
    defaultValue: "example",
    required: true,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Input {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByLabelText(String(args["aria-label"]));
    await expect(input).toBeRequired();
    await userEvent.type(input, "abcdef");
    await expect(input).toHaveValue("example");
  },
};

export const EmailInvertedDisabledOptional: Story = {
  args: {
    name: "field",
    "aria-label": "Email address",
    type: "email",
    placeholder: "you@example.com",
    inverted: true,
    disabled: true,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Input {...args} />
    </div>
  ),
  play: async ({ args, canvas }) => {
    const input = canvas.getByLabelText(String(args["aria-label"]));
    await expect(input).toBeDisabled();
  },
};

export const EmailInvertedDisabledRequired: Story = {
  args: {
    name: "field",
    "aria-label": "Email address",
    type: "email",
    placeholder: "you@example.com",
    inverted: true,
    disabled: true,
    required: true,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Input {...args} />
    </div>
  ),
  play: async ({ args, canvas }) => {
    const input = canvas.getByLabelText(String(args["aria-label"]));
    await expect(input).toBeDisabled();
  },
};

export const EmailInvertedLimitedLengthOptional: Story = {
  args: {
    name: "field",
    "aria-label": "Email address",
    type: "email",
    placeholder: "you@example.com",
    inverted: true,
    maxLength: 3,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Input {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByLabelText(String(args["aria-label"]));
    await expect(input).toHaveAttribute("maxlength", "3");
    await userEvent.type(input, "abcdef");
    await expect(input).toHaveValue("abc");
  },
};

export const EmailInvertedLimitedLengthRequired: Story = {
  args: {
    name: "field",
    "aria-label": "Email address",
    type: "email",
    placeholder: "you@example.com",
    inverted: true,
    maxLength: 3,
    required: true,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Input {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByLabelText(String(args["aria-label"]));
    await expect(input).toBeRequired();
    await expect(input).toHaveAttribute("maxlength", "3");
    await userEvent.type(input, "abcdef");
    await expect(input).toHaveValue("abc");
  },
};

export const EmailInvertedInvalidOptional: Story = {
  args: {
    name: "field",
    "aria-label": "Email address",
    type: "email",
    placeholder: "you@example.com",
    inverted: true,
    "aria-invalid": true,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Input {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByLabelText(String(args["aria-label"]));
    await userEvent.type(input, "abcdef");
    await expect(input).toHaveValue("abcdef");
  },
};

export const EmailInvertedInvalidRequired: Story = {
  args: {
    name: "field",
    "aria-label": "Email address",
    type: "email",
    placeholder: "you@example.com",
    inverted: true,
    "aria-invalid": true,
    required: true,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Input {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByLabelText(String(args["aria-label"]));
    await expect(input).toBeRequired();
    await userEvent.type(input, "abcdef");
    await expect(input).toHaveValue("abcdef");
  },
};

export const PasswordLightEditableOptional: Story = {
  args: {
    name: "field",
    "aria-label": "Password",
    type: "password",
    placeholder: "Enter a password",
    inverted: false,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Input {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByLabelText(String(args["aria-label"]));
    await userEvent.type(input, "abcdef");
    await expect(input).toHaveValue("abcdef");
  },
};

export const PasswordLightEditableRequired: Story = {
  args: {
    name: "field",
    "aria-label": "Password",
    type: "password",
    placeholder: "Enter a password",
    inverted: false,
    required: true,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Input {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByLabelText(String(args["aria-label"]));
    await expect(input).toBeRequired();
    await userEvent.type(input, "abcdef");
    await expect(input).toHaveValue("abcdef");
  },
};

export const PasswordLightReadOnlyOptional: Story = {
  args: {
    name: "field",
    "aria-label": "Password",
    type: "password",
    placeholder: "Enter a password",
    inverted: false,
    readOnly: true,
    defaultValue: "example",
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Input {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByLabelText(String(args["aria-label"]));
    await userEvent.type(input, "abcdef");
    await expect(input).toHaveValue("example");
  },
};

export const PasswordLightReadOnlyRequired: Story = {
  args: {
    name: "field",
    "aria-label": "Password",
    type: "password",
    placeholder: "Enter a password",
    inverted: false,
    readOnly: true,
    defaultValue: "example",
    required: true,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Input {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByLabelText(String(args["aria-label"]));
    await expect(input).toBeRequired();
    await userEvent.type(input, "abcdef");
    await expect(input).toHaveValue("example");
  },
};

export const PasswordLightDisabledOptional: Story = {
  args: {
    name: "field",
    "aria-label": "Password",
    type: "password",
    placeholder: "Enter a password",
    inverted: false,
    disabled: true,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Input {...args} />
    </div>
  ),
  play: async ({ args, canvas }) => {
    const input = canvas.getByLabelText(String(args["aria-label"]));
    await expect(input).toBeDisabled();
  },
};

export const PasswordLightDisabledRequired: Story = {
  args: {
    name: "field",
    "aria-label": "Password",
    type: "password",
    placeholder: "Enter a password",
    inverted: false,
    disabled: true,
    required: true,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Input {...args} />
    </div>
  ),
  play: async ({ args, canvas }) => {
    const input = canvas.getByLabelText(String(args["aria-label"]));
    await expect(input).toBeDisabled();
  },
};

export const PasswordLightLimitedLengthOptional: Story = {
  args: {
    name: "field",
    "aria-label": "Password",
    type: "password",
    placeholder: "Enter a password",
    inverted: false,
    maxLength: 3,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Input {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByLabelText(String(args["aria-label"]));
    await expect(input).toHaveAttribute("maxlength", "3");
    await userEvent.type(input, "abcdef");
    await expect(input).toHaveValue("abc");
  },
};

export const PasswordLightLimitedLengthRequired: Story = {
  args: {
    name: "field",
    "aria-label": "Password",
    type: "password",
    placeholder: "Enter a password",
    inverted: false,
    maxLength: 3,
    required: true,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Input {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByLabelText(String(args["aria-label"]));
    await expect(input).toBeRequired();
    await expect(input).toHaveAttribute("maxlength", "3");
    await userEvent.type(input, "abcdef");
    await expect(input).toHaveValue("abc");
  },
};

export const PasswordLightInvalidOptional: Story = {
  args: {
    name: "field",
    "aria-label": "Password",
    type: "password",
    placeholder: "Enter a password",
    inverted: false,
    "aria-invalid": true,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Input {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByLabelText(String(args["aria-label"]));
    await userEvent.type(input, "abcdef");
    await expect(input).toHaveValue("abcdef");
  },
};

export const PasswordLightInvalidRequired: Story = {
  args: {
    name: "field",
    "aria-label": "Password",
    type: "password",
    placeholder: "Enter a password",
    inverted: false,
    "aria-invalid": true,
    required: true,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Input {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByLabelText(String(args["aria-label"]));
    await expect(input).toBeRequired();
    await userEvent.type(input, "abcdef");
    await expect(input).toHaveValue("abcdef");
  },
};

export const PasswordInvertedEditableOptional: Story = {
  args: {
    name: "field",
    "aria-label": "Password",
    type: "password",
    placeholder: "Enter a password",
    inverted: true,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Input {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByLabelText(String(args["aria-label"]));
    await userEvent.type(input, "abcdef");
    await expect(input).toHaveValue("abcdef");
  },
};

export const PasswordInvertedEditableRequired: Story = {
  args: {
    name: "field",
    "aria-label": "Password",
    type: "password",
    placeholder: "Enter a password",
    inverted: true,
    required: true,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Input {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByLabelText(String(args["aria-label"]));
    await expect(input).toBeRequired();
    await userEvent.type(input, "abcdef");
    await expect(input).toHaveValue("abcdef");
  },
};

export const PasswordInvertedReadOnlyOptional: Story = {
  args: {
    name: "field",
    "aria-label": "Password",
    type: "password",
    placeholder: "Enter a password",
    inverted: true,
    readOnly: true,
    defaultValue: "example",
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Input {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByLabelText(String(args["aria-label"]));
    await userEvent.type(input, "abcdef");
    await expect(input).toHaveValue("example");
  },
};

export const PasswordInvertedReadOnlyRequired: Story = {
  args: {
    name: "field",
    "aria-label": "Password",
    type: "password",
    placeholder: "Enter a password",
    inverted: true,
    readOnly: true,
    defaultValue: "example",
    required: true,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Input {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByLabelText(String(args["aria-label"]));
    await expect(input).toBeRequired();
    await userEvent.type(input, "abcdef");
    await expect(input).toHaveValue("example");
  },
};

export const PasswordInvertedDisabledOptional: Story = {
  args: {
    name: "field",
    "aria-label": "Password",
    type: "password",
    placeholder: "Enter a password",
    inverted: true,
    disabled: true,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Input {...args} />
    </div>
  ),
  play: async ({ args, canvas }) => {
    const input = canvas.getByLabelText(String(args["aria-label"]));
    await expect(input).toBeDisabled();
  },
};

export const PasswordInvertedDisabledRequired: Story = {
  args: {
    name: "field",
    "aria-label": "Password",
    type: "password",
    placeholder: "Enter a password",
    inverted: true,
    disabled: true,
    required: true,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Input {...args} />
    </div>
  ),
  play: async ({ args, canvas }) => {
    const input = canvas.getByLabelText(String(args["aria-label"]));
    await expect(input).toBeDisabled();
  },
};

export const PasswordInvertedLimitedLengthOptional: Story = {
  args: {
    name: "field",
    "aria-label": "Password",
    type: "password",
    placeholder: "Enter a password",
    inverted: true,
    maxLength: 3,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Input {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByLabelText(String(args["aria-label"]));
    await expect(input).toHaveAttribute("maxlength", "3");
    await userEvent.type(input, "abcdef");
    await expect(input).toHaveValue("abc");
  },
};

export const PasswordInvertedLimitedLengthRequired: Story = {
  args: {
    name: "field",
    "aria-label": "Password",
    type: "password",
    placeholder: "Enter a password",
    inverted: true,
    maxLength: 3,
    required: true,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Input {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByLabelText(String(args["aria-label"]));
    await expect(input).toBeRequired();
    await expect(input).toHaveAttribute("maxlength", "3");
    await userEvent.type(input, "abcdef");
    await expect(input).toHaveValue("abc");
  },
};

export const PasswordInvertedInvalidOptional: Story = {
  args: {
    name: "field",
    "aria-label": "Password",
    type: "password",
    placeholder: "Enter a password",
    inverted: true,
    "aria-invalid": true,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Input {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByLabelText(String(args["aria-label"]));
    await userEvent.type(input, "abcdef");
    await expect(input).toHaveValue("abcdef");
  },
};

export const PasswordInvertedInvalidRequired: Story = {
  args: {
    name: "field",
    "aria-label": "Password",
    type: "password",
    placeholder: "Enter a password",
    inverted: true,
    "aria-invalid": true,
    required: true,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Input {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByLabelText(String(args["aria-label"]));
    await expect(input).toBeRequired();
    await userEvent.type(input, "abcdef");
    await expect(input).toHaveValue("abcdef");
  },
};

export const TelephoneLightEditableOptional: Story = {
  args: {
    name: "field",
    "aria-label": "Phone number",
    type: "tel",
    placeholder: "+351 210 000 000",
    inverted: false,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Input {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByLabelText(String(args["aria-label"]));
    await userEvent.type(input, "351210");
    await expect(input).toHaveValue("351210");
  },
};

export const TelephoneLightEditableRequired: Story = {
  args: {
    name: "field",
    "aria-label": "Phone number",
    type: "tel",
    placeholder: "+351 210 000 000",
    inverted: false,
    required: true,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Input {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByLabelText(String(args["aria-label"]));
    await expect(input).toBeRequired();
    await userEvent.type(input, "351210");
    await expect(input).toHaveValue("351210");
  },
};

export const TelephoneLightReadOnlyOptional: Story = {
  args: {
    name: "field",
    "aria-label": "Phone number",
    type: "tel",
    placeholder: "+351 210 000 000",
    inverted: false,
    readOnly: true,
    defaultValue: "example",
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Input {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByLabelText(String(args["aria-label"]));
    await userEvent.type(input, "351210");
    await expect(input).toHaveValue("example");
  },
};

export const TelephoneLightReadOnlyRequired: Story = {
  args: {
    name: "field",
    "aria-label": "Phone number",
    type: "tel",
    placeholder: "+351 210 000 000",
    inverted: false,
    readOnly: true,
    defaultValue: "example",
    required: true,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Input {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByLabelText(String(args["aria-label"]));
    await expect(input).toBeRequired();
    await userEvent.type(input, "351210");
    await expect(input).toHaveValue("example");
  },
};

export const TelephoneLightDisabledOptional: Story = {
  args: {
    name: "field",
    "aria-label": "Phone number",
    type: "tel",
    placeholder: "+351 210 000 000",
    inverted: false,
    disabled: true,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Input {...args} />
    </div>
  ),
  play: async ({ args, canvas }) => {
    const input = canvas.getByLabelText(String(args["aria-label"]));
    await expect(input).toBeDisabled();
  },
};

export const TelephoneLightDisabledRequired: Story = {
  args: {
    name: "field",
    "aria-label": "Phone number",
    type: "tel",
    placeholder: "+351 210 000 000",
    inverted: false,
    disabled: true,
    required: true,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Input {...args} />
    </div>
  ),
  play: async ({ args, canvas }) => {
    const input = canvas.getByLabelText(String(args["aria-label"]));
    await expect(input).toBeDisabled();
  },
};

export const TelephoneLightLimitedLengthOptional: Story = {
  args: {
    name: "field",
    "aria-label": "Phone number",
    type: "tel",
    placeholder: "+351 210 000 000",
    inverted: false,
    maxLength: 3,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Input {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByLabelText(String(args["aria-label"]));
    await expect(input).toHaveAttribute("maxlength", "3");
    await userEvent.type(input, "351");
    await expect(input).toHaveValue("351");
  },
};

export const TelephoneLightLimitedLengthRequired: Story = {
  args: {
    name: "field",
    "aria-label": "Phone number",
    type: "tel",
    placeholder: "+351 210 000 000",
    inverted: false,
    maxLength: 3,
    required: true,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Input {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByLabelText(String(args["aria-label"]));
    await expect(input).toBeRequired();
    await expect(input).toHaveAttribute("maxlength", "3");
    await userEvent.type(input, "351");
    await expect(input).toHaveValue("351");
  },
};

export const TelephoneLightInvalidOptional: Story = {
  args: {
    name: "field",
    "aria-label": "Phone number",
    type: "tel",
    placeholder: "+351 210 000 000",
    inverted: false,
    "aria-invalid": true,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Input {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByLabelText(String(args["aria-label"]));
    await userEvent.type(input, "351210");
    await expect(input).toHaveValue("351210");
  },
};

export const TelephoneLightInvalidRequired: Story = {
  args: {
    name: "field",
    "aria-label": "Phone number",
    type: "tel",
    placeholder: "+351 210 000 000",
    inverted: false,
    "aria-invalid": true,
    required: true,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Input {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByLabelText(String(args["aria-label"]));
    await expect(input).toBeRequired();
    await userEvent.type(input, "351210");
    await expect(input).toHaveValue("351210");
  },
};

export const TelephoneInvertedEditableOptional: Story = {
  args: {
    name: "field",
    "aria-label": "Phone number",
    type: "tel",
    placeholder: "+351 210 000 000",
    inverted: true,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Input {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByLabelText(String(args["aria-label"]));
    await userEvent.type(input, "351210");
    await expect(input).toHaveValue("351210");
  },
};

export const TelephoneInvertedEditableRequired: Story = {
  args: {
    name: "field",
    "aria-label": "Phone number",
    type: "tel",
    placeholder: "+351 210 000 000",
    inverted: true,
    required: true,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Input {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByLabelText(String(args["aria-label"]));
    await expect(input).toBeRequired();
    await userEvent.type(input, "351210");
    await expect(input).toHaveValue("351210");
  },
};

export const TelephoneInvertedReadOnlyOptional: Story = {
  args: {
    name: "field",
    "aria-label": "Phone number",
    type: "tel",
    placeholder: "+351 210 000 000",
    inverted: true,
    readOnly: true,
    defaultValue: "example",
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Input {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByLabelText(String(args["aria-label"]));
    await userEvent.type(input, "351210");
    await expect(input).toHaveValue("example");
  },
};

export const TelephoneInvertedReadOnlyRequired: Story = {
  args: {
    name: "field",
    "aria-label": "Phone number",
    type: "tel",
    placeholder: "+351 210 000 000",
    inverted: true,
    readOnly: true,
    defaultValue: "example",
    required: true,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Input {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByLabelText(String(args["aria-label"]));
    await expect(input).toBeRequired();
    await userEvent.type(input, "351210");
    await expect(input).toHaveValue("example");
  },
};

export const TelephoneInvertedDisabledOptional: Story = {
  args: {
    name: "field",
    "aria-label": "Phone number",
    type: "tel",
    placeholder: "+351 210 000 000",
    inverted: true,
    disabled: true,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Input {...args} />
    </div>
  ),
  play: async ({ args, canvas }) => {
    const input = canvas.getByLabelText(String(args["aria-label"]));
    await expect(input).toBeDisabled();
  },
};

export const TelephoneInvertedDisabledRequired: Story = {
  args: {
    name: "field",
    "aria-label": "Phone number",
    type: "tel",
    placeholder: "+351 210 000 000",
    inverted: true,
    disabled: true,
    required: true,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Input {...args} />
    </div>
  ),
  play: async ({ args, canvas }) => {
    const input = canvas.getByLabelText(String(args["aria-label"]));
    await expect(input).toBeDisabled();
  },
};

export const TelephoneInvertedLimitedLengthOptional: Story = {
  args: {
    name: "field",
    "aria-label": "Phone number",
    type: "tel",
    placeholder: "+351 210 000 000",
    inverted: true,
    maxLength: 3,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Input {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByLabelText(String(args["aria-label"]));
    await expect(input).toHaveAttribute("maxlength", "3");
    await userEvent.type(input, "351");
    await expect(input).toHaveValue("351");
  },
};

export const TelephoneInvertedLimitedLengthRequired: Story = {
  args: {
    name: "field",
    "aria-label": "Phone number",
    type: "tel",
    placeholder: "+351 210 000 000",
    inverted: true,
    maxLength: 3,
    required: true,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Input {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByLabelText(String(args["aria-label"]));
    await expect(input).toBeRequired();
    await expect(input).toHaveAttribute("maxlength", "3");
    await userEvent.type(input, "351");
    await expect(input).toHaveValue("351");
  },
};

export const TelephoneInvertedInvalidOptional: Story = {
  args: {
    name: "field",
    "aria-label": "Phone number",
    type: "tel",
    placeholder: "+351 210 000 000",
    inverted: true,
    "aria-invalid": true,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Input {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByLabelText(String(args["aria-label"]));
    await userEvent.type(input, "351210");
    await expect(input).toHaveValue("351210");
  },
};

export const TelephoneInvertedInvalidRequired: Story = {
  args: {
    name: "field",
    "aria-label": "Phone number",
    type: "tel",
    placeholder: "+351 210 000 000",
    inverted: true,
    "aria-invalid": true,
    required: true,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Input {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByLabelText(String(args["aria-label"]));
    await expect(input).toBeRequired();
    await userEvent.type(input, "351210");
    await expect(input).toHaveValue("351210");
  },
};

export const UrlLightEditableOptional: Story = {
  args: {
    name: "field",
    "aria-label": "Website",
    type: "url",
    placeholder: "https://example.com",
    inverted: false,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Input {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByLabelText(String(args["aria-label"]));
    await userEvent.type(input, "abcdef");
    await expect(input).toHaveValue("abcdef");
  },
};

export const UrlLightEditableRequired: Story = {
  args: {
    name: "field",
    "aria-label": "Website",
    type: "url",
    placeholder: "https://example.com",
    inverted: false,
    required: true,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Input {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByLabelText(String(args["aria-label"]));
    await expect(input).toBeRequired();
    await userEvent.type(input, "abcdef");
    await expect(input).toHaveValue("abcdef");
  },
};

export const UrlLightReadOnlyOptional: Story = {
  args: {
    name: "field",
    "aria-label": "Website",
    type: "url",
    placeholder: "https://example.com",
    inverted: false,
    readOnly: true,
    defaultValue: "example",
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Input {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByLabelText(String(args["aria-label"]));
    await userEvent.type(input, "abcdef");
    await expect(input).toHaveValue("example");
  },
};

export const UrlLightReadOnlyRequired: Story = {
  args: {
    name: "field",
    "aria-label": "Website",
    type: "url",
    placeholder: "https://example.com",
    inverted: false,
    readOnly: true,
    defaultValue: "example",
    required: true,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Input {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByLabelText(String(args["aria-label"]));
    await expect(input).toBeRequired();
    await userEvent.type(input, "abcdef");
    await expect(input).toHaveValue("example");
  },
};

export const UrlLightDisabledOptional: Story = {
  args: {
    name: "field",
    "aria-label": "Website",
    type: "url",
    placeholder: "https://example.com",
    inverted: false,
    disabled: true,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Input {...args} />
    </div>
  ),
  play: async ({ args, canvas }) => {
    const input = canvas.getByLabelText(String(args["aria-label"]));
    await expect(input).toBeDisabled();
  },
};

export const UrlLightDisabledRequired: Story = {
  args: {
    name: "field",
    "aria-label": "Website",
    type: "url",
    placeholder: "https://example.com",
    inverted: false,
    disabled: true,
    required: true,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Input {...args} />
    </div>
  ),
  play: async ({ args, canvas }) => {
    const input = canvas.getByLabelText(String(args["aria-label"]));
    await expect(input).toBeDisabled();
  },
};

export const UrlLightLimitedLengthOptional: Story = {
  args: {
    name: "field",
    "aria-label": "Website",
    type: "url",
    placeholder: "https://example.com",
    inverted: false,
    maxLength: 3,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Input {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByLabelText(String(args["aria-label"]));
    await expect(input).toHaveAttribute("maxlength", "3");
    await userEvent.type(input, "abcdef");
    await expect(input).toHaveValue("abc");
  },
};

export const UrlLightLimitedLengthRequired: Story = {
  args: {
    name: "field",
    "aria-label": "Website",
    type: "url",
    placeholder: "https://example.com",
    inverted: false,
    maxLength: 3,
    required: true,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Input {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByLabelText(String(args["aria-label"]));
    await expect(input).toBeRequired();
    await expect(input).toHaveAttribute("maxlength", "3");
    await userEvent.type(input, "abcdef");
    await expect(input).toHaveValue("abc");
  },
};

export const UrlLightInvalidOptional: Story = {
  args: {
    name: "field",
    "aria-label": "Website",
    type: "url",
    placeholder: "https://example.com",
    inverted: false,
    "aria-invalid": true,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Input {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByLabelText(String(args["aria-label"]));
    await userEvent.type(input, "abcdef");
    await expect(input).toHaveValue("abcdef");
  },
};

export const UrlLightInvalidRequired: Story = {
  args: {
    name: "field",
    "aria-label": "Website",
    type: "url",
    placeholder: "https://example.com",
    inverted: false,
    "aria-invalid": true,
    required: true,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Input {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByLabelText(String(args["aria-label"]));
    await expect(input).toBeRequired();
    await userEvent.type(input, "abcdef");
    await expect(input).toHaveValue("abcdef");
  },
};

export const UrlInvertedEditableOptional: Story = {
  args: {
    name: "field",
    "aria-label": "Website",
    type: "url",
    placeholder: "https://example.com",
    inverted: true,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Input {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByLabelText(String(args["aria-label"]));
    await userEvent.type(input, "abcdef");
    await expect(input).toHaveValue("abcdef");
  },
};

export const UrlInvertedEditableRequired: Story = {
  args: {
    name: "field",
    "aria-label": "Website",
    type: "url",
    placeholder: "https://example.com",
    inverted: true,
    required: true,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Input {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByLabelText(String(args["aria-label"]));
    await expect(input).toBeRequired();
    await userEvent.type(input, "abcdef");
    await expect(input).toHaveValue("abcdef");
  },
};

export const UrlInvertedReadOnlyOptional: Story = {
  args: {
    name: "field",
    "aria-label": "Website",
    type: "url",
    placeholder: "https://example.com",
    inverted: true,
    readOnly: true,
    defaultValue: "example",
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Input {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByLabelText(String(args["aria-label"]));
    await userEvent.type(input, "abcdef");
    await expect(input).toHaveValue("example");
  },
};

export const UrlInvertedReadOnlyRequired: Story = {
  args: {
    name: "field",
    "aria-label": "Website",
    type: "url",
    placeholder: "https://example.com",
    inverted: true,
    readOnly: true,
    defaultValue: "example",
    required: true,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Input {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByLabelText(String(args["aria-label"]));
    await expect(input).toBeRequired();
    await userEvent.type(input, "abcdef");
    await expect(input).toHaveValue("example");
  },
};

export const UrlInvertedDisabledOptional: Story = {
  args: {
    name: "field",
    "aria-label": "Website",
    type: "url",
    placeholder: "https://example.com",
    inverted: true,
    disabled: true,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Input {...args} />
    </div>
  ),
  play: async ({ args, canvas }) => {
    const input = canvas.getByLabelText(String(args["aria-label"]));
    await expect(input).toBeDisabled();
  },
};

export const UrlInvertedDisabledRequired: Story = {
  args: {
    name: "field",
    "aria-label": "Website",
    type: "url",
    placeholder: "https://example.com",
    inverted: true,
    disabled: true,
    required: true,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Input {...args} />
    </div>
  ),
  play: async ({ args, canvas }) => {
    const input = canvas.getByLabelText(String(args["aria-label"]));
    await expect(input).toBeDisabled();
  },
};

export const UrlInvertedLimitedLengthOptional: Story = {
  args: {
    name: "field",
    "aria-label": "Website",
    type: "url",
    placeholder: "https://example.com",
    inverted: true,
    maxLength: 3,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Input {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByLabelText(String(args["aria-label"]));
    await expect(input).toHaveAttribute("maxlength", "3");
    await userEvent.type(input, "abcdef");
    await expect(input).toHaveValue("abc");
  },
};

export const UrlInvertedLimitedLengthRequired: Story = {
  args: {
    name: "field",
    "aria-label": "Website",
    type: "url",
    placeholder: "https://example.com",
    inverted: true,
    maxLength: 3,
    required: true,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Input {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByLabelText(String(args["aria-label"]));
    await expect(input).toBeRequired();
    await expect(input).toHaveAttribute("maxlength", "3");
    await userEvent.type(input, "abcdef");
    await expect(input).toHaveValue("abc");
  },
};

export const UrlInvertedInvalidOptional: Story = {
  args: {
    name: "field",
    "aria-label": "Website",
    type: "url",
    placeholder: "https://example.com",
    inverted: true,
    "aria-invalid": true,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Input {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByLabelText(String(args["aria-label"]));
    await userEvent.type(input, "abcdef");
    await expect(input).toHaveValue("abcdef");
  },
};

export const UrlInvertedInvalidRequired: Story = {
  args: {
    name: "field",
    "aria-label": "Website",
    type: "url",
    placeholder: "https://example.com",
    inverted: true,
    "aria-invalid": true,
    required: true,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Input {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByLabelText(String(args["aria-label"]));
    await expect(input).toBeRequired();
    await userEvent.type(input, "abcdef");
    await expect(input).toHaveValue("abcdef");
  },
};
