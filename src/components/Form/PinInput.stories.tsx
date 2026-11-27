import type { Meta, StoryObj } from '@storybook/react-vite';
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
