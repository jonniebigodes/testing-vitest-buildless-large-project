import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn } from "storybook/test";
import PinInput from './PinInput';
import { PinInputExample } from './FormScenario';
import { pinInputScenarios } from './PinInput.scenarios';

const meta = {
  title: 'Components/Form/PinInput',
  component: PinInput,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  render: (args) => <PinInputExample {...args} />,
} satisfies Meta<typeof PinInput>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { args: pinInputScenarios.Default.props };
export const SingleCharacter: Story = {
  args: pinInputScenarios.SingleCharacter.props,
};
export const TwoCharacters: Story = {
  args: pinInputScenarios.TwoCharacters.props,
};
export const ThreeCharacters: Story = {
  args: pinInputScenarios.ThreeCharacters.props,
};
export const FourCharacters: Story = {
  args: pinInputScenarios.FourCharacters.props,
};
export const FiveCharacters: Story = {
  args: pinInputScenarios.FiveCharacters.props,
};
export const SevenCharacters: Story = {
  args: pinInputScenarios.SevenCharacters.props,
};
export const EightCharacters: Story = {
  args: pinInputScenarios.EightCharacters.props,
};
export const WrappedCode: Story = { args: pinInputScenarios.WrappedCode.props };
export const PartialDefault: Story = {
  args: pinInputScenarios.PartialDefault.props,
};
export const CompleteDefault: Story = {
  args: pinInputScenarios.CompleteDefault.props,
};
export const LeadingZero: Story = { args: pinInputScenarios.LeadingZero.props };
export const EmptyMiddleSlot: Story = {
  args: pinInputScenarios.EmptyMiddleSlot.props,
};
export const UnicodePlaceholder: Story = {
  args: pinInputScenarios.UnicodePlaceholder.props,
};
export const DashPlaceholder: Story = {
  args: pinInputScenarios.DashPlaceholder.props,
};
export const Alphanumeric: Story = {
  args: pinInputScenarios.Alphanumeric.props,
};
export const AlphanumericMixedCase: Story = {
  args: pinInputScenarios.AlphanumericMixedCase.props,
};
export const Masked: Story = { args: pinInputScenarios.Masked.props };
export const MaskedComplete: Story = {
  args: pinInputScenarios.MaskedComplete.props,
};
export const MaskedAlphanumeric: Story = {
  args: pinInputScenarios.MaskedAlphanumeric.props,
};
export const WithDescription: Story = {
  args: pinInputScenarios.WithDescription.props,
};
export const WithLongDescription: Story = {
  args: pinInputScenarios.WithLongDescription.props,
};
export const WithError: Story = { args: pinInputScenarios.WithError.props };
export const DescriptionAndError: Story = {
  args: pinInputScenarios.DescriptionAndError.props,
};
export const Required: Story = { args: pinInputScenarios.Required.props };
export const RequiredComplete: Story = {
  args: pinInputScenarios.RequiredComplete.props,
};
export const Disabled: Story = { args: pinInputScenarios.Disabled.props };
export const DisabledComplete: Story = {
  args: pinInputScenarios.DisabledComplete.props,
};
export const ReadOnly: Story = { args: pinInputScenarios.ReadOnly.props };
export const MaskedReadOnly: Story = {
  args: pinInputScenarios.MaskedReadOnly.props,
};
export const Inverted: Story = { args: pinInputScenarios.Inverted.props };
export const InvertedComplete: Story = {
  args: pinInputScenarios.InvertedComplete.props,
};
export const InvertedDisabled: Story = {
  args: pinInputScenarios.InvertedDisabled.props,
};
export const InvertedError: Story = {
  args: pinInputScenarios.InvertedError.props,
};
export const InvertedMasked: Story = {
  args: pinInputScenarios.InvertedMasked.props,
};
export const WithOneTimeCodeAutocomplete: Story = {
  args: pinInputScenarios.WithOneTimeCodeAutocomplete.props,
};
export const LocalizedLabel: Story = {
  args: pinInputScenarios.LocalizedLabel.props,
};
export const ControlledComplete: Story = {
  args: pinInputScenarios.ControlledComplete.props,
  render: (args) => <PinInputExample {...args} mode="controlled" />,
};
export const ControlledPartial: Story = {
  args: pinInputScenarios.ControlledPartial.props,
  render: (args) => <PinInputExample {...args} mode="controlled" />,
};
export const TypingCompletion: Story = {
  args: pinInputScenarios.TypingCompletion.props,
  render: (args) => <PinInputExample {...args} mode="completion" />,
};
export const PasteFormattedNumeric: Story = {
  args: pinInputScenarios.PasteFormattedNumeric.props,
};
export const PasteAlphanumeric: Story = {
  args: pinInputScenarios.PasteAlphanumeric.props,
};
export const PasteFromMiddle: Story = {
  args: pinInputScenarios.PasteFromMiddle.props,
};
export const KeyboardNavigation: Story = {
  args: pinInputScenarios.KeyboardNavigation.props,
};
export const BackspaceFromEmptySlot: Story = {
  args: pinInputScenarios.BackspaceFromEmptySlot.props,
};
export const RejectInvalidCharacters: Story = {
  args: pinInputScenarios.RejectInvalidCharacters.props,
};
export const FormSubmission: Story = {
  args: pinInputScenarios.FormSubmission.props,
  render: (args) => <PinInputExample {...args} mode="form" />,
};
export const FormRequiredValidation: Story = {
  args: pinInputScenarios.FormRequiredValidation.props,
  render: (args) => <PinInputExample {...args} mode="form" />,
};
export const FormReset: Story = {
  args: pinInputScenarios.FormReset.props,
  render: (args) => <PinInputExample {...args} mode="form" />,
};
export const FormDisabledExclusion: Story = {
  args: pinInputScenarios.FormDisabledExclusion.props,
  render: (args) => <PinInputExample {...args} mode="form" />,
};

// Prop permutations
export const FourSlotsNumericVisibleLightEditable: Story = {
  args: {
    label: "Verification code",
    name: "verification",
    placeholder: "–",
    length: 4,
    type: "numeric",
    mask: false,
    inverted: false,
    autoComplete: true,
    required: true,
    onComplete: fn(),
  },
  render: (args) => <PinInputExample {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const first = canvas.getByLabelText("Character 1 of 4");
    await userEvent.click(first);
    await userEvent.keyboard("4567");
    const last = canvas.getByLabelText("Character 4 of 4");
    await expect(last).toHaveValue("7");
    await expect(last).toHaveFocus();
    await expect(args.onComplete).toHaveBeenCalledTimes(1);
    await expect(args.onComplete).toHaveBeenCalledWith("4567");
  },
};

export const FourSlotsNumericVisibleLightPartial: Story = {
  args: {
    label: "Verification code",
    name: "verification",
    placeholder: "–",
    length: 4,
    type: "numeric",
    mask: false,
    inverted: false,
    defaultValue: ["1", "2"],
    description: "Finish entering the code.",
    onComplete: fn(),
  },
  render: (args) => <PinInputExample {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const first = canvas.getByLabelText("Character 1 of 4");
    await userEvent.click(first);
    await userEvent.keyboard("4567");
    const last = canvas.getByLabelText("Character 4 of 4");
    await expect(last).toHaveValue("7");
    await expect(last).toHaveFocus();
    await expect(args.onComplete).toHaveBeenCalledTimes(1);
    await expect(args.onComplete).toHaveBeenCalledWith("4567");
  },
};

export const FourSlotsNumericVisibleLightReadOnly: Story = {
  args: {
    label: "Verification code",
    name: "verification",
    placeholder: "–",
    length: 4,
    type: "numeric",
    mask: false,
    inverted: false,
    readOnly: true,
    defaultValue: ["1", "2"],
    onComplete: fn(),
  },
  render: (args) => <PinInputExample {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const first = canvas.getByLabelText("Character 1 of 4");
    await userEvent.type(first, "9");
    await expect(first).toHaveValue("1");
    await expect(args.onComplete).not.toHaveBeenCalled();
  },
};

export const FourSlotsNumericVisibleLightDisabled: Story = {
  args: {
    label: "Verification code",
    name: "verification",
    placeholder: "–",
    length: 4,
    type: "numeric",
    mask: false,
    inverted: false,
    disabled: true,
    defaultValue: ["1", "2"],
    error: "Request a fresh code.",
    onComplete: fn(),
  },
  render: (args) => <PinInputExample {...args} />,
  play: async ({ canvas }) => {
    const first = canvas.getByLabelText("Character 1 of 4");
    await expect(first).toBeDisabled();
  },
};

export const FourSlotsNumericVisibleInvertedEditable: Story = {
  args: {
    label: "Verification code",
    name: "verification",
    placeholder: "–",
    length: 4,
    type: "numeric",
    mask: false,
    inverted: true,
    autoComplete: true,
    required: true,
    onComplete: fn(),
  },
  render: (args) => <PinInputExample {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const first = canvas.getByLabelText("Character 1 of 4");
    await userEvent.click(first);
    await userEvent.keyboard("4567");
    const last = canvas.getByLabelText("Character 4 of 4");
    await expect(last).toHaveValue("7");
    await expect(last).toHaveFocus();
    await expect(args.onComplete).toHaveBeenCalledTimes(1);
    await expect(args.onComplete).toHaveBeenCalledWith("4567");
  },
};

export const FourSlotsNumericVisibleInvertedPartial: Story = {
  args: {
    label: "Verification code",
    name: "verification",
    placeholder: "–",
    length: 4,
    type: "numeric",
    mask: false,
    inverted: true,
    defaultValue: ["1", "2"],
    description: "Finish entering the code.",
    onComplete: fn(),
  },
  render: (args) => <PinInputExample {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const first = canvas.getByLabelText("Character 1 of 4");
    await userEvent.click(first);
    await userEvent.keyboard("4567");
    const last = canvas.getByLabelText("Character 4 of 4");
    await expect(last).toHaveValue("7");
    await expect(last).toHaveFocus();
    await expect(args.onComplete).toHaveBeenCalledTimes(1);
    await expect(args.onComplete).toHaveBeenCalledWith("4567");
  },
};

export const FourSlotsNumericVisibleInvertedReadOnly: Story = {
  args: {
    label: "Verification code",
    name: "verification",
    placeholder: "–",
    length: 4,
    type: "numeric",
    mask: false,
    inverted: true,
    readOnly: true,
    defaultValue: ["1", "2"],
    onComplete: fn(),
  },
  render: (args) => <PinInputExample {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const first = canvas.getByLabelText("Character 1 of 4");
    await userEvent.type(first, "9");
    await expect(first).toHaveValue("1");
    await expect(args.onComplete).not.toHaveBeenCalled();
  },
};

export const FourSlotsNumericVisibleInvertedDisabled: Story = {
  args: {
    label: "Verification code",
    name: "verification",
    placeholder: "–",
    length: 4,
    type: "numeric",
    mask: false,
    inverted: true,
    disabled: true,
    defaultValue: ["1", "2"],
    error: "Request a fresh code.",
    onComplete: fn(),
  },
  render: (args) => <PinInputExample {...args} />,
  play: async ({ canvas }) => {
    const first = canvas.getByLabelText("Character 1 of 4");
    await expect(first).toBeDisabled();
  },
};

export const FourSlotsNumericMaskedLightEditable: Story = {
  args: {
    label: "Verification code",
    name: "verification",
    placeholder: "–",
    length: 4,
    type: "numeric",
    mask: true,
    inverted: false,
    autoComplete: true,
    required: true,
    onComplete: fn(),
  },
  render: (args) => <PinInputExample {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const first = canvas.getByLabelText("Character 1 of 4");
    await userEvent.click(first);
    await userEvent.keyboard("4567");
    const last = canvas.getByLabelText("Character 4 of 4");
    await expect(last).toHaveValue("7");
    await expect(last).toHaveFocus();
    await expect(args.onComplete).toHaveBeenCalledTimes(1);
    await expect(args.onComplete).toHaveBeenCalledWith("4567");
  },
};

export const FourSlotsNumericMaskedLightPartial: Story = {
  args: {
    label: "Verification code",
    name: "verification",
    placeholder: "–",
    length: 4,
    type: "numeric",
    mask: true,
    inverted: false,
    defaultValue: ["1", "2"],
    description: "Finish entering the code.",
    onComplete: fn(),
  },
  render: (args) => <PinInputExample {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const first = canvas.getByLabelText("Character 1 of 4");
    await userEvent.click(first);
    await userEvent.keyboard("4567");
    const last = canvas.getByLabelText("Character 4 of 4");
    await expect(last).toHaveValue("7");
    await expect(last).toHaveFocus();
    await expect(args.onComplete).toHaveBeenCalledTimes(1);
    await expect(args.onComplete).toHaveBeenCalledWith("4567");
  },
};

export const FourSlotsNumericMaskedLightReadOnly: Story = {
  args: {
    label: "Verification code",
    name: "verification",
    placeholder: "–",
    length: 4,
    type: "numeric",
    mask: true,
    inverted: false,
    readOnly: true,
    defaultValue: ["1", "2"],
    onComplete: fn(),
  },
  render: (args) => <PinInputExample {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const first = canvas.getByLabelText("Character 1 of 4");
    await userEvent.type(first, "9");
    await expect(first).toHaveValue("1");
    await expect(args.onComplete).not.toHaveBeenCalled();
  },
};

export const FourSlotsNumericMaskedLightDisabled: Story = {
  args: {
    label: "Verification code",
    name: "verification",
    placeholder: "–",
    length: 4,
    type: "numeric",
    mask: true,
    inverted: false,
    disabled: true,
    defaultValue: ["1", "2"],
    error: "Request a fresh code.",
    onComplete: fn(),
  },
  render: (args) => <PinInputExample {...args} />,
  play: async ({ canvas }) => {
    const first = canvas.getByLabelText("Character 1 of 4");
    await expect(first).toBeDisabled();
  },
};

export const FourSlotsNumericMaskedInvertedEditable: Story = {
  args: {
    label: "Verification code",
    name: "verification",
    placeholder: "–",
    length: 4,
    type: "numeric",
    mask: true,
    inverted: true,
    autoComplete: true,
    required: true,
    onComplete: fn(),
  },
  render: (args) => <PinInputExample {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const first = canvas.getByLabelText("Character 1 of 4");
    await userEvent.click(first);
    await userEvent.keyboard("4567");
    const last = canvas.getByLabelText("Character 4 of 4");
    await expect(last).toHaveValue("7");
    await expect(last).toHaveFocus();
    await expect(args.onComplete).toHaveBeenCalledTimes(1);
    await expect(args.onComplete).toHaveBeenCalledWith("4567");
  },
};

export const FourSlotsNumericMaskedInvertedPartial: Story = {
  args: {
    label: "Verification code",
    name: "verification",
    placeholder: "–",
    length: 4,
    type: "numeric",
    mask: true,
    inverted: true,
    defaultValue: ["1", "2"],
    description: "Finish entering the code.",
    onComplete: fn(),
  },
  render: (args) => <PinInputExample {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const first = canvas.getByLabelText("Character 1 of 4");
    await userEvent.click(first);
    await userEvent.keyboard("4567");
    const last = canvas.getByLabelText("Character 4 of 4");
    await expect(last).toHaveValue("7");
    await expect(last).toHaveFocus();
    await expect(args.onComplete).toHaveBeenCalledTimes(1);
    await expect(args.onComplete).toHaveBeenCalledWith("4567");
  },
};

export const FourSlotsNumericMaskedInvertedReadOnly: Story = {
  args: {
    label: "Verification code",
    name: "verification",
    placeholder: "–",
    length: 4,
    type: "numeric",
    mask: true,
    inverted: true,
    readOnly: true,
    defaultValue: ["1", "2"],
    onComplete: fn(),
  },
  render: (args) => <PinInputExample {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const first = canvas.getByLabelText("Character 1 of 4");
    await userEvent.type(first, "9");
    await expect(first).toHaveValue("1");
    await expect(args.onComplete).not.toHaveBeenCalled();
  },
};

export const FourSlotsNumericMaskedInvertedDisabled: Story = {
  args: {
    label: "Verification code",
    name: "verification",
    placeholder: "–",
    length: 4,
    type: "numeric",
    mask: true,
    inverted: true,
    disabled: true,
    defaultValue: ["1", "2"],
    error: "Request a fresh code.",
    onComplete: fn(),
  },
  render: (args) => <PinInputExample {...args} />,
  play: async ({ canvas }) => {
    const first = canvas.getByLabelText("Character 1 of 4");
    await expect(first).toBeDisabled();
  },
};

export const FourSlotsAlphanumericVisibleLightEditable: Story = {
  args: {
    label: "Verification code",
    name: "verification",
    placeholder: "–",
    length: 4,
    type: "alphanumeric",
    mask: false,
    inverted: false,
    autoComplete: true,
    required: true,
    onComplete: fn(),
  },
  render: (args) => <PinInputExample {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const first = canvas.getByLabelText("Character 1 of 4");
    await userEvent.click(first);
    await userEvent.keyboard("4B6D");
    const last = canvas.getByLabelText("Character 4 of 4");
    await expect(last).toHaveValue("D");
    await expect(last).toHaveFocus();
    await expect(args.onComplete).toHaveBeenCalledTimes(1);
    await expect(args.onComplete).toHaveBeenCalledWith("4B6D");
  },
};

export const FourSlotsAlphanumericVisibleLightPartial: Story = {
  args: {
    label: "Verification code",
    name: "verification",
    placeholder: "–",
    length: 4,
    type: "alphanumeric",
    mask: false,
    inverted: false,
    defaultValue: ["1", "2"],
    description: "Finish entering the code.",
    onComplete: fn(),
  },
  render: (args) => <PinInputExample {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const first = canvas.getByLabelText("Character 1 of 4");
    await userEvent.click(first);
    await userEvent.keyboard("4B6D");
    const last = canvas.getByLabelText("Character 4 of 4");
    await expect(last).toHaveValue("D");
    await expect(last).toHaveFocus();
    await expect(args.onComplete).toHaveBeenCalledTimes(1);
    await expect(args.onComplete).toHaveBeenCalledWith("4B6D");
  },
};

export const FourSlotsAlphanumericVisibleLightReadOnly: Story = {
  args: {
    label: "Verification code",
    name: "verification",
    placeholder: "–",
    length: 4,
    type: "alphanumeric",
    mask: false,
    inverted: false,
    readOnly: true,
    defaultValue: ["1", "2"],
    onComplete: fn(),
  },
  render: (args) => <PinInputExample {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const first = canvas.getByLabelText("Character 1 of 4");
    await userEvent.type(first, "9");
    await expect(first).toHaveValue("1");
    await expect(args.onComplete).not.toHaveBeenCalled();
  },
};

export const FourSlotsAlphanumericVisibleLightDisabled: Story = {
  args: {
    label: "Verification code",
    name: "verification",
    placeholder: "–",
    length: 4,
    type: "alphanumeric",
    mask: false,
    inverted: false,
    disabled: true,
    defaultValue: ["1", "2"],
    error: "Request a fresh code.",
    onComplete: fn(),
  },
  render: (args) => <PinInputExample {...args} />,
  play: async ({ canvas }) => {
    const first = canvas.getByLabelText("Character 1 of 4");
    await expect(first).toBeDisabled();
  },
};

export const FourSlotsAlphanumericVisibleInvertedEditable: Story = {
  args: {
    label: "Verification code",
    name: "verification",
    placeholder: "–",
    length: 4,
    type: "alphanumeric",
    mask: false,
    inverted: true,
    autoComplete: true,
    required: true,
    onComplete: fn(),
  },
  render: (args) => <PinInputExample {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const first = canvas.getByLabelText("Character 1 of 4");
    await userEvent.click(first);
    await userEvent.keyboard("4B6D");
    const last = canvas.getByLabelText("Character 4 of 4");
    await expect(last).toHaveValue("D");
    await expect(last).toHaveFocus();
    await expect(args.onComplete).toHaveBeenCalledTimes(1);
    await expect(args.onComplete).toHaveBeenCalledWith("4B6D");
  },
};

export const FourSlotsAlphanumericVisibleInvertedPartial: Story = {
  args: {
    label: "Verification code",
    name: "verification",
    placeholder: "–",
    length: 4,
    type: "alphanumeric",
    mask: false,
    inverted: true,
    defaultValue: ["1", "2"],
    description: "Finish entering the code.",
    onComplete: fn(),
  },
  render: (args) => <PinInputExample {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const first = canvas.getByLabelText("Character 1 of 4");
    await userEvent.click(first);
    await userEvent.keyboard("4B6D");
    const last = canvas.getByLabelText("Character 4 of 4");
    await expect(last).toHaveValue("D");
    await expect(last).toHaveFocus();
    await expect(args.onComplete).toHaveBeenCalledTimes(1);
    await expect(args.onComplete).toHaveBeenCalledWith("4B6D");
  },
};

export const FourSlotsAlphanumericVisibleInvertedReadOnly: Story = {
  args: {
    label: "Verification code",
    name: "verification",
    placeholder: "–",
    length: 4,
    type: "alphanumeric",
    mask: false,
    inverted: true,
    readOnly: true,
    defaultValue: ["1", "2"],
    onComplete: fn(),
  },
  render: (args) => <PinInputExample {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const first = canvas.getByLabelText("Character 1 of 4");
    await userEvent.type(first, "9");
    await expect(first).toHaveValue("1");
    await expect(args.onComplete).not.toHaveBeenCalled();
  },
};

export const FourSlotsAlphanumericVisibleInvertedDisabled: Story = {
  args: {
    label: "Verification code",
    name: "verification",
    placeholder: "–",
    length: 4,
    type: "alphanumeric",
    mask: false,
    inverted: true,
    disabled: true,
    defaultValue: ["1", "2"],
    error: "Request a fresh code.",
    onComplete: fn(),
  },
  render: (args) => <PinInputExample {...args} />,
  play: async ({ canvas }) => {
    const first = canvas.getByLabelText("Character 1 of 4");
    await expect(first).toBeDisabled();
  },
};

export const FourSlotsAlphanumericMaskedLightEditable: Story = {
  args: {
    label: "Verification code",
    name: "verification",
    placeholder: "–",
    length: 4,
    type: "alphanumeric",
    mask: true,
    inverted: false,
    autoComplete: true,
    required: true,
    onComplete: fn(),
  },
  render: (args) => <PinInputExample {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const first = canvas.getByLabelText("Character 1 of 4");
    await userEvent.click(first);
    await userEvent.keyboard("4B6D");
    const last = canvas.getByLabelText("Character 4 of 4");
    await expect(last).toHaveValue("D");
    await expect(last).toHaveFocus();
    await expect(args.onComplete).toHaveBeenCalledTimes(1);
    await expect(args.onComplete).toHaveBeenCalledWith("4B6D");
  },
};

export const FourSlotsAlphanumericMaskedLightPartial: Story = {
  args: {
    label: "Verification code",
    name: "verification",
    placeholder: "–",
    length: 4,
    type: "alphanumeric",
    mask: true,
    inverted: false,
    defaultValue: ["1", "2"],
    description: "Finish entering the code.",
    onComplete: fn(),
  },
  render: (args) => <PinInputExample {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const first = canvas.getByLabelText("Character 1 of 4");
    await userEvent.click(first);
    await userEvent.keyboard("4B6D");
    const last = canvas.getByLabelText("Character 4 of 4");
    await expect(last).toHaveValue("D");
    await expect(last).toHaveFocus();
    await expect(args.onComplete).toHaveBeenCalledTimes(1);
    await expect(args.onComplete).toHaveBeenCalledWith("4B6D");
  },
};

export const FourSlotsAlphanumericMaskedLightReadOnly: Story = {
  args: {
    label: "Verification code",
    name: "verification",
    placeholder: "–",
    length: 4,
    type: "alphanumeric",
    mask: true,
    inverted: false,
    readOnly: true,
    defaultValue: ["1", "2"],
    onComplete: fn(),
  },
  render: (args) => <PinInputExample {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const first = canvas.getByLabelText("Character 1 of 4");
    await userEvent.type(first, "9");
    await expect(first).toHaveValue("1");
    await expect(args.onComplete).not.toHaveBeenCalled();
  },
};

export const FourSlotsAlphanumericMaskedLightDisabled: Story = {
  args: {
    label: "Verification code",
    name: "verification",
    placeholder: "–",
    length: 4,
    type: "alphanumeric",
    mask: true,
    inverted: false,
    disabled: true,
    defaultValue: ["1", "2"],
    error: "Request a fresh code.",
    onComplete: fn(),
  },
  render: (args) => <PinInputExample {...args} />,
  play: async ({ canvas }) => {
    const first = canvas.getByLabelText("Character 1 of 4");
    await expect(first).toBeDisabled();
  },
};

export const FourSlotsAlphanumericMaskedInvertedEditable: Story = {
  args: {
    label: "Verification code",
    name: "verification",
    placeholder: "–",
    length: 4,
    type: "alphanumeric",
    mask: true,
    inverted: true,
    autoComplete: true,
    required: true,
    onComplete: fn(),
  },
  render: (args) => <PinInputExample {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const first = canvas.getByLabelText("Character 1 of 4");
    await userEvent.click(first);
    await userEvent.keyboard("4B6D");
    const last = canvas.getByLabelText("Character 4 of 4");
    await expect(last).toHaveValue("D");
    await expect(last).toHaveFocus();
    await expect(args.onComplete).toHaveBeenCalledTimes(1);
    await expect(args.onComplete).toHaveBeenCalledWith("4B6D");
  },
};

export const FourSlotsAlphanumericMaskedInvertedPartial: Story = {
  args: {
    label: "Verification code",
    name: "verification",
    placeholder: "–",
    length: 4,
    type: "alphanumeric",
    mask: true,
    inverted: true,
    defaultValue: ["1", "2"],
    description: "Finish entering the code.",
    onComplete: fn(),
  },
  render: (args) => <PinInputExample {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const first = canvas.getByLabelText("Character 1 of 4");
    await userEvent.click(first);
    await userEvent.keyboard("4B6D");
    const last = canvas.getByLabelText("Character 4 of 4");
    await expect(last).toHaveValue("D");
    await expect(last).toHaveFocus();
    await expect(args.onComplete).toHaveBeenCalledTimes(1);
    await expect(args.onComplete).toHaveBeenCalledWith("4B6D");
  },
};

export const FourSlotsAlphanumericMaskedInvertedReadOnly: Story = {
  args: {
    label: "Verification code",
    name: "verification",
    placeholder: "–",
    length: 4,
    type: "alphanumeric",
    mask: true,
    inverted: true,
    readOnly: true,
    defaultValue: ["1", "2"],
    onComplete: fn(),
  },
  render: (args) => <PinInputExample {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const first = canvas.getByLabelText("Character 1 of 4");
    await userEvent.type(first, "9");
    await expect(first).toHaveValue("1");
    await expect(args.onComplete).not.toHaveBeenCalled();
  },
};

export const FourSlotsAlphanumericMaskedInvertedDisabled: Story = {
  args: {
    label: "Verification code",
    name: "verification",
    placeholder: "–",
    length: 4,
    type: "alphanumeric",
    mask: true,
    inverted: true,
    disabled: true,
    defaultValue: ["1", "2"],
    error: "Request a fresh code.",
    onComplete: fn(),
  },
  render: (args) => <PinInputExample {...args} />,
  play: async ({ canvas }) => {
    const first = canvas.getByLabelText("Character 1 of 4");
    await expect(first).toBeDisabled();
  },
};

export const SixSlotsNumericVisibleLightEditable: Story = {
  args: {
    label: "Verification code",
    name: "verification",
    placeholder: "–",
    length: 6,
    type: "numeric",
    mask: false,
    inverted: false,
    autoComplete: true,
    required: true,
    onComplete: fn(),
  },
  render: (args) => <PinInputExample {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const first = canvas.getByLabelText("Character 1 of 6");
    await userEvent.click(first);
    await userEvent.keyboard("456789");
    const last = canvas.getByLabelText("Character 6 of 6");
    await expect(last).toHaveValue("9");
    await expect(last).toHaveFocus();
    await expect(args.onComplete).toHaveBeenCalledTimes(1);
    await expect(args.onComplete).toHaveBeenCalledWith("456789");
  },
};

export const SixSlotsNumericVisibleLightPartial: Story = {
  args: {
    label: "Verification code",
    name: "verification",
    placeholder: "–",
    length: 6,
    type: "numeric",
    mask: false,
    inverted: false,
    defaultValue: ["1", "2"],
    description: "Finish entering the code.",
    onComplete: fn(),
  },
  render: (args) => <PinInputExample {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const first = canvas.getByLabelText("Character 1 of 6");
    await userEvent.click(first);
    await userEvent.keyboard("456789");
    const last = canvas.getByLabelText("Character 6 of 6");
    await expect(last).toHaveValue("9");
    await expect(last).toHaveFocus();
    await expect(args.onComplete).toHaveBeenCalledTimes(1);
    await expect(args.onComplete).toHaveBeenCalledWith("456789");
  },
};

export const SixSlotsNumericVisibleLightReadOnly: Story = {
  args: {
    label: "Verification code",
    name: "verification",
    placeholder: "–",
    length: 6,
    type: "numeric",
    mask: false,
    inverted: false,
    readOnly: true,
    defaultValue: ["1", "2"],
    onComplete: fn(),
  },
  render: (args) => <PinInputExample {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const first = canvas.getByLabelText("Character 1 of 6");
    await userEvent.type(first, "9");
    await expect(first).toHaveValue("1");
    await expect(args.onComplete).not.toHaveBeenCalled();
  },
};

export const SixSlotsNumericVisibleLightDisabled: Story = {
  args: {
    label: "Verification code",
    name: "verification",
    placeholder: "–",
    length: 6,
    type: "numeric",
    mask: false,
    inverted: false,
    disabled: true,
    defaultValue: ["1", "2"],
    error: "Request a fresh code.",
    onComplete: fn(),
  },
  render: (args) => <PinInputExample {...args} />,
  play: async ({ canvas }) => {
    const first = canvas.getByLabelText("Character 1 of 6");
    await expect(first).toBeDisabled();
  },
};

export const SixSlotsNumericVisibleInvertedEditable: Story = {
  args: {
    label: "Verification code",
    name: "verification",
    placeholder: "–",
    length: 6,
    type: "numeric",
    mask: false,
    inverted: true,
    autoComplete: true,
    required: true,
    onComplete: fn(),
  },
  render: (args) => <PinInputExample {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const first = canvas.getByLabelText("Character 1 of 6");
    await userEvent.click(first);
    await userEvent.keyboard("456789");
    const last = canvas.getByLabelText("Character 6 of 6");
    await expect(last).toHaveValue("9");
    await expect(last).toHaveFocus();
    await expect(args.onComplete).toHaveBeenCalledTimes(1);
    await expect(args.onComplete).toHaveBeenCalledWith("456789");
  },
};

export const SixSlotsNumericVisibleInvertedPartial: Story = {
  args: {
    label: "Verification code",
    name: "verification",
    placeholder: "–",
    length: 6,
    type: "numeric",
    mask: false,
    inverted: true,
    defaultValue: ["1", "2"],
    description: "Finish entering the code.",
    onComplete: fn(),
  },
  render: (args) => <PinInputExample {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const first = canvas.getByLabelText("Character 1 of 6");
    await userEvent.click(first);
    await userEvent.keyboard("456789");
    const last = canvas.getByLabelText("Character 6 of 6");
    await expect(last).toHaveValue("9");
    await expect(last).toHaveFocus();
    await expect(args.onComplete).toHaveBeenCalledTimes(1);
    await expect(args.onComplete).toHaveBeenCalledWith("456789");
  },
};

export const SixSlotsNumericVisibleInvertedReadOnly: Story = {
  args: {
    label: "Verification code",
    name: "verification",
    placeholder: "–",
    length: 6,
    type: "numeric",
    mask: false,
    inverted: true,
    readOnly: true,
    defaultValue: ["1", "2"],
    onComplete: fn(),
  },
  render: (args) => <PinInputExample {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const first = canvas.getByLabelText("Character 1 of 6");
    await userEvent.type(first, "9");
    await expect(first).toHaveValue("1");
    await expect(args.onComplete).not.toHaveBeenCalled();
  },
};

export const SixSlotsNumericVisibleInvertedDisabled: Story = {
  args: {
    label: "Verification code",
    name: "verification",
    placeholder: "–",
    length: 6,
    type: "numeric",
    mask: false,
    inverted: true,
    disabled: true,
    defaultValue: ["1", "2"],
    error: "Request a fresh code.",
    onComplete: fn(),
  },
  render: (args) => <PinInputExample {...args} />,
  play: async ({ canvas }) => {
    const first = canvas.getByLabelText("Character 1 of 6");
    await expect(first).toBeDisabled();
  },
};

export const SixSlotsNumericMaskedLightEditable: Story = {
  args: {
    label: "Verification code",
    name: "verification",
    placeholder: "–",
    length: 6,
    type: "numeric",
    mask: true,
    inverted: false,
    autoComplete: true,
    required: true,
    onComplete: fn(),
  },
  render: (args) => <PinInputExample {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const first = canvas.getByLabelText("Character 1 of 6");
    await userEvent.click(first);
    await userEvent.keyboard("456789");
    const last = canvas.getByLabelText("Character 6 of 6");
    await expect(last).toHaveValue("9");
    await expect(last).toHaveFocus();
    await expect(args.onComplete).toHaveBeenCalledTimes(1);
    await expect(args.onComplete).toHaveBeenCalledWith("456789");
  },
};

export const SixSlotsNumericMaskedLightPartial: Story = {
  args: {
    label: "Verification code",
    name: "verification",
    placeholder: "–",
    length: 6,
    type: "numeric",
    mask: true,
    inverted: false,
    defaultValue: ["1", "2"],
    description: "Finish entering the code.",
    onComplete: fn(),
  },
  render: (args) => <PinInputExample {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const first = canvas.getByLabelText("Character 1 of 6");
    await userEvent.click(first);
    await userEvent.keyboard("456789");
    const last = canvas.getByLabelText("Character 6 of 6");
    await expect(last).toHaveValue("9");
    await expect(last).toHaveFocus();
    await expect(args.onComplete).toHaveBeenCalledTimes(1);
    await expect(args.onComplete).toHaveBeenCalledWith("456789");
  },
};

export const SixSlotsNumericMaskedLightReadOnly: Story = {
  args: {
    label: "Verification code",
    name: "verification",
    placeholder: "–",
    length: 6,
    type: "numeric",
    mask: true,
    inverted: false,
    readOnly: true,
    defaultValue: ["1", "2"],
    onComplete: fn(),
  },
  render: (args) => <PinInputExample {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const first = canvas.getByLabelText("Character 1 of 6");
    await userEvent.type(first, "9");
    await expect(first).toHaveValue("1");
    await expect(args.onComplete).not.toHaveBeenCalled();
  },
};

export const SixSlotsNumericMaskedLightDisabled: Story = {
  args: {
    label: "Verification code",
    name: "verification",
    placeholder: "–",
    length: 6,
    type: "numeric",
    mask: true,
    inverted: false,
    disabled: true,
    defaultValue: ["1", "2"],
    error: "Request a fresh code.",
    onComplete: fn(),
  },
  render: (args) => <PinInputExample {...args} />,
  play: async ({ canvas }) => {
    const first = canvas.getByLabelText("Character 1 of 6");
    await expect(first).toBeDisabled();
  },
};

export const SixSlotsNumericMaskedInvertedEditable: Story = {
  args: {
    label: "Verification code",
    name: "verification",
    placeholder: "–",
    length: 6,
    type: "numeric",
    mask: true,
    inverted: true,
    autoComplete: true,
    required: true,
    onComplete: fn(),
  },
  render: (args) => <PinInputExample {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const first = canvas.getByLabelText("Character 1 of 6");
    await userEvent.click(first);
    await userEvent.keyboard("456789");
    const last = canvas.getByLabelText("Character 6 of 6");
    await expect(last).toHaveValue("9");
    await expect(last).toHaveFocus();
    await expect(args.onComplete).toHaveBeenCalledTimes(1);
    await expect(args.onComplete).toHaveBeenCalledWith("456789");
  },
};

export const SixSlotsNumericMaskedInvertedPartial: Story = {
  args: {
    label: "Verification code",
    name: "verification",
    placeholder: "–",
    length: 6,
    type: "numeric",
    mask: true,
    inverted: true,
    defaultValue: ["1", "2"],
    description: "Finish entering the code.",
    onComplete: fn(),
  },
  render: (args) => <PinInputExample {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const first = canvas.getByLabelText("Character 1 of 6");
    await userEvent.click(first);
    await userEvent.keyboard("456789");
    const last = canvas.getByLabelText("Character 6 of 6");
    await expect(last).toHaveValue("9");
    await expect(last).toHaveFocus();
    await expect(args.onComplete).toHaveBeenCalledTimes(1);
    await expect(args.onComplete).toHaveBeenCalledWith("456789");
  },
};

export const SixSlotsNumericMaskedInvertedReadOnly: Story = {
  args: {
    label: "Verification code",
    name: "verification",
    placeholder: "–",
    length: 6,
    type: "numeric",
    mask: true,
    inverted: true,
    readOnly: true,
    defaultValue: ["1", "2"],
    onComplete: fn(),
  },
  render: (args) => <PinInputExample {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const first = canvas.getByLabelText("Character 1 of 6");
    await userEvent.type(first, "9");
    await expect(first).toHaveValue("1");
    await expect(args.onComplete).not.toHaveBeenCalled();
  },
};

export const SixSlotsNumericMaskedInvertedDisabled: Story = {
  args: {
    label: "Verification code",
    name: "verification",
    placeholder: "–",
    length: 6,
    type: "numeric",
    mask: true,
    inverted: true,
    disabled: true,
    defaultValue: ["1", "2"],
    error: "Request a fresh code.",
    onComplete: fn(),
  },
  render: (args) => <PinInputExample {...args} />,
  play: async ({ canvas }) => {
    const first = canvas.getByLabelText("Character 1 of 6");
    await expect(first).toBeDisabled();
  },
};

export const SixSlotsAlphanumericVisibleLightEditable: Story = {
  args: {
    label: "Verification code",
    name: "verification",
    placeholder: "–",
    length: 6,
    type: "alphanumeric",
    mask: false,
    inverted: false,
    autoComplete: true,
    required: true,
    onComplete: fn(),
  },
  render: (args) => <PinInputExample {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const first = canvas.getByLabelText("Character 1 of 6");
    await userEvent.click(first);
    await userEvent.keyboard("4B6D8F");
    const last = canvas.getByLabelText("Character 6 of 6");
    await expect(last).toHaveValue("F");
    await expect(last).toHaveFocus();
    await expect(args.onComplete).toHaveBeenCalledTimes(1);
    await expect(args.onComplete).toHaveBeenCalledWith("4B6D8F");
  },
};

export const SixSlotsAlphanumericVisibleLightPartial: Story = {
  args: {
    label: "Verification code",
    name: "verification",
    placeholder: "–",
    length: 6,
    type: "alphanumeric",
    mask: false,
    inverted: false,
    defaultValue: ["1", "2"],
    description: "Finish entering the code.",
    onComplete: fn(),
  },
  render: (args) => <PinInputExample {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const first = canvas.getByLabelText("Character 1 of 6");
    await userEvent.click(first);
    await userEvent.keyboard("4B6D8F");
    const last = canvas.getByLabelText("Character 6 of 6");
    await expect(last).toHaveValue("F");
    await expect(last).toHaveFocus();
    await expect(args.onComplete).toHaveBeenCalledTimes(1);
    await expect(args.onComplete).toHaveBeenCalledWith("4B6D8F");
  },
};

export const SixSlotsAlphanumericVisibleLightReadOnly: Story = {
  args: {
    label: "Verification code",
    name: "verification",
    placeholder: "–",
    length: 6,
    type: "alphanumeric",
    mask: false,
    inverted: false,
    readOnly: true,
    defaultValue: ["1", "2"],
    onComplete: fn(),
  },
  render: (args) => <PinInputExample {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const first = canvas.getByLabelText("Character 1 of 6");
    await userEvent.type(first, "9");
    await expect(first).toHaveValue("1");
    await expect(args.onComplete).not.toHaveBeenCalled();
  },
};

export const SixSlotsAlphanumericVisibleLightDisabled: Story = {
  args: {
    label: "Verification code",
    name: "verification",
    placeholder: "–",
    length: 6,
    type: "alphanumeric",
    mask: false,
    inverted: false,
    disabled: true,
    defaultValue: ["1", "2"],
    error: "Request a fresh code.",
    onComplete: fn(),
  },
  render: (args) => <PinInputExample {...args} />,
  play: async ({ canvas }) => {
    const first = canvas.getByLabelText("Character 1 of 6");
    await expect(first).toBeDisabled();
  },
};

export const SixSlotsAlphanumericVisibleInvertedEditable: Story = {
  args: {
    label: "Verification code",
    name: "verification",
    placeholder: "–",
    length: 6,
    type: "alphanumeric",
    mask: false,
    inverted: true,
    autoComplete: true,
    required: true,
    onComplete: fn(),
  },
  render: (args) => <PinInputExample {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const first = canvas.getByLabelText("Character 1 of 6");
    await userEvent.click(first);
    await userEvent.keyboard("4B6D8F");
    const last = canvas.getByLabelText("Character 6 of 6");
    await expect(last).toHaveValue("F");
    await expect(last).toHaveFocus();
    await expect(args.onComplete).toHaveBeenCalledTimes(1);
    await expect(args.onComplete).toHaveBeenCalledWith("4B6D8F");
  },
};

export const SixSlotsAlphanumericVisibleInvertedPartial: Story = {
  args: {
    label: "Verification code",
    name: "verification",
    placeholder: "–",
    length: 6,
    type: "alphanumeric",
    mask: false,
    inverted: true,
    defaultValue: ["1", "2"],
    description: "Finish entering the code.",
    onComplete: fn(),
  },
  render: (args) => <PinInputExample {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const first = canvas.getByLabelText("Character 1 of 6");
    await userEvent.click(first);
    await userEvent.keyboard("4B6D8F");
    const last = canvas.getByLabelText("Character 6 of 6");
    await expect(last).toHaveValue("F");
    await expect(last).toHaveFocus();
    await expect(args.onComplete).toHaveBeenCalledTimes(1);
    await expect(args.onComplete).toHaveBeenCalledWith("4B6D8F");
  },
};

export const SixSlotsAlphanumericVisibleInvertedReadOnly: Story = {
  args: {
    label: "Verification code",
    name: "verification",
    placeholder: "–",
    length: 6,
    type: "alphanumeric",
    mask: false,
    inverted: true,
    readOnly: true,
    defaultValue: ["1", "2"],
    onComplete: fn(),
  },
  render: (args) => <PinInputExample {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const first = canvas.getByLabelText("Character 1 of 6");
    await userEvent.type(first, "9");
    await expect(first).toHaveValue("1");
    await expect(args.onComplete).not.toHaveBeenCalled();
  },
};

export const SixSlotsAlphanumericVisibleInvertedDisabled: Story = {
  args: {
    label: "Verification code",
    name: "verification",
    placeholder: "–",
    length: 6,
    type: "alphanumeric",
    mask: false,
    inverted: true,
    disabled: true,
    defaultValue: ["1", "2"],
    error: "Request a fresh code.",
    onComplete: fn(),
  },
  render: (args) => <PinInputExample {...args} />,
  play: async ({ canvas }) => {
    const first = canvas.getByLabelText("Character 1 of 6");
    await expect(first).toBeDisabled();
  },
};

export const SixSlotsAlphanumericMaskedLightEditable: Story = {
  args: {
    label: "Verification code",
    name: "verification",
    placeholder: "–",
    length: 6,
    type: "alphanumeric",
    mask: true,
    inverted: false,
    autoComplete: true,
    required: true,
    onComplete: fn(),
  },
  render: (args) => <PinInputExample {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const first = canvas.getByLabelText("Character 1 of 6");
    await userEvent.click(first);
    await userEvent.keyboard("4B6D8F");
    const last = canvas.getByLabelText("Character 6 of 6");
    await expect(last).toHaveValue("F");
    await expect(last).toHaveFocus();
    await expect(args.onComplete).toHaveBeenCalledTimes(1);
    await expect(args.onComplete).toHaveBeenCalledWith("4B6D8F");
  },
};

export const SixSlotsAlphanumericMaskedLightPartial: Story = {
  args: {
    label: "Verification code",
    name: "verification",
    placeholder: "–",
    length: 6,
    type: "alphanumeric",
    mask: true,
    inverted: false,
    defaultValue: ["1", "2"],
    description: "Finish entering the code.",
    onComplete: fn(),
  },
  render: (args) => <PinInputExample {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const first = canvas.getByLabelText("Character 1 of 6");
    await userEvent.click(first);
    await userEvent.keyboard("4B6D8F");
    const last = canvas.getByLabelText("Character 6 of 6");
    await expect(last).toHaveValue("F");
    await expect(last).toHaveFocus();
    await expect(args.onComplete).toHaveBeenCalledTimes(1);
    await expect(args.onComplete).toHaveBeenCalledWith("4B6D8F");
  },
};

export const SixSlotsAlphanumericMaskedLightReadOnly: Story = {
  args: {
    label: "Verification code",
    name: "verification",
    placeholder: "–",
    length: 6,
    type: "alphanumeric",
    mask: true,
    inverted: false,
    readOnly: true,
    defaultValue: ["1", "2"],
    onComplete: fn(),
  },
  render: (args) => <PinInputExample {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const first = canvas.getByLabelText("Character 1 of 6");
    await userEvent.type(first, "9");
    await expect(first).toHaveValue("1");
    await expect(args.onComplete).not.toHaveBeenCalled();
  },
};

export const SixSlotsAlphanumericMaskedLightDisabled: Story = {
  args: {
    label: "Verification code",
    name: "verification",
    placeholder: "–",
    length: 6,
    type: "alphanumeric",
    mask: true,
    inverted: false,
    disabled: true,
    defaultValue: ["1", "2"],
    error: "Request a fresh code.",
    onComplete: fn(),
  },
  render: (args) => <PinInputExample {...args} />,
  play: async ({ canvas }) => {
    const first = canvas.getByLabelText("Character 1 of 6");
    await expect(first).toBeDisabled();
  },
};

export const SixSlotsAlphanumericMaskedInvertedEditable: Story = {
  args: {
    label: "Verification code",
    name: "verification",
    placeholder: "–",
    length: 6,
    type: "alphanumeric",
    mask: true,
    inverted: true,
    autoComplete: true,
    required: true,
    onComplete: fn(),
  },
  render: (args) => <PinInputExample {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const first = canvas.getByLabelText("Character 1 of 6");
    await userEvent.click(first);
    await userEvent.keyboard("4B6D8F");
    const last = canvas.getByLabelText("Character 6 of 6");
    await expect(last).toHaveValue("F");
    await expect(last).toHaveFocus();
    await expect(args.onComplete).toHaveBeenCalledTimes(1);
    await expect(args.onComplete).toHaveBeenCalledWith("4B6D8F");
  },
};

export const SixSlotsAlphanumericMaskedInvertedPartial: Story = {
  args: {
    label: "Verification code",
    name: "verification",
    placeholder: "–",
    length: 6,
    type: "alphanumeric",
    mask: true,
    inverted: true,
    defaultValue: ["1", "2"],
    description: "Finish entering the code.",
    onComplete: fn(),
  },
  render: (args) => <PinInputExample {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const first = canvas.getByLabelText("Character 1 of 6");
    await userEvent.click(first);
    await userEvent.keyboard("4B6D8F");
    const last = canvas.getByLabelText("Character 6 of 6");
    await expect(last).toHaveValue("F");
    await expect(last).toHaveFocus();
    await expect(args.onComplete).toHaveBeenCalledTimes(1);
    await expect(args.onComplete).toHaveBeenCalledWith("4B6D8F");
  },
};

export const SixSlotsAlphanumericMaskedInvertedReadOnly: Story = {
  args: {
    label: "Verification code",
    name: "verification",
    placeholder: "–",
    length: 6,
    type: "alphanumeric",
    mask: true,
    inverted: true,
    readOnly: true,
    defaultValue: ["1", "2"],
    onComplete: fn(),
  },
  render: (args) => <PinInputExample {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const first = canvas.getByLabelText("Character 1 of 6");
    await userEvent.type(first, "9");
    await expect(first).toHaveValue("1");
    await expect(args.onComplete).not.toHaveBeenCalled();
  },
};

export const SixSlotsAlphanumericMaskedInvertedDisabled: Story = {
  args: {
    label: "Verification code",
    name: "verification",
    placeholder: "–",
    length: 6,
    type: "alphanumeric",
    mask: true,
    inverted: true,
    disabled: true,
    defaultValue: ["1", "2"],
    error: "Request a fresh code.",
    onComplete: fn(),
  },
  render: (args) => <PinInputExample {...args} />,
  play: async ({ canvas }) => {
    const first = canvas.getByLabelText("Character 1 of 6");
    await expect(first).toBeDisabled();
  },
};

export const EightSlotsNumericVisibleLightEditable: Story = {
  args: {
    label: "Verification code",
    name: "verification",
    placeholder: "–",
    length: 8,
    type: "numeric",
    mask: false,
    inverted: false,
    autoComplete: true,
    required: true,
    onComplete: fn(),
  },
  render: (args) => <PinInputExample {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const first = canvas.getByLabelText("Character 1 of 8");
    await userEvent.click(first);
    await userEvent.keyboard("45678901");
    const last = canvas.getByLabelText("Character 8 of 8");
    await expect(last).toHaveValue("1");
    await expect(last).toHaveFocus();
    await expect(args.onComplete).toHaveBeenCalledTimes(1);
    await expect(args.onComplete).toHaveBeenCalledWith("45678901");
  },
};

export const EightSlotsNumericVisibleLightPartial: Story = {
  args: {
    label: "Verification code",
    name: "verification",
    placeholder: "–",
    length: 8,
    type: "numeric",
    mask: false,
    inverted: false,
    defaultValue: ["1", "2"],
    description: "Finish entering the code.",
    onComplete: fn(),
  },
  render: (args) => <PinInputExample {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const first = canvas.getByLabelText("Character 1 of 8");
    await userEvent.click(first);
    await userEvent.keyboard("45678901");
    const last = canvas.getByLabelText("Character 8 of 8");
    await expect(last).toHaveValue("1");
    await expect(last).toHaveFocus();
    await expect(args.onComplete).toHaveBeenCalledTimes(1);
    await expect(args.onComplete).toHaveBeenCalledWith("45678901");
  },
};

export const EightSlotsNumericVisibleLightReadOnly: Story = {
  args: {
    label: "Verification code",
    name: "verification",
    placeholder: "–",
    length: 8,
    type: "numeric",
    mask: false,
    inverted: false,
    readOnly: true,
    defaultValue: ["1", "2"],
    onComplete: fn(),
  },
  render: (args) => <PinInputExample {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const first = canvas.getByLabelText("Character 1 of 8");
    await userEvent.type(first, "9");
    await expect(first).toHaveValue("1");
    await expect(args.onComplete).not.toHaveBeenCalled();
  },
};

export const EightSlotsNumericVisibleLightDisabled: Story = {
  args: {
    label: "Verification code",
    name: "verification",
    placeholder: "–",
    length: 8,
    type: "numeric",
    mask: false,
    inverted: false,
    disabled: true,
    defaultValue: ["1", "2"],
    error: "Request a fresh code.",
    onComplete: fn(),
  },
  render: (args) => <PinInputExample {...args} />,
  play: async ({ canvas }) => {
    const first = canvas.getByLabelText("Character 1 of 8");
    await expect(first).toBeDisabled();
  },
};

export const EightSlotsNumericVisibleInvertedEditable: Story = {
  args: {
    label: "Verification code",
    name: "verification",
    placeholder: "–",
    length: 8,
    type: "numeric",
    mask: false,
    inverted: true,
    autoComplete: true,
    required: true,
    onComplete: fn(),
  },
  render: (args) => <PinInputExample {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const first = canvas.getByLabelText("Character 1 of 8");
    await userEvent.click(first);
    await userEvent.keyboard("45678901");
    const last = canvas.getByLabelText("Character 8 of 8");
    await expect(last).toHaveValue("1");
    await expect(last).toHaveFocus();
    await expect(args.onComplete).toHaveBeenCalledTimes(1);
    await expect(args.onComplete).toHaveBeenCalledWith("45678901");
  },
};

export const EightSlotsNumericVisibleInvertedPartial: Story = {
  args: {
    label: "Verification code",
    name: "verification",
    placeholder: "–",
    length: 8,
    type: "numeric",
    mask: false,
    inverted: true,
    defaultValue: ["1", "2"],
    description: "Finish entering the code.",
    onComplete: fn(),
  },
  render: (args) => <PinInputExample {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const first = canvas.getByLabelText("Character 1 of 8");
    await userEvent.click(first);
    await userEvent.keyboard("45678901");
    const last = canvas.getByLabelText("Character 8 of 8");
    await expect(last).toHaveValue("1");
    await expect(last).toHaveFocus();
    await expect(args.onComplete).toHaveBeenCalledTimes(1);
    await expect(args.onComplete).toHaveBeenCalledWith("45678901");
  },
};

export const EightSlotsNumericVisibleInvertedReadOnly: Story = {
  args: {
    label: "Verification code",
    name: "verification",
    placeholder: "–",
    length: 8,
    type: "numeric",
    mask: false,
    inverted: true,
    readOnly: true,
    defaultValue: ["1", "2"],
    onComplete: fn(),
  },
  render: (args) => <PinInputExample {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const first = canvas.getByLabelText("Character 1 of 8");
    await userEvent.type(first, "9");
    await expect(first).toHaveValue("1");
    await expect(args.onComplete).not.toHaveBeenCalled();
  },
};

export const EightSlotsNumericVisibleInvertedDisabled: Story = {
  args: {
    label: "Verification code",
    name: "verification",
    placeholder: "–",
    length: 8,
    type: "numeric",
    mask: false,
    inverted: true,
    disabled: true,
    defaultValue: ["1", "2"],
    error: "Request a fresh code.",
    onComplete: fn(),
  },
  render: (args) => <PinInputExample {...args} />,
  play: async ({ canvas }) => {
    const first = canvas.getByLabelText("Character 1 of 8");
    await expect(first).toBeDisabled();
  },
};

export const EightSlotsNumericMaskedLightEditable: Story = {
  args: {
    label: "Verification code",
    name: "verification",
    placeholder: "–",
    length: 8,
    type: "numeric",
    mask: true,
    inverted: false,
    autoComplete: true,
    required: true,
    onComplete: fn(),
  },
  render: (args) => <PinInputExample {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const first = canvas.getByLabelText("Character 1 of 8");
    await userEvent.click(first);
    await userEvent.keyboard("45678901");
    const last = canvas.getByLabelText("Character 8 of 8");
    await expect(last).toHaveValue("1");
    await expect(last).toHaveFocus();
    await expect(args.onComplete).toHaveBeenCalledTimes(1);
    await expect(args.onComplete).toHaveBeenCalledWith("45678901");
  },
};

export const EightSlotsNumericMaskedLightPartial: Story = {
  args: {
    label: "Verification code",
    name: "verification",
    placeholder: "–",
    length: 8,
    type: "numeric",
    mask: true,
    inverted: false,
    defaultValue: ["1", "2"],
    description: "Finish entering the code.",
    onComplete: fn(),
  },
  render: (args) => <PinInputExample {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const first = canvas.getByLabelText("Character 1 of 8");
    await userEvent.click(first);
    await userEvent.keyboard("45678901");
    const last = canvas.getByLabelText("Character 8 of 8");
    await expect(last).toHaveValue("1");
    await expect(last).toHaveFocus();
    await expect(args.onComplete).toHaveBeenCalledTimes(1);
    await expect(args.onComplete).toHaveBeenCalledWith("45678901");
  },
};

export const EightSlotsNumericMaskedLightReadOnly: Story = {
  args: {
    label: "Verification code",
    name: "verification",
    placeholder: "–",
    length: 8,
    type: "numeric",
    mask: true,
    inverted: false,
    readOnly: true,
    defaultValue: ["1", "2"],
    onComplete: fn(),
  },
  render: (args) => <PinInputExample {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const first = canvas.getByLabelText("Character 1 of 8");
    await userEvent.type(first, "9");
    await expect(first).toHaveValue("1");
    await expect(args.onComplete).not.toHaveBeenCalled();
  },
};

export const EightSlotsNumericMaskedLightDisabled: Story = {
  args: {
    label: "Verification code",
    name: "verification",
    placeholder: "–",
    length: 8,
    type: "numeric",
    mask: true,
    inverted: false,
    disabled: true,
    defaultValue: ["1", "2"],
    error: "Request a fresh code.",
    onComplete: fn(),
  },
  render: (args) => <PinInputExample {...args} />,
  play: async ({ canvas }) => {
    const first = canvas.getByLabelText("Character 1 of 8");
    await expect(first).toBeDisabled();
  },
};

export const EightSlotsNumericMaskedInvertedEditable: Story = {
  args: {
    label: "Verification code",
    name: "verification",
    placeholder: "–",
    length: 8,
    type: "numeric",
    mask: true,
    inverted: true,
    autoComplete: true,
    required: true,
    onComplete: fn(),
  },
  render: (args) => <PinInputExample {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const first = canvas.getByLabelText("Character 1 of 8");
    await userEvent.click(first);
    await userEvent.keyboard("45678901");
    const last = canvas.getByLabelText("Character 8 of 8");
    await expect(last).toHaveValue("1");
    await expect(last).toHaveFocus();
    await expect(args.onComplete).toHaveBeenCalledTimes(1);
    await expect(args.onComplete).toHaveBeenCalledWith("45678901");
  },
};

export const EightSlotsNumericMaskedInvertedPartial: Story = {
  args: {
    label: "Verification code",
    name: "verification",
    placeholder: "–",
    length: 8,
    type: "numeric",
    mask: true,
    inverted: true,
    defaultValue: ["1", "2"],
    description: "Finish entering the code.",
    onComplete: fn(),
  },
  render: (args) => <PinInputExample {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const first = canvas.getByLabelText("Character 1 of 8");
    await userEvent.click(first);
    await userEvent.keyboard("45678901");
    const last = canvas.getByLabelText("Character 8 of 8");
    await expect(last).toHaveValue("1");
    await expect(last).toHaveFocus();
    await expect(args.onComplete).toHaveBeenCalledTimes(1);
    await expect(args.onComplete).toHaveBeenCalledWith("45678901");
  },
};

export const EightSlotsNumericMaskedInvertedReadOnly: Story = {
  args: {
    label: "Verification code",
    name: "verification",
    placeholder: "–",
    length: 8,
    type: "numeric",
    mask: true,
    inverted: true,
    readOnly: true,
    defaultValue: ["1", "2"],
    onComplete: fn(),
  },
  render: (args) => <PinInputExample {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const first = canvas.getByLabelText("Character 1 of 8");
    await userEvent.type(first, "9");
    await expect(first).toHaveValue("1");
    await expect(args.onComplete).not.toHaveBeenCalled();
  },
};

export const EightSlotsNumericMaskedInvertedDisabled: Story = {
  args: {
    label: "Verification code",
    name: "verification",
    placeholder: "–",
    length: 8,
    type: "numeric",
    mask: true,
    inverted: true,
    disabled: true,
    defaultValue: ["1", "2"],
    error: "Request a fresh code.",
    onComplete: fn(),
  },
  render: (args) => <PinInputExample {...args} />,
  play: async ({ canvas }) => {
    const first = canvas.getByLabelText("Character 1 of 8");
    await expect(first).toBeDisabled();
  },
};

export const EightSlotsAlphanumericVisibleLightEditable: Story = {
  args: {
    label: "Verification code",
    name: "verification",
    placeholder: "–",
    length: 8,
    type: "alphanumeric",
    mask: false,
    inverted: false,
    autoComplete: true,
    required: true,
    onComplete: fn(),
  },
  render: (args) => <PinInputExample {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const first = canvas.getByLabelText("Character 1 of 8");
    await userEvent.click(first);
    await userEvent.keyboard("4B6D8F0H");
    const last = canvas.getByLabelText("Character 8 of 8");
    await expect(last).toHaveValue("H");
    await expect(last).toHaveFocus();
    await expect(args.onComplete).toHaveBeenCalledTimes(1);
    await expect(args.onComplete).toHaveBeenCalledWith("4B6D8F0H");
  },
};

export const EightSlotsAlphanumericVisibleLightPartial: Story = {
  args: {
    label: "Verification code",
    name: "verification",
    placeholder: "–",
    length: 8,
    type: "alphanumeric",
    mask: false,
    inverted: false,
    defaultValue: ["1", "2"],
    description: "Finish entering the code.",
    onComplete: fn(),
  },
  render: (args) => <PinInputExample {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const first = canvas.getByLabelText("Character 1 of 8");
    await userEvent.click(first);
    await userEvent.keyboard("4B6D8F0H");
    const last = canvas.getByLabelText("Character 8 of 8");
    await expect(last).toHaveValue("H");
    await expect(last).toHaveFocus();
    await expect(args.onComplete).toHaveBeenCalledTimes(1);
    await expect(args.onComplete).toHaveBeenCalledWith("4B6D8F0H");
  },
};

export const EightSlotsAlphanumericVisibleLightReadOnly: Story = {
  args: {
    label: "Verification code",
    name: "verification",
    placeholder: "–",
    length: 8,
    type: "alphanumeric",
    mask: false,
    inverted: false,
    readOnly: true,
    defaultValue: ["1", "2"],
    onComplete: fn(),
  },
  render: (args) => <PinInputExample {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const first = canvas.getByLabelText("Character 1 of 8");
    await userEvent.type(first, "9");
    await expect(first).toHaveValue("1");
    await expect(args.onComplete).not.toHaveBeenCalled();
  },
};

export const EightSlotsAlphanumericVisibleLightDisabled: Story = {
  args: {
    label: "Verification code",
    name: "verification",
    placeholder: "–",
    length: 8,
    type: "alphanumeric",
    mask: false,
    inverted: false,
    disabled: true,
    defaultValue: ["1", "2"],
    error: "Request a fresh code.",
    onComplete: fn(),
  },
  render: (args) => <PinInputExample {...args} />,
  play: async ({ canvas }) => {
    const first = canvas.getByLabelText("Character 1 of 8");
    await expect(first).toBeDisabled();
  },
};

export const EightSlotsAlphanumericVisibleInvertedEditable: Story = {
  args: {
    label: "Verification code",
    name: "verification",
    placeholder: "–",
    length: 8,
    type: "alphanumeric",
    mask: false,
    inverted: true,
    autoComplete: true,
    required: true,
    onComplete: fn(),
  },
  render: (args) => <PinInputExample {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const first = canvas.getByLabelText("Character 1 of 8");
    await userEvent.click(first);
    await userEvent.keyboard("4B6D8F0H");
    const last = canvas.getByLabelText("Character 8 of 8");
    await expect(last).toHaveValue("H");
    await expect(last).toHaveFocus();
    await expect(args.onComplete).toHaveBeenCalledTimes(1);
    await expect(args.onComplete).toHaveBeenCalledWith("4B6D8F0H");
  },
};

export const EightSlotsAlphanumericVisibleInvertedPartial: Story = {
  args: {
    label: "Verification code",
    name: "verification",
    placeholder: "–",
    length: 8,
    type: "alphanumeric",
    mask: false,
    inverted: true,
    defaultValue: ["1", "2"],
    description: "Finish entering the code.",
    onComplete: fn(),
  },
  render: (args) => <PinInputExample {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const first = canvas.getByLabelText("Character 1 of 8");
    await userEvent.click(first);
    await userEvent.keyboard("4B6D8F0H");
    const last = canvas.getByLabelText("Character 8 of 8");
    await expect(last).toHaveValue("H");
    await expect(last).toHaveFocus();
    await expect(args.onComplete).toHaveBeenCalledTimes(1);
    await expect(args.onComplete).toHaveBeenCalledWith("4B6D8F0H");
  },
};

export const EightSlotsAlphanumericVisibleInvertedReadOnly: Story = {
  args: {
    label: "Verification code",
    name: "verification",
    placeholder: "–",
    length: 8,
    type: "alphanumeric",
    mask: false,
    inverted: true,
    readOnly: true,
    defaultValue: ["1", "2"],
    onComplete: fn(),
  },
  render: (args) => <PinInputExample {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const first = canvas.getByLabelText("Character 1 of 8");
    await userEvent.type(first, "9");
    await expect(first).toHaveValue("1");
    await expect(args.onComplete).not.toHaveBeenCalled();
  },
};

export const EightSlotsAlphanumericVisibleInvertedDisabled: Story = {
  args: {
    label: "Verification code",
    name: "verification",
    placeholder: "–",
    length: 8,
    type: "alphanumeric",
    mask: false,
    inverted: true,
    disabled: true,
    defaultValue: ["1", "2"],
    error: "Request a fresh code.",
    onComplete: fn(),
  },
  render: (args) => <PinInputExample {...args} />,
  play: async ({ canvas }) => {
    const first = canvas.getByLabelText("Character 1 of 8");
    await expect(first).toBeDisabled();
  },
};

export const EightSlotsAlphanumericMaskedLightEditable: Story = {
  args: {
    label: "Verification code",
    name: "verification",
    placeholder: "–",
    length: 8,
    type: "alphanumeric",
    mask: true,
    inverted: false,
    autoComplete: true,
    required: true,
    onComplete: fn(),
  },
  render: (args) => <PinInputExample {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const first = canvas.getByLabelText("Character 1 of 8");
    await userEvent.click(first);
    await userEvent.keyboard("4B6D8F0H");
    const last = canvas.getByLabelText("Character 8 of 8");
    await expect(last).toHaveValue("H");
    await expect(last).toHaveFocus();
    await expect(args.onComplete).toHaveBeenCalledTimes(1);
    await expect(args.onComplete).toHaveBeenCalledWith("4B6D8F0H");
  },
};

export const EightSlotsAlphanumericMaskedLightPartial: Story = {
  args: {
    label: "Verification code",
    name: "verification",
    placeholder: "–",
    length: 8,
    type: "alphanumeric",
    mask: true,
    inverted: false,
    defaultValue: ["1", "2"],
    description: "Finish entering the code.",
    onComplete: fn(),
  },
  render: (args) => <PinInputExample {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const first = canvas.getByLabelText("Character 1 of 8");
    await userEvent.click(first);
    await userEvent.keyboard("4B6D8F0H");
    const last = canvas.getByLabelText("Character 8 of 8");
    await expect(last).toHaveValue("H");
    await expect(last).toHaveFocus();
    await expect(args.onComplete).toHaveBeenCalledTimes(1);
    await expect(args.onComplete).toHaveBeenCalledWith("4B6D8F0H");
  },
};

export const EightSlotsAlphanumericMaskedLightReadOnly: Story = {
  args: {
    label: "Verification code",
    name: "verification",
    placeholder: "–",
    length: 8,
    type: "alphanumeric",
    mask: true,
    inverted: false,
    readOnly: true,
    defaultValue: ["1", "2"],
    onComplete: fn(),
  },
  render: (args) => <PinInputExample {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const first = canvas.getByLabelText("Character 1 of 8");
    await userEvent.type(first, "9");
    await expect(first).toHaveValue("1");
    await expect(args.onComplete).not.toHaveBeenCalled();
  },
};

export const EightSlotsAlphanumericMaskedLightDisabled: Story = {
  args: {
    label: "Verification code",
    name: "verification",
    placeholder: "–",
    length: 8,
    type: "alphanumeric",
    mask: true,
    inverted: false,
    disabled: true,
    defaultValue: ["1", "2"],
    error: "Request a fresh code.",
    onComplete: fn(),
  },
  render: (args) => <PinInputExample {...args} />,
  play: async ({ canvas }) => {
    const first = canvas.getByLabelText("Character 1 of 8");
    await expect(first).toBeDisabled();
  },
};

export const EightSlotsAlphanumericMaskedInvertedEditable: Story = {
  args: {
    label: "Verification code",
    name: "verification",
    placeholder: "–",
    length: 8,
    type: "alphanumeric",
    mask: true,
    inverted: true,
    autoComplete: true,
    required: true,
    onComplete: fn(),
  },
  render: (args) => <PinInputExample {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const first = canvas.getByLabelText("Character 1 of 8");
    await userEvent.click(first);
    await userEvent.keyboard("4B6D8F0H");
    const last = canvas.getByLabelText("Character 8 of 8");
    await expect(last).toHaveValue("H");
    await expect(last).toHaveFocus();
    await expect(args.onComplete).toHaveBeenCalledTimes(1);
    await expect(args.onComplete).toHaveBeenCalledWith("4B6D8F0H");
  },
};

export const EightSlotsAlphanumericMaskedInvertedPartial: Story = {
  args: {
    label: "Verification code",
    name: "verification",
    placeholder: "–",
    length: 8,
    type: "alphanumeric",
    mask: true,
    inverted: true,
    defaultValue: ["1", "2"],
    description: "Finish entering the code.",
    onComplete: fn(),
  },
  render: (args) => <PinInputExample {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const first = canvas.getByLabelText("Character 1 of 8");
    await userEvent.click(first);
    await userEvent.keyboard("4B6D8F0H");
    const last = canvas.getByLabelText("Character 8 of 8");
    await expect(last).toHaveValue("H");
    await expect(last).toHaveFocus();
    await expect(args.onComplete).toHaveBeenCalledTimes(1);
    await expect(args.onComplete).toHaveBeenCalledWith("4B6D8F0H");
  },
};

export const EightSlotsAlphanumericMaskedInvertedReadOnly: Story = {
  args: {
    label: "Verification code",
    name: "verification",
    placeholder: "–",
    length: 8,
    type: "alphanumeric",
    mask: true,
    inverted: true,
    readOnly: true,
    defaultValue: ["1", "2"],
    onComplete: fn(),
  },
  render: (args) => <PinInputExample {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const first = canvas.getByLabelText("Character 1 of 8");
    await userEvent.type(first, "9");
    await expect(first).toHaveValue("1");
    await expect(args.onComplete).not.toHaveBeenCalled();
  },
};

export const EightSlotsAlphanumericMaskedInvertedDisabled: Story = {
  args: {
    label: "Verification code",
    name: "verification",
    placeholder: "–",
    length: 8,
    type: "alphanumeric",
    mask: true,
    inverted: true,
    disabled: true,
    defaultValue: ["1", "2"],
    error: "Request a fresh code.",
    onComplete: fn(),
  },
  render: (args) => <PinInputExample {...args} />,
  play: async ({ canvas }) => {
    const first = canvas.getByLabelText("Character 1 of 8");
    await expect(first).toBeDisabled();
  },
};
