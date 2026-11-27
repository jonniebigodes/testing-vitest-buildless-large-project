import type { Meta, StoryObj } from '@storybook/react-vite';
import Colorpicker from './Colorpicker';
import ColorpickerExample from './ColorpickerExample';
import { scenarios } from './scenarios';

const meta = {
  title: 'Components/Colorpicker',
  component: Colorpicker,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  render: (args) => <ColorpickerExample {...args} />,
} satisfies Meta<typeof Colorpicker>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { args: scenarios.Default.props };
export const ExplicitBlack: Story = { args: scenarios.ExplicitBlack.props };
export const WhiteSwatch: Story = { args: scenarios.WhiteSwatch.props };
export const BrandBlue: Story = { args: scenarios.BrandBlue.props };
export const DeepViolet: Story = { args: scenarios.DeepViolet.props };
export const SignalRed: Story = { args: scenarios.SignalRed.props };
export const LimeGreen: Story = { args: scenarios.LimeGreen.props };
export const Amber: Story = { args: scenarios.Amber.props };
export const DarkNeutral: Story = { args: scenarios.DarkNeutral.props };
export const PastelPink: Story = { args: scenarios.PastelPink.props };
export const MutedTeal: Story = { args: scenarios.MutedTeal.props };
export const UppercaseValue: Story = { args: scenarios.UppercaseValue.props };
export const Shorthand: Story = { args: scenarios.Shorthand.props };
export const UppercaseShorthand: Story = {
  args: scenarios.UppercaseShorthand.props,
};
export const InvalidValueFallback: Story = {
  args: scenarios.InvalidValueFallback.props,
};
export const EmptyValueFallback: Story = {
  args: scenarios.EmptyValueFallback.props,
};
export const HiddenReadout: Story = { args: scenarios.HiddenReadout.props };
export const Disabled: Story = { args: scenarios.Disabled.props };
export const DisabledPrefilled: Story = {
  args: scenarios.DisabledPrefilled.props,
};
export const Inverted: Story = { args: scenarios.Inverted.props };
export const InvertedLightColor: Story = {
  args: scenarios.InvertedLightColor.props,
};
export const InvertedDarkColor: Story = {
  args: scenarios.InvertedDarkColor.props,
};
export const InvertedWithoutReadout: Story = {
  args: scenarios.InvertedWithoutReadout.props,
};
export const InvertedDisabled: Story = {
  args: scenarios.InvertedDisabled.props,
};
export const WithDescription: Story = { args: scenarios.WithDescription.props };
export const WithLongDescription: Story = {
  args: scenarios.WithLongDescription.props,
};
export const WithError: Story = { args: scenarios.WithError.props };
export const InvertedError: Story = { args: scenarios.InvertedError.props };
export const DescriptionAndError: Story = {
  args: scenarios.DescriptionAndError.props,
};
export const Presets: Story = { args: scenarios.Presets.props };
export const ActivePreset: Story = { args: scenarios.ActivePreset.props };
export const CustomColorWithPresets: Story = {
  args: scenarios.CustomColorWithPresets.props,
};
export const CoolPresets: Story = { args: scenarios.CoolPresets.props };
export const NeutralPresets: Story = { args: scenarios.NeutralPresets.props };
export const ManyPresets: Story = { args: scenarios.ManyPresets.props };
export const SinglePreset: Story = { args: scenarios.SinglePreset.props };
export const DisabledPresets: Story = { args: scenarios.DisabledPresets.props };
export const InvertedPresets: Story = { args: scenarios.InvertedPresets.props };
export const PresetsWithoutReadout: Story = {
  args: scenarios.PresetsWithoutReadout.props,
};
export const PresetsWithError: Story = {
  args: scenarios.PresetsWithError.props,
};
export const LocalizedLabel: Story = { args: scenarios.LocalizedLabel.props };
export const RightToLeftLabel: Story = {
  args: scenarios.RightToLeftLabel.props,
};
export const ExplicitId: Story = { args: scenarios.ExplicitId.props };
export const ControlledColor: Story = { args: scenarios.ControlledColor.props };
export const ControlledPresets: Story = {
  args: scenarios.ControlledPresets.props,
};
export const ControlledOverridesDefault: Story = {
  args: scenarios.ControlledOverridesDefault.props,
};
export const KeyboardPreset: Story = { args: scenarios.KeyboardPreset.props };
export const FormName: Story = { args: scenarios.FormName.props };
export const FormReset: Story = { args: scenarios.FormReset.props };
export const FormDisabledExclusion: Story = {
  args: scenarios.FormDisabledExclusion.props,
};
