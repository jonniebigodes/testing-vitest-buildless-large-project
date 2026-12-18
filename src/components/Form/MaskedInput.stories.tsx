import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from "storybook/test";
import MaskedInput from './MaskedInput';
import { maskCases } from './MaskedInput.scenarios';

const meta = {
  title: 'Components/Form/MaskedInput',
  component: MaskedInput,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <MaskedInput {...args} />
    </div>
  ),
} satisfies Meta<typeof MaskedInput>;

export default meta;
type Story = StoryObj<typeof meta>;

const renderForm: Story['render'] = args => (
  <form onSubmit={event => event.preventDefault()}>
    <MaskedInput {...args} />
    <button type="submit">Submit</button>
    <button type="reset">Reset</button>
  </form>
);

export const Default: Story = { args: maskCases.Default.props };
export const PhonePartial: Story = { args: maskCases.PhonePartial.props };
export const PhoneComplete: Story = { args: maskCases.PhoneComplete.props };
export const PhoneInverted: Story = { args: maskCases.PhoneInverted.props };
export const PhoneDisabled: Story = { args: maskCases.PhoneDisabled.props };
export const PhoneReadOnly: Story = { args: maskCases.PhoneReadOnly.props };
export const PhoneError: Story = { args: maskCases.PhoneError.props };
export const PhoneHint: Story = { args: maskCases.PhoneHint.props };
export const PostalEmpty: Story = { args: maskCases.PostalEmpty.props };
export const PostalPartial: Story = { args: maskCases.PostalPartial.props };
export const PostalComplete: Story = { args: maskCases.PostalComplete.props };
export const PostalInverted: Story = { args: maskCases.PostalInverted.props };
export const PostalDisabled: Story = { args: maskCases.PostalDisabled.props };
export const PostalReadOnly: Story = { args: maskCases.PostalReadOnly.props };
export const PostalError: Story = { args: maskCases.PostalError.props };
export const PostalHint: Story = { args: maskCases.PostalHint.props };
export const DateEmpty: Story = { args: maskCases.DateEmpty.props };
export const DatePartial: Story = { args: maskCases.DatePartial.props };
export const DateComplete: Story = { args: maskCases.DateComplete.props };
export const DateInverted: Story = { args: maskCases.DateInverted.props };
export const DateDisabled: Story = { args: maskCases.DateDisabled.props };
export const DateReadOnly: Story = { args: maskCases.DateReadOnly.props };
export const DateError: Story = { args: maskCases.DateError.props };
export const DateHint: Story = { args: maskCases.DateHint.props };
export const TicketEmpty: Story = { args: maskCases.TicketEmpty.props };
export const TicketPartial: Story = { args: maskCases.TicketPartial.props };
export const TicketComplete: Story = { args: maskCases.TicketComplete.props };
export const TicketInverted: Story = { args: maskCases.TicketInverted.props };
export const TicketDisabled: Story = { args: maskCases.TicketDisabled.props };
export const TicketReadOnly: Story = { args: maskCases.TicketReadOnly.props };
export const TicketError: Story = { args: maskCases.TicketError.props };
export const LiteralPrefixPaste: Story = { args: maskCases.LiteralPrefixPaste.props };
export const BatchEmpty: Story = { args: maskCases.BatchEmpty.props };
export const BatchPartial: Story = { args: maskCases.BatchPartial.props };
export const BatchComplete: Story = { args: maskCases.BatchComplete.props };
export const BatchInverted: Story = { args: maskCases.BatchInverted.props };
export const BatchDisabled: Story = { args: maskCases.BatchDisabled.props };
export const BatchReadOnly: Story = { args: maskCases.BatchReadOnly.props };
export const BatchError: Story = { args: maskCases.BatchError.props };
export const BatchHint: Story = { args: maskCases.BatchHint.props };
export const FormattedPaste: Story = { args: maskCases.FormattedPaste.props };
export const RejectLetters: Story = { args: maskCases.RejectLetters.props };
export const DeleteSeparatorBackward: Story = { args: maskCases.DeleteSeparatorBackward.props };
export const DeleteSeparatorForward: Story = { args: maskCases.DeleteSeparatorForward.props };
export const ReplaceMiddle: Story = { args: maskCases.ReplaceMiddle.props };
export const TrailingLiteral: Story = { args: maskCases.TrailingLiteral.props };
export const Controlled: Story = { args: maskCases.Controlled.props };
export const FormRequired: Story = { args: maskCases.FormRequired.props, render: renderForm };
export const FormSubmission: Story = { args: maskCases.FormSubmission.props, render: renderForm };
export const FormReset: Story = { args: maskCases.FormReset.props, render: renderForm };

// Prop permutations
export const CountryCodeLightEditableWithHint: Story = {
  args: {
    label: "Reference code",
    mask: "AA-####",
    name: "reference",
    inverted: false,
    description: "Use the format shown on your confirmation.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <MaskedInput {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByRole("textbox", { name: args.label });
    await userEvent.type(input, "BB4444");
    await expect(input).toHaveValue("BB-4444");
  },
};

export const CountryCodeLightEditableRequired: Story = {
  args: {
    label: "Reference code",
    mask: "AA-####",
    name: "reference",
    inverted: false,
    required: true,
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <MaskedInput {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByRole("textbox", { name: args.label });
    await userEvent.type(input, "BB4444");
    await expect(input).toHaveValue("BB-4444");
  },
};

export const CountryCodeLightEditableCustomIncomplete: Story = {
  args: {
    label: "Reference code",
    mask: "AA-####",
    name: "reference",
    inverted: false,
    required: true,
    incompleteMessage: "Enter the entire code before continuing.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <MaskedInput {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByRole("textbox", { name: args.label });
    await userEvent.type(input, "BB4444");
    await expect(input).toHaveValue("BB-4444");
  },
};

export const CountryCodeLightEditableWithError: Story = {
  args: {
    label: "Reference code",
    mask: "AA-####",
    name: "reference",
    inverted: false,
    error: "We could not verify this code.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <MaskedInput {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByRole("textbox", { name: args.label });
    await userEvent.type(input, "BB4444");
    await expect(input).toHaveValue("BB-4444");
  },
};

export const CountryCodeLightReadOnlyWithHint: Story = {
  args: {
    label: "Reference code",
    mask: "AA-####",
    name: "reference",
    inverted: false,
    readOnly: true,
    description: "Use the format shown on your confirmation.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <MaskedInput {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByRole("textbox", { name: args.label });
    await userEvent.type(input, "BB4444");
    await expect(input).toHaveValue("");
  },
};

export const CountryCodeLightReadOnlyRequired: Story = {
  args: {
    label: "Reference code",
    mask: "AA-####",
    name: "reference",
    inverted: false,
    readOnly: true,
    required: true,
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <MaskedInput {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByRole("textbox", { name: args.label });
    await userEvent.type(input, "BB4444");
    await expect(input).toHaveValue("");
  },
};

export const CountryCodeLightReadOnlyCustomIncomplete: Story = {
  args: {
    label: "Reference code",
    mask: "AA-####",
    name: "reference",
    inverted: false,
    readOnly: true,
    required: true,
    incompleteMessage: "Enter the entire code before continuing.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <MaskedInput {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByRole("textbox", { name: args.label });
    await userEvent.type(input, "BB4444");
    await expect(input).toHaveValue("");
  },
};

export const CountryCodeLightReadOnlyWithError: Story = {
  args: {
    label: "Reference code",
    mask: "AA-####",
    name: "reference",
    inverted: false,
    readOnly: true,
    error: "We could not verify this code.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <MaskedInput {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByRole("textbox", { name: args.label });
    await userEvent.type(input, "BB4444");
    await expect(input).toHaveValue("");
  },
};

export const CountryCodeLightDisabledWithHint: Story = {
  args: {
    label: "Reference code",
    mask: "AA-####",
    name: "reference",
    inverted: false,
    disabled: true,
    description: "Use the format shown on your confirmation.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <MaskedInput {...args} />
    </div>
  ),
  play: async ({ args, canvas }) => {
    const input = canvas.getByRole("textbox", { name: args.label });
    await expect(input).toBeDisabled();
  },
};

export const CountryCodeLightDisabledRequired: Story = {
  args: {
    label: "Reference code",
    mask: "AA-####",
    name: "reference",
    inverted: false,
    disabled: true,
    required: true,
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <MaskedInput {...args} />
    </div>
  ),
  play: async ({ args, canvas }) => {
    const input = canvas.getByRole("textbox", { name: args.label });
    await expect(input).toBeDisabled();
  },
};

export const CountryCodeLightDisabledCustomIncomplete: Story = {
  args: {
    label: "Reference code",
    mask: "AA-####",
    name: "reference",
    inverted: false,
    disabled: true,
    required: true,
    incompleteMessage: "Enter the entire code before continuing.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <MaskedInput {...args} />
    </div>
  ),
  play: async ({ args, canvas }) => {
    const input = canvas.getByRole("textbox", { name: args.label });
    await expect(input).toBeDisabled();
  },
};

export const CountryCodeLightDisabledWithError: Story = {
  args: {
    label: "Reference code",
    mask: "AA-####",
    name: "reference",
    inverted: false,
    disabled: true,
    error: "We could not verify this code.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <MaskedInput {...args} />
    </div>
  ),
  play: async ({ args, canvas }) => {
    const input = canvas.getByRole("textbox", { name: args.label });
    await expect(input).toBeDisabled();
  },
};

export const CountryCodeInvertedEditableWithHint: Story = {
  args: {
    label: "Reference code",
    mask: "AA-####",
    name: "reference",
    inverted: true,
    description: "Use the format shown on your confirmation.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <MaskedInput {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByRole("textbox", { name: args.label });
    await userEvent.type(input, "BB4444");
    await expect(input).toHaveValue("BB-4444");
  },
};

export const CountryCodeInvertedEditableRequired: Story = {
  args: {
    label: "Reference code",
    mask: "AA-####",
    name: "reference",
    inverted: true,
    required: true,
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <MaskedInput {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByRole("textbox", { name: args.label });
    await userEvent.type(input, "BB4444");
    await expect(input).toHaveValue("BB-4444");
  },
};

export const CountryCodeInvertedEditableCustomIncomplete: Story = {
  args: {
    label: "Reference code",
    mask: "AA-####",
    name: "reference",
    inverted: true,
    required: true,
    incompleteMessage: "Enter the entire code before continuing.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <MaskedInput {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByRole("textbox", { name: args.label });
    await userEvent.type(input, "BB4444");
    await expect(input).toHaveValue("BB-4444");
  },
};

export const CountryCodeInvertedEditableWithError: Story = {
  args: {
    label: "Reference code",
    mask: "AA-####",
    name: "reference",
    inverted: true,
    error: "We could not verify this code.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <MaskedInput {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByRole("textbox", { name: args.label });
    await userEvent.type(input, "BB4444");
    await expect(input).toHaveValue("BB-4444");
  },
};

export const CountryCodeInvertedReadOnlyWithHint: Story = {
  args: {
    label: "Reference code",
    mask: "AA-####",
    name: "reference",
    inverted: true,
    readOnly: true,
    description: "Use the format shown on your confirmation.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <MaskedInput {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByRole("textbox", { name: args.label });
    await userEvent.type(input, "BB4444");
    await expect(input).toHaveValue("");
  },
};

export const CountryCodeInvertedReadOnlyRequired: Story = {
  args: {
    label: "Reference code",
    mask: "AA-####",
    name: "reference",
    inverted: true,
    readOnly: true,
    required: true,
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <MaskedInput {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByRole("textbox", { name: args.label });
    await userEvent.type(input, "BB4444");
    await expect(input).toHaveValue("");
  },
};

export const CountryCodeInvertedReadOnlyCustomIncomplete: Story = {
  args: {
    label: "Reference code",
    mask: "AA-####",
    name: "reference",
    inverted: true,
    readOnly: true,
    required: true,
    incompleteMessage: "Enter the entire code before continuing.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <MaskedInput {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByRole("textbox", { name: args.label });
    await userEvent.type(input, "BB4444");
    await expect(input).toHaveValue("");
  },
};

export const CountryCodeInvertedReadOnlyWithError: Story = {
  args: {
    label: "Reference code",
    mask: "AA-####",
    name: "reference",
    inverted: true,
    readOnly: true,
    error: "We could not verify this code.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <MaskedInput {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByRole("textbox", { name: args.label });
    await userEvent.type(input, "BB4444");
    await expect(input).toHaveValue("");
  },
};

export const CountryCodeInvertedDisabledWithHint: Story = {
  args: {
    label: "Reference code",
    mask: "AA-####",
    name: "reference",
    inverted: true,
    disabled: true,
    description: "Use the format shown on your confirmation.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <MaskedInput {...args} />
    </div>
  ),
  play: async ({ args, canvas }) => {
    const input = canvas.getByRole("textbox", { name: args.label });
    await expect(input).toBeDisabled();
  },
};

export const CountryCodeInvertedDisabledRequired: Story = {
  args: {
    label: "Reference code",
    mask: "AA-####",
    name: "reference",
    inverted: true,
    disabled: true,
    required: true,
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <MaskedInput {...args} />
    </div>
  ),
  play: async ({ args, canvas }) => {
    const input = canvas.getByRole("textbox", { name: args.label });
    await expect(input).toBeDisabled();
  },
};

export const CountryCodeInvertedDisabledCustomIncomplete: Story = {
  args: {
    label: "Reference code",
    mask: "AA-####",
    name: "reference",
    inverted: true,
    disabled: true,
    required: true,
    incompleteMessage: "Enter the entire code before continuing.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <MaskedInput {...args} />
    </div>
  ),
  play: async ({ args, canvas }) => {
    const input = canvas.getByRole("textbox", { name: args.label });
    await expect(input).toBeDisabled();
  },
};

export const CountryCodeInvertedDisabledWithError: Story = {
  args: {
    label: "Reference code",
    mask: "AA-####",
    name: "reference",
    inverted: true,
    disabled: true,
    error: "We could not verify this code.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <MaskedInput {...args} />
    </div>
  ),
  play: async ({ args, canvas }) => {
    const input = canvas.getByRole("textbox", { name: args.label });
    await expect(input).toBeDisabled();
  },
};

export const InventoryCodeLightEditableWithHint: Story = {
  args: {
    label: "Reference code",
    mask: "A**-###",
    name: "reference",
    inverted: false,
    description: "Use the format shown on your confirmation.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <MaskedInput {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByRole("textbox", { name: args.label });
    await userEvent.type(input, "B77444");
    await expect(input).toHaveValue("B77-444");
  },
};

export const InventoryCodeLightEditableRequired: Story = {
  args: {
    label: "Reference code",
    mask: "A**-###",
    name: "reference",
    inverted: false,
    required: true,
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <MaskedInput {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByRole("textbox", { name: args.label });
    await userEvent.type(input, "B77444");
    await expect(input).toHaveValue("B77-444");
  },
};

export const InventoryCodeLightEditableCustomIncomplete: Story = {
  args: {
    label: "Reference code",
    mask: "A**-###",
    name: "reference",
    inverted: false,
    required: true,
    incompleteMessage: "Enter the entire code before continuing.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <MaskedInput {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByRole("textbox", { name: args.label });
    await userEvent.type(input, "B77444");
    await expect(input).toHaveValue("B77-444");
  },
};

export const InventoryCodeLightEditableWithError: Story = {
  args: {
    label: "Reference code",
    mask: "A**-###",
    name: "reference",
    inverted: false,
    error: "We could not verify this code.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <MaskedInput {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByRole("textbox", { name: args.label });
    await userEvent.type(input, "B77444");
    await expect(input).toHaveValue("B77-444");
  },
};

export const InventoryCodeLightReadOnlyWithHint: Story = {
  args: {
    label: "Reference code",
    mask: "A**-###",
    name: "reference",
    inverted: false,
    readOnly: true,
    description: "Use the format shown on your confirmation.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <MaskedInput {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByRole("textbox", { name: args.label });
    await userEvent.type(input, "B77444");
    await expect(input).toHaveValue("");
  },
};

export const InventoryCodeLightReadOnlyRequired: Story = {
  args: {
    label: "Reference code",
    mask: "A**-###",
    name: "reference",
    inverted: false,
    readOnly: true,
    required: true,
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <MaskedInput {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByRole("textbox", { name: args.label });
    await userEvent.type(input, "B77444");
    await expect(input).toHaveValue("");
  },
};

export const InventoryCodeLightReadOnlyCustomIncomplete: Story = {
  args: {
    label: "Reference code",
    mask: "A**-###",
    name: "reference",
    inverted: false,
    readOnly: true,
    required: true,
    incompleteMessage: "Enter the entire code before continuing.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <MaskedInput {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByRole("textbox", { name: args.label });
    await userEvent.type(input, "B77444");
    await expect(input).toHaveValue("");
  },
};

export const InventoryCodeLightReadOnlyWithError: Story = {
  args: {
    label: "Reference code",
    mask: "A**-###",
    name: "reference",
    inverted: false,
    readOnly: true,
    error: "We could not verify this code.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <MaskedInput {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByRole("textbox", { name: args.label });
    await userEvent.type(input, "B77444");
    await expect(input).toHaveValue("");
  },
};

export const InventoryCodeLightDisabledWithHint: Story = {
  args: {
    label: "Reference code",
    mask: "A**-###",
    name: "reference",
    inverted: false,
    disabled: true,
    description: "Use the format shown on your confirmation.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <MaskedInput {...args} />
    </div>
  ),
  play: async ({ args, canvas }) => {
    const input = canvas.getByRole("textbox", { name: args.label });
    await expect(input).toBeDisabled();
  },
};

export const InventoryCodeLightDisabledRequired: Story = {
  args: {
    label: "Reference code",
    mask: "A**-###",
    name: "reference",
    inverted: false,
    disabled: true,
    required: true,
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <MaskedInput {...args} />
    </div>
  ),
  play: async ({ args, canvas }) => {
    const input = canvas.getByRole("textbox", { name: args.label });
    await expect(input).toBeDisabled();
  },
};

export const InventoryCodeLightDisabledCustomIncomplete: Story = {
  args: {
    label: "Reference code",
    mask: "A**-###",
    name: "reference",
    inverted: false,
    disabled: true,
    required: true,
    incompleteMessage: "Enter the entire code before continuing.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <MaskedInput {...args} />
    </div>
  ),
  play: async ({ args, canvas }) => {
    const input = canvas.getByRole("textbox", { name: args.label });
    await expect(input).toBeDisabled();
  },
};

export const InventoryCodeLightDisabledWithError: Story = {
  args: {
    label: "Reference code",
    mask: "A**-###",
    name: "reference",
    inverted: false,
    disabled: true,
    error: "We could not verify this code.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <MaskedInput {...args} />
    </div>
  ),
  play: async ({ args, canvas }) => {
    const input = canvas.getByRole("textbox", { name: args.label });
    await expect(input).toBeDisabled();
  },
};

export const InventoryCodeInvertedEditableWithHint: Story = {
  args: {
    label: "Reference code",
    mask: "A**-###",
    name: "reference",
    inverted: true,
    description: "Use the format shown on your confirmation.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <MaskedInput {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByRole("textbox", { name: args.label });
    await userEvent.type(input, "B77444");
    await expect(input).toHaveValue("B77-444");
  },
};

export const InventoryCodeInvertedEditableRequired: Story = {
  args: {
    label: "Reference code",
    mask: "A**-###",
    name: "reference",
    inverted: true,
    required: true,
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <MaskedInput {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByRole("textbox", { name: args.label });
    await userEvent.type(input, "B77444");
    await expect(input).toHaveValue("B77-444");
  },
};

export const InventoryCodeInvertedEditableCustomIncomplete: Story = {
  args: {
    label: "Reference code",
    mask: "A**-###",
    name: "reference",
    inverted: true,
    required: true,
    incompleteMessage: "Enter the entire code before continuing.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <MaskedInput {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByRole("textbox", { name: args.label });
    await userEvent.type(input, "B77444");
    await expect(input).toHaveValue("B77-444");
  },
};

export const InventoryCodeInvertedEditableWithError: Story = {
  args: {
    label: "Reference code",
    mask: "A**-###",
    name: "reference",
    inverted: true,
    error: "We could not verify this code.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <MaskedInput {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByRole("textbox", { name: args.label });
    await userEvent.type(input, "B77444");
    await expect(input).toHaveValue("B77-444");
  },
};

export const InventoryCodeInvertedReadOnlyWithHint: Story = {
  args: {
    label: "Reference code",
    mask: "A**-###",
    name: "reference",
    inverted: true,
    readOnly: true,
    description: "Use the format shown on your confirmation.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <MaskedInput {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByRole("textbox", { name: args.label });
    await userEvent.type(input, "B77444");
    await expect(input).toHaveValue("");
  },
};

export const InventoryCodeInvertedReadOnlyRequired: Story = {
  args: {
    label: "Reference code",
    mask: "A**-###",
    name: "reference",
    inverted: true,
    readOnly: true,
    required: true,
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <MaskedInput {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByRole("textbox", { name: args.label });
    await userEvent.type(input, "B77444");
    await expect(input).toHaveValue("");
  },
};

export const InventoryCodeInvertedReadOnlyCustomIncomplete: Story = {
  args: {
    label: "Reference code",
    mask: "A**-###",
    name: "reference",
    inverted: true,
    readOnly: true,
    required: true,
    incompleteMessage: "Enter the entire code before continuing.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <MaskedInput {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByRole("textbox", { name: args.label });
    await userEvent.type(input, "B77444");
    await expect(input).toHaveValue("");
  },
};

export const InventoryCodeInvertedReadOnlyWithError: Story = {
  args: {
    label: "Reference code",
    mask: "A**-###",
    name: "reference",
    inverted: true,
    readOnly: true,
    error: "We could not verify this code.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <MaskedInput {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByRole("textbox", { name: args.label });
    await userEvent.type(input, "B77444");
    await expect(input).toHaveValue("");
  },
};

export const InventoryCodeInvertedDisabledWithHint: Story = {
  args: {
    label: "Reference code",
    mask: "A**-###",
    name: "reference",
    inverted: true,
    disabled: true,
    description: "Use the format shown on your confirmation.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <MaskedInput {...args} />
    </div>
  ),
  play: async ({ args, canvas }) => {
    const input = canvas.getByRole("textbox", { name: args.label });
    await expect(input).toBeDisabled();
  },
};

export const InventoryCodeInvertedDisabledRequired: Story = {
  args: {
    label: "Reference code",
    mask: "A**-###",
    name: "reference",
    inverted: true,
    disabled: true,
    required: true,
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <MaskedInput {...args} />
    </div>
  ),
  play: async ({ args, canvas }) => {
    const input = canvas.getByRole("textbox", { name: args.label });
    await expect(input).toBeDisabled();
  },
};

export const InventoryCodeInvertedDisabledCustomIncomplete: Story = {
  args: {
    label: "Reference code",
    mask: "A**-###",
    name: "reference",
    inverted: true,
    disabled: true,
    required: true,
    incompleteMessage: "Enter the entire code before continuing.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <MaskedInput {...args} />
    </div>
  ),
  play: async ({ args, canvas }) => {
    const input = canvas.getByRole("textbox", { name: args.label });
    await expect(input).toBeDisabled();
  },
};

export const InventoryCodeInvertedDisabledWithError: Story = {
  args: {
    label: "Reference code",
    mask: "A**-###",
    name: "reference",
    inverted: true,
    disabled: true,
    error: "We could not verify this code.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <MaskedInput {...args} />
    </div>
  ),
  play: async ({ args, canvas }) => {
    const input = canvas.getByRole("textbox", { name: args.label });
    await expect(input).toBeDisabled();
  },
};

export const AccessCodeLightEditableWithHint: Story = {
  args: {
    label: "Reference code",
    mask: "####-####",
    name: "reference",
    inverted: false,
    description: "Use the format shown on your confirmation.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <MaskedInput {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByRole("textbox", { name: args.label });
    await userEvent.type(input, "44444444");
    await expect(input).toHaveValue("4444-4444");
  },
};

export const AccessCodeLightEditableRequired: Story = {
  args: {
    label: "Reference code",
    mask: "####-####",
    name: "reference",
    inverted: false,
    required: true,
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <MaskedInput {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByRole("textbox", { name: args.label });
    await userEvent.type(input, "44444444");
    await expect(input).toHaveValue("4444-4444");
  },
};

export const AccessCodeLightEditableCustomIncomplete: Story = {
  args: {
    label: "Reference code",
    mask: "####-####",
    name: "reference",
    inverted: false,
    required: true,
    incompleteMessage: "Enter the entire code before continuing.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <MaskedInput {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByRole("textbox", { name: args.label });
    await userEvent.type(input, "44444444");
    await expect(input).toHaveValue("4444-4444");
  },
};

export const AccessCodeLightEditableWithError: Story = {
  args: {
    label: "Reference code",
    mask: "####-####",
    name: "reference",
    inverted: false,
    error: "We could not verify this code.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <MaskedInput {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByRole("textbox", { name: args.label });
    await userEvent.type(input, "44444444");
    await expect(input).toHaveValue("4444-4444");
  },
};

export const AccessCodeLightReadOnlyWithHint: Story = {
  args: {
    label: "Reference code",
    mask: "####-####",
    name: "reference",
    inverted: false,
    readOnly: true,
    description: "Use the format shown on your confirmation.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <MaskedInput {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByRole("textbox", { name: args.label });
    await userEvent.type(input, "44444444");
    await expect(input).toHaveValue("");
  },
};

export const AccessCodeLightReadOnlyRequired: Story = {
  args: {
    label: "Reference code",
    mask: "####-####",
    name: "reference",
    inverted: false,
    readOnly: true,
    required: true,
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <MaskedInput {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByRole("textbox", { name: args.label });
    await userEvent.type(input, "44444444");
    await expect(input).toHaveValue("");
  },
};

export const AccessCodeLightReadOnlyCustomIncomplete: Story = {
  args: {
    label: "Reference code",
    mask: "####-####",
    name: "reference",
    inverted: false,
    readOnly: true,
    required: true,
    incompleteMessage: "Enter the entire code before continuing.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <MaskedInput {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByRole("textbox", { name: args.label });
    await userEvent.type(input, "44444444");
    await expect(input).toHaveValue("");
  },
};

export const AccessCodeLightReadOnlyWithError: Story = {
  args: {
    label: "Reference code",
    mask: "####-####",
    name: "reference",
    inverted: false,
    readOnly: true,
    error: "We could not verify this code.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <MaskedInput {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByRole("textbox", { name: args.label });
    await userEvent.type(input, "44444444");
    await expect(input).toHaveValue("");
  },
};

export const AccessCodeLightDisabledWithHint: Story = {
  args: {
    label: "Reference code",
    mask: "####-####",
    name: "reference",
    inverted: false,
    disabled: true,
    description: "Use the format shown on your confirmation.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <MaskedInput {...args} />
    </div>
  ),
  play: async ({ args, canvas }) => {
    const input = canvas.getByRole("textbox", { name: args.label });
    await expect(input).toBeDisabled();
  },
};

export const AccessCodeLightDisabledRequired: Story = {
  args: {
    label: "Reference code",
    mask: "####-####",
    name: "reference",
    inverted: false,
    disabled: true,
    required: true,
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <MaskedInput {...args} />
    </div>
  ),
  play: async ({ args, canvas }) => {
    const input = canvas.getByRole("textbox", { name: args.label });
    await expect(input).toBeDisabled();
  },
};

export const AccessCodeLightDisabledCustomIncomplete: Story = {
  args: {
    label: "Reference code",
    mask: "####-####",
    name: "reference",
    inverted: false,
    disabled: true,
    required: true,
    incompleteMessage: "Enter the entire code before continuing.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <MaskedInput {...args} />
    </div>
  ),
  play: async ({ args, canvas }) => {
    const input = canvas.getByRole("textbox", { name: args.label });
    await expect(input).toBeDisabled();
  },
};

export const AccessCodeLightDisabledWithError: Story = {
  args: {
    label: "Reference code",
    mask: "####-####",
    name: "reference",
    inverted: false,
    disabled: true,
    error: "We could not verify this code.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <MaskedInput {...args} />
    </div>
  ),
  play: async ({ args, canvas }) => {
    const input = canvas.getByRole("textbox", { name: args.label });
    await expect(input).toBeDisabled();
  },
};

export const AccessCodeInvertedEditableWithHint: Story = {
  args: {
    label: "Reference code",
    mask: "####-####",
    name: "reference",
    inverted: true,
    description: "Use the format shown on your confirmation.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <MaskedInput {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByRole("textbox", { name: args.label });
    await userEvent.type(input, "44444444");
    await expect(input).toHaveValue("4444-4444");
  },
};

export const AccessCodeInvertedEditableRequired: Story = {
  args: {
    label: "Reference code",
    mask: "####-####",
    name: "reference",
    inverted: true,
    required: true,
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <MaskedInput {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByRole("textbox", { name: args.label });
    await userEvent.type(input, "44444444");
    await expect(input).toHaveValue("4444-4444");
  },
};

export const AccessCodeInvertedEditableCustomIncomplete: Story = {
  args: {
    label: "Reference code",
    mask: "####-####",
    name: "reference",
    inverted: true,
    required: true,
    incompleteMessage: "Enter the entire code before continuing.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <MaskedInput {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByRole("textbox", { name: args.label });
    await userEvent.type(input, "44444444");
    await expect(input).toHaveValue("4444-4444");
  },
};

export const AccessCodeInvertedEditableWithError: Story = {
  args: {
    label: "Reference code",
    mask: "####-####",
    name: "reference",
    inverted: true,
    error: "We could not verify this code.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <MaskedInput {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByRole("textbox", { name: args.label });
    await userEvent.type(input, "44444444");
    await expect(input).toHaveValue("4444-4444");
  },
};

export const AccessCodeInvertedReadOnlyWithHint: Story = {
  args: {
    label: "Reference code",
    mask: "####-####",
    name: "reference",
    inverted: true,
    readOnly: true,
    description: "Use the format shown on your confirmation.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <MaskedInput {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByRole("textbox", { name: args.label });
    await userEvent.type(input, "44444444");
    await expect(input).toHaveValue("");
  },
};

export const AccessCodeInvertedReadOnlyRequired: Story = {
  args: {
    label: "Reference code",
    mask: "####-####",
    name: "reference",
    inverted: true,
    readOnly: true,
    required: true,
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <MaskedInput {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByRole("textbox", { name: args.label });
    await userEvent.type(input, "44444444");
    await expect(input).toHaveValue("");
  },
};

export const AccessCodeInvertedReadOnlyCustomIncomplete: Story = {
  args: {
    label: "Reference code",
    mask: "####-####",
    name: "reference",
    inverted: true,
    readOnly: true,
    required: true,
    incompleteMessage: "Enter the entire code before continuing.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <MaskedInput {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByRole("textbox", { name: args.label });
    await userEvent.type(input, "44444444");
    await expect(input).toHaveValue("");
  },
};

export const AccessCodeInvertedReadOnlyWithError: Story = {
  args: {
    label: "Reference code",
    mask: "####-####",
    name: "reference",
    inverted: true,
    readOnly: true,
    error: "We could not verify this code.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <MaskedInput {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByRole("textbox", { name: args.label });
    await userEvent.type(input, "44444444");
    await expect(input).toHaveValue("");
  },
};

export const AccessCodeInvertedDisabledWithHint: Story = {
  args: {
    label: "Reference code",
    mask: "####-####",
    name: "reference",
    inverted: true,
    disabled: true,
    description: "Use the format shown on your confirmation.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <MaskedInput {...args} />
    </div>
  ),
  play: async ({ args, canvas }) => {
    const input = canvas.getByRole("textbox", { name: args.label });
    await expect(input).toBeDisabled();
  },
};

export const AccessCodeInvertedDisabledRequired: Story = {
  args: {
    label: "Reference code",
    mask: "####-####",
    name: "reference",
    inverted: true,
    disabled: true,
    required: true,
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <MaskedInput {...args} />
    </div>
  ),
  play: async ({ args, canvas }) => {
    const input = canvas.getByRole("textbox", { name: args.label });
    await expect(input).toBeDisabled();
  },
};

export const AccessCodeInvertedDisabledCustomIncomplete: Story = {
  args: {
    label: "Reference code",
    mask: "####-####",
    name: "reference",
    inverted: true,
    disabled: true,
    required: true,
    incompleteMessage: "Enter the entire code before continuing.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <MaskedInput {...args} />
    </div>
  ),
  play: async ({ args, canvas }) => {
    const input = canvas.getByRole("textbox", { name: args.label });
    await expect(input).toBeDisabled();
  },
};

export const AccessCodeInvertedDisabledWithError: Story = {
  args: {
    label: "Reference code",
    mask: "####-####",
    name: "reference",
    inverted: true,
    disabled: true,
    error: "We could not verify this code.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <MaskedInput {...args} />
    </div>
  ),
  play: async ({ args, canvas }) => {
    const input = canvas.getByRole("textbox", { name: args.label });
    await expect(input).toBeDisabled();
  },
};

export const DateCodeLightEditableWithHint: Story = {
  args: {
    label: "Reference code",
    mask: "##/##/####",
    name: "reference",
    inverted: false,
    description: "Use the format shown on your confirmation.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <MaskedInput {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByRole("textbox", { name: args.label });
    await userEvent.type(input, "44444444");
    await expect(input).toHaveValue("44/44/4444");
  },
};

export const DateCodeLightEditableRequired: Story = {
  args: {
    label: "Reference code",
    mask: "##/##/####",
    name: "reference",
    inverted: false,
    required: true,
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <MaskedInput {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByRole("textbox", { name: args.label });
    await userEvent.type(input, "44444444");
    await expect(input).toHaveValue("44/44/4444");
  },
};

export const DateCodeLightEditableCustomIncomplete: Story = {
  args: {
    label: "Reference code",
    mask: "##/##/####",
    name: "reference",
    inverted: false,
    required: true,
    incompleteMessage: "Enter the entire code before continuing.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <MaskedInput {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByRole("textbox", { name: args.label });
    await userEvent.type(input, "44444444");
    await expect(input).toHaveValue("44/44/4444");
  },
};

export const DateCodeLightEditableWithError: Story = {
  args: {
    label: "Reference code",
    mask: "##/##/####",
    name: "reference",
    inverted: false,
    error: "We could not verify this code.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <MaskedInput {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByRole("textbox", { name: args.label });
    await userEvent.type(input, "44444444");
    await expect(input).toHaveValue("44/44/4444");
  },
};

export const DateCodeLightReadOnlyWithHint: Story = {
  args: {
    label: "Reference code",
    mask: "##/##/####",
    name: "reference",
    inverted: false,
    readOnly: true,
    description: "Use the format shown on your confirmation.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <MaskedInput {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByRole("textbox", { name: args.label });
    await userEvent.type(input, "44444444");
    await expect(input).toHaveValue("");
  },
};

export const DateCodeLightReadOnlyRequired: Story = {
  args: {
    label: "Reference code",
    mask: "##/##/####",
    name: "reference",
    inverted: false,
    readOnly: true,
    required: true,
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <MaskedInput {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByRole("textbox", { name: args.label });
    await userEvent.type(input, "44444444");
    await expect(input).toHaveValue("");
  },
};

export const DateCodeLightReadOnlyCustomIncomplete: Story = {
  args: {
    label: "Reference code",
    mask: "##/##/####",
    name: "reference",
    inverted: false,
    readOnly: true,
    required: true,
    incompleteMessage: "Enter the entire code before continuing.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <MaskedInput {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByRole("textbox", { name: args.label });
    await userEvent.type(input, "44444444");
    await expect(input).toHaveValue("");
  },
};

export const DateCodeLightReadOnlyWithError: Story = {
  args: {
    label: "Reference code",
    mask: "##/##/####",
    name: "reference",
    inverted: false,
    readOnly: true,
    error: "We could not verify this code.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <MaskedInput {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByRole("textbox", { name: args.label });
    await userEvent.type(input, "44444444");
    await expect(input).toHaveValue("");
  },
};

export const DateCodeLightDisabledWithHint: Story = {
  args: {
    label: "Reference code",
    mask: "##/##/####",
    name: "reference",
    inverted: false,
    disabled: true,
    description: "Use the format shown on your confirmation.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <MaskedInput {...args} />
    </div>
  ),
  play: async ({ args, canvas }) => {
    const input = canvas.getByRole("textbox", { name: args.label });
    await expect(input).toBeDisabled();
  },
};

export const DateCodeLightDisabledRequired: Story = {
  args: {
    label: "Reference code",
    mask: "##/##/####",
    name: "reference",
    inverted: false,
    disabled: true,
    required: true,
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <MaskedInput {...args} />
    </div>
  ),
  play: async ({ args, canvas }) => {
    const input = canvas.getByRole("textbox", { name: args.label });
    await expect(input).toBeDisabled();
  },
};

export const DateCodeLightDisabledCustomIncomplete: Story = {
  args: {
    label: "Reference code",
    mask: "##/##/####",
    name: "reference",
    inverted: false,
    disabled: true,
    required: true,
    incompleteMessage: "Enter the entire code before continuing.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <MaskedInput {...args} />
    </div>
  ),
  play: async ({ args, canvas }) => {
    const input = canvas.getByRole("textbox", { name: args.label });
    await expect(input).toBeDisabled();
  },
};

export const DateCodeLightDisabledWithError: Story = {
  args: {
    label: "Reference code",
    mask: "##/##/####",
    name: "reference",
    inverted: false,
    disabled: true,
    error: "We could not verify this code.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <MaskedInput {...args} />
    </div>
  ),
  play: async ({ args, canvas }) => {
    const input = canvas.getByRole("textbox", { name: args.label });
    await expect(input).toBeDisabled();
  },
};

export const DateCodeInvertedEditableWithHint: Story = {
  args: {
    label: "Reference code",
    mask: "##/##/####",
    name: "reference",
    inverted: true,
    description: "Use the format shown on your confirmation.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <MaskedInput {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByRole("textbox", { name: args.label });
    await userEvent.type(input, "44444444");
    await expect(input).toHaveValue("44/44/4444");
  },
};

export const DateCodeInvertedEditableRequired: Story = {
  args: {
    label: "Reference code",
    mask: "##/##/####",
    name: "reference",
    inverted: true,
    required: true,
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <MaskedInput {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByRole("textbox", { name: args.label });
    await userEvent.type(input, "44444444");
    await expect(input).toHaveValue("44/44/4444");
  },
};

export const DateCodeInvertedEditableCustomIncomplete: Story = {
  args: {
    label: "Reference code",
    mask: "##/##/####",
    name: "reference",
    inverted: true,
    required: true,
    incompleteMessage: "Enter the entire code before continuing.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <MaskedInput {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByRole("textbox", { name: args.label });
    await userEvent.type(input, "44444444");
    await expect(input).toHaveValue("44/44/4444");
  },
};

export const DateCodeInvertedEditableWithError: Story = {
  args: {
    label: "Reference code",
    mask: "##/##/####",
    name: "reference",
    inverted: true,
    error: "We could not verify this code.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <MaskedInput {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByRole("textbox", { name: args.label });
    await userEvent.type(input, "44444444");
    await expect(input).toHaveValue("44/44/4444");
  },
};

export const DateCodeInvertedReadOnlyWithHint: Story = {
  args: {
    label: "Reference code",
    mask: "##/##/####",
    name: "reference",
    inverted: true,
    readOnly: true,
    description: "Use the format shown on your confirmation.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <MaskedInput {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByRole("textbox", { name: args.label });
    await userEvent.type(input, "44444444");
    await expect(input).toHaveValue("");
  },
};

export const DateCodeInvertedReadOnlyRequired: Story = {
  args: {
    label: "Reference code",
    mask: "##/##/####",
    name: "reference",
    inverted: true,
    readOnly: true,
    required: true,
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <MaskedInput {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByRole("textbox", { name: args.label });
    await userEvent.type(input, "44444444");
    await expect(input).toHaveValue("");
  },
};

export const DateCodeInvertedReadOnlyCustomIncomplete: Story = {
  args: {
    label: "Reference code",
    mask: "##/##/####",
    name: "reference",
    inverted: true,
    readOnly: true,
    required: true,
    incompleteMessage: "Enter the entire code before continuing.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <MaskedInput {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByRole("textbox", { name: args.label });
    await userEvent.type(input, "44444444");
    await expect(input).toHaveValue("");
  },
};

export const DateCodeInvertedReadOnlyWithError: Story = {
  args: {
    label: "Reference code",
    mask: "##/##/####",
    name: "reference",
    inverted: true,
    readOnly: true,
    error: "We could not verify this code.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <MaskedInput {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByRole("textbox", { name: args.label });
    await userEvent.type(input, "44444444");
    await expect(input).toHaveValue("");
  },
};

export const DateCodeInvertedDisabledWithHint: Story = {
  args: {
    label: "Reference code",
    mask: "##/##/####",
    name: "reference",
    inverted: true,
    disabled: true,
    description: "Use the format shown on your confirmation.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <MaskedInput {...args} />
    </div>
  ),
  play: async ({ args, canvas }) => {
    const input = canvas.getByRole("textbox", { name: args.label });
    await expect(input).toBeDisabled();
  },
};

export const DateCodeInvertedDisabledRequired: Story = {
  args: {
    label: "Reference code",
    mask: "##/##/####",
    name: "reference",
    inverted: true,
    disabled: true,
    required: true,
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <MaskedInput {...args} />
    </div>
  ),
  play: async ({ args, canvas }) => {
    const input = canvas.getByRole("textbox", { name: args.label });
    await expect(input).toBeDisabled();
  },
};

export const DateCodeInvertedDisabledCustomIncomplete: Story = {
  args: {
    label: "Reference code",
    mask: "##/##/####",
    name: "reference",
    inverted: true,
    disabled: true,
    required: true,
    incompleteMessage: "Enter the entire code before continuing.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <MaskedInput {...args} />
    </div>
  ),
  play: async ({ args, canvas }) => {
    const input = canvas.getByRole("textbox", { name: args.label });
    await expect(input).toBeDisabled();
  },
};

export const DateCodeInvertedDisabledWithError: Story = {
  args: {
    label: "Reference code",
    mask: "##/##/####",
    name: "reference",
    inverted: true,
    disabled: true,
    error: "We could not verify this code.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <MaskedInput {...args} />
    </div>
  ),
  play: async ({ args, canvas }) => {
    const input = canvas.getByRole("textbox", { name: args.label });
    await expect(input).toBeDisabled();
  },
};

export const PhoneLightEditableWithHint: Story = {
  args: {
    label: "Reference code",
    mask: "(###) ###-####",
    name: "reference",
    inverted: false,
    description: "Use the format shown on your confirmation.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <MaskedInput {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByRole("textbox", { name: args.label });
    await userEvent.type(input, "4444444444");
    await expect(input).toHaveValue("(444) 444-4444");
  },
};

export const PhoneLightEditableRequired: Story = {
  args: {
    label: "Reference code",
    mask: "(###) ###-####",
    name: "reference",
    inverted: false,
    required: true,
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <MaskedInput {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByRole("textbox", { name: args.label });
    await userEvent.type(input, "4444444444");
    await expect(input).toHaveValue("(444) 444-4444");
  },
};

export const PhoneLightEditableCustomIncomplete: Story = {
  args: {
    label: "Reference code",
    mask: "(###) ###-####",
    name: "reference",
    inverted: false,
    required: true,
    incompleteMessage: "Enter the entire code before continuing.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <MaskedInput {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByRole("textbox", { name: args.label });
    await userEvent.type(input, "4444444444");
    await expect(input).toHaveValue("(444) 444-4444");
  },
};

export const PhoneLightEditableWithError: Story = {
  args: {
    label: "Reference code",
    mask: "(###) ###-####",
    name: "reference",
    inverted: false,
    error: "We could not verify this code.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <MaskedInput {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByRole("textbox", { name: args.label });
    await userEvent.type(input, "4444444444");
    await expect(input).toHaveValue("(444) 444-4444");
  },
};

export const PhoneLightReadOnlyWithHint: Story = {
  args: {
    label: "Reference code",
    mask: "(###) ###-####",
    name: "reference",
    inverted: false,
    readOnly: true,
    description: "Use the format shown on your confirmation.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <MaskedInput {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByRole("textbox", { name: args.label });
    await userEvent.type(input, "4444444444");
    await expect(input).toHaveValue("");
  },
};

export const PhoneLightReadOnlyRequired: Story = {
  args: {
    label: "Reference code",
    mask: "(###) ###-####",
    name: "reference",
    inverted: false,
    readOnly: true,
    required: true,
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <MaskedInput {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByRole("textbox", { name: args.label });
    await userEvent.type(input, "4444444444");
    await expect(input).toHaveValue("");
  },
};

export const PhoneLightReadOnlyCustomIncomplete: Story = {
  args: {
    label: "Reference code",
    mask: "(###) ###-####",
    name: "reference",
    inverted: false,
    readOnly: true,
    required: true,
    incompleteMessage: "Enter the entire code before continuing.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <MaskedInput {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByRole("textbox", { name: args.label });
    await userEvent.type(input, "4444444444");
    await expect(input).toHaveValue("");
  },
};

export const PhoneLightReadOnlyWithError: Story = {
  args: {
    label: "Reference code",
    mask: "(###) ###-####",
    name: "reference",
    inverted: false,
    readOnly: true,
    error: "We could not verify this code.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <MaskedInput {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByRole("textbox", { name: args.label });
    await userEvent.type(input, "4444444444");
    await expect(input).toHaveValue("");
  },
};

export const PhoneLightDisabledWithHint: Story = {
  args: {
    label: "Reference code",
    mask: "(###) ###-####",
    name: "reference",
    inverted: false,
    disabled: true,
    description: "Use the format shown on your confirmation.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <MaskedInput {...args} />
    </div>
  ),
  play: async ({ args, canvas }) => {
    const input = canvas.getByRole("textbox", { name: args.label });
    await expect(input).toBeDisabled();
  },
};

export const PhoneLightDisabledRequired: Story = {
  args: {
    label: "Reference code",
    mask: "(###) ###-####",
    name: "reference",
    inverted: false,
    disabled: true,
    required: true,
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <MaskedInput {...args} />
    </div>
  ),
  play: async ({ args, canvas }) => {
    const input = canvas.getByRole("textbox", { name: args.label });
    await expect(input).toBeDisabled();
  },
};

export const PhoneLightDisabledCustomIncomplete: Story = {
  args: {
    label: "Reference code",
    mask: "(###) ###-####",
    name: "reference",
    inverted: false,
    disabled: true,
    required: true,
    incompleteMessage: "Enter the entire code before continuing.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <MaskedInput {...args} />
    </div>
  ),
  play: async ({ args, canvas }) => {
    const input = canvas.getByRole("textbox", { name: args.label });
    await expect(input).toBeDisabled();
  },
};

export const PhoneLightDisabledWithError: Story = {
  args: {
    label: "Reference code",
    mask: "(###) ###-####",
    name: "reference",
    inverted: false,
    disabled: true,
    error: "We could not verify this code.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <MaskedInput {...args} />
    </div>
  ),
  play: async ({ args, canvas }) => {
    const input = canvas.getByRole("textbox", { name: args.label });
    await expect(input).toBeDisabled();
  },
};

export const PhoneInvertedEditableWithHint: Story = {
  args: {
    label: "Reference code",
    mask: "(###) ###-####",
    name: "reference",
    inverted: true,
    description: "Use the format shown on your confirmation.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <MaskedInput {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByRole("textbox", { name: args.label });
    await userEvent.type(input, "4444444444");
    await expect(input).toHaveValue("(444) 444-4444");
  },
};

export const PhoneInvertedEditableRequired: Story = {
  args: {
    label: "Reference code",
    mask: "(###) ###-####",
    name: "reference",
    inverted: true,
    required: true,
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <MaskedInput {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByRole("textbox", { name: args.label });
    await userEvent.type(input, "4444444444");
    await expect(input).toHaveValue("(444) 444-4444");
  },
};

export const PhoneInvertedEditableCustomIncomplete: Story = {
  args: {
    label: "Reference code",
    mask: "(###) ###-####",
    name: "reference",
    inverted: true,
    required: true,
    incompleteMessage: "Enter the entire code before continuing.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <MaskedInput {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByRole("textbox", { name: args.label });
    await userEvent.type(input, "4444444444");
    await expect(input).toHaveValue("(444) 444-4444");
  },
};

export const PhoneInvertedEditableWithError: Story = {
  args: {
    label: "Reference code",
    mask: "(###) ###-####",
    name: "reference",
    inverted: true,
    error: "We could not verify this code.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <MaskedInput {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByRole("textbox", { name: args.label });
    await userEvent.type(input, "4444444444");
    await expect(input).toHaveValue("(444) 444-4444");
  },
};

export const PhoneInvertedReadOnlyWithHint: Story = {
  args: {
    label: "Reference code",
    mask: "(###) ###-####",
    name: "reference",
    inverted: true,
    readOnly: true,
    description: "Use the format shown on your confirmation.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <MaskedInput {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByRole("textbox", { name: args.label });
    await userEvent.type(input, "4444444444");
    await expect(input).toHaveValue("");
  },
};

export const PhoneInvertedReadOnlyRequired: Story = {
  args: {
    label: "Reference code",
    mask: "(###) ###-####",
    name: "reference",
    inverted: true,
    readOnly: true,
    required: true,
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <MaskedInput {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByRole("textbox", { name: args.label });
    await userEvent.type(input, "4444444444");
    await expect(input).toHaveValue("");
  },
};

export const PhoneInvertedReadOnlyCustomIncomplete: Story = {
  args: {
    label: "Reference code",
    mask: "(###) ###-####",
    name: "reference",
    inverted: true,
    readOnly: true,
    required: true,
    incompleteMessage: "Enter the entire code before continuing.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <MaskedInput {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByRole("textbox", { name: args.label });
    await userEvent.type(input, "4444444444");
    await expect(input).toHaveValue("");
  },
};

export const PhoneInvertedReadOnlyWithError: Story = {
  args: {
    label: "Reference code",
    mask: "(###) ###-####",
    name: "reference",
    inverted: true,
    readOnly: true,
    error: "We could not verify this code.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <MaskedInput {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const input = canvas.getByRole("textbox", { name: args.label });
    await userEvent.type(input, "4444444444");
    await expect(input).toHaveValue("");
  },
};

export const PhoneInvertedDisabledWithHint: Story = {
  args: {
    label: "Reference code",
    mask: "(###) ###-####",
    name: "reference",
    inverted: true,
    disabled: true,
    description: "Use the format shown on your confirmation.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <MaskedInput {...args} />
    </div>
  ),
  play: async ({ args, canvas }) => {
    const input = canvas.getByRole("textbox", { name: args.label });
    await expect(input).toBeDisabled();
  },
};

export const PhoneInvertedDisabledRequired: Story = {
  args: {
    label: "Reference code",
    mask: "(###) ###-####",
    name: "reference",
    inverted: true,
    disabled: true,
    required: true,
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <MaskedInput {...args} />
    </div>
  ),
  play: async ({ args, canvas }) => {
    const input = canvas.getByRole("textbox", { name: args.label });
    await expect(input).toBeDisabled();
  },
};

export const PhoneInvertedDisabledCustomIncomplete: Story = {
  args: {
    label: "Reference code",
    mask: "(###) ###-####",
    name: "reference",
    inverted: true,
    disabled: true,
    required: true,
    incompleteMessage: "Enter the entire code before continuing.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <MaskedInput {...args} />
    </div>
  ),
  play: async ({ args, canvas }) => {
    const input = canvas.getByRole("textbox", { name: args.label });
    await expect(input).toBeDisabled();
  },
};

export const PhoneInvertedDisabledWithError: Story = {
  args: {
    label: "Reference code",
    mask: "(###) ###-####",
    name: "reference",
    inverted: true,
    disabled: true,
    error: "We could not verify this code.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <MaskedInput {...args} />
    </div>
  ),
  play: async ({ args, canvas }) => {
    const input = canvas.getByRole("textbox", { name: args.label });
    await expect(input).toBeDisabled();
  },
};
