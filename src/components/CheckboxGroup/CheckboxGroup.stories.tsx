import type { Meta, StoryObj } from '@storybook/react-vite';
import CheckboxGroup from './CheckboxGroup';
import { checkboxCases } from './CheckboxGroup.scenarios';

const meta = {
  title: 'Components/CheckboxGroup',
  component: CheckboxGroup,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <CheckboxGroup {...args} />
    </div>
  ),
} satisfies Meta<typeof CheckboxGroup>;

export default meta;
type Story = StoryObj<typeof meta>;

const renderForm: Story['render'] = args => (
  <form onSubmit={event => event.preventDefault()}>
    <CheckboxGroup {...args} />
    <button type="submit">Submit</button>
    <button type="reset">Reset</button>
  </form>
);

export const Default: Story = { args: checkboxCases.Default };
export const NotificationsMixed: Story = { args: checkboxCases.NotificationsMixed };
export const NotificationsAll: Story = { args: checkboxCases.NotificationsAll };
export const NotificationsHorizontal: Story = { args: checkboxCases.NotificationsHorizontal };
export const NotificationsDisabled: Story = { args: checkboxCases.NotificationsDisabled };
export const NotificationsInverted: Story = { args: checkboxCases.NotificationsInverted };
export const NotificationsRequired: Story = { args: checkboxCases.NotificationsRequired };
export const NotificationsControlled: Story = { args: checkboxCases.NotificationsControlled };
export const PermissionsEmpty: Story = { args: checkboxCases.PermissionsEmpty };
export const PermissionsMixed: Story = { args: checkboxCases.PermissionsMixed };
export const PermissionsAll: Story = { args: checkboxCases.PermissionsAll };
export const PermissionsHorizontal: Story = { args: checkboxCases.PermissionsHorizontal };
export const PermissionsDisabled: Story = { args: checkboxCases.PermissionsDisabled };
export const PermissionsInverted: Story = { args: checkboxCases.PermissionsInverted };
export const PermissionsRequired: Story = { args: checkboxCases.PermissionsRequired };
export const PermissionsControlled: Story = { args: checkboxCases.PermissionsControlled };
export const FeaturesEmpty: Story = { args: checkboxCases.FeaturesEmpty };
export const FeaturesMixed: Story = { args: checkboxCases.FeaturesMixed };
export const FeaturesAll: Story = { args: checkboxCases.FeaturesAll };
export const FeaturesHorizontal: Story = { args: checkboxCases.FeaturesHorizontal };
export const FeaturesDisabled: Story = { args: checkboxCases.FeaturesDisabled };
export const FeaturesInverted: Story = { args: checkboxCases.FeaturesInverted };
export const FeaturesRequired: Story = { args: checkboxCases.FeaturesRequired };
export const FeaturesControlled: Story = { args: checkboxCases.FeaturesControlled };
export const InterestsEmpty: Story = { args: checkboxCases.InterestsEmpty };
export const InterestsMixed: Story = { args: checkboxCases.InterestsMixed };
export const InterestsAll: Story = { args: checkboxCases.InterestsAll };
export const InterestsHorizontal: Story = { args: checkboxCases.InterestsHorizontal };
export const InterestsDisabled: Story = { args: checkboxCases.InterestsDisabled };
export const InterestsInverted: Story = { args: checkboxCases.InterestsInverted };
export const InterestsRequired: Story = { args: checkboxCases.InterestsRequired };
export const InterestsControlled: Story = { args: checkboxCases.InterestsControlled };
export const DeliveryEmpty: Story = { args: checkboxCases.DeliveryEmpty };
export const DeliveryMixed: Story = { args: checkboxCases.DeliveryMixed };
export const DeliveryAll: Story = { args: checkboxCases.DeliveryAll };
export const DeliveryHorizontal: Story = { args: checkboxCases.DeliveryHorizontal };
export const DeliveryDisabled: Story = { args: checkboxCases.DeliveryDisabled };
export const DeliveryInverted: Story = { args: checkboxCases.DeliveryInverted };
export const DeliveryRequired: Story = { args: checkboxCases.DeliveryRequired };
export const DeliveryControlled: Story = { args: checkboxCases.DeliveryControlled };
export const KeyboardSelectAll: Story = { args: checkboxCases.KeyboardSelectAll };
export const ClearAll: Story = { args: checkboxCases.ClearAll };
export const DisabledOption: Story = { args: checkboxCases.DisabledOption };
export const AllOptionsDisabled: Story = { args: checkboxCases.AllOptionsDisabled };
export const EmptyOptions: Story = { args: checkboxCases.EmptyOptions };
export const WithoutSelectAll: Story = { args: checkboxCases.WithoutSelectAll };
export const ExternalError: Story = { args: checkboxCases.ExternalError };
export const FormRequired: Story = { args: checkboxCases.FormRequired, render: renderForm };
export const FormSubmission: Story = { args: checkboxCases.FormSubmission, render: renderForm };
export const FormReset: Story = { args: checkboxCases.FormReset, render: renderForm };
