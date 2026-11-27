import type { Meta, StoryObj } from '@storybook/react-vite';
import Select from './Select';
import { SelectExample } from './FormScenario';
import { selectScenarios } from './Select.scenarios';

const meta = {
  title: 'Components/Form/Select',
  component: Select,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  render: (args) => <SelectExample {...args} />,
} satisfies Meta<typeof Select>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { args: selectScenarios.Default.props };
export const DefaultSelection: Story = {
  args: selectScenarios.DefaultSelection.props,
};
export const WithPlaceholder: Story = {
  args: selectScenarios.WithPlaceholder.props,
};
export const PlaceholderWithSelection: Story = {
  args: selectScenarios.PlaceholderWithSelection.props,
};
export const Required: Story = { args: selectScenarios.Required.props };
export const RequiredSelected: Story = {
  args: selectScenarios.RequiredSelected.props,
};
export const Disabled: Story = { args: selectScenarios.Disabled.props };
export const DisabledSelected: Story = {
  args: selectScenarios.DisabledSelected.props,
};
export const Small: Story = { args: selectScenarios.Small.props };
export const Medium: Story = { args: selectScenarios.Medium.props };
export const Large: Story = { args: selectScenarios.Large.props };
export const Inverted: Story = { args: selectScenarios.Inverted.props };
export const InvertedPlaceholder: Story = {
  args: selectScenarios.InvertedPlaceholder.props,
};
export const InvertedDisabled: Story = {
  args: selectScenarios.InvertedDisabled.props,
};
export const InvertedLarge: Story = {
  args: selectScenarios.InvertedLarge.props,
};
export const WithDescription: Story = {
  args: selectScenarios.WithDescription.props,
};
export const WithLongDescription: Story = {
  args: selectScenarios.WithLongDescription.props,
};
export const WithError: Story = { args: selectScenarios.WithError.props };
export const InvertedWithError: Story = {
  args: selectScenarios.InvertedWithError.props,
};
export const DescriptionAndError: Story = {
  args: selectScenarios.DescriptionAndError.props,
};
export const GroupedOptions: Story = {
  args: selectScenarios.GroupedOptions.props,
};
export const GroupedSelection: Story = {
  args: selectScenarios.GroupedSelection.props,
};
export const DisabledOption: Story = {
  args: selectScenarios.DisabledOption.props,
};
export const FirstOptionDisabled: Story = {
  args: selectScenarios.FirstOptionDisabled.props,
};
export const DisabledGroup: Story = {
  args: selectScenarios.DisabledGroup.props,
};
export const GroupWithDisabledOption: Story = {
  args: selectScenarios.GroupWithDisabledOption.props,
};
export const MixedOptionsAndGroups: Story = {
  args: selectScenarios.MixedOptionsAndGroups.props,
};
export const EmptyOptions: Story = { args: selectScenarios.EmptyOptions.props };
export const SingleOption: Story = { args: selectScenarios.SingleOption.props };
export const LongOptionLabels: Story = {
  args: selectScenarios.LongOptionLabels.props,
};
export const ManyOptions: Story = { args: selectScenarios.ManyOptions.props };
export const UnicodeOptions: Story = {
  args: selectScenarios.UnicodeOptions.props,
};
export const RightToLeftLabels: Story = {
  args: selectScenarios.RightToLeftLabels.props,
};
export const ProductSort: Story = { args: selectScenarios.ProductSort.props };
export const ExportFormat: Story = { args: selectScenarios.ExportFormat.props };
export const NewsletterFrequency: Story = {
  args: selectScenarios.NewsletterFrequency.props,
};
export const BillingCurrency: Story = {
  args: selectScenarios.BillingCurrency.props,
};
export const ProjectRole: Story = { args: selectScenarios.ProjectRole.props };
export const ExplicitId: Story = { args: selectScenarios.ExplicitId.props };
export const ControlledSelection: Story = {
  args: selectScenarios.ControlledSelection.props,
  render: (args) => <SelectExample {...args} mode="controlled" />,
};
export const ControlledPlaceholder: Story = {
  args: selectScenarios.ControlledPlaceholder.props,
  render: (args) => <SelectExample {...args} mode="controlled" />,
};
export const ControlledDisabled: Story = {
  args: selectScenarios.ControlledDisabled.props,
  render: (args) => <SelectExample {...args} mode="controlled" />,
};
export const KeyboardNavigation: Story = {
  args: selectScenarios.KeyboardNavigation.props,
};
export const KeyboardSkipsDisabled: Story = {
  args: selectScenarios.KeyboardSkipsDisabled.props,
};
export const FormSubmission: Story = {
  args: selectScenarios.FormSubmission.props,
  render: (args) => <SelectExample {...args} mode="form" />,
};
export const FormRequiredValidation: Story = {
  args: selectScenarios.FormRequiredValidation.props,
  render: (args) => <SelectExample {...args} mode="form" />,
};
export const FormReset: Story = {
  args: selectScenarios.FormReset.props,
  render: (args) => <SelectExample {...args} mode="form" />,
};
export const FormDisabledExclusion: Story = {
  args: selectScenarios.FormDisabledExclusion.props,
  render: (args) => <SelectExample {...args} mode="form" />,
};
export const FormGroupedSelection: Story = {
  args: selectScenarios.FormGroupedSelection.props,
  render: (args) => <SelectExample {...args} mode="form" />,
};
export const FormSpecialValue: Story = {
  args: selectScenarios.FormSpecialValue.props,
  render: (args) => <SelectExample {...args} mode="form" />,
};
