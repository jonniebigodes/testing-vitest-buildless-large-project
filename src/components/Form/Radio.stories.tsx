import type { Meta, StoryObj } from '@storybook/react-vite';
import Radio from './Radio';
import { RadioExample } from './FormScenario';
import { radioScenarios } from './Radio.scenarios';

const meta = {
  title: 'Components/Form/Radio',
  component: Radio,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  render: (args) => <RadioExample {...args} />,
} satisfies Meta<typeof Radio>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { args: radioScenarios.Default.props };
export const DefaultSelection: Story = {
  args: radioScenarios.DefaultSelection.props,
};
export const Required: Story = { args: radioScenarios.Required.props };
export const RequiredWithSelection: Story = {
  args: radioScenarios.RequiredWithSelection.props,
};
export const DisabledGroup: Story = {
  args: radioScenarios.DisabledGroup.props,
};
export const DisabledGroupSelected: Story = {
  args: radioScenarios.DisabledGroupSelected.props,
};
export const DisabledFirstOption: Story = {
  args: radioScenarios.DisabledFirstOption.props,
};
export const DisabledMiddleOption: Story = {
  args: radioScenarios.DisabledMiddleOption.props,
};
export const DisabledLastOption: Story = {
  args: radioScenarios.DisabledLastOption.props,
};
export const AllOptionsUnavailable: Story = {
  args: radioScenarios.AllOptionsUnavailable.props,
};
export const Horizontal: Story = { args: radioScenarios.Horizontal.props };
export const HorizontalSelected: Story = {
  args: radioScenarios.HorizontalSelected.props,
};
export const HorizontalWrapping: Story = {
  args: radioScenarios.HorizontalWrapping.props,
};
export const HorizontalRequired: Story = {
  args: radioScenarios.HorizontalRequired.props,
};
export const Inverted: Story = { args: radioScenarios.Inverted.props };
export const InvertedSelected: Story = {
  args: radioScenarios.InvertedSelected.props,
};
export const InvertedHorizontal: Story = {
  args: radioScenarios.InvertedHorizontal.props,
};
export const InvertedDisabled: Story = {
  args: radioScenarios.InvertedDisabled.props,
};
export const WithDescription: Story = {
  args: radioScenarios.WithDescription.props,
};
export const WithOptionDescriptions: Story = {
  args: radioScenarios.WithOptionDescriptions.props,
};
export const WithLongDescription: Story = {
  args: radioScenarios.WithLongDescription.props,
};
export const InvertedWithDescriptions: Story = {
  args: radioScenarios.InvertedWithDescriptions.props,
};
export const WithError: Story = { args: radioScenarios.WithError.props };
export const InvertedWithError: Story = {
  args: radioScenarios.InvertedWithError.props,
};
export const DescriptionAndError: Story = {
  args: radioScenarios.DescriptionAndError.props,
};
export const SingleOption: Story = { args: radioScenarios.SingleOption.props };
export const SingleDisabledOption: Story = {
  args: radioScenarios.SingleDisabledOption.props,
};
export const EmptyOptions: Story = { args: radioScenarios.EmptyOptions.props };
export const LongOptions: Story = { args: radioScenarios.LongOptions.props };
export const ManyOptions: Story = { args: radioScenarios.ManyOptions.props };
export const RichLabels: Story = { args: radioScenarios.RichLabels.props };
export const LocalizedLabels: Story = {
  args: radioScenarios.LocalizedLabels.props,
};
export const RightToLeftLabels: Story = {
  args: radioScenarios.RightToLeftLabels.props,
};
export const BillingCycle: Story = { args: radioScenarios.BillingCycle.props };
export const ContactPreference: Story = {
  args: radioScenarios.ContactPreference.props,
};
export const ProjectVisibility: Story = {
  args: radioScenarios.ProjectVisibility.props,
};
export const NotificationFrequency: Story = {
  args: radioScenarios.NotificationFrequency.props,
};
export const ColorScheme: Story = { args: radioScenarios.ColorScheme.props };
export const AccountRole: Story = { args: radioScenarios.AccountRole.props };
export const ProductCondition: Story = {
  args: radioScenarios.ProductCondition.props,
};
export const ControlledSelection: Story = {
  args: radioScenarios.ControlledSelection.props,
  render: (args) => <RadioExample {...args} mode="controlled" />,
};
export const ControlledEmpty: Story = {
  args: radioScenarios.ControlledEmpty.props,
  render: (args) => <RadioExample {...args} mode="controlled" />,
};
export const ControlledLock: Story = {
  args: radioScenarios.ControlledLock.props,
  render: (args) => <RadioExample {...args} mode="controlled" />,
};
export const KeyboardNavigation: Story = {
  args: radioScenarios.KeyboardNavigation.props,
};
export const KeyboardSkipsDisabled: Story = {
  args: radioScenarios.KeyboardSkipsDisabled.props,
};
export const FormSubmission: Story = {
  args: radioScenarios.FormSubmission.props,
  render: (args) => <RadioExample {...args} mode="form" />,
};
export const FormRequiredValidation: Story = {
  args: radioScenarios.FormRequiredValidation.props,
  render: (args) => <RadioExample {...args} mode="form" />,
};
export const FormReset: Story = {
  args: radioScenarios.FormReset.props,
  render: (args) => <RadioExample {...args} mode="form" />,
};
export const FormDisabledExclusion: Story = {
  args: radioScenarios.FormDisabledExclusion.props,
  render: (args) => <RadioExample {...args} mode="form" />,
};
export const FormSpecialValue: Story = {
  args: radioScenarios.FormSpecialValue.props,
  render: (args) => <RadioExample {...args} mode="form" />,
};
