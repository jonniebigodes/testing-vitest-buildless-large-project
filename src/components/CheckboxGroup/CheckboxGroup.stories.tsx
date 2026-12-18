import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from "storybook/test";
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

// Prop permutations
export const HorizontalLightEmptySelectAllWithHint: Story = {
  args: {
    label: "Notifications",
    name: "notifications",
    options: [
      {
        label: "Security alerts",
        value: "security",
      },
      {
        label: "Weekly digest",
        value: "digest",
      },
      {
        label: "Product updates",
        value: "product",
      },
    ],
    orientation: "horizontal",
    inverted: false,
    defaultValue: [],
    selectAllLabel: "Select all notifications",
    description: "Choose the notifications you want to receive.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <CheckboxGroup {...args} />
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByText("Select all notifications"));
    await expect(canvas.getByRole("checkbox", { name: "Security alerts" })).toBeChecked();
    await expect(canvas.getByRole("checkbox", { name: "Weekly digest" })).toBeChecked();
    await expect(canvas.getByRole("checkbox", { name: "Product updates" })).toBeChecked();
  },
};

export const HorizontalLightEmptySelectAllRequired: Story = {
  args: {
    label: "Notifications",
    name: "notifications",
    options: [
      {
        label: "Security alerts",
        value: "security",
      },
      {
        label: "Weekly digest",
        value: "digest",
      },
      {
        label: "Product updates",
        value: "product",
      },
    ],
    orientation: "horizontal",
    inverted: false,
    defaultValue: [],
    selectAllLabel: "Select all notifications",
    required: true,
    description: "Choose at least one notification.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <CheckboxGroup {...args} />
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByText("Select all notifications"));
    await expect(canvas.getByRole("checkbox", { name: "Security alerts" })).toBeChecked();
    await expect(canvas.getByRole("checkbox", { name: "Weekly digest" })).toBeChecked();
    await expect(canvas.getByRole("checkbox", { name: "Product updates" })).toBeChecked();
  },
};

export const HorizontalLightEmptySelectAllWithError: Story = {
  args: {
    label: "Notifications",
    name: "notifications",
    options: [
      {
        label: "Security alerts",
        value: "security",
      },
      {
        label: "Weekly digest",
        value: "digest",
      },
      {
        label: "Product updates",
        value: "product",
      },
    ],
    orientation: "horizontal",
    inverted: false,
    defaultValue: [],
    selectAllLabel: "Select all notifications",
    error: "Review your notification preferences.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <CheckboxGroup {...args} />
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByText("Select all notifications"));
    await expect(canvas.getByRole("checkbox", { name: "Security alerts" })).toBeChecked();
    await expect(canvas.getByRole("checkbox", { name: "Weekly digest" })).toBeChecked();
    await expect(canvas.getByRole("checkbox", { name: "Product updates" })).toBeChecked();
  },
};

export const HorizontalLightEmptyUnavailableOptionWithHint: Story = {
  args: {
    label: "Notifications",
    name: "notifications",
    options: [
      {
        label: "Security alerts",
        value: "security",
      },
      {
        label: "Weekly digest",
        value: "digest",
      },
      {
        label: "Product updates",
        value: "product",
        disabled: true,
      },
    ],
    orientation: "horizontal",
    inverted: false,
    defaultValue: [],
    selectAllLabel: "Select available notifications",
    description: "Choose the notifications you want to receive.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <CheckboxGroup {...args} />
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("checkbox", { name: "Product updates" })).toBeDisabled();
    await userEvent.click(canvas.getByText("Select available notifications"));
    await expect(canvas.getByRole("checkbox", { name: "Security alerts" })).toBeChecked();
    await expect(canvas.getByRole("checkbox", { name: "Weekly digest" })).toBeChecked();
  },
};

export const HorizontalLightEmptyUnavailableOptionRequired: Story = {
  args: {
    label: "Notifications",
    name: "notifications",
    options: [
      {
        label: "Security alerts",
        value: "security",
      },
      {
        label: "Weekly digest",
        value: "digest",
      },
      {
        label: "Product updates",
        value: "product",
        disabled: true,
      },
    ],
    orientation: "horizontal",
    inverted: false,
    defaultValue: [],
    selectAllLabel: "Select available notifications",
    required: true,
    description: "Choose at least one notification.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <CheckboxGroup {...args} />
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("checkbox", { name: "Product updates" })).toBeDisabled();
    await userEvent.click(canvas.getByText("Select available notifications"));
    await expect(canvas.getByRole("checkbox", { name: "Security alerts" })).toBeChecked();
    await expect(canvas.getByRole("checkbox", { name: "Weekly digest" })).toBeChecked();
  },
};

export const HorizontalLightEmptyUnavailableOptionWithError: Story = {
  args: {
    label: "Notifications",
    name: "notifications",
    options: [
      {
        label: "Security alerts",
        value: "security",
      },
      {
        label: "Weekly digest",
        value: "digest",
      },
      {
        label: "Product updates",
        value: "product",
        disabled: true,
      },
    ],
    orientation: "horizontal",
    inverted: false,
    defaultValue: [],
    selectAllLabel: "Select available notifications",
    error: "Review your notification preferences.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <CheckboxGroup {...args} />
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("checkbox", { name: "Product updates" })).toBeDisabled();
    await userEvent.click(canvas.getByText("Select available notifications"));
    await expect(canvas.getByRole("checkbox", { name: "Security alerts" })).toBeChecked();
    await expect(canvas.getByRole("checkbox", { name: "Weekly digest" })).toBeChecked();
  },
};

export const HorizontalLightEmptyIndividualOptionsWithHint: Story = {
  args: {
    label: "Notifications",
    name: "notifications",
    options: [
      {
        label: "Security alerts",
        value: "security",
      },
      {
        label: "Weekly digest",
        value: "digest",
      },
      {
        label: "Product updates",
        value: "product",
      },
    ],
    orientation: "horizontal",
    inverted: false,
    defaultValue: [],
    description: "Choose the notifications you want to receive.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <CheckboxGroup {...args} />
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByText("Security alerts"));
    await expect(canvas.getByRole("checkbox", { name: "Security alerts" })).toBeChecked();
  },
};

export const HorizontalLightEmptyIndividualOptionsRequired: Story = {
  args: {
    label: "Notifications",
    name: "notifications",
    options: [
      {
        label: "Security alerts",
        value: "security",
      },
      {
        label: "Weekly digest",
        value: "digest",
      },
      {
        label: "Product updates",
        value: "product",
      },
    ],
    orientation: "horizontal",
    inverted: false,
    defaultValue: [],
    required: true,
    description: "Choose at least one notification.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <CheckboxGroup {...args} />
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByText("Security alerts"));
    await expect(canvas.getByRole("checkbox", { name: "Security alerts" })).toBeChecked();
  },
};

export const HorizontalLightEmptyIndividualOptionsWithError: Story = {
  args: {
    label: "Notifications",
    name: "notifications",
    options: [
      {
        label: "Security alerts",
        value: "security",
      },
      {
        label: "Weekly digest",
        value: "digest",
      },
      {
        label: "Product updates",
        value: "product",
      },
    ],
    orientation: "horizontal",
    inverted: false,
    defaultValue: [],
    error: "Review your notification preferences.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <CheckboxGroup {...args} />
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByText("Security alerts"));
    await expect(canvas.getByRole("checkbox", { name: "Security alerts" })).toBeChecked();
  },
};

export const HorizontalLightSomeSelectedSelectAllWithHint: Story = {
  args: {
    label: "Notifications",
    name: "notifications",
    options: [
      {
        label: "Security alerts",
        value: "security",
      },
      {
        label: "Weekly digest",
        value: "digest",
      },
      {
        label: "Product updates",
        value: "product",
      },
    ],
    orientation: "horizontal",
    inverted: false,
    defaultValue: ["security"],
    selectAllLabel: "Select all notifications",
    description: "Choose the notifications you want to receive.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <CheckboxGroup {...args} />
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByText("Select all notifications"));
    await expect(canvas.getByRole("checkbox", { name: "Security alerts" })).toBeChecked();
    await expect(canvas.getByRole("checkbox", { name: "Weekly digest" })).toBeChecked();
    await expect(canvas.getByRole("checkbox", { name: "Product updates" })).toBeChecked();
  },
};

export const HorizontalLightSomeSelectedSelectAllRequired: Story = {
  args: {
    label: "Notifications",
    name: "notifications",
    options: [
      {
        label: "Security alerts",
        value: "security",
      },
      {
        label: "Weekly digest",
        value: "digest",
      },
      {
        label: "Product updates",
        value: "product",
      },
    ],
    orientation: "horizontal",
    inverted: false,
    defaultValue: ["security"],
    selectAllLabel: "Select all notifications",
    required: true,
    description: "Choose at least one notification.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <CheckboxGroup {...args} />
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByText("Select all notifications"));
    await expect(canvas.getByRole("checkbox", { name: "Security alerts" })).toBeChecked();
    await expect(canvas.getByRole("checkbox", { name: "Weekly digest" })).toBeChecked();
    await expect(canvas.getByRole("checkbox", { name: "Product updates" })).toBeChecked();
  },
};

export const HorizontalLightSomeSelectedSelectAllWithError: Story = {
  args: {
    label: "Notifications",
    name: "notifications",
    options: [
      {
        label: "Security alerts",
        value: "security",
      },
      {
        label: "Weekly digest",
        value: "digest",
      },
      {
        label: "Product updates",
        value: "product",
      },
    ],
    orientation: "horizontal",
    inverted: false,
    defaultValue: ["security"],
    selectAllLabel: "Select all notifications",
    error: "Review your notification preferences.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <CheckboxGroup {...args} />
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByText("Select all notifications"));
    await expect(canvas.getByRole("checkbox", { name: "Security alerts" })).toBeChecked();
    await expect(canvas.getByRole("checkbox", { name: "Weekly digest" })).toBeChecked();
    await expect(canvas.getByRole("checkbox", { name: "Product updates" })).toBeChecked();
  },
};

export const HorizontalLightSomeSelectedUnavailableOptionWithHint: Story = {
  args: {
    label: "Notifications",
    name: "notifications",
    options: [
      {
        label: "Security alerts",
        value: "security",
      },
      {
        label: "Weekly digest",
        value: "digest",
      },
      {
        label: "Product updates",
        value: "product",
        disabled: true,
      },
    ],
    orientation: "horizontal",
    inverted: false,
    defaultValue: ["security"],
    selectAllLabel: "Select available notifications",
    description: "Choose the notifications you want to receive.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <CheckboxGroup {...args} />
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("checkbox", { name: "Product updates" })).toBeDisabled();
    await userEvent.click(canvas.getByText("Select available notifications"));
    await expect(canvas.getByRole("checkbox", { name: "Security alerts" })).toBeChecked();
    await expect(canvas.getByRole("checkbox", { name: "Weekly digest" })).toBeChecked();
  },
};

export const HorizontalLightSomeSelectedUnavailableOptionRequired: Story = {
  args: {
    label: "Notifications",
    name: "notifications",
    options: [
      {
        label: "Security alerts",
        value: "security",
      },
      {
        label: "Weekly digest",
        value: "digest",
      },
      {
        label: "Product updates",
        value: "product",
        disabled: true,
      },
    ],
    orientation: "horizontal",
    inverted: false,
    defaultValue: ["security"],
    selectAllLabel: "Select available notifications",
    required: true,
    description: "Choose at least one notification.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <CheckboxGroup {...args} />
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("checkbox", { name: "Product updates" })).toBeDisabled();
    await userEvent.click(canvas.getByText("Select available notifications"));
    await expect(canvas.getByRole("checkbox", { name: "Security alerts" })).toBeChecked();
    await expect(canvas.getByRole("checkbox", { name: "Weekly digest" })).toBeChecked();
  },
};

export const HorizontalLightSomeSelectedUnavailableOptionWithError: Story = {
  args: {
    label: "Notifications",
    name: "notifications",
    options: [
      {
        label: "Security alerts",
        value: "security",
      },
      {
        label: "Weekly digest",
        value: "digest",
      },
      {
        label: "Product updates",
        value: "product",
        disabled: true,
      },
    ],
    orientation: "horizontal",
    inverted: false,
    defaultValue: ["security"],
    selectAllLabel: "Select available notifications",
    error: "Review your notification preferences.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <CheckboxGroup {...args} />
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("checkbox", { name: "Product updates" })).toBeDisabled();
    await userEvent.click(canvas.getByText("Select available notifications"));
    await expect(canvas.getByRole("checkbox", { name: "Security alerts" })).toBeChecked();
    await expect(canvas.getByRole("checkbox", { name: "Weekly digest" })).toBeChecked();
  },
};

export const HorizontalLightSomeSelectedIndividualOptionsWithHint: Story = {
  args: {
    label: "Notifications",
    name: "notifications",
    options: [
      {
        label: "Security alerts",
        value: "security",
      },
      {
        label: "Weekly digest",
        value: "digest",
      },
      {
        label: "Product updates",
        value: "product",
      },
    ],
    orientation: "horizontal",
    inverted: false,
    defaultValue: ["security"],
    description: "Choose the notifications you want to receive.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <CheckboxGroup {...args} />
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByText("Security alerts"));
    await expect(canvas.getByRole("checkbox", { name: "Security alerts" })).not.toBeChecked();
  },
};

export const HorizontalLightSomeSelectedIndividualOptionsRequired: Story = {
  args: {
    label: "Notifications",
    name: "notifications",
    options: [
      {
        label: "Security alerts",
        value: "security",
      },
      {
        label: "Weekly digest",
        value: "digest",
      },
      {
        label: "Product updates",
        value: "product",
      },
    ],
    orientation: "horizontal",
    inverted: false,
    defaultValue: ["security"],
    required: true,
    description: "Choose at least one notification.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <CheckboxGroup {...args} />
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByText("Security alerts"));
    await expect(canvas.getByRole("checkbox", { name: "Security alerts" })).not.toBeChecked();
  },
};

export const HorizontalLightSomeSelectedIndividualOptionsWithError: Story = {
  args: {
    label: "Notifications",
    name: "notifications",
    options: [
      {
        label: "Security alerts",
        value: "security",
      },
      {
        label: "Weekly digest",
        value: "digest",
      },
      {
        label: "Product updates",
        value: "product",
      },
    ],
    orientation: "horizontal",
    inverted: false,
    defaultValue: ["security"],
    error: "Review your notification preferences.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <CheckboxGroup {...args} />
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByText("Security alerts"));
    await expect(canvas.getByRole("checkbox", { name: "Security alerts" })).not.toBeChecked();
  },
};

export const HorizontalLightAllSelectedSelectAllWithHint: Story = {
  args: {
    label: "Notifications",
    name: "notifications",
    options: [
      {
        label: "Security alerts",
        value: "security",
      },
      {
        label: "Weekly digest",
        value: "digest",
      },
      {
        label: "Product updates",
        value: "product",
      },
    ],
    orientation: "horizontal",
    inverted: false,
    defaultValue: ["security", "digest", "product"],
    selectAllLabel: "Select all notifications",
    description: "Choose the notifications you want to receive.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <CheckboxGroup {...args} />
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByText("Select all notifications"));
    await expect(canvas.getByRole("checkbox", { name: "Security alerts" })).not.toBeChecked();
    await expect(canvas.getByRole("checkbox", { name: "Weekly digest" })).not.toBeChecked();
    await expect(canvas.getByRole("checkbox", { name: "Product updates" })).not.toBeChecked();
  },
};

export const HorizontalLightAllSelectedSelectAllRequired: Story = {
  args: {
    label: "Notifications",
    name: "notifications",
    options: [
      {
        label: "Security alerts",
        value: "security",
      },
      {
        label: "Weekly digest",
        value: "digest",
      },
      {
        label: "Product updates",
        value: "product",
      },
    ],
    orientation: "horizontal",
    inverted: false,
    defaultValue: ["security", "digest", "product"],
    selectAllLabel: "Select all notifications",
    required: true,
    description: "Choose at least one notification.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <CheckboxGroup {...args} />
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByText("Select all notifications"));
    await expect(canvas.getByRole("checkbox", { name: "Security alerts" })).not.toBeChecked();
    await expect(canvas.getByRole("checkbox", { name: "Weekly digest" })).not.toBeChecked();
    await expect(canvas.getByRole("checkbox", { name: "Product updates" })).not.toBeChecked();
  },
};

export const HorizontalLightAllSelectedSelectAllWithError: Story = {
  args: {
    label: "Notifications",
    name: "notifications",
    options: [
      {
        label: "Security alerts",
        value: "security",
      },
      {
        label: "Weekly digest",
        value: "digest",
      },
      {
        label: "Product updates",
        value: "product",
      },
    ],
    orientation: "horizontal",
    inverted: false,
    defaultValue: ["security", "digest", "product"],
    selectAllLabel: "Select all notifications",
    error: "Review your notification preferences.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <CheckboxGroup {...args} />
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByText("Select all notifications"));
    await expect(canvas.getByRole("checkbox", { name: "Security alerts" })).not.toBeChecked();
    await expect(canvas.getByRole("checkbox", { name: "Weekly digest" })).not.toBeChecked();
    await expect(canvas.getByRole("checkbox", { name: "Product updates" })).not.toBeChecked();
  },
};

export const HorizontalLightAllSelectedUnavailableOptionWithHint: Story = {
  args: {
    label: "Notifications",
    name: "notifications",
    options: [
      {
        label: "Security alerts",
        value: "security",
      },
      {
        label: "Weekly digest",
        value: "digest",
      },
      {
        label: "Product updates",
        value: "product",
        disabled: true,
      },
    ],
    orientation: "horizontal",
    inverted: false,
    defaultValue: ["security", "digest", "product"],
    selectAllLabel: "Select available notifications",
    description: "Choose the notifications you want to receive.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <CheckboxGroup {...args} />
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("checkbox", { name: "Product updates" })).toBeDisabled();
    await userEvent.click(canvas.getByText("Select available notifications"));
    await expect(canvas.getByRole("checkbox", { name: "Security alerts" })).not.toBeChecked();
    await expect(canvas.getByRole("checkbox", { name: "Weekly digest" })).not.toBeChecked();
  },
};

export const HorizontalLightAllSelectedUnavailableOptionRequired: Story = {
  args: {
    label: "Notifications",
    name: "notifications",
    options: [
      {
        label: "Security alerts",
        value: "security",
      },
      {
        label: "Weekly digest",
        value: "digest",
      },
      {
        label: "Product updates",
        value: "product",
        disabled: true,
      },
    ],
    orientation: "horizontal",
    inverted: false,
    defaultValue: ["security", "digest", "product"],
    selectAllLabel: "Select available notifications",
    required: true,
    description: "Choose at least one notification.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <CheckboxGroup {...args} />
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("checkbox", { name: "Product updates" })).toBeDisabled();
    await userEvent.click(canvas.getByText("Select available notifications"));
    await expect(canvas.getByRole("checkbox", { name: "Security alerts" })).not.toBeChecked();
    await expect(canvas.getByRole("checkbox", { name: "Weekly digest" })).not.toBeChecked();
  },
};

export const HorizontalLightAllSelectedUnavailableOptionWithError: Story = {
  args: {
    label: "Notifications",
    name: "notifications",
    options: [
      {
        label: "Security alerts",
        value: "security",
      },
      {
        label: "Weekly digest",
        value: "digest",
      },
      {
        label: "Product updates",
        value: "product",
        disabled: true,
      },
    ],
    orientation: "horizontal",
    inverted: false,
    defaultValue: ["security", "digest", "product"],
    selectAllLabel: "Select available notifications",
    error: "Review your notification preferences.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <CheckboxGroup {...args} />
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("checkbox", { name: "Product updates" })).toBeDisabled();
    await userEvent.click(canvas.getByText("Select available notifications"));
    await expect(canvas.getByRole("checkbox", { name: "Security alerts" })).not.toBeChecked();
    await expect(canvas.getByRole("checkbox", { name: "Weekly digest" })).not.toBeChecked();
  },
};

export const HorizontalLightAllSelectedIndividualOptionsWithHint: Story = {
  args: {
    label: "Notifications",
    name: "notifications",
    options: [
      {
        label: "Security alerts",
        value: "security",
      },
      {
        label: "Weekly digest",
        value: "digest",
      },
      {
        label: "Product updates",
        value: "product",
      },
    ],
    orientation: "horizontal",
    inverted: false,
    defaultValue: ["security", "digest", "product"],
    description: "Choose the notifications you want to receive.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <CheckboxGroup {...args} />
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByText("Security alerts"));
    await expect(canvas.getByRole("checkbox", { name: "Security alerts" })).not.toBeChecked();
  },
};

export const HorizontalLightAllSelectedIndividualOptionsRequired: Story = {
  args: {
    label: "Notifications",
    name: "notifications",
    options: [
      {
        label: "Security alerts",
        value: "security",
      },
      {
        label: "Weekly digest",
        value: "digest",
      },
      {
        label: "Product updates",
        value: "product",
      },
    ],
    orientation: "horizontal",
    inverted: false,
    defaultValue: ["security", "digest", "product"],
    required: true,
    description: "Choose at least one notification.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <CheckboxGroup {...args} />
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByText("Security alerts"));
    await expect(canvas.getByRole("checkbox", { name: "Security alerts" })).not.toBeChecked();
  },
};

export const HorizontalLightAllSelectedIndividualOptionsWithError: Story = {
  args: {
    label: "Notifications",
    name: "notifications",
    options: [
      {
        label: "Security alerts",
        value: "security",
      },
      {
        label: "Weekly digest",
        value: "digest",
      },
      {
        label: "Product updates",
        value: "product",
      },
    ],
    orientation: "horizontal",
    inverted: false,
    defaultValue: ["security", "digest", "product"],
    error: "Review your notification preferences.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <CheckboxGroup {...args} />
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByText("Security alerts"));
    await expect(canvas.getByRole("checkbox", { name: "Security alerts" })).not.toBeChecked();
  },
};

export const HorizontalInvertedEmptySelectAllWithHint: Story = {
  args: {
    label: "Notifications",
    name: "notifications",
    options: [
      {
        label: "Security alerts",
        value: "security",
      },
      {
        label: "Weekly digest",
        value: "digest",
      },
      {
        label: "Product updates",
        value: "product",
      },
    ],
    orientation: "horizontal",
    inverted: true,
    defaultValue: [],
    selectAllLabel: "Select all notifications",
    description: "Choose the notifications you want to receive.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <CheckboxGroup {...args} />
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByText("Select all notifications"));
    await expect(canvas.getByRole("checkbox", { name: "Security alerts" })).toBeChecked();
    await expect(canvas.getByRole("checkbox", { name: "Weekly digest" })).toBeChecked();
    await expect(canvas.getByRole("checkbox", { name: "Product updates" })).toBeChecked();
  },
};

export const HorizontalInvertedEmptySelectAllRequired: Story = {
  args: {
    label: "Notifications",
    name: "notifications",
    options: [
      {
        label: "Security alerts",
        value: "security",
      },
      {
        label: "Weekly digest",
        value: "digest",
      },
      {
        label: "Product updates",
        value: "product",
      },
    ],
    orientation: "horizontal",
    inverted: true,
    defaultValue: [],
    selectAllLabel: "Select all notifications",
    required: true,
    description: "Choose at least one notification.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <CheckboxGroup {...args} />
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByText("Select all notifications"));
    await expect(canvas.getByRole("checkbox", { name: "Security alerts" })).toBeChecked();
    await expect(canvas.getByRole("checkbox", { name: "Weekly digest" })).toBeChecked();
    await expect(canvas.getByRole("checkbox", { name: "Product updates" })).toBeChecked();
  },
};

export const HorizontalInvertedEmptySelectAllWithError: Story = {
  args: {
    label: "Notifications",
    name: "notifications",
    options: [
      {
        label: "Security alerts",
        value: "security",
      },
      {
        label: "Weekly digest",
        value: "digest",
      },
      {
        label: "Product updates",
        value: "product",
      },
    ],
    orientation: "horizontal",
    inverted: true,
    defaultValue: [],
    selectAllLabel: "Select all notifications",
    error: "Review your notification preferences.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <CheckboxGroup {...args} />
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByText("Select all notifications"));
    await expect(canvas.getByRole("checkbox", { name: "Security alerts" })).toBeChecked();
    await expect(canvas.getByRole("checkbox", { name: "Weekly digest" })).toBeChecked();
    await expect(canvas.getByRole("checkbox", { name: "Product updates" })).toBeChecked();
  },
};

export const HorizontalInvertedEmptyUnavailableOptionWithHint: Story = {
  args: {
    label: "Notifications",
    name: "notifications",
    options: [
      {
        label: "Security alerts",
        value: "security",
      },
      {
        label: "Weekly digest",
        value: "digest",
      },
      {
        label: "Product updates",
        value: "product",
        disabled: true,
      },
    ],
    orientation: "horizontal",
    inverted: true,
    defaultValue: [],
    selectAllLabel: "Select available notifications",
    description: "Choose the notifications you want to receive.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <CheckboxGroup {...args} />
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("checkbox", { name: "Product updates" })).toBeDisabled();
    await userEvent.click(canvas.getByText("Select available notifications"));
    await expect(canvas.getByRole("checkbox", { name: "Security alerts" })).toBeChecked();
    await expect(canvas.getByRole("checkbox", { name: "Weekly digest" })).toBeChecked();
  },
};

export const HorizontalInvertedEmptyUnavailableOptionRequired: Story = {
  args: {
    label: "Notifications",
    name: "notifications",
    options: [
      {
        label: "Security alerts",
        value: "security",
      },
      {
        label: "Weekly digest",
        value: "digest",
      },
      {
        label: "Product updates",
        value: "product",
        disabled: true,
      },
    ],
    orientation: "horizontal",
    inverted: true,
    defaultValue: [],
    selectAllLabel: "Select available notifications",
    required: true,
    description: "Choose at least one notification.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <CheckboxGroup {...args} />
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("checkbox", { name: "Product updates" })).toBeDisabled();
    await userEvent.click(canvas.getByText("Select available notifications"));
    await expect(canvas.getByRole("checkbox", { name: "Security alerts" })).toBeChecked();
    await expect(canvas.getByRole("checkbox", { name: "Weekly digest" })).toBeChecked();
  },
};

export const HorizontalInvertedEmptyUnavailableOptionWithError: Story = {
  args: {
    label: "Notifications",
    name: "notifications",
    options: [
      {
        label: "Security alerts",
        value: "security",
      },
      {
        label: "Weekly digest",
        value: "digest",
      },
      {
        label: "Product updates",
        value: "product",
        disabled: true,
      },
    ],
    orientation: "horizontal",
    inverted: true,
    defaultValue: [],
    selectAllLabel: "Select available notifications",
    error: "Review your notification preferences.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <CheckboxGroup {...args} />
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("checkbox", { name: "Product updates" })).toBeDisabled();
    await userEvent.click(canvas.getByText("Select available notifications"));
    await expect(canvas.getByRole("checkbox", { name: "Security alerts" })).toBeChecked();
    await expect(canvas.getByRole("checkbox", { name: "Weekly digest" })).toBeChecked();
  },
};

export const HorizontalInvertedEmptyIndividualOptionsWithHint: Story = {
  args: {
    label: "Notifications",
    name: "notifications",
    options: [
      {
        label: "Security alerts",
        value: "security",
      },
      {
        label: "Weekly digest",
        value: "digest",
      },
      {
        label: "Product updates",
        value: "product",
      },
    ],
    orientation: "horizontal",
    inverted: true,
    defaultValue: [],
    description: "Choose the notifications you want to receive.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <CheckboxGroup {...args} />
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByText("Security alerts"));
    await expect(canvas.getByRole("checkbox", { name: "Security alerts" })).toBeChecked();
  },
};

export const HorizontalInvertedEmptyIndividualOptionsRequired: Story = {
  args: {
    label: "Notifications",
    name: "notifications",
    options: [
      {
        label: "Security alerts",
        value: "security",
      },
      {
        label: "Weekly digest",
        value: "digest",
      },
      {
        label: "Product updates",
        value: "product",
      },
    ],
    orientation: "horizontal",
    inverted: true,
    defaultValue: [],
    required: true,
    description: "Choose at least one notification.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <CheckboxGroup {...args} />
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByText("Security alerts"));
    await expect(canvas.getByRole("checkbox", { name: "Security alerts" })).toBeChecked();
  },
};

export const HorizontalInvertedEmptyIndividualOptionsWithError: Story = {
  args: {
    label: "Notifications",
    name: "notifications",
    options: [
      {
        label: "Security alerts",
        value: "security",
      },
      {
        label: "Weekly digest",
        value: "digest",
      },
      {
        label: "Product updates",
        value: "product",
      },
    ],
    orientation: "horizontal",
    inverted: true,
    defaultValue: [],
    error: "Review your notification preferences.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <CheckboxGroup {...args} />
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByText("Security alerts"));
    await expect(canvas.getByRole("checkbox", { name: "Security alerts" })).toBeChecked();
  },
};

export const HorizontalInvertedSomeSelectedSelectAllWithHint: Story = {
  args: {
    label: "Notifications",
    name: "notifications",
    options: [
      {
        label: "Security alerts",
        value: "security",
      },
      {
        label: "Weekly digest",
        value: "digest",
      },
      {
        label: "Product updates",
        value: "product",
      },
    ],
    orientation: "horizontal",
    inverted: true,
    defaultValue: ["security"],
    selectAllLabel: "Select all notifications",
    description: "Choose the notifications you want to receive.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <CheckboxGroup {...args} />
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByText("Select all notifications"));
    await expect(canvas.getByRole("checkbox", { name: "Security alerts" })).toBeChecked();
    await expect(canvas.getByRole("checkbox", { name: "Weekly digest" })).toBeChecked();
    await expect(canvas.getByRole("checkbox", { name: "Product updates" })).toBeChecked();
  },
};

export const HorizontalInvertedSomeSelectedSelectAllRequired: Story = {
  args: {
    label: "Notifications",
    name: "notifications",
    options: [
      {
        label: "Security alerts",
        value: "security",
      },
      {
        label: "Weekly digest",
        value: "digest",
      },
      {
        label: "Product updates",
        value: "product",
      },
    ],
    orientation: "horizontal",
    inverted: true,
    defaultValue: ["security"],
    selectAllLabel: "Select all notifications",
    required: true,
    description: "Choose at least one notification.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <CheckboxGroup {...args} />
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByText("Select all notifications"));
    await expect(canvas.getByRole("checkbox", { name: "Security alerts" })).toBeChecked();
    await expect(canvas.getByRole("checkbox", { name: "Weekly digest" })).toBeChecked();
    await expect(canvas.getByRole("checkbox", { name: "Product updates" })).toBeChecked();
  },
};

export const HorizontalInvertedSomeSelectedSelectAllWithError: Story = {
  args: {
    label: "Notifications",
    name: "notifications",
    options: [
      {
        label: "Security alerts",
        value: "security",
      },
      {
        label: "Weekly digest",
        value: "digest",
      },
      {
        label: "Product updates",
        value: "product",
      },
    ],
    orientation: "horizontal",
    inverted: true,
    defaultValue: ["security"],
    selectAllLabel: "Select all notifications",
    error: "Review your notification preferences.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <CheckboxGroup {...args} />
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByText("Select all notifications"));
    await expect(canvas.getByRole("checkbox", { name: "Security alerts" })).toBeChecked();
    await expect(canvas.getByRole("checkbox", { name: "Weekly digest" })).toBeChecked();
    await expect(canvas.getByRole("checkbox", { name: "Product updates" })).toBeChecked();
  },
};

export const HorizontalInvertedSomeSelectedUnavailableOptionWithHint: Story = {
  args: {
    label: "Notifications",
    name: "notifications",
    options: [
      {
        label: "Security alerts",
        value: "security",
      },
      {
        label: "Weekly digest",
        value: "digest",
      },
      {
        label: "Product updates",
        value: "product",
        disabled: true,
      },
    ],
    orientation: "horizontal",
    inverted: true,
    defaultValue: ["security"],
    selectAllLabel: "Select available notifications",
    description: "Choose the notifications you want to receive.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <CheckboxGroup {...args} />
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("checkbox", { name: "Product updates" })).toBeDisabled();
    await userEvent.click(canvas.getByText("Select available notifications"));
    await expect(canvas.getByRole("checkbox", { name: "Security alerts" })).toBeChecked();
    await expect(canvas.getByRole("checkbox", { name: "Weekly digest" })).toBeChecked();
  },
};

export const HorizontalInvertedSomeSelectedUnavailableOptionRequired: Story = {
  args: {
    label: "Notifications",
    name: "notifications",
    options: [
      {
        label: "Security alerts",
        value: "security",
      },
      {
        label: "Weekly digest",
        value: "digest",
      },
      {
        label: "Product updates",
        value: "product",
        disabled: true,
      },
    ],
    orientation: "horizontal",
    inverted: true,
    defaultValue: ["security"],
    selectAllLabel: "Select available notifications",
    required: true,
    description: "Choose at least one notification.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <CheckboxGroup {...args} />
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("checkbox", { name: "Product updates" })).toBeDisabled();
    await userEvent.click(canvas.getByText("Select available notifications"));
    await expect(canvas.getByRole("checkbox", { name: "Security alerts" })).toBeChecked();
    await expect(canvas.getByRole("checkbox", { name: "Weekly digest" })).toBeChecked();
  },
};

export const HorizontalInvertedSomeSelectedUnavailableOptionWithError: Story = {
  args: {
    label: "Notifications",
    name: "notifications",
    options: [
      {
        label: "Security alerts",
        value: "security",
      },
      {
        label: "Weekly digest",
        value: "digest",
      },
      {
        label: "Product updates",
        value: "product",
        disabled: true,
      },
    ],
    orientation: "horizontal",
    inverted: true,
    defaultValue: ["security"],
    selectAllLabel: "Select available notifications",
    error: "Review your notification preferences.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <CheckboxGroup {...args} />
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("checkbox", { name: "Product updates" })).toBeDisabled();
    await userEvent.click(canvas.getByText("Select available notifications"));
    await expect(canvas.getByRole("checkbox", { name: "Security alerts" })).toBeChecked();
    await expect(canvas.getByRole("checkbox", { name: "Weekly digest" })).toBeChecked();
  },
};

export const HorizontalInvertedSomeSelectedIndividualOptionsWithHint: Story = {
  args: {
    label: "Notifications",
    name: "notifications",
    options: [
      {
        label: "Security alerts",
        value: "security",
      },
      {
        label: "Weekly digest",
        value: "digest",
      },
      {
        label: "Product updates",
        value: "product",
      },
    ],
    orientation: "horizontal",
    inverted: true,
    defaultValue: ["security"],
    description: "Choose the notifications you want to receive.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <CheckboxGroup {...args} />
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByText("Security alerts"));
    await expect(canvas.getByRole("checkbox", { name: "Security alerts" })).not.toBeChecked();
  },
};

export const HorizontalInvertedSomeSelectedIndividualOptionsRequired: Story = {
  args: {
    label: "Notifications",
    name: "notifications",
    options: [
      {
        label: "Security alerts",
        value: "security",
      },
      {
        label: "Weekly digest",
        value: "digest",
      },
      {
        label: "Product updates",
        value: "product",
      },
    ],
    orientation: "horizontal",
    inverted: true,
    defaultValue: ["security"],
    required: true,
    description: "Choose at least one notification.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <CheckboxGroup {...args} />
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByText("Security alerts"));
    await expect(canvas.getByRole("checkbox", { name: "Security alerts" })).not.toBeChecked();
  },
};

export const HorizontalInvertedSomeSelectedIndividualOptionsWithError: Story = {
  args: {
    label: "Notifications",
    name: "notifications",
    options: [
      {
        label: "Security alerts",
        value: "security",
      },
      {
        label: "Weekly digest",
        value: "digest",
      },
      {
        label: "Product updates",
        value: "product",
      },
    ],
    orientation: "horizontal",
    inverted: true,
    defaultValue: ["security"],
    error: "Review your notification preferences.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <CheckboxGroup {...args} />
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByText("Security alerts"));
    await expect(canvas.getByRole("checkbox", { name: "Security alerts" })).not.toBeChecked();
  },
};

export const HorizontalInvertedAllSelectedSelectAllWithHint: Story = {
  args: {
    label: "Notifications",
    name: "notifications",
    options: [
      {
        label: "Security alerts",
        value: "security",
      },
      {
        label: "Weekly digest",
        value: "digest",
      },
      {
        label: "Product updates",
        value: "product",
      },
    ],
    orientation: "horizontal",
    inverted: true,
    defaultValue: ["security", "digest", "product"],
    selectAllLabel: "Select all notifications",
    description: "Choose the notifications you want to receive.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <CheckboxGroup {...args} />
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByText("Select all notifications"));
    await expect(canvas.getByRole("checkbox", { name: "Security alerts" })).not.toBeChecked();
    await expect(canvas.getByRole("checkbox", { name: "Weekly digest" })).not.toBeChecked();
    await expect(canvas.getByRole("checkbox", { name: "Product updates" })).not.toBeChecked();
  },
};

export const HorizontalInvertedAllSelectedSelectAllRequired: Story = {
  args: {
    label: "Notifications",
    name: "notifications",
    options: [
      {
        label: "Security alerts",
        value: "security",
      },
      {
        label: "Weekly digest",
        value: "digest",
      },
      {
        label: "Product updates",
        value: "product",
      },
    ],
    orientation: "horizontal",
    inverted: true,
    defaultValue: ["security", "digest", "product"],
    selectAllLabel: "Select all notifications",
    required: true,
    description: "Choose at least one notification.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <CheckboxGroup {...args} />
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByText("Select all notifications"));
    await expect(canvas.getByRole("checkbox", { name: "Security alerts" })).not.toBeChecked();
    await expect(canvas.getByRole("checkbox", { name: "Weekly digest" })).not.toBeChecked();
    await expect(canvas.getByRole("checkbox", { name: "Product updates" })).not.toBeChecked();
  },
};

export const HorizontalInvertedAllSelectedSelectAllWithError: Story = {
  args: {
    label: "Notifications",
    name: "notifications",
    options: [
      {
        label: "Security alerts",
        value: "security",
      },
      {
        label: "Weekly digest",
        value: "digest",
      },
      {
        label: "Product updates",
        value: "product",
      },
    ],
    orientation: "horizontal",
    inverted: true,
    defaultValue: ["security", "digest", "product"],
    selectAllLabel: "Select all notifications",
    error: "Review your notification preferences.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <CheckboxGroup {...args} />
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByText("Select all notifications"));
    await expect(canvas.getByRole("checkbox", { name: "Security alerts" })).not.toBeChecked();
    await expect(canvas.getByRole("checkbox", { name: "Weekly digest" })).not.toBeChecked();
    await expect(canvas.getByRole("checkbox", { name: "Product updates" })).not.toBeChecked();
  },
};

export const HorizontalInvertedAllSelectedUnavailableOptionWithHint: Story = {
  args: {
    label: "Notifications",
    name: "notifications",
    options: [
      {
        label: "Security alerts",
        value: "security",
      },
      {
        label: "Weekly digest",
        value: "digest",
      },
      {
        label: "Product updates",
        value: "product",
        disabled: true,
      },
    ],
    orientation: "horizontal",
    inverted: true,
    defaultValue: ["security", "digest", "product"],
    selectAllLabel: "Select available notifications",
    description: "Choose the notifications you want to receive.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <CheckboxGroup {...args} />
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("checkbox", { name: "Product updates" })).toBeDisabled();
    await userEvent.click(canvas.getByText("Select available notifications"));
    await expect(canvas.getByRole("checkbox", { name: "Security alerts" })).not.toBeChecked();
    await expect(canvas.getByRole("checkbox", { name: "Weekly digest" })).not.toBeChecked();
  },
};

export const HorizontalInvertedAllSelectedUnavailableOptionRequired: Story = {
  args: {
    label: "Notifications",
    name: "notifications",
    options: [
      {
        label: "Security alerts",
        value: "security",
      },
      {
        label: "Weekly digest",
        value: "digest",
      },
      {
        label: "Product updates",
        value: "product",
        disabled: true,
      },
    ],
    orientation: "horizontal",
    inverted: true,
    defaultValue: ["security", "digest", "product"],
    selectAllLabel: "Select available notifications",
    required: true,
    description: "Choose at least one notification.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <CheckboxGroup {...args} />
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("checkbox", { name: "Product updates" })).toBeDisabled();
    await userEvent.click(canvas.getByText("Select available notifications"));
    await expect(canvas.getByRole("checkbox", { name: "Security alerts" })).not.toBeChecked();
    await expect(canvas.getByRole("checkbox", { name: "Weekly digest" })).not.toBeChecked();
  },
};

export const HorizontalInvertedAllSelectedUnavailableOptionWithError: Story = {
  args: {
    label: "Notifications",
    name: "notifications",
    options: [
      {
        label: "Security alerts",
        value: "security",
      },
      {
        label: "Weekly digest",
        value: "digest",
      },
      {
        label: "Product updates",
        value: "product",
        disabled: true,
      },
    ],
    orientation: "horizontal",
    inverted: true,
    defaultValue: ["security", "digest", "product"],
    selectAllLabel: "Select available notifications",
    error: "Review your notification preferences.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <CheckboxGroup {...args} />
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("checkbox", { name: "Product updates" })).toBeDisabled();
    await userEvent.click(canvas.getByText("Select available notifications"));
    await expect(canvas.getByRole("checkbox", { name: "Security alerts" })).not.toBeChecked();
    await expect(canvas.getByRole("checkbox", { name: "Weekly digest" })).not.toBeChecked();
  },
};

export const HorizontalInvertedAllSelectedIndividualOptionsWithHint: Story = {
  args: {
    label: "Notifications",
    name: "notifications",
    options: [
      {
        label: "Security alerts",
        value: "security",
      },
      {
        label: "Weekly digest",
        value: "digest",
      },
      {
        label: "Product updates",
        value: "product",
      },
    ],
    orientation: "horizontal",
    inverted: true,
    defaultValue: ["security", "digest", "product"],
    description: "Choose the notifications you want to receive.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <CheckboxGroup {...args} />
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByText("Security alerts"));
    await expect(canvas.getByRole("checkbox", { name: "Security alerts" })).not.toBeChecked();
  },
};

export const HorizontalInvertedAllSelectedIndividualOptionsRequired: Story = {
  args: {
    label: "Notifications",
    name: "notifications",
    options: [
      {
        label: "Security alerts",
        value: "security",
      },
      {
        label: "Weekly digest",
        value: "digest",
      },
      {
        label: "Product updates",
        value: "product",
      },
    ],
    orientation: "horizontal",
    inverted: true,
    defaultValue: ["security", "digest", "product"],
    required: true,
    description: "Choose at least one notification.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <CheckboxGroup {...args} />
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByText("Security alerts"));
    await expect(canvas.getByRole("checkbox", { name: "Security alerts" })).not.toBeChecked();
  },
};

export const HorizontalInvertedAllSelectedIndividualOptionsWithError: Story = {
  args: {
    label: "Notifications",
    name: "notifications",
    options: [
      {
        label: "Security alerts",
        value: "security",
      },
      {
        label: "Weekly digest",
        value: "digest",
      },
      {
        label: "Product updates",
        value: "product",
      },
    ],
    orientation: "horizontal",
    inverted: true,
    defaultValue: ["security", "digest", "product"],
    error: "Review your notification preferences.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <CheckboxGroup {...args} />
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByText("Security alerts"));
    await expect(canvas.getByRole("checkbox", { name: "Security alerts" })).not.toBeChecked();
  },
};

export const VerticalLightEmptySelectAllWithHint: Story = {
  args: {
    label: "Notifications",
    name: "notifications",
    options: [
      {
        label: "Security alerts",
        value: "security",
      },
      {
        label: "Weekly digest",
        value: "digest",
      },
      {
        label: "Product updates",
        value: "product",
      },
    ],
    orientation: "vertical",
    inverted: false,
    defaultValue: [],
    selectAllLabel: "Select all notifications",
    description: "Choose the notifications you want to receive.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <CheckboxGroup {...args} />
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByText("Select all notifications"));
    await expect(canvas.getByRole("checkbox", { name: "Security alerts" })).toBeChecked();
    await expect(canvas.getByRole("checkbox", { name: "Weekly digest" })).toBeChecked();
    await expect(canvas.getByRole("checkbox", { name: "Product updates" })).toBeChecked();
  },
};

export const VerticalLightEmptySelectAllRequired: Story = {
  args: {
    label: "Notifications",
    name: "notifications",
    options: [
      {
        label: "Security alerts",
        value: "security",
      },
      {
        label: "Weekly digest",
        value: "digest",
      },
      {
        label: "Product updates",
        value: "product",
      },
    ],
    orientation: "vertical",
    inverted: false,
    defaultValue: [],
    selectAllLabel: "Select all notifications",
    required: true,
    description: "Choose at least one notification.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <CheckboxGroup {...args} />
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByText("Select all notifications"));
    await expect(canvas.getByRole("checkbox", { name: "Security alerts" })).toBeChecked();
    await expect(canvas.getByRole("checkbox", { name: "Weekly digest" })).toBeChecked();
    await expect(canvas.getByRole("checkbox", { name: "Product updates" })).toBeChecked();
  },
};

export const VerticalLightEmptySelectAllWithError: Story = {
  args: {
    label: "Notifications",
    name: "notifications",
    options: [
      {
        label: "Security alerts",
        value: "security",
      },
      {
        label: "Weekly digest",
        value: "digest",
      },
      {
        label: "Product updates",
        value: "product",
      },
    ],
    orientation: "vertical",
    inverted: false,
    defaultValue: [],
    selectAllLabel: "Select all notifications",
    error: "Review your notification preferences.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <CheckboxGroup {...args} />
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByText("Select all notifications"));
    await expect(canvas.getByRole("checkbox", { name: "Security alerts" })).toBeChecked();
    await expect(canvas.getByRole("checkbox", { name: "Weekly digest" })).toBeChecked();
    await expect(canvas.getByRole("checkbox", { name: "Product updates" })).toBeChecked();
  },
};

export const VerticalLightEmptyUnavailableOptionWithHint: Story = {
  args: {
    label: "Notifications",
    name: "notifications",
    options: [
      {
        label: "Security alerts",
        value: "security",
      },
      {
        label: "Weekly digest",
        value: "digest",
      },
      {
        label: "Product updates",
        value: "product",
        disabled: true,
      },
    ],
    orientation: "vertical",
    inverted: false,
    defaultValue: [],
    selectAllLabel: "Select available notifications",
    description: "Choose the notifications you want to receive.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <CheckboxGroup {...args} />
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("checkbox", { name: "Product updates" })).toBeDisabled();
    await userEvent.click(canvas.getByText("Select available notifications"));
    await expect(canvas.getByRole("checkbox", { name: "Security alerts" })).toBeChecked();
    await expect(canvas.getByRole("checkbox", { name: "Weekly digest" })).toBeChecked();
  },
};

export const VerticalLightEmptyUnavailableOptionRequired: Story = {
  args: {
    label: "Notifications",
    name: "notifications",
    options: [
      {
        label: "Security alerts",
        value: "security",
      },
      {
        label: "Weekly digest",
        value: "digest",
      },
      {
        label: "Product updates",
        value: "product",
        disabled: true,
      },
    ],
    orientation: "vertical",
    inverted: false,
    defaultValue: [],
    selectAllLabel: "Select available notifications",
    required: true,
    description: "Choose at least one notification.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <CheckboxGroup {...args} />
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("checkbox", { name: "Product updates" })).toBeDisabled();
    await userEvent.click(canvas.getByText("Select available notifications"));
    await expect(canvas.getByRole("checkbox", { name: "Security alerts" })).toBeChecked();
    await expect(canvas.getByRole("checkbox", { name: "Weekly digest" })).toBeChecked();
  },
};

export const VerticalLightEmptyUnavailableOptionWithError: Story = {
  args: {
    label: "Notifications",
    name: "notifications",
    options: [
      {
        label: "Security alerts",
        value: "security",
      },
      {
        label: "Weekly digest",
        value: "digest",
      },
      {
        label: "Product updates",
        value: "product",
        disabled: true,
      },
    ],
    orientation: "vertical",
    inverted: false,
    defaultValue: [],
    selectAllLabel: "Select available notifications",
    error: "Review your notification preferences.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <CheckboxGroup {...args} />
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("checkbox", { name: "Product updates" })).toBeDisabled();
    await userEvent.click(canvas.getByText("Select available notifications"));
    await expect(canvas.getByRole("checkbox", { name: "Security alerts" })).toBeChecked();
    await expect(canvas.getByRole("checkbox", { name: "Weekly digest" })).toBeChecked();
  },
};

export const VerticalLightEmptyIndividualOptionsWithHint: Story = {
  args: {
    label: "Notifications",
    name: "notifications",
    options: [
      {
        label: "Security alerts",
        value: "security",
      },
      {
        label: "Weekly digest",
        value: "digest",
      },
      {
        label: "Product updates",
        value: "product",
      },
    ],
    orientation: "vertical",
    inverted: false,
    defaultValue: [],
    description: "Choose the notifications you want to receive.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <CheckboxGroup {...args} />
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByText("Security alerts"));
    await expect(canvas.getByRole("checkbox", { name: "Security alerts" })).toBeChecked();
  },
};

export const VerticalLightEmptyIndividualOptionsRequired: Story = {
  args: {
    label: "Notifications",
    name: "notifications",
    options: [
      {
        label: "Security alerts",
        value: "security",
      },
      {
        label: "Weekly digest",
        value: "digest",
      },
      {
        label: "Product updates",
        value: "product",
      },
    ],
    orientation: "vertical",
    inverted: false,
    defaultValue: [],
    required: true,
    description: "Choose at least one notification.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <CheckboxGroup {...args} />
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByText("Security alerts"));
    await expect(canvas.getByRole("checkbox", { name: "Security alerts" })).toBeChecked();
  },
};

export const VerticalLightEmptyIndividualOptionsWithError: Story = {
  args: {
    label: "Notifications",
    name: "notifications",
    options: [
      {
        label: "Security alerts",
        value: "security",
      },
      {
        label: "Weekly digest",
        value: "digest",
      },
      {
        label: "Product updates",
        value: "product",
      },
    ],
    orientation: "vertical",
    inverted: false,
    defaultValue: [],
    error: "Review your notification preferences.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <CheckboxGroup {...args} />
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByText("Security alerts"));
    await expect(canvas.getByRole("checkbox", { name: "Security alerts" })).toBeChecked();
  },
};

export const VerticalLightSomeSelectedSelectAllWithHint: Story = {
  args: {
    label: "Notifications",
    name: "notifications",
    options: [
      {
        label: "Security alerts",
        value: "security",
      },
      {
        label: "Weekly digest",
        value: "digest",
      },
      {
        label: "Product updates",
        value: "product",
      },
    ],
    orientation: "vertical",
    inverted: false,
    defaultValue: ["security"],
    selectAllLabel: "Select all notifications",
    description: "Choose the notifications you want to receive.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <CheckboxGroup {...args} />
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByText("Select all notifications"));
    await expect(canvas.getByRole("checkbox", { name: "Security alerts" })).toBeChecked();
    await expect(canvas.getByRole("checkbox", { name: "Weekly digest" })).toBeChecked();
    await expect(canvas.getByRole("checkbox", { name: "Product updates" })).toBeChecked();
  },
};

export const VerticalLightSomeSelectedSelectAllRequired: Story = {
  args: {
    label: "Notifications",
    name: "notifications",
    options: [
      {
        label: "Security alerts",
        value: "security",
      },
      {
        label: "Weekly digest",
        value: "digest",
      },
      {
        label: "Product updates",
        value: "product",
      },
    ],
    orientation: "vertical",
    inverted: false,
    defaultValue: ["security"],
    selectAllLabel: "Select all notifications",
    required: true,
    description: "Choose at least one notification.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <CheckboxGroup {...args} />
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByText("Select all notifications"));
    await expect(canvas.getByRole("checkbox", { name: "Security alerts" })).toBeChecked();
    await expect(canvas.getByRole("checkbox", { name: "Weekly digest" })).toBeChecked();
    await expect(canvas.getByRole("checkbox", { name: "Product updates" })).toBeChecked();
  },
};

export const VerticalLightSomeSelectedSelectAllWithError: Story = {
  args: {
    label: "Notifications",
    name: "notifications",
    options: [
      {
        label: "Security alerts",
        value: "security",
      },
      {
        label: "Weekly digest",
        value: "digest",
      },
      {
        label: "Product updates",
        value: "product",
      },
    ],
    orientation: "vertical",
    inverted: false,
    defaultValue: ["security"],
    selectAllLabel: "Select all notifications",
    error: "Review your notification preferences.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <CheckboxGroup {...args} />
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByText("Select all notifications"));
    await expect(canvas.getByRole("checkbox", { name: "Security alerts" })).toBeChecked();
    await expect(canvas.getByRole("checkbox", { name: "Weekly digest" })).toBeChecked();
    await expect(canvas.getByRole("checkbox", { name: "Product updates" })).toBeChecked();
  },
};

export const VerticalLightSomeSelectedUnavailableOptionWithHint: Story = {
  args: {
    label: "Notifications",
    name: "notifications",
    options: [
      {
        label: "Security alerts",
        value: "security",
      },
      {
        label: "Weekly digest",
        value: "digest",
      },
      {
        label: "Product updates",
        value: "product",
        disabled: true,
      },
    ],
    orientation: "vertical",
    inverted: false,
    defaultValue: ["security"],
    selectAllLabel: "Select available notifications",
    description: "Choose the notifications you want to receive.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <CheckboxGroup {...args} />
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("checkbox", { name: "Product updates" })).toBeDisabled();
    await userEvent.click(canvas.getByText("Select available notifications"));
    await expect(canvas.getByRole("checkbox", { name: "Security alerts" })).toBeChecked();
    await expect(canvas.getByRole("checkbox", { name: "Weekly digest" })).toBeChecked();
  },
};

export const VerticalLightSomeSelectedUnavailableOptionRequired: Story = {
  args: {
    label: "Notifications",
    name: "notifications",
    options: [
      {
        label: "Security alerts",
        value: "security",
      },
      {
        label: "Weekly digest",
        value: "digest",
      },
      {
        label: "Product updates",
        value: "product",
        disabled: true,
      },
    ],
    orientation: "vertical",
    inverted: false,
    defaultValue: ["security"],
    selectAllLabel: "Select available notifications",
    required: true,
    description: "Choose at least one notification.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <CheckboxGroup {...args} />
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("checkbox", { name: "Product updates" })).toBeDisabled();
    await userEvent.click(canvas.getByText("Select available notifications"));
    await expect(canvas.getByRole("checkbox", { name: "Security alerts" })).toBeChecked();
    await expect(canvas.getByRole("checkbox", { name: "Weekly digest" })).toBeChecked();
  },
};

export const VerticalLightSomeSelectedUnavailableOptionWithError: Story = {
  args: {
    label: "Notifications",
    name: "notifications",
    options: [
      {
        label: "Security alerts",
        value: "security",
      },
      {
        label: "Weekly digest",
        value: "digest",
      },
      {
        label: "Product updates",
        value: "product",
        disabled: true,
      },
    ],
    orientation: "vertical",
    inverted: false,
    defaultValue: ["security"],
    selectAllLabel: "Select available notifications",
    error: "Review your notification preferences.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <CheckboxGroup {...args} />
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("checkbox", { name: "Product updates" })).toBeDisabled();
    await userEvent.click(canvas.getByText("Select available notifications"));
    await expect(canvas.getByRole("checkbox", { name: "Security alerts" })).toBeChecked();
    await expect(canvas.getByRole("checkbox", { name: "Weekly digest" })).toBeChecked();
  },
};

export const VerticalLightSomeSelectedIndividualOptionsWithHint: Story = {
  args: {
    label: "Notifications",
    name: "notifications",
    options: [
      {
        label: "Security alerts",
        value: "security",
      },
      {
        label: "Weekly digest",
        value: "digest",
      },
      {
        label: "Product updates",
        value: "product",
      },
    ],
    orientation: "vertical",
    inverted: false,
    defaultValue: ["security"],
    description: "Choose the notifications you want to receive.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <CheckboxGroup {...args} />
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByText("Security alerts"));
    await expect(canvas.getByRole("checkbox", { name: "Security alerts" })).not.toBeChecked();
  },
};

export const VerticalLightSomeSelectedIndividualOptionsRequired: Story = {
  args: {
    label: "Notifications",
    name: "notifications",
    options: [
      {
        label: "Security alerts",
        value: "security",
      },
      {
        label: "Weekly digest",
        value: "digest",
      },
      {
        label: "Product updates",
        value: "product",
      },
    ],
    orientation: "vertical",
    inverted: false,
    defaultValue: ["security"],
    required: true,
    description: "Choose at least one notification.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <CheckboxGroup {...args} />
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByText("Security alerts"));
    await expect(canvas.getByRole("checkbox", { name: "Security alerts" })).not.toBeChecked();
  },
};

export const VerticalLightSomeSelectedIndividualOptionsWithError: Story = {
  args: {
    label: "Notifications",
    name: "notifications",
    options: [
      {
        label: "Security alerts",
        value: "security",
      },
      {
        label: "Weekly digest",
        value: "digest",
      },
      {
        label: "Product updates",
        value: "product",
      },
    ],
    orientation: "vertical",
    inverted: false,
    defaultValue: ["security"],
    error: "Review your notification preferences.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <CheckboxGroup {...args} />
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByText("Security alerts"));
    await expect(canvas.getByRole("checkbox", { name: "Security alerts" })).not.toBeChecked();
  },
};

export const VerticalLightAllSelectedSelectAllWithHint: Story = {
  args: {
    label: "Notifications",
    name: "notifications",
    options: [
      {
        label: "Security alerts",
        value: "security",
      },
      {
        label: "Weekly digest",
        value: "digest",
      },
      {
        label: "Product updates",
        value: "product",
      },
    ],
    orientation: "vertical",
    inverted: false,
    defaultValue: ["security", "digest", "product"],
    selectAllLabel: "Select all notifications",
    description: "Choose the notifications you want to receive.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <CheckboxGroup {...args} />
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByText("Select all notifications"));
    await expect(canvas.getByRole("checkbox", { name: "Security alerts" })).not.toBeChecked();
    await expect(canvas.getByRole("checkbox", { name: "Weekly digest" })).not.toBeChecked();
    await expect(canvas.getByRole("checkbox", { name: "Product updates" })).not.toBeChecked();
  },
};

export const VerticalLightAllSelectedSelectAllRequired: Story = {
  args: {
    label: "Notifications",
    name: "notifications",
    options: [
      {
        label: "Security alerts",
        value: "security",
      },
      {
        label: "Weekly digest",
        value: "digest",
      },
      {
        label: "Product updates",
        value: "product",
      },
    ],
    orientation: "vertical",
    inverted: false,
    defaultValue: ["security", "digest", "product"],
    selectAllLabel: "Select all notifications",
    required: true,
    description: "Choose at least one notification.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <CheckboxGroup {...args} />
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByText("Select all notifications"));
    await expect(canvas.getByRole("checkbox", { name: "Security alerts" })).not.toBeChecked();
    await expect(canvas.getByRole("checkbox", { name: "Weekly digest" })).not.toBeChecked();
    await expect(canvas.getByRole("checkbox", { name: "Product updates" })).not.toBeChecked();
  },
};

export const VerticalLightAllSelectedSelectAllWithError: Story = {
  args: {
    label: "Notifications",
    name: "notifications",
    options: [
      {
        label: "Security alerts",
        value: "security",
      },
      {
        label: "Weekly digest",
        value: "digest",
      },
      {
        label: "Product updates",
        value: "product",
      },
    ],
    orientation: "vertical",
    inverted: false,
    defaultValue: ["security", "digest", "product"],
    selectAllLabel: "Select all notifications",
    error: "Review your notification preferences.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <CheckboxGroup {...args} />
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByText("Select all notifications"));
    await expect(canvas.getByRole("checkbox", { name: "Security alerts" })).not.toBeChecked();
    await expect(canvas.getByRole("checkbox", { name: "Weekly digest" })).not.toBeChecked();
    await expect(canvas.getByRole("checkbox", { name: "Product updates" })).not.toBeChecked();
  },
};

export const VerticalLightAllSelectedUnavailableOptionWithHint: Story = {
  args: {
    label: "Notifications",
    name: "notifications",
    options: [
      {
        label: "Security alerts",
        value: "security",
      },
      {
        label: "Weekly digest",
        value: "digest",
      },
      {
        label: "Product updates",
        value: "product",
        disabled: true,
      },
    ],
    orientation: "vertical",
    inverted: false,
    defaultValue: ["security", "digest", "product"],
    selectAllLabel: "Select available notifications",
    description: "Choose the notifications you want to receive.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <CheckboxGroup {...args} />
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("checkbox", { name: "Product updates" })).toBeDisabled();
    await userEvent.click(canvas.getByText("Select available notifications"));
    await expect(canvas.getByRole("checkbox", { name: "Security alerts" })).not.toBeChecked();
    await expect(canvas.getByRole("checkbox", { name: "Weekly digest" })).not.toBeChecked();
  },
};

export const VerticalLightAllSelectedUnavailableOptionRequired: Story = {
  args: {
    label: "Notifications",
    name: "notifications",
    options: [
      {
        label: "Security alerts",
        value: "security",
      },
      {
        label: "Weekly digest",
        value: "digest",
      },
      {
        label: "Product updates",
        value: "product",
        disabled: true,
      },
    ],
    orientation: "vertical",
    inverted: false,
    defaultValue: ["security", "digest", "product"],
    selectAllLabel: "Select available notifications",
    required: true,
    description: "Choose at least one notification.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <CheckboxGroup {...args} />
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("checkbox", { name: "Product updates" })).toBeDisabled();
    await userEvent.click(canvas.getByText("Select available notifications"));
    await expect(canvas.getByRole("checkbox", { name: "Security alerts" })).not.toBeChecked();
    await expect(canvas.getByRole("checkbox", { name: "Weekly digest" })).not.toBeChecked();
  },
};

export const VerticalLightAllSelectedUnavailableOptionWithError: Story = {
  args: {
    label: "Notifications",
    name: "notifications",
    options: [
      {
        label: "Security alerts",
        value: "security",
      },
      {
        label: "Weekly digest",
        value: "digest",
      },
      {
        label: "Product updates",
        value: "product",
        disabled: true,
      },
    ],
    orientation: "vertical",
    inverted: false,
    defaultValue: ["security", "digest", "product"],
    selectAllLabel: "Select available notifications",
    error: "Review your notification preferences.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <CheckboxGroup {...args} />
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("checkbox", { name: "Product updates" })).toBeDisabled();
    await userEvent.click(canvas.getByText("Select available notifications"));
    await expect(canvas.getByRole("checkbox", { name: "Security alerts" })).not.toBeChecked();
    await expect(canvas.getByRole("checkbox", { name: "Weekly digest" })).not.toBeChecked();
  },
};

export const VerticalLightAllSelectedIndividualOptionsWithHint: Story = {
  args: {
    label: "Notifications",
    name: "notifications",
    options: [
      {
        label: "Security alerts",
        value: "security",
      },
      {
        label: "Weekly digest",
        value: "digest",
      },
      {
        label: "Product updates",
        value: "product",
      },
    ],
    orientation: "vertical",
    inverted: false,
    defaultValue: ["security", "digest", "product"],
    description: "Choose the notifications you want to receive.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <CheckboxGroup {...args} />
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByText("Security alerts"));
    await expect(canvas.getByRole("checkbox", { name: "Security alerts" })).not.toBeChecked();
  },
};

export const VerticalLightAllSelectedIndividualOptionsRequired: Story = {
  args: {
    label: "Notifications",
    name: "notifications",
    options: [
      {
        label: "Security alerts",
        value: "security",
      },
      {
        label: "Weekly digest",
        value: "digest",
      },
      {
        label: "Product updates",
        value: "product",
      },
    ],
    orientation: "vertical",
    inverted: false,
    defaultValue: ["security", "digest", "product"],
    required: true,
    description: "Choose at least one notification.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <CheckboxGroup {...args} />
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByText("Security alerts"));
    await expect(canvas.getByRole("checkbox", { name: "Security alerts" })).not.toBeChecked();
  },
};

export const VerticalLightAllSelectedIndividualOptionsWithError: Story = {
  args: {
    label: "Notifications",
    name: "notifications",
    options: [
      {
        label: "Security alerts",
        value: "security",
      },
      {
        label: "Weekly digest",
        value: "digest",
      },
      {
        label: "Product updates",
        value: "product",
      },
    ],
    orientation: "vertical",
    inverted: false,
    defaultValue: ["security", "digest", "product"],
    error: "Review your notification preferences.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <CheckboxGroup {...args} />
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByText("Security alerts"));
    await expect(canvas.getByRole("checkbox", { name: "Security alerts" })).not.toBeChecked();
  },
};

export const VerticalInvertedEmptySelectAllWithHint: Story = {
  args: {
    label: "Notifications",
    name: "notifications",
    options: [
      {
        label: "Security alerts",
        value: "security",
      },
      {
        label: "Weekly digest",
        value: "digest",
      },
      {
        label: "Product updates",
        value: "product",
      },
    ],
    orientation: "vertical",
    inverted: true,
    defaultValue: [],
    selectAllLabel: "Select all notifications",
    description: "Choose the notifications you want to receive.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <CheckboxGroup {...args} />
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByText("Select all notifications"));
    await expect(canvas.getByRole("checkbox", { name: "Security alerts" })).toBeChecked();
    await expect(canvas.getByRole("checkbox", { name: "Weekly digest" })).toBeChecked();
    await expect(canvas.getByRole("checkbox", { name: "Product updates" })).toBeChecked();
  },
};

export const VerticalInvertedEmptySelectAllRequired: Story = {
  args: {
    label: "Notifications",
    name: "notifications",
    options: [
      {
        label: "Security alerts",
        value: "security",
      },
      {
        label: "Weekly digest",
        value: "digest",
      },
      {
        label: "Product updates",
        value: "product",
      },
    ],
    orientation: "vertical",
    inverted: true,
    defaultValue: [],
    selectAllLabel: "Select all notifications",
    required: true,
    description: "Choose at least one notification.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <CheckboxGroup {...args} />
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByText("Select all notifications"));
    await expect(canvas.getByRole("checkbox", { name: "Security alerts" })).toBeChecked();
    await expect(canvas.getByRole("checkbox", { name: "Weekly digest" })).toBeChecked();
    await expect(canvas.getByRole("checkbox", { name: "Product updates" })).toBeChecked();
  },
};

export const VerticalInvertedEmptySelectAllWithError: Story = {
  args: {
    label: "Notifications",
    name: "notifications",
    options: [
      {
        label: "Security alerts",
        value: "security",
      },
      {
        label: "Weekly digest",
        value: "digest",
      },
      {
        label: "Product updates",
        value: "product",
      },
    ],
    orientation: "vertical",
    inverted: true,
    defaultValue: [],
    selectAllLabel: "Select all notifications",
    error: "Review your notification preferences.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <CheckboxGroup {...args} />
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByText("Select all notifications"));
    await expect(canvas.getByRole("checkbox", { name: "Security alerts" })).toBeChecked();
    await expect(canvas.getByRole("checkbox", { name: "Weekly digest" })).toBeChecked();
    await expect(canvas.getByRole("checkbox", { name: "Product updates" })).toBeChecked();
  },
};

export const VerticalInvertedEmptyUnavailableOptionWithHint: Story = {
  args: {
    label: "Notifications",
    name: "notifications",
    options: [
      {
        label: "Security alerts",
        value: "security",
      },
      {
        label: "Weekly digest",
        value: "digest",
      },
      {
        label: "Product updates",
        value: "product",
        disabled: true,
      },
    ],
    orientation: "vertical",
    inverted: true,
    defaultValue: [],
    selectAllLabel: "Select available notifications",
    description: "Choose the notifications you want to receive.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <CheckboxGroup {...args} />
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("checkbox", { name: "Product updates" })).toBeDisabled();
    await userEvent.click(canvas.getByText("Select available notifications"));
    await expect(canvas.getByRole("checkbox", { name: "Security alerts" })).toBeChecked();
    await expect(canvas.getByRole("checkbox", { name: "Weekly digest" })).toBeChecked();
  },
};

export const VerticalInvertedEmptyUnavailableOptionRequired: Story = {
  args: {
    label: "Notifications",
    name: "notifications",
    options: [
      {
        label: "Security alerts",
        value: "security",
      },
      {
        label: "Weekly digest",
        value: "digest",
      },
      {
        label: "Product updates",
        value: "product",
        disabled: true,
      },
    ],
    orientation: "vertical",
    inverted: true,
    defaultValue: [],
    selectAllLabel: "Select available notifications",
    required: true,
    description: "Choose at least one notification.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <CheckboxGroup {...args} />
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("checkbox", { name: "Product updates" })).toBeDisabled();
    await userEvent.click(canvas.getByText("Select available notifications"));
    await expect(canvas.getByRole("checkbox", { name: "Security alerts" })).toBeChecked();
    await expect(canvas.getByRole("checkbox", { name: "Weekly digest" })).toBeChecked();
  },
};

export const VerticalInvertedEmptyUnavailableOptionWithError: Story = {
  args: {
    label: "Notifications",
    name: "notifications",
    options: [
      {
        label: "Security alerts",
        value: "security",
      },
      {
        label: "Weekly digest",
        value: "digest",
      },
      {
        label: "Product updates",
        value: "product",
        disabled: true,
      },
    ],
    orientation: "vertical",
    inverted: true,
    defaultValue: [],
    selectAllLabel: "Select available notifications",
    error: "Review your notification preferences.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <CheckboxGroup {...args} />
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("checkbox", { name: "Product updates" })).toBeDisabled();
    await userEvent.click(canvas.getByText("Select available notifications"));
    await expect(canvas.getByRole("checkbox", { name: "Security alerts" })).toBeChecked();
    await expect(canvas.getByRole("checkbox", { name: "Weekly digest" })).toBeChecked();
  },
};

export const VerticalInvertedEmptyIndividualOptionsWithHint: Story = {
  args: {
    label: "Notifications",
    name: "notifications",
    options: [
      {
        label: "Security alerts",
        value: "security",
      },
      {
        label: "Weekly digest",
        value: "digest",
      },
      {
        label: "Product updates",
        value: "product",
      },
    ],
    orientation: "vertical",
    inverted: true,
    defaultValue: [],
    description: "Choose the notifications you want to receive.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <CheckboxGroup {...args} />
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByText("Security alerts"));
    await expect(canvas.getByRole("checkbox", { name: "Security alerts" })).toBeChecked();
  },
};

export const VerticalInvertedEmptyIndividualOptionsRequired: Story = {
  args: {
    label: "Notifications",
    name: "notifications",
    options: [
      {
        label: "Security alerts",
        value: "security",
      },
      {
        label: "Weekly digest",
        value: "digest",
      },
      {
        label: "Product updates",
        value: "product",
      },
    ],
    orientation: "vertical",
    inverted: true,
    defaultValue: [],
    required: true,
    description: "Choose at least one notification.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <CheckboxGroup {...args} />
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByText("Security alerts"));
    await expect(canvas.getByRole("checkbox", { name: "Security alerts" })).toBeChecked();
  },
};

export const VerticalInvertedEmptyIndividualOptionsWithError: Story = {
  args: {
    label: "Notifications",
    name: "notifications",
    options: [
      {
        label: "Security alerts",
        value: "security",
      },
      {
        label: "Weekly digest",
        value: "digest",
      },
      {
        label: "Product updates",
        value: "product",
      },
    ],
    orientation: "vertical",
    inverted: true,
    defaultValue: [],
    error: "Review your notification preferences.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <CheckboxGroup {...args} />
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByText("Security alerts"));
    await expect(canvas.getByRole("checkbox", { name: "Security alerts" })).toBeChecked();
  },
};

export const VerticalInvertedSomeSelectedSelectAllWithHint: Story = {
  args: {
    label: "Notifications",
    name: "notifications",
    options: [
      {
        label: "Security alerts",
        value: "security",
      },
      {
        label: "Weekly digest",
        value: "digest",
      },
      {
        label: "Product updates",
        value: "product",
      },
    ],
    orientation: "vertical",
    inverted: true,
    defaultValue: ["security"],
    selectAllLabel: "Select all notifications",
    description: "Choose the notifications you want to receive.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <CheckboxGroup {...args} />
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByText("Select all notifications"));
    await expect(canvas.getByRole("checkbox", { name: "Security alerts" })).toBeChecked();
    await expect(canvas.getByRole("checkbox", { name: "Weekly digest" })).toBeChecked();
    await expect(canvas.getByRole("checkbox", { name: "Product updates" })).toBeChecked();
  },
};

export const VerticalInvertedSomeSelectedSelectAllRequired: Story = {
  args: {
    label: "Notifications",
    name: "notifications",
    options: [
      {
        label: "Security alerts",
        value: "security",
      },
      {
        label: "Weekly digest",
        value: "digest",
      },
      {
        label: "Product updates",
        value: "product",
      },
    ],
    orientation: "vertical",
    inverted: true,
    defaultValue: ["security"],
    selectAllLabel: "Select all notifications",
    required: true,
    description: "Choose at least one notification.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <CheckboxGroup {...args} />
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByText("Select all notifications"));
    await expect(canvas.getByRole("checkbox", { name: "Security alerts" })).toBeChecked();
    await expect(canvas.getByRole("checkbox", { name: "Weekly digest" })).toBeChecked();
    await expect(canvas.getByRole("checkbox", { name: "Product updates" })).toBeChecked();
  },
};

export const VerticalInvertedSomeSelectedSelectAllWithError: Story = {
  args: {
    label: "Notifications",
    name: "notifications",
    options: [
      {
        label: "Security alerts",
        value: "security",
      },
      {
        label: "Weekly digest",
        value: "digest",
      },
      {
        label: "Product updates",
        value: "product",
      },
    ],
    orientation: "vertical",
    inverted: true,
    defaultValue: ["security"],
    selectAllLabel: "Select all notifications",
    error: "Review your notification preferences.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <CheckboxGroup {...args} />
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByText("Select all notifications"));
    await expect(canvas.getByRole("checkbox", { name: "Security alerts" })).toBeChecked();
    await expect(canvas.getByRole("checkbox", { name: "Weekly digest" })).toBeChecked();
    await expect(canvas.getByRole("checkbox", { name: "Product updates" })).toBeChecked();
  },
};

export const VerticalInvertedSomeSelectedUnavailableOptionWithHint: Story = {
  args: {
    label: "Notifications",
    name: "notifications",
    options: [
      {
        label: "Security alerts",
        value: "security",
      },
      {
        label: "Weekly digest",
        value: "digest",
      },
      {
        label: "Product updates",
        value: "product",
        disabled: true,
      },
    ],
    orientation: "vertical",
    inverted: true,
    defaultValue: ["security"],
    selectAllLabel: "Select available notifications",
    description: "Choose the notifications you want to receive.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <CheckboxGroup {...args} />
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("checkbox", { name: "Product updates" })).toBeDisabled();
    await userEvent.click(canvas.getByText("Select available notifications"));
    await expect(canvas.getByRole("checkbox", { name: "Security alerts" })).toBeChecked();
    await expect(canvas.getByRole("checkbox", { name: "Weekly digest" })).toBeChecked();
  },
};

export const VerticalInvertedSomeSelectedUnavailableOptionRequired: Story = {
  args: {
    label: "Notifications",
    name: "notifications",
    options: [
      {
        label: "Security alerts",
        value: "security",
      },
      {
        label: "Weekly digest",
        value: "digest",
      },
      {
        label: "Product updates",
        value: "product",
        disabled: true,
      },
    ],
    orientation: "vertical",
    inverted: true,
    defaultValue: ["security"],
    selectAllLabel: "Select available notifications",
    required: true,
    description: "Choose at least one notification.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <CheckboxGroup {...args} />
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("checkbox", { name: "Product updates" })).toBeDisabled();
    await userEvent.click(canvas.getByText("Select available notifications"));
    await expect(canvas.getByRole("checkbox", { name: "Security alerts" })).toBeChecked();
    await expect(canvas.getByRole("checkbox", { name: "Weekly digest" })).toBeChecked();
  },
};

export const VerticalInvertedSomeSelectedUnavailableOptionWithError: Story = {
  args: {
    label: "Notifications",
    name: "notifications",
    options: [
      {
        label: "Security alerts",
        value: "security",
      },
      {
        label: "Weekly digest",
        value: "digest",
      },
      {
        label: "Product updates",
        value: "product",
        disabled: true,
      },
    ],
    orientation: "vertical",
    inverted: true,
    defaultValue: ["security"],
    selectAllLabel: "Select available notifications",
    error: "Review your notification preferences.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <CheckboxGroup {...args} />
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("checkbox", { name: "Product updates" })).toBeDisabled();
    await userEvent.click(canvas.getByText("Select available notifications"));
    await expect(canvas.getByRole("checkbox", { name: "Security alerts" })).toBeChecked();
    await expect(canvas.getByRole("checkbox", { name: "Weekly digest" })).toBeChecked();
  },
};

export const VerticalInvertedSomeSelectedIndividualOptionsWithHint: Story = {
  args: {
    label: "Notifications",
    name: "notifications",
    options: [
      {
        label: "Security alerts",
        value: "security",
      },
      {
        label: "Weekly digest",
        value: "digest",
      },
      {
        label: "Product updates",
        value: "product",
      },
    ],
    orientation: "vertical",
    inverted: true,
    defaultValue: ["security"],
    description: "Choose the notifications you want to receive.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <CheckboxGroup {...args} />
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByText("Security alerts"));
    await expect(canvas.getByRole("checkbox", { name: "Security alerts" })).not.toBeChecked();
  },
};

export const VerticalInvertedSomeSelectedIndividualOptionsRequired: Story = {
  args: {
    label: "Notifications",
    name: "notifications",
    options: [
      {
        label: "Security alerts",
        value: "security",
      },
      {
        label: "Weekly digest",
        value: "digest",
      },
      {
        label: "Product updates",
        value: "product",
      },
    ],
    orientation: "vertical",
    inverted: true,
    defaultValue: ["security"],
    required: true,
    description: "Choose at least one notification.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <CheckboxGroup {...args} />
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByText("Security alerts"));
    await expect(canvas.getByRole("checkbox", { name: "Security alerts" })).not.toBeChecked();
  },
};

export const VerticalInvertedSomeSelectedIndividualOptionsWithError: Story = {
  args: {
    label: "Notifications",
    name: "notifications",
    options: [
      {
        label: "Security alerts",
        value: "security",
      },
      {
        label: "Weekly digest",
        value: "digest",
      },
      {
        label: "Product updates",
        value: "product",
      },
    ],
    orientation: "vertical",
    inverted: true,
    defaultValue: ["security"],
    error: "Review your notification preferences.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <CheckboxGroup {...args} />
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByText("Security alerts"));
    await expect(canvas.getByRole("checkbox", { name: "Security alerts" })).not.toBeChecked();
  },
};

export const VerticalInvertedAllSelectedSelectAllWithHint: Story = {
  args: {
    label: "Notifications",
    name: "notifications",
    options: [
      {
        label: "Security alerts",
        value: "security",
      },
      {
        label: "Weekly digest",
        value: "digest",
      },
      {
        label: "Product updates",
        value: "product",
      },
    ],
    orientation: "vertical",
    inverted: true,
    defaultValue: ["security", "digest", "product"],
    selectAllLabel: "Select all notifications",
    description: "Choose the notifications you want to receive.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <CheckboxGroup {...args} />
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByText("Select all notifications"));
    await expect(canvas.getByRole("checkbox", { name: "Security alerts" })).not.toBeChecked();
    await expect(canvas.getByRole("checkbox", { name: "Weekly digest" })).not.toBeChecked();
    await expect(canvas.getByRole("checkbox", { name: "Product updates" })).not.toBeChecked();
  },
};

export const VerticalInvertedAllSelectedSelectAllRequired: Story = {
  args: {
    label: "Notifications",
    name: "notifications",
    options: [
      {
        label: "Security alerts",
        value: "security",
      },
      {
        label: "Weekly digest",
        value: "digest",
      },
      {
        label: "Product updates",
        value: "product",
      },
    ],
    orientation: "vertical",
    inverted: true,
    defaultValue: ["security", "digest", "product"],
    selectAllLabel: "Select all notifications",
    required: true,
    description: "Choose at least one notification.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <CheckboxGroup {...args} />
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByText("Select all notifications"));
    await expect(canvas.getByRole("checkbox", { name: "Security alerts" })).not.toBeChecked();
    await expect(canvas.getByRole("checkbox", { name: "Weekly digest" })).not.toBeChecked();
    await expect(canvas.getByRole("checkbox", { name: "Product updates" })).not.toBeChecked();
  },
};

export const VerticalInvertedAllSelectedSelectAllWithError: Story = {
  args: {
    label: "Notifications",
    name: "notifications",
    options: [
      {
        label: "Security alerts",
        value: "security",
      },
      {
        label: "Weekly digest",
        value: "digest",
      },
      {
        label: "Product updates",
        value: "product",
      },
    ],
    orientation: "vertical",
    inverted: true,
    defaultValue: ["security", "digest", "product"],
    selectAllLabel: "Select all notifications",
    error: "Review your notification preferences.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <CheckboxGroup {...args} />
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByText("Select all notifications"));
    await expect(canvas.getByRole("checkbox", { name: "Security alerts" })).not.toBeChecked();
    await expect(canvas.getByRole("checkbox", { name: "Weekly digest" })).not.toBeChecked();
    await expect(canvas.getByRole("checkbox", { name: "Product updates" })).not.toBeChecked();
  },
};

export const VerticalInvertedAllSelectedUnavailableOptionWithHint: Story = {
  args: {
    label: "Notifications",
    name: "notifications",
    options: [
      {
        label: "Security alerts",
        value: "security",
      },
      {
        label: "Weekly digest",
        value: "digest",
      },
      {
        label: "Product updates",
        value: "product",
        disabled: true,
      },
    ],
    orientation: "vertical",
    inverted: true,
    defaultValue: ["security", "digest", "product"],
    selectAllLabel: "Select available notifications",
    description: "Choose the notifications you want to receive.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <CheckboxGroup {...args} />
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("checkbox", { name: "Product updates" })).toBeDisabled();
    await userEvent.click(canvas.getByText("Select available notifications"));
    await expect(canvas.getByRole("checkbox", { name: "Security alerts" })).not.toBeChecked();
    await expect(canvas.getByRole("checkbox", { name: "Weekly digest" })).not.toBeChecked();
  },
};

export const VerticalInvertedAllSelectedUnavailableOptionRequired: Story = {
  args: {
    label: "Notifications",
    name: "notifications",
    options: [
      {
        label: "Security alerts",
        value: "security",
      },
      {
        label: "Weekly digest",
        value: "digest",
      },
      {
        label: "Product updates",
        value: "product",
        disabled: true,
      },
    ],
    orientation: "vertical",
    inverted: true,
    defaultValue: ["security", "digest", "product"],
    selectAllLabel: "Select available notifications",
    required: true,
    description: "Choose at least one notification.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <CheckboxGroup {...args} />
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("checkbox", { name: "Product updates" })).toBeDisabled();
    await userEvent.click(canvas.getByText("Select available notifications"));
    await expect(canvas.getByRole("checkbox", { name: "Security alerts" })).not.toBeChecked();
    await expect(canvas.getByRole("checkbox", { name: "Weekly digest" })).not.toBeChecked();
  },
};

export const VerticalInvertedAllSelectedUnavailableOptionWithError: Story = {
  args: {
    label: "Notifications",
    name: "notifications",
    options: [
      {
        label: "Security alerts",
        value: "security",
      },
      {
        label: "Weekly digest",
        value: "digest",
      },
      {
        label: "Product updates",
        value: "product",
        disabled: true,
      },
    ],
    orientation: "vertical",
    inverted: true,
    defaultValue: ["security", "digest", "product"],
    selectAllLabel: "Select available notifications",
    error: "Review your notification preferences.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <CheckboxGroup {...args} />
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("checkbox", { name: "Product updates" })).toBeDisabled();
    await userEvent.click(canvas.getByText("Select available notifications"));
    await expect(canvas.getByRole("checkbox", { name: "Security alerts" })).not.toBeChecked();
    await expect(canvas.getByRole("checkbox", { name: "Weekly digest" })).not.toBeChecked();
  },
};

export const VerticalInvertedAllSelectedIndividualOptionsWithHint: Story = {
  args: {
    label: "Notifications",
    name: "notifications",
    options: [
      {
        label: "Security alerts",
        value: "security",
      },
      {
        label: "Weekly digest",
        value: "digest",
      },
      {
        label: "Product updates",
        value: "product",
      },
    ],
    orientation: "vertical",
    inverted: true,
    defaultValue: ["security", "digest", "product"],
    description: "Choose the notifications you want to receive.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <CheckboxGroup {...args} />
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByText("Security alerts"));
    await expect(canvas.getByRole("checkbox", { name: "Security alerts" })).not.toBeChecked();
  },
};

export const VerticalInvertedAllSelectedIndividualOptionsRequired: Story = {
  args: {
    label: "Notifications",
    name: "notifications",
    options: [
      {
        label: "Security alerts",
        value: "security",
      },
      {
        label: "Weekly digest",
        value: "digest",
      },
      {
        label: "Product updates",
        value: "product",
      },
    ],
    orientation: "vertical",
    inverted: true,
    defaultValue: ["security", "digest", "product"],
    required: true,
    description: "Choose at least one notification.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <CheckboxGroup {...args} />
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByText("Security alerts"));
    await expect(canvas.getByRole("checkbox", { name: "Security alerts" })).not.toBeChecked();
  },
};

export const VerticalInvertedAllSelectedIndividualOptionsWithError: Story = {
  args: {
    label: "Notifications",
    name: "notifications",
    options: [
      {
        label: "Security alerts",
        value: "security",
      },
      {
        label: "Weekly digest",
        value: "digest",
      },
      {
        label: "Product updates",
        value: "product",
      },
    ],
    orientation: "vertical",
    inverted: true,
    defaultValue: ["security", "digest", "product"],
    error: "Review your notification preferences.",
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <CheckboxGroup {...args} />
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByText("Security alerts"));
    await expect(canvas.getByRole("checkbox", { name: "Security alerts" })).not.toBeChecked();
  },
};
