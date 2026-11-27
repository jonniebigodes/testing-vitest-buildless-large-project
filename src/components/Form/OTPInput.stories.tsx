import type { Meta, StoryObj } from '@storybook/react-vite';
import OTPInput from './OTPInput';
import { OTPInputExample } from './FormScenario';
import { otpScenarios } from './OTPInput.scenarios';

const meta = {
  title: 'Components/Form/OTPInput',
  component: OTPInput,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  render: (args) => <OTPInputExample {...args} />,
} satisfies Meta<typeof OTPInput>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { args: otpScenarios.Default.props };
export const ThreeDigitCode: Story = {
  args: otpScenarios.ThreeDigitCode.props,
};
export const FourDigitCode: Story = { args: otpScenarios.FourDigitCode.props };
export const FiveDigitCode: Story = { args: otpScenarios.FiveDigitCode.props };
export const SevenDigitCode: Story = {
  args: otpScenarios.SevenDigitCode.props,
};
export const EightDigitCode: Story = {
  args: otpScenarios.EightDigitCode.props,
};
export const TenCharacterBackup: Story = {
  args: otpScenarios.TenCharacterBackup.props,
};
export const OneDigitApproval: Story = {
  args: otpScenarios.OneDigitApproval.props,
};
export const TwoDigitChallenge: Story = {
  args: otpScenarios.TwoDigitChallenge.props,
};
export const SMSCode: Story = { args: otpScenarios.SMSCode.props };
export const EmailCode: Story = { args: otpScenarios.EmailCode.props };
export const AuthenticatorApp: Story = {
  args: otpScenarios.AuthenticatorApp.props,
};
export const OptionalCode: Story = { args: otpScenarios.OptionalCode.props };
export const RequiredCode: Story = { args: otpScenarios.RequiredCode.props };
export const CompleteCode: Story = { args: otpScenarios.CompleteCode.props };
export const PartialCode: Story = { args: otpScenarios.PartialCode.props };
export const LeadingZeros: Story = { args: otpScenarios.LeadingZeros.props };
export const EmptyInterior: Story = { args: otpScenarios.EmptyInterior.props };
export const Masked: Story = { args: otpScenarios.Masked.props };
export const MaskedPartial: Story = { args: otpScenarios.MaskedPartial.props };
export const MaskedComplete: Story = {
  args: otpScenarios.MaskedComplete.props,
};
export const WithDotPlaceholder: Story = {
  args: otpScenarios.WithDotPlaceholder.props,
};
export const WithDashPlaceholder: Story = {
  args: otpScenarios.WithDashPlaceholder.props,
};
export const AlphaNumeric: Story = { args: otpScenarios.AlphaNumeric.props };
export const MixedCase: Story = { args: otpScenarios.MixedCase.props };
export const AlphaNumericMasked: Story = {
  args: otpScenarios.AlphaNumericMasked.props,
};
export const Inverted: Story = { args: otpScenarios.Inverted.props };
export const InvertedPrefilled: Story = {
  args: otpScenarios.InvertedPrefilled.props,
};
export const InvertedMasked: Story = {
  args: otpScenarios.InvertedMasked.props,
};
export const InvertedPlaceholder: Story = {
  args: otpScenarios.InvertedPlaceholder.props,
};
export const Disabled: Story = { args: otpScenarios.Disabled.props };
export const DisabledPrefilled: Story = {
  args: otpScenarios.DisabledPrefilled.props,
};
export const ReadOnly: Story = { args: otpScenarios.ReadOnly.props };
export const ReadOnlyMasked: Story = {
  args: otpScenarios.ReadOnlyMasked.props,
};
export const ExpiredCode: Story = { args: otpScenarios.ExpiredCode.props };
export const InvalidCode: Story = { args: otpScenarios.InvalidCode.props };
export const InvertedError: Story = { args: otpScenarios.InvertedError.props };
export const DescriptionAndError: Story = {
  args: otpScenarios.DescriptionAndError.props,
};
export const LocalizedLabel: Story = {
  args: otpScenarios.LocalizedLabel.props,
};
export const ControlledEmpty: Story = {
  args: otpScenarios.ControlledEmpty.props,
  render: (args) => <OTPInputExample {...args} mode="controlled" />,
};
export const ControlledPartial: Story = {
  args: otpScenarios.ControlledPartial.props,
  render: (args) => <OTPInputExample {...args} mode="controlled" />,
};
export const ControlledComplete: Story = {
  args: otpScenarios.ControlledComplete.props,
  render: (args) => <OTPInputExample {...args} mode="controlled" />,
};
export const CompleteByTyping: Story = {
  args: otpScenarios.CompleteByTyping.props,
  render: (args) => <OTPInputExample {...args} mode="completion" />,
};
export const PasteFormattedCode: Story = {
  args: otpScenarios.PasteFormattedCode.props,
  render: (args) => <OTPInputExample {...args} mode="completion" />,
};
export const PasteAlphanumericCode: Story = {
  args: otpScenarios.PasteAlphanumericCode.props,
  render: (args) => <OTPInputExample {...args} mode="completion" />,
};
export const RejectLetters: Story = { args: otpScenarios.RejectLetters.props };
export const KeyboardEditing: Story = {
  args: otpScenarios.KeyboardEditing.props,
};
export const DefaultNameSubmission: Story = {
  args: otpScenarios.DefaultNameSubmission.props,
  render: (args) => <OTPInputExample {...args} mode="form" />,
};
export const RequiredFormValidation: Story = {
  args: otpScenarios.RequiredFormValidation.props,
  render: (args) => <OTPInputExample {...args} mode="form" />,
};
export const FormReset: Story = {
  args: otpScenarios.FormReset.props,
  render: (args) => <OTPInputExample {...args} mode="form" />,
};
