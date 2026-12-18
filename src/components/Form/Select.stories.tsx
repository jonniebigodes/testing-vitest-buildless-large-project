import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from "storybook/test";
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

// Prop permutations
export const SmallLightFlatEmptyRequiredWithHint: Story = {
  args: {
    label: "Office location",
    name: "office",
    options: [
      {
        label: "Lisbon",
        value: "lisbon",
      },
      {
        label: "Porto",
        value: "porto",
      },
      {
        label: "Coimbra",
        value: "coimbra",
      },
    ],
    placeholder: "Choose an office",
    size: "small",
    inverted: false,
    required: true,
    description: "Select an office for in-person appointments.",
  },
  render: (args) => <SelectExample {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const select = canvas.getByRole("combobox", { name: String(args.label) });
    await expect(select).toBeRequired();
    const option = canvas.getByRole("option", { name: "Lisbon" });
    await userEvent.selectOptions(select, option);
    await expect(select).toHaveValue("lisbon");
  },
};

export const SmallLightFlatEmptyRequiredWithError: Story = {
  args: {
    label: "Office location",
    name: "office",
    options: [
      {
        label: "Lisbon",
        value: "lisbon",
      },
      {
        label: "Porto",
        value: "porto",
      },
      {
        label: "Coimbra",
        value: "coimbra",
      },
    ],
    placeholder: "Choose an office",
    size: "small",
    inverted: false,
    required: true,
    error: "Select an office for in-person appointments.",
  },
  render: (args) => <SelectExample {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const select = canvas.getByRole("combobox", { name: String(args.label) });
    await expect(select).toBeRequired();
    const option = canvas.getByRole("option", { name: "Lisbon" });
    await userEvent.selectOptions(select, option);
    await expect(select).toHaveValue("lisbon");
  },
};

export const SmallLightFlatPresetWithHint: Story = {
  args: {
    label: "Office location",
    name: "office",
    options: [
      {
        label: "Lisbon",
        value: "lisbon",
      },
      {
        label: "Porto",
        value: "porto",
      },
      {
        label: "Coimbra",
        value: "coimbra",
      },
    ],
    placeholder: "Choose an office",
    size: "small",
    inverted: false,
    defaultValue: "porto",
    description: "Select an office for in-person appointments.",
  },
  render: (args) => <SelectExample {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const select = canvas.getByRole("combobox", { name: String(args.label) });
    const option = canvas.getByRole("option", { name: "Lisbon" });
    await userEvent.selectOptions(select, option);
    await expect(select).toHaveValue("lisbon");
  },
};

export const SmallLightFlatPresetWithError: Story = {
  args: {
    label: "Office location",
    name: "office",
    options: [
      {
        label: "Lisbon",
        value: "lisbon",
      },
      {
        label: "Porto",
        value: "porto",
      },
      {
        label: "Coimbra",
        value: "coimbra",
      },
    ],
    placeholder: "Choose an office",
    size: "small",
    inverted: false,
    defaultValue: "porto",
    error: "Select an office for in-person appointments.",
  },
  render: (args) => <SelectExample {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const select = canvas.getByRole("combobox", { name: String(args.label) });
    const option = canvas.getByRole("option", { name: "Lisbon" });
    await userEvent.selectOptions(select, option);
    await expect(select).toHaveValue("lisbon");
  },
};

export const SmallLightFlatDisabledPresetWithHint: Story = {
  args: {
    label: "Office location",
    name: "office",
    options: [
      {
        label: "Lisbon",
        value: "lisbon",
      },
      {
        label: "Porto",
        value: "porto",
      },
      {
        label: "Coimbra",
        value: "coimbra",
      },
    ],
    placeholder: "Choose an office",
    size: "small",
    inverted: false,
    disabled: true,
    defaultValue: "porto",
    description: "Select an office for in-person appointments.",
  },
  render: (args) => <SelectExample {...args} />,
  play: async ({ args, canvas }) => {
    const select = canvas.getByRole("combobox", { name: String(args.label) });
    await expect(select).toBeDisabled();
  },
};

export const SmallLightFlatDisabledPresetWithError: Story = {
  args: {
    label: "Office location",
    name: "office",
    options: [
      {
        label: "Lisbon",
        value: "lisbon",
      },
      {
        label: "Porto",
        value: "porto",
      },
      {
        label: "Coimbra",
        value: "coimbra",
      },
    ],
    placeholder: "Choose an office",
    size: "small",
    inverted: false,
    disabled: true,
    defaultValue: "porto",
    error: "Select an office for in-person appointments.",
  },
  render: (args) => <SelectExample {...args} />,
  play: async ({ args, canvas }) => {
    const select = canvas.getByRole("combobox", { name: String(args.label) });
    await expect(select).toBeDisabled();
  },
};

export const SmallLightGroupedEmptyRequiredWithHint: Story = {
  args: {
    label: "Office location",
    name: "office",
    options: [
      {
        label: "Available offices",
        options: [
          {
            label: "Lisbon",
            value: "lisbon",
          },
          {
            label: "Porto",
            value: "porto",
          },
          {
            label: "Coimbra",
            value: "coimbra",
          },
        ],
      },
    ],
    placeholder: "Choose an office",
    size: "small",
    inverted: false,
    required: true,
    description: "Select an office for in-person appointments.",
  },
  render: (args) => <SelectExample {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const select = canvas.getByRole("combobox", { name: String(args.label) });
    await expect(select).toBeRequired();
    const option = canvas.getByRole("option", { name: "Lisbon" });
    await userEvent.selectOptions(select, option);
    await expect(select).toHaveValue("lisbon");
  },
};

export const SmallLightGroupedEmptyRequiredWithError: Story = {
  args: {
    label: "Office location",
    name: "office",
    options: [
      {
        label: "Available offices",
        options: [
          {
            label: "Lisbon",
            value: "lisbon",
          },
          {
            label: "Porto",
            value: "porto",
          },
          {
            label: "Coimbra",
            value: "coimbra",
          },
        ],
      },
    ],
    placeholder: "Choose an office",
    size: "small",
    inverted: false,
    required: true,
    error: "Select an office for in-person appointments.",
  },
  render: (args) => <SelectExample {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const select = canvas.getByRole("combobox", { name: String(args.label) });
    await expect(select).toBeRequired();
    const option = canvas.getByRole("option", { name: "Lisbon" });
    await userEvent.selectOptions(select, option);
    await expect(select).toHaveValue("lisbon");
  },
};

export const SmallLightGroupedPresetWithHint: Story = {
  args: {
    label: "Office location",
    name: "office",
    options: [
      {
        label: "Available offices",
        options: [
          {
            label: "Lisbon",
            value: "lisbon",
          },
          {
            label: "Porto",
            value: "porto",
          },
          {
            label: "Coimbra",
            value: "coimbra",
          },
        ],
      },
    ],
    placeholder: "Choose an office",
    size: "small",
    inverted: false,
    defaultValue: "porto",
    description: "Select an office for in-person appointments.",
  },
  render: (args) => <SelectExample {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const select = canvas.getByRole("combobox", { name: String(args.label) });
    const option = canvas.getByRole("option", { name: "Lisbon" });
    await userEvent.selectOptions(select, option);
    await expect(select).toHaveValue("lisbon");
  },
};

export const SmallLightGroupedPresetWithError: Story = {
  args: {
    label: "Office location",
    name: "office",
    options: [
      {
        label: "Available offices",
        options: [
          {
            label: "Lisbon",
            value: "lisbon",
          },
          {
            label: "Porto",
            value: "porto",
          },
          {
            label: "Coimbra",
            value: "coimbra",
          },
        ],
      },
    ],
    placeholder: "Choose an office",
    size: "small",
    inverted: false,
    defaultValue: "porto",
    error: "Select an office for in-person appointments.",
  },
  render: (args) => <SelectExample {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const select = canvas.getByRole("combobox", { name: String(args.label) });
    const option = canvas.getByRole("option", { name: "Lisbon" });
    await userEvent.selectOptions(select, option);
    await expect(select).toHaveValue("lisbon");
  },
};

export const SmallLightGroupedDisabledPresetWithHint: Story = {
  args: {
    label: "Office location",
    name: "office",
    options: [
      {
        label: "Available offices",
        options: [
          {
            label: "Lisbon",
            value: "lisbon",
          },
          {
            label: "Porto",
            value: "porto",
          },
          {
            label: "Coimbra",
            value: "coimbra",
          },
        ],
      },
    ],
    placeholder: "Choose an office",
    size: "small",
    inverted: false,
    disabled: true,
    defaultValue: "porto",
    description: "Select an office for in-person appointments.",
  },
  render: (args) => <SelectExample {...args} />,
  play: async ({ args, canvas }) => {
    const select = canvas.getByRole("combobox", { name: String(args.label) });
    await expect(select).toBeDisabled();
  },
};

export const SmallLightGroupedDisabledPresetWithError: Story = {
  args: {
    label: "Office location",
    name: "office",
    options: [
      {
        label: "Available offices",
        options: [
          {
            label: "Lisbon",
            value: "lisbon",
          },
          {
            label: "Porto",
            value: "porto",
          },
          {
            label: "Coimbra",
            value: "coimbra",
          },
        ],
      },
    ],
    placeholder: "Choose an office",
    size: "small",
    inverted: false,
    disabled: true,
    defaultValue: "porto",
    error: "Select an office for in-person appointments.",
  },
  render: (args) => <SelectExample {...args} />,
  play: async ({ args, canvas }) => {
    const select = canvas.getByRole("combobox", { name: String(args.label) });
    await expect(select).toBeDisabled();
  },
};

export const SmallLightUnavailableEmptyRequiredWithHint: Story = {
  args: {
    label: "Office location",
    name: "office",
    options: [
      {
        label: "Lisbon",
        value: "lisbon",
      },
      {
        label: "Porto",
        value: "porto",
      },
      {
        label: "Coimbra",
        value: "coimbra",
        disabled: true,
      },
    ],
    placeholder: "Choose an office",
    size: "small",
    inverted: false,
    required: true,
    description: "Select an office for in-person appointments.",
  },
  render: (args) => <SelectExample {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const select = canvas.getByRole("combobox", { name: String(args.label) });
    await expect(select).toBeRequired();
    const option = canvas.getByRole("option", { name: "Lisbon" });
    await userEvent.selectOptions(select, option);
    await expect(select).toHaveValue("lisbon");
  },
};

export const SmallLightUnavailableEmptyRequiredWithError: Story = {
  args: {
    label: "Office location",
    name: "office",
    options: [
      {
        label: "Lisbon",
        value: "lisbon",
      },
      {
        label: "Porto",
        value: "porto",
      },
      {
        label: "Coimbra",
        value: "coimbra",
        disabled: true,
      },
    ],
    placeholder: "Choose an office",
    size: "small",
    inverted: false,
    required: true,
    error: "Select an office for in-person appointments.",
  },
  render: (args) => <SelectExample {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const select = canvas.getByRole("combobox", { name: String(args.label) });
    await expect(select).toBeRequired();
    const option = canvas.getByRole("option", { name: "Lisbon" });
    await userEvent.selectOptions(select, option);
    await expect(select).toHaveValue("lisbon");
  },
};

export const SmallLightUnavailablePresetWithHint: Story = {
  args: {
    label: "Office location",
    name: "office",
    options: [
      {
        label: "Lisbon",
        value: "lisbon",
      },
      {
        label: "Porto",
        value: "porto",
      },
      {
        label: "Coimbra",
        value: "coimbra",
        disabled: true,
      },
    ],
    placeholder: "Choose an office",
    size: "small",
    inverted: false,
    defaultValue: "porto",
    description: "Select an office for in-person appointments.",
  },
  render: (args) => <SelectExample {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const select = canvas.getByRole("combobox", { name: String(args.label) });
    const option = canvas.getByRole("option", { name: "Lisbon" });
    await userEvent.selectOptions(select, option);
    await expect(select).toHaveValue("lisbon");
  },
};

export const SmallLightUnavailablePresetWithError: Story = {
  args: {
    label: "Office location",
    name: "office",
    options: [
      {
        label: "Lisbon",
        value: "lisbon",
      },
      {
        label: "Porto",
        value: "porto",
      },
      {
        label: "Coimbra",
        value: "coimbra",
        disabled: true,
      },
    ],
    placeholder: "Choose an office",
    size: "small",
    inverted: false,
    defaultValue: "porto",
    error: "Select an office for in-person appointments.",
  },
  render: (args) => <SelectExample {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const select = canvas.getByRole("combobox", { name: String(args.label) });
    const option = canvas.getByRole("option", { name: "Lisbon" });
    await userEvent.selectOptions(select, option);
    await expect(select).toHaveValue("lisbon");
  },
};

export const SmallLightUnavailableDisabledPresetWithHint: Story = {
  args: {
    label: "Office location",
    name: "office",
    options: [
      {
        label: "Lisbon",
        value: "lisbon",
      },
      {
        label: "Porto",
        value: "porto",
      },
      {
        label: "Coimbra",
        value: "coimbra",
        disabled: true,
      },
    ],
    placeholder: "Choose an office",
    size: "small",
    inverted: false,
    disabled: true,
    defaultValue: "porto",
    description: "Select an office for in-person appointments.",
  },
  render: (args) => <SelectExample {...args} />,
  play: async ({ args, canvas }) => {
    const select = canvas.getByRole("combobox", { name: String(args.label) });
    await expect(select).toBeDisabled();
  },
};

export const SmallLightUnavailableDisabledPresetWithError: Story = {
  args: {
    label: "Office location",
    name: "office",
    options: [
      {
        label: "Lisbon",
        value: "lisbon",
      },
      {
        label: "Porto",
        value: "porto",
      },
      {
        label: "Coimbra",
        value: "coimbra",
        disabled: true,
      },
    ],
    placeholder: "Choose an office",
    size: "small",
    inverted: false,
    disabled: true,
    defaultValue: "porto",
    error: "Select an office for in-person appointments.",
  },
  render: (args) => <SelectExample {...args} />,
  play: async ({ args, canvas }) => {
    const select = canvas.getByRole("combobox", { name: String(args.label) });
    await expect(select).toBeDisabled();
  },
};

export const SmallInvertedFlatEmptyRequiredWithHint: Story = {
  args: {
    label: "Office location",
    name: "office",
    options: [
      {
        label: "Lisbon",
        value: "lisbon",
      },
      {
        label: "Porto",
        value: "porto",
      },
      {
        label: "Coimbra",
        value: "coimbra",
      },
    ],
    placeholder: "Choose an office",
    size: "small",
    inverted: true,
    required: true,
    description: "Select an office for in-person appointments.",
  },
  render: (args) => <SelectExample {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const select = canvas.getByRole("combobox", { name: String(args.label) });
    await expect(select).toBeRequired();
    const option = canvas.getByRole("option", { name: "Lisbon" });
    await userEvent.selectOptions(select, option);
    await expect(select).toHaveValue("lisbon");
  },
};

export const SmallInvertedFlatEmptyRequiredWithError: Story = {
  args: {
    label: "Office location",
    name: "office",
    options: [
      {
        label: "Lisbon",
        value: "lisbon",
      },
      {
        label: "Porto",
        value: "porto",
      },
      {
        label: "Coimbra",
        value: "coimbra",
      },
    ],
    placeholder: "Choose an office",
    size: "small",
    inverted: true,
    required: true,
    error: "Select an office for in-person appointments.",
  },
  render: (args) => <SelectExample {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const select = canvas.getByRole("combobox", { name: String(args.label) });
    await expect(select).toBeRequired();
    const option = canvas.getByRole("option", { name: "Lisbon" });
    await userEvent.selectOptions(select, option);
    await expect(select).toHaveValue("lisbon");
  },
};

export const SmallInvertedFlatPresetWithHint: Story = {
  args: {
    label: "Office location",
    name: "office",
    options: [
      {
        label: "Lisbon",
        value: "lisbon",
      },
      {
        label: "Porto",
        value: "porto",
      },
      {
        label: "Coimbra",
        value: "coimbra",
      },
    ],
    placeholder: "Choose an office",
    size: "small",
    inverted: true,
    defaultValue: "porto",
    description: "Select an office for in-person appointments.",
  },
  render: (args) => <SelectExample {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const select = canvas.getByRole("combobox", { name: String(args.label) });
    const option = canvas.getByRole("option", { name: "Lisbon" });
    await userEvent.selectOptions(select, option);
    await expect(select).toHaveValue("lisbon");
  },
};

export const SmallInvertedFlatPresetWithError: Story = {
  args: {
    label: "Office location",
    name: "office",
    options: [
      {
        label: "Lisbon",
        value: "lisbon",
      },
      {
        label: "Porto",
        value: "porto",
      },
      {
        label: "Coimbra",
        value: "coimbra",
      },
    ],
    placeholder: "Choose an office",
    size: "small",
    inverted: true,
    defaultValue: "porto",
    error: "Select an office for in-person appointments.",
  },
  render: (args) => <SelectExample {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const select = canvas.getByRole("combobox", { name: String(args.label) });
    const option = canvas.getByRole("option", { name: "Lisbon" });
    await userEvent.selectOptions(select, option);
    await expect(select).toHaveValue("lisbon");
  },
};

export const SmallInvertedFlatDisabledPresetWithHint: Story = {
  args: {
    label: "Office location",
    name: "office",
    options: [
      {
        label: "Lisbon",
        value: "lisbon",
      },
      {
        label: "Porto",
        value: "porto",
      },
      {
        label: "Coimbra",
        value: "coimbra",
      },
    ],
    placeholder: "Choose an office",
    size: "small",
    inverted: true,
    disabled: true,
    defaultValue: "porto",
    description: "Select an office for in-person appointments.",
  },
  render: (args) => <SelectExample {...args} />,
  play: async ({ args, canvas }) => {
    const select = canvas.getByRole("combobox", { name: String(args.label) });
    await expect(select).toBeDisabled();
  },
};

export const SmallInvertedFlatDisabledPresetWithError: Story = {
  args: {
    label: "Office location",
    name: "office",
    options: [
      {
        label: "Lisbon",
        value: "lisbon",
      },
      {
        label: "Porto",
        value: "porto",
      },
      {
        label: "Coimbra",
        value: "coimbra",
      },
    ],
    placeholder: "Choose an office",
    size: "small",
    inverted: true,
    disabled: true,
    defaultValue: "porto",
    error: "Select an office for in-person appointments.",
  },
  render: (args) => <SelectExample {...args} />,
  play: async ({ args, canvas }) => {
    const select = canvas.getByRole("combobox", { name: String(args.label) });
    await expect(select).toBeDisabled();
  },
};

export const SmallInvertedGroupedEmptyRequiredWithHint: Story = {
  args: {
    label: "Office location",
    name: "office",
    options: [
      {
        label: "Available offices",
        options: [
          {
            label: "Lisbon",
            value: "lisbon",
          },
          {
            label: "Porto",
            value: "porto",
          },
          {
            label: "Coimbra",
            value: "coimbra",
          },
        ],
      },
    ],
    placeholder: "Choose an office",
    size: "small",
    inverted: true,
    required: true,
    description: "Select an office for in-person appointments.",
  },
  render: (args) => <SelectExample {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const select = canvas.getByRole("combobox", { name: String(args.label) });
    await expect(select).toBeRequired();
    const option = canvas.getByRole("option", { name: "Lisbon" });
    await userEvent.selectOptions(select, option);
    await expect(select).toHaveValue("lisbon");
  },
};

export const SmallInvertedGroupedEmptyRequiredWithError: Story = {
  args: {
    label: "Office location",
    name: "office",
    options: [
      {
        label: "Available offices",
        options: [
          {
            label: "Lisbon",
            value: "lisbon",
          },
          {
            label: "Porto",
            value: "porto",
          },
          {
            label: "Coimbra",
            value: "coimbra",
          },
        ],
      },
    ],
    placeholder: "Choose an office",
    size: "small",
    inverted: true,
    required: true,
    error: "Select an office for in-person appointments.",
  },
  render: (args) => <SelectExample {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const select = canvas.getByRole("combobox", { name: String(args.label) });
    await expect(select).toBeRequired();
    const option = canvas.getByRole("option", { name: "Lisbon" });
    await userEvent.selectOptions(select, option);
    await expect(select).toHaveValue("lisbon");
  },
};

export const SmallInvertedGroupedPresetWithHint: Story = {
  args: {
    label: "Office location",
    name: "office",
    options: [
      {
        label: "Available offices",
        options: [
          {
            label: "Lisbon",
            value: "lisbon",
          },
          {
            label: "Porto",
            value: "porto",
          },
          {
            label: "Coimbra",
            value: "coimbra",
          },
        ],
      },
    ],
    placeholder: "Choose an office",
    size: "small",
    inverted: true,
    defaultValue: "porto",
    description: "Select an office for in-person appointments.",
  },
  render: (args) => <SelectExample {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const select = canvas.getByRole("combobox", { name: String(args.label) });
    const option = canvas.getByRole("option", { name: "Lisbon" });
    await userEvent.selectOptions(select, option);
    await expect(select).toHaveValue("lisbon");
  },
};

export const SmallInvertedGroupedPresetWithError: Story = {
  args: {
    label: "Office location",
    name: "office",
    options: [
      {
        label: "Available offices",
        options: [
          {
            label: "Lisbon",
            value: "lisbon",
          },
          {
            label: "Porto",
            value: "porto",
          },
          {
            label: "Coimbra",
            value: "coimbra",
          },
        ],
      },
    ],
    placeholder: "Choose an office",
    size: "small",
    inverted: true,
    defaultValue: "porto",
    error: "Select an office for in-person appointments.",
  },
  render: (args) => <SelectExample {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const select = canvas.getByRole("combobox", { name: String(args.label) });
    const option = canvas.getByRole("option", { name: "Lisbon" });
    await userEvent.selectOptions(select, option);
    await expect(select).toHaveValue("lisbon");
  },
};

export const SmallInvertedGroupedDisabledPresetWithHint: Story = {
  args: {
    label: "Office location",
    name: "office",
    options: [
      {
        label: "Available offices",
        options: [
          {
            label: "Lisbon",
            value: "lisbon",
          },
          {
            label: "Porto",
            value: "porto",
          },
          {
            label: "Coimbra",
            value: "coimbra",
          },
        ],
      },
    ],
    placeholder: "Choose an office",
    size: "small",
    inverted: true,
    disabled: true,
    defaultValue: "porto",
    description: "Select an office for in-person appointments.",
  },
  render: (args) => <SelectExample {...args} />,
  play: async ({ args, canvas }) => {
    const select = canvas.getByRole("combobox", { name: String(args.label) });
    await expect(select).toBeDisabled();
  },
};

export const SmallInvertedGroupedDisabledPresetWithError: Story = {
  args: {
    label: "Office location",
    name: "office",
    options: [
      {
        label: "Available offices",
        options: [
          {
            label: "Lisbon",
            value: "lisbon",
          },
          {
            label: "Porto",
            value: "porto",
          },
          {
            label: "Coimbra",
            value: "coimbra",
          },
        ],
      },
    ],
    placeholder: "Choose an office",
    size: "small",
    inverted: true,
    disabled: true,
    defaultValue: "porto",
    error: "Select an office for in-person appointments.",
  },
  render: (args) => <SelectExample {...args} />,
  play: async ({ args, canvas }) => {
    const select = canvas.getByRole("combobox", { name: String(args.label) });
    await expect(select).toBeDisabled();
  },
};

export const SmallInvertedUnavailableEmptyRequiredWithHint: Story = {
  args: {
    label: "Office location",
    name: "office",
    options: [
      {
        label: "Lisbon",
        value: "lisbon",
      },
      {
        label: "Porto",
        value: "porto",
      },
      {
        label: "Coimbra",
        value: "coimbra",
        disabled: true,
      },
    ],
    placeholder: "Choose an office",
    size: "small",
    inverted: true,
    required: true,
    description: "Select an office for in-person appointments.",
  },
  render: (args) => <SelectExample {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const select = canvas.getByRole("combobox", { name: String(args.label) });
    await expect(select).toBeRequired();
    const option = canvas.getByRole("option", { name: "Lisbon" });
    await userEvent.selectOptions(select, option);
    await expect(select).toHaveValue("lisbon");
  },
};

export const SmallInvertedUnavailableEmptyRequiredWithError: Story = {
  args: {
    label: "Office location",
    name: "office",
    options: [
      {
        label: "Lisbon",
        value: "lisbon",
      },
      {
        label: "Porto",
        value: "porto",
      },
      {
        label: "Coimbra",
        value: "coimbra",
        disabled: true,
      },
    ],
    placeholder: "Choose an office",
    size: "small",
    inverted: true,
    required: true,
    error: "Select an office for in-person appointments.",
  },
  render: (args) => <SelectExample {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const select = canvas.getByRole("combobox", { name: String(args.label) });
    await expect(select).toBeRequired();
    const option = canvas.getByRole("option", { name: "Lisbon" });
    await userEvent.selectOptions(select, option);
    await expect(select).toHaveValue("lisbon");
  },
};

export const SmallInvertedUnavailablePresetWithHint: Story = {
  args: {
    label: "Office location",
    name: "office",
    options: [
      {
        label: "Lisbon",
        value: "lisbon",
      },
      {
        label: "Porto",
        value: "porto",
      },
      {
        label: "Coimbra",
        value: "coimbra",
        disabled: true,
      },
    ],
    placeholder: "Choose an office",
    size: "small",
    inverted: true,
    defaultValue: "porto",
    description: "Select an office for in-person appointments.",
  },
  render: (args) => <SelectExample {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const select = canvas.getByRole("combobox", { name: String(args.label) });
    const option = canvas.getByRole("option", { name: "Lisbon" });
    await userEvent.selectOptions(select, option);
    await expect(select).toHaveValue("lisbon");
  },
};

export const SmallInvertedUnavailablePresetWithError: Story = {
  args: {
    label: "Office location",
    name: "office",
    options: [
      {
        label: "Lisbon",
        value: "lisbon",
      },
      {
        label: "Porto",
        value: "porto",
      },
      {
        label: "Coimbra",
        value: "coimbra",
        disabled: true,
      },
    ],
    placeholder: "Choose an office",
    size: "small",
    inverted: true,
    defaultValue: "porto",
    error: "Select an office for in-person appointments.",
  },
  render: (args) => <SelectExample {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const select = canvas.getByRole("combobox", { name: String(args.label) });
    const option = canvas.getByRole("option", { name: "Lisbon" });
    await userEvent.selectOptions(select, option);
    await expect(select).toHaveValue("lisbon");
  },
};

export const SmallInvertedUnavailableDisabledPresetWithHint: Story = {
  args: {
    label: "Office location",
    name: "office",
    options: [
      {
        label: "Lisbon",
        value: "lisbon",
      },
      {
        label: "Porto",
        value: "porto",
      },
      {
        label: "Coimbra",
        value: "coimbra",
        disabled: true,
      },
    ],
    placeholder: "Choose an office",
    size: "small",
    inverted: true,
    disabled: true,
    defaultValue: "porto",
    description: "Select an office for in-person appointments.",
  },
  render: (args) => <SelectExample {...args} />,
  play: async ({ args, canvas }) => {
    const select = canvas.getByRole("combobox", { name: String(args.label) });
    await expect(select).toBeDisabled();
  },
};

export const SmallInvertedUnavailableDisabledPresetWithError: Story = {
  args: {
    label: "Office location",
    name: "office",
    options: [
      {
        label: "Lisbon",
        value: "lisbon",
      },
      {
        label: "Porto",
        value: "porto",
      },
      {
        label: "Coimbra",
        value: "coimbra",
        disabled: true,
      },
    ],
    placeholder: "Choose an office",
    size: "small",
    inverted: true,
    disabled: true,
    defaultValue: "porto",
    error: "Select an office for in-person appointments.",
  },
  render: (args) => <SelectExample {...args} />,
  play: async ({ args, canvas }) => {
    const select = canvas.getByRole("combobox", { name: String(args.label) });
    await expect(select).toBeDisabled();
  },
};

export const MediumLightFlatEmptyRequiredWithHint: Story = {
  args: {
    label: "Office location",
    name: "office",
    options: [
      {
        label: "Lisbon",
        value: "lisbon",
      },
      {
        label: "Porto",
        value: "porto",
      },
      {
        label: "Coimbra",
        value: "coimbra",
      },
    ],
    placeholder: "Choose an office",
    size: "medium",
    inverted: false,
    required: true,
    description: "Select an office for in-person appointments.",
  },
  render: (args) => <SelectExample {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const select = canvas.getByRole("combobox", { name: String(args.label) });
    await expect(select).toBeRequired();
    const option = canvas.getByRole("option", { name: "Lisbon" });
    await userEvent.selectOptions(select, option);
    await expect(select).toHaveValue("lisbon");
  },
};

export const MediumLightFlatEmptyRequiredWithError: Story = {
  args: {
    label: "Office location",
    name: "office",
    options: [
      {
        label: "Lisbon",
        value: "lisbon",
      },
      {
        label: "Porto",
        value: "porto",
      },
      {
        label: "Coimbra",
        value: "coimbra",
      },
    ],
    placeholder: "Choose an office",
    size: "medium",
    inverted: false,
    required: true,
    error: "Select an office for in-person appointments.",
  },
  render: (args) => <SelectExample {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const select = canvas.getByRole("combobox", { name: String(args.label) });
    await expect(select).toBeRequired();
    const option = canvas.getByRole("option", { name: "Lisbon" });
    await userEvent.selectOptions(select, option);
    await expect(select).toHaveValue("lisbon");
  },
};

export const MediumLightFlatPresetWithHint: Story = {
  args: {
    label: "Office location",
    name: "office",
    options: [
      {
        label: "Lisbon",
        value: "lisbon",
      },
      {
        label: "Porto",
        value: "porto",
      },
      {
        label: "Coimbra",
        value: "coimbra",
      },
    ],
    placeholder: "Choose an office",
    size: "medium",
    inverted: false,
    defaultValue: "porto",
    description: "Select an office for in-person appointments.",
  },
  render: (args) => <SelectExample {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const select = canvas.getByRole("combobox", { name: String(args.label) });
    const option = canvas.getByRole("option", { name: "Lisbon" });
    await userEvent.selectOptions(select, option);
    await expect(select).toHaveValue("lisbon");
  },
};

export const MediumLightFlatPresetWithError: Story = {
  args: {
    label: "Office location",
    name: "office",
    options: [
      {
        label: "Lisbon",
        value: "lisbon",
      },
      {
        label: "Porto",
        value: "porto",
      },
      {
        label: "Coimbra",
        value: "coimbra",
      },
    ],
    placeholder: "Choose an office",
    size: "medium",
    inverted: false,
    defaultValue: "porto",
    error: "Select an office for in-person appointments.",
  },
  render: (args) => <SelectExample {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const select = canvas.getByRole("combobox", { name: String(args.label) });
    const option = canvas.getByRole("option", { name: "Lisbon" });
    await userEvent.selectOptions(select, option);
    await expect(select).toHaveValue("lisbon");
  },
};

export const MediumLightFlatDisabledPresetWithHint: Story = {
  args: {
    label: "Office location",
    name: "office",
    options: [
      {
        label: "Lisbon",
        value: "lisbon",
      },
      {
        label: "Porto",
        value: "porto",
      },
      {
        label: "Coimbra",
        value: "coimbra",
      },
    ],
    placeholder: "Choose an office",
    size: "medium",
    inverted: false,
    disabled: true,
    defaultValue: "porto",
    description: "Select an office for in-person appointments.",
  },
  render: (args) => <SelectExample {...args} />,
  play: async ({ args, canvas }) => {
    const select = canvas.getByRole("combobox", { name: String(args.label) });
    await expect(select).toBeDisabled();
  },
};

export const MediumLightFlatDisabledPresetWithError: Story = {
  args: {
    label: "Office location",
    name: "office",
    options: [
      {
        label: "Lisbon",
        value: "lisbon",
      },
      {
        label: "Porto",
        value: "porto",
      },
      {
        label: "Coimbra",
        value: "coimbra",
      },
    ],
    placeholder: "Choose an office",
    size: "medium",
    inverted: false,
    disabled: true,
    defaultValue: "porto",
    error: "Select an office for in-person appointments.",
  },
  render: (args) => <SelectExample {...args} />,
  play: async ({ args, canvas }) => {
    const select = canvas.getByRole("combobox", { name: String(args.label) });
    await expect(select).toBeDisabled();
  },
};

export const MediumLightGroupedEmptyRequiredWithHint: Story = {
  args: {
    label: "Office location",
    name: "office",
    options: [
      {
        label: "Available offices",
        options: [
          {
            label: "Lisbon",
            value: "lisbon",
          },
          {
            label: "Porto",
            value: "porto",
          },
          {
            label: "Coimbra",
            value: "coimbra",
          },
        ],
      },
    ],
    placeholder: "Choose an office",
    size: "medium",
    inverted: false,
    required: true,
    description: "Select an office for in-person appointments.",
  },
  render: (args) => <SelectExample {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const select = canvas.getByRole("combobox", { name: String(args.label) });
    await expect(select).toBeRequired();
    const option = canvas.getByRole("option", { name: "Lisbon" });
    await userEvent.selectOptions(select, option);
    await expect(select).toHaveValue("lisbon");
  },
};

export const MediumLightGroupedEmptyRequiredWithError: Story = {
  args: {
    label: "Office location",
    name: "office",
    options: [
      {
        label: "Available offices",
        options: [
          {
            label: "Lisbon",
            value: "lisbon",
          },
          {
            label: "Porto",
            value: "porto",
          },
          {
            label: "Coimbra",
            value: "coimbra",
          },
        ],
      },
    ],
    placeholder: "Choose an office",
    size: "medium",
    inverted: false,
    required: true,
    error: "Select an office for in-person appointments.",
  },
  render: (args) => <SelectExample {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const select = canvas.getByRole("combobox", { name: String(args.label) });
    await expect(select).toBeRequired();
    const option = canvas.getByRole("option", { name: "Lisbon" });
    await userEvent.selectOptions(select, option);
    await expect(select).toHaveValue("lisbon");
  },
};

export const MediumLightGroupedPresetWithHint: Story = {
  args: {
    label: "Office location",
    name: "office",
    options: [
      {
        label: "Available offices",
        options: [
          {
            label: "Lisbon",
            value: "lisbon",
          },
          {
            label: "Porto",
            value: "porto",
          },
          {
            label: "Coimbra",
            value: "coimbra",
          },
        ],
      },
    ],
    placeholder: "Choose an office",
    size: "medium",
    inverted: false,
    defaultValue: "porto",
    description: "Select an office for in-person appointments.",
  },
  render: (args) => <SelectExample {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const select = canvas.getByRole("combobox", { name: String(args.label) });
    const option = canvas.getByRole("option", { name: "Lisbon" });
    await userEvent.selectOptions(select, option);
    await expect(select).toHaveValue("lisbon");
  },
};

export const MediumLightGroupedPresetWithError: Story = {
  args: {
    label: "Office location",
    name: "office",
    options: [
      {
        label: "Available offices",
        options: [
          {
            label: "Lisbon",
            value: "lisbon",
          },
          {
            label: "Porto",
            value: "porto",
          },
          {
            label: "Coimbra",
            value: "coimbra",
          },
        ],
      },
    ],
    placeholder: "Choose an office",
    size: "medium",
    inverted: false,
    defaultValue: "porto",
    error: "Select an office for in-person appointments.",
  },
  render: (args) => <SelectExample {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const select = canvas.getByRole("combobox", { name: String(args.label) });
    const option = canvas.getByRole("option", { name: "Lisbon" });
    await userEvent.selectOptions(select, option);
    await expect(select).toHaveValue("lisbon");
  },
};

export const MediumLightGroupedDisabledPresetWithHint: Story = {
  args: {
    label: "Office location",
    name: "office",
    options: [
      {
        label: "Available offices",
        options: [
          {
            label: "Lisbon",
            value: "lisbon",
          },
          {
            label: "Porto",
            value: "porto",
          },
          {
            label: "Coimbra",
            value: "coimbra",
          },
        ],
      },
    ],
    placeholder: "Choose an office",
    size: "medium",
    inverted: false,
    disabled: true,
    defaultValue: "porto",
    description: "Select an office for in-person appointments.",
  },
  render: (args) => <SelectExample {...args} />,
  play: async ({ args, canvas }) => {
    const select = canvas.getByRole("combobox", { name: String(args.label) });
    await expect(select).toBeDisabled();
  },
};

export const MediumLightGroupedDisabledPresetWithError: Story = {
  args: {
    label: "Office location",
    name: "office",
    options: [
      {
        label: "Available offices",
        options: [
          {
            label: "Lisbon",
            value: "lisbon",
          },
          {
            label: "Porto",
            value: "porto",
          },
          {
            label: "Coimbra",
            value: "coimbra",
          },
        ],
      },
    ],
    placeholder: "Choose an office",
    size: "medium",
    inverted: false,
    disabled: true,
    defaultValue: "porto",
    error: "Select an office for in-person appointments.",
  },
  render: (args) => <SelectExample {...args} />,
  play: async ({ args, canvas }) => {
    const select = canvas.getByRole("combobox", { name: String(args.label) });
    await expect(select).toBeDisabled();
  },
};

export const MediumLightUnavailableEmptyRequiredWithHint: Story = {
  args: {
    label: "Office location",
    name: "office",
    options: [
      {
        label: "Lisbon",
        value: "lisbon",
      },
      {
        label: "Porto",
        value: "porto",
      },
      {
        label: "Coimbra",
        value: "coimbra",
        disabled: true,
      },
    ],
    placeholder: "Choose an office",
    size: "medium",
    inverted: false,
    required: true,
    description: "Select an office for in-person appointments.",
  },
  render: (args) => <SelectExample {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const select = canvas.getByRole("combobox", { name: String(args.label) });
    await expect(select).toBeRequired();
    const option = canvas.getByRole("option", { name: "Lisbon" });
    await userEvent.selectOptions(select, option);
    await expect(select).toHaveValue("lisbon");
  },
};

export const MediumLightUnavailableEmptyRequiredWithError: Story = {
  args: {
    label: "Office location",
    name: "office",
    options: [
      {
        label: "Lisbon",
        value: "lisbon",
      },
      {
        label: "Porto",
        value: "porto",
      },
      {
        label: "Coimbra",
        value: "coimbra",
        disabled: true,
      },
    ],
    placeholder: "Choose an office",
    size: "medium",
    inverted: false,
    required: true,
    error: "Select an office for in-person appointments.",
  },
  render: (args) => <SelectExample {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const select = canvas.getByRole("combobox", { name: String(args.label) });
    await expect(select).toBeRequired();
    const option = canvas.getByRole("option", { name: "Lisbon" });
    await userEvent.selectOptions(select, option);
    await expect(select).toHaveValue("lisbon");
  },
};

export const MediumLightUnavailablePresetWithHint: Story = {
  args: {
    label: "Office location",
    name: "office",
    options: [
      {
        label: "Lisbon",
        value: "lisbon",
      },
      {
        label: "Porto",
        value: "porto",
      },
      {
        label: "Coimbra",
        value: "coimbra",
        disabled: true,
      },
    ],
    placeholder: "Choose an office",
    size: "medium",
    inverted: false,
    defaultValue: "porto",
    description: "Select an office for in-person appointments.",
  },
  render: (args) => <SelectExample {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const select = canvas.getByRole("combobox", { name: String(args.label) });
    const option = canvas.getByRole("option", { name: "Lisbon" });
    await userEvent.selectOptions(select, option);
    await expect(select).toHaveValue("lisbon");
  },
};

export const MediumLightUnavailablePresetWithError: Story = {
  args: {
    label: "Office location",
    name: "office",
    options: [
      {
        label: "Lisbon",
        value: "lisbon",
      },
      {
        label: "Porto",
        value: "porto",
      },
      {
        label: "Coimbra",
        value: "coimbra",
        disabled: true,
      },
    ],
    placeholder: "Choose an office",
    size: "medium",
    inverted: false,
    defaultValue: "porto",
    error: "Select an office for in-person appointments.",
  },
  render: (args) => <SelectExample {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const select = canvas.getByRole("combobox", { name: String(args.label) });
    const option = canvas.getByRole("option", { name: "Lisbon" });
    await userEvent.selectOptions(select, option);
    await expect(select).toHaveValue("lisbon");
  },
};

export const MediumLightUnavailableDisabledPresetWithHint: Story = {
  args: {
    label: "Office location",
    name: "office",
    options: [
      {
        label: "Lisbon",
        value: "lisbon",
      },
      {
        label: "Porto",
        value: "porto",
      },
      {
        label: "Coimbra",
        value: "coimbra",
        disabled: true,
      },
    ],
    placeholder: "Choose an office",
    size: "medium",
    inverted: false,
    disabled: true,
    defaultValue: "porto",
    description: "Select an office for in-person appointments.",
  },
  render: (args) => <SelectExample {...args} />,
  play: async ({ args, canvas }) => {
    const select = canvas.getByRole("combobox", { name: String(args.label) });
    await expect(select).toBeDisabled();
  },
};

export const MediumLightUnavailableDisabledPresetWithError: Story = {
  args: {
    label: "Office location",
    name: "office",
    options: [
      {
        label: "Lisbon",
        value: "lisbon",
      },
      {
        label: "Porto",
        value: "porto",
      },
      {
        label: "Coimbra",
        value: "coimbra",
        disabled: true,
      },
    ],
    placeholder: "Choose an office",
    size: "medium",
    inverted: false,
    disabled: true,
    defaultValue: "porto",
    error: "Select an office for in-person appointments.",
  },
  render: (args) => <SelectExample {...args} />,
  play: async ({ args, canvas }) => {
    const select = canvas.getByRole("combobox", { name: String(args.label) });
    await expect(select).toBeDisabled();
  },
};

export const MediumInvertedFlatEmptyRequiredWithHint: Story = {
  args: {
    label: "Office location",
    name: "office",
    options: [
      {
        label: "Lisbon",
        value: "lisbon",
      },
      {
        label: "Porto",
        value: "porto",
      },
      {
        label: "Coimbra",
        value: "coimbra",
      },
    ],
    placeholder: "Choose an office",
    size: "medium",
    inverted: true,
    required: true,
    description: "Select an office for in-person appointments.",
  },
  render: (args) => <SelectExample {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const select = canvas.getByRole("combobox", { name: String(args.label) });
    await expect(select).toBeRequired();
    const option = canvas.getByRole("option", { name: "Lisbon" });
    await userEvent.selectOptions(select, option);
    await expect(select).toHaveValue("lisbon");
  },
};

export const MediumInvertedFlatEmptyRequiredWithError: Story = {
  args: {
    label: "Office location",
    name: "office",
    options: [
      {
        label: "Lisbon",
        value: "lisbon",
      },
      {
        label: "Porto",
        value: "porto",
      },
      {
        label: "Coimbra",
        value: "coimbra",
      },
    ],
    placeholder: "Choose an office",
    size: "medium",
    inverted: true,
    required: true,
    error: "Select an office for in-person appointments.",
  },
  render: (args) => <SelectExample {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const select = canvas.getByRole("combobox", { name: String(args.label) });
    await expect(select).toBeRequired();
    const option = canvas.getByRole("option", { name: "Lisbon" });
    await userEvent.selectOptions(select, option);
    await expect(select).toHaveValue("lisbon");
  },
};

export const MediumInvertedFlatPresetWithHint: Story = {
  args: {
    label: "Office location",
    name: "office",
    options: [
      {
        label: "Lisbon",
        value: "lisbon",
      },
      {
        label: "Porto",
        value: "porto",
      },
      {
        label: "Coimbra",
        value: "coimbra",
      },
    ],
    placeholder: "Choose an office",
    size: "medium",
    inverted: true,
    defaultValue: "porto",
    description: "Select an office for in-person appointments.",
  },
  render: (args) => <SelectExample {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const select = canvas.getByRole("combobox", { name: String(args.label) });
    const option = canvas.getByRole("option", { name: "Lisbon" });
    await userEvent.selectOptions(select, option);
    await expect(select).toHaveValue("lisbon");
  },
};

export const MediumInvertedFlatPresetWithError: Story = {
  args: {
    label: "Office location",
    name: "office",
    options: [
      {
        label: "Lisbon",
        value: "lisbon",
      },
      {
        label: "Porto",
        value: "porto",
      },
      {
        label: "Coimbra",
        value: "coimbra",
      },
    ],
    placeholder: "Choose an office",
    size: "medium",
    inverted: true,
    defaultValue: "porto",
    error: "Select an office for in-person appointments.",
  },
  render: (args) => <SelectExample {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const select = canvas.getByRole("combobox", { name: String(args.label) });
    const option = canvas.getByRole("option", { name: "Lisbon" });
    await userEvent.selectOptions(select, option);
    await expect(select).toHaveValue("lisbon");
  },
};

export const MediumInvertedFlatDisabledPresetWithHint: Story = {
  args: {
    label: "Office location",
    name: "office",
    options: [
      {
        label: "Lisbon",
        value: "lisbon",
      },
      {
        label: "Porto",
        value: "porto",
      },
      {
        label: "Coimbra",
        value: "coimbra",
      },
    ],
    placeholder: "Choose an office",
    size: "medium",
    inverted: true,
    disabled: true,
    defaultValue: "porto",
    description: "Select an office for in-person appointments.",
  },
  render: (args) => <SelectExample {...args} />,
  play: async ({ args, canvas }) => {
    const select = canvas.getByRole("combobox", { name: String(args.label) });
    await expect(select).toBeDisabled();
  },
};

export const MediumInvertedFlatDisabledPresetWithError: Story = {
  args: {
    label: "Office location",
    name: "office",
    options: [
      {
        label: "Lisbon",
        value: "lisbon",
      },
      {
        label: "Porto",
        value: "porto",
      },
      {
        label: "Coimbra",
        value: "coimbra",
      },
    ],
    placeholder: "Choose an office",
    size: "medium",
    inverted: true,
    disabled: true,
    defaultValue: "porto",
    error: "Select an office for in-person appointments.",
  },
  render: (args) => <SelectExample {...args} />,
  play: async ({ args, canvas }) => {
    const select = canvas.getByRole("combobox", { name: String(args.label) });
    await expect(select).toBeDisabled();
  },
};

export const MediumInvertedGroupedEmptyRequiredWithHint: Story = {
  args: {
    label: "Office location",
    name: "office",
    options: [
      {
        label: "Available offices",
        options: [
          {
            label: "Lisbon",
            value: "lisbon",
          },
          {
            label: "Porto",
            value: "porto",
          },
          {
            label: "Coimbra",
            value: "coimbra",
          },
        ],
      },
    ],
    placeholder: "Choose an office",
    size: "medium",
    inverted: true,
    required: true,
    description: "Select an office for in-person appointments.",
  },
  render: (args) => <SelectExample {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const select = canvas.getByRole("combobox", { name: String(args.label) });
    await expect(select).toBeRequired();
    const option = canvas.getByRole("option", { name: "Lisbon" });
    await userEvent.selectOptions(select, option);
    await expect(select).toHaveValue("lisbon");
  },
};

export const MediumInvertedGroupedEmptyRequiredWithError: Story = {
  args: {
    label: "Office location",
    name: "office",
    options: [
      {
        label: "Available offices",
        options: [
          {
            label: "Lisbon",
            value: "lisbon",
          },
          {
            label: "Porto",
            value: "porto",
          },
          {
            label: "Coimbra",
            value: "coimbra",
          },
        ],
      },
    ],
    placeholder: "Choose an office",
    size: "medium",
    inverted: true,
    required: true,
    error: "Select an office for in-person appointments.",
  },
  render: (args) => <SelectExample {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const select = canvas.getByRole("combobox", { name: String(args.label) });
    await expect(select).toBeRequired();
    const option = canvas.getByRole("option", { name: "Lisbon" });
    await userEvent.selectOptions(select, option);
    await expect(select).toHaveValue("lisbon");
  },
};

export const MediumInvertedGroupedPresetWithHint: Story = {
  args: {
    label: "Office location",
    name: "office",
    options: [
      {
        label: "Available offices",
        options: [
          {
            label: "Lisbon",
            value: "lisbon",
          },
          {
            label: "Porto",
            value: "porto",
          },
          {
            label: "Coimbra",
            value: "coimbra",
          },
        ],
      },
    ],
    placeholder: "Choose an office",
    size: "medium",
    inverted: true,
    defaultValue: "porto",
    description: "Select an office for in-person appointments.",
  },
  render: (args) => <SelectExample {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const select = canvas.getByRole("combobox", { name: String(args.label) });
    const option = canvas.getByRole("option", { name: "Lisbon" });
    await userEvent.selectOptions(select, option);
    await expect(select).toHaveValue("lisbon");
  },
};

export const MediumInvertedGroupedPresetWithError: Story = {
  args: {
    label: "Office location",
    name: "office",
    options: [
      {
        label: "Available offices",
        options: [
          {
            label: "Lisbon",
            value: "lisbon",
          },
          {
            label: "Porto",
            value: "porto",
          },
          {
            label: "Coimbra",
            value: "coimbra",
          },
        ],
      },
    ],
    placeholder: "Choose an office",
    size: "medium",
    inverted: true,
    defaultValue: "porto",
    error: "Select an office for in-person appointments.",
  },
  render: (args) => <SelectExample {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const select = canvas.getByRole("combobox", { name: String(args.label) });
    const option = canvas.getByRole("option", { name: "Lisbon" });
    await userEvent.selectOptions(select, option);
    await expect(select).toHaveValue("lisbon");
  },
};

export const MediumInvertedGroupedDisabledPresetWithHint: Story = {
  args: {
    label: "Office location",
    name: "office",
    options: [
      {
        label: "Available offices",
        options: [
          {
            label: "Lisbon",
            value: "lisbon",
          },
          {
            label: "Porto",
            value: "porto",
          },
          {
            label: "Coimbra",
            value: "coimbra",
          },
        ],
      },
    ],
    placeholder: "Choose an office",
    size: "medium",
    inverted: true,
    disabled: true,
    defaultValue: "porto",
    description: "Select an office for in-person appointments.",
  },
  render: (args) => <SelectExample {...args} />,
  play: async ({ args, canvas }) => {
    const select = canvas.getByRole("combobox", { name: String(args.label) });
    await expect(select).toBeDisabled();
  },
};

export const MediumInvertedGroupedDisabledPresetWithError: Story = {
  args: {
    label: "Office location",
    name: "office",
    options: [
      {
        label: "Available offices",
        options: [
          {
            label: "Lisbon",
            value: "lisbon",
          },
          {
            label: "Porto",
            value: "porto",
          },
          {
            label: "Coimbra",
            value: "coimbra",
          },
        ],
      },
    ],
    placeholder: "Choose an office",
    size: "medium",
    inverted: true,
    disabled: true,
    defaultValue: "porto",
    error: "Select an office for in-person appointments.",
  },
  render: (args) => <SelectExample {...args} />,
  play: async ({ args, canvas }) => {
    const select = canvas.getByRole("combobox", { name: String(args.label) });
    await expect(select).toBeDisabled();
  },
};

export const MediumInvertedUnavailableEmptyRequiredWithHint: Story = {
  args: {
    label: "Office location",
    name: "office",
    options: [
      {
        label: "Lisbon",
        value: "lisbon",
      },
      {
        label: "Porto",
        value: "porto",
      },
      {
        label: "Coimbra",
        value: "coimbra",
        disabled: true,
      },
    ],
    placeholder: "Choose an office",
    size: "medium",
    inverted: true,
    required: true,
    description: "Select an office for in-person appointments.",
  },
  render: (args) => <SelectExample {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const select = canvas.getByRole("combobox", { name: String(args.label) });
    await expect(select).toBeRequired();
    const option = canvas.getByRole("option", { name: "Lisbon" });
    await userEvent.selectOptions(select, option);
    await expect(select).toHaveValue("lisbon");
  },
};

export const MediumInvertedUnavailableEmptyRequiredWithError: Story = {
  args: {
    label: "Office location",
    name: "office",
    options: [
      {
        label: "Lisbon",
        value: "lisbon",
      },
      {
        label: "Porto",
        value: "porto",
      },
      {
        label: "Coimbra",
        value: "coimbra",
        disabled: true,
      },
    ],
    placeholder: "Choose an office",
    size: "medium",
    inverted: true,
    required: true,
    error: "Select an office for in-person appointments.",
  },
  render: (args) => <SelectExample {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const select = canvas.getByRole("combobox", { name: String(args.label) });
    await expect(select).toBeRequired();
    const option = canvas.getByRole("option", { name: "Lisbon" });
    await userEvent.selectOptions(select, option);
    await expect(select).toHaveValue("lisbon");
  },
};

export const MediumInvertedUnavailablePresetWithHint: Story = {
  args: {
    label: "Office location",
    name: "office",
    options: [
      {
        label: "Lisbon",
        value: "lisbon",
      },
      {
        label: "Porto",
        value: "porto",
      },
      {
        label: "Coimbra",
        value: "coimbra",
        disabled: true,
      },
    ],
    placeholder: "Choose an office",
    size: "medium",
    inverted: true,
    defaultValue: "porto",
    description: "Select an office for in-person appointments.",
  },
  render: (args) => <SelectExample {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const select = canvas.getByRole("combobox", { name: String(args.label) });
    const option = canvas.getByRole("option", { name: "Lisbon" });
    await userEvent.selectOptions(select, option);
    await expect(select).toHaveValue("lisbon");
  },
};

export const MediumInvertedUnavailablePresetWithError: Story = {
  args: {
    label: "Office location",
    name: "office",
    options: [
      {
        label: "Lisbon",
        value: "lisbon",
      },
      {
        label: "Porto",
        value: "porto",
      },
      {
        label: "Coimbra",
        value: "coimbra",
        disabled: true,
      },
    ],
    placeholder: "Choose an office",
    size: "medium",
    inverted: true,
    defaultValue: "porto",
    error: "Select an office for in-person appointments.",
  },
  render: (args) => <SelectExample {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const select = canvas.getByRole("combobox", { name: String(args.label) });
    const option = canvas.getByRole("option", { name: "Lisbon" });
    await userEvent.selectOptions(select, option);
    await expect(select).toHaveValue("lisbon");
  },
};

export const MediumInvertedUnavailableDisabledPresetWithHint: Story = {
  args: {
    label: "Office location",
    name: "office",
    options: [
      {
        label: "Lisbon",
        value: "lisbon",
      },
      {
        label: "Porto",
        value: "porto",
      },
      {
        label: "Coimbra",
        value: "coimbra",
        disabled: true,
      },
    ],
    placeholder: "Choose an office",
    size: "medium",
    inverted: true,
    disabled: true,
    defaultValue: "porto",
    description: "Select an office for in-person appointments.",
  },
  render: (args) => <SelectExample {...args} />,
  play: async ({ args, canvas }) => {
    const select = canvas.getByRole("combobox", { name: String(args.label) });
    await expect(select).toBeDisabled();
  },
};

export const MediumInvertedUnavailableDisabledPresetWithError: Story = {
  args: {
    label: "Office location",
    name: "office",
    options: [
      {
        label: "Lisbon",
        value: "lisbon",
      },
      {
        label: "Porto",
        value: "porto",
      },
      {
        label: "Coimbra",
        value: "coimbra",
        disabled: true,
      },
    ],
    placeholder: "Choose an office",
    size: "medium",
    inverted: true,
    disabled: true,
    defaultValue: "porto",
    error: "Select an office for in-person appointments.",
  },
  render: (args) => <SelectExample {...args} />,
  play: async ({ args, canvas }) => {
    const select = canvas.getByRole("combobox", { name: String(args.label) });
    await expect(select).toBeDisabled();
  },
};

export const LargeLightFlatEmptyRequiredWithHint: Story = {
  args: {
    label: "Office location",
    name: "office",
    options: [
      {
        label: "Lisbon",
        value: "lisbon",
      },
      {
        label: "Porto",
        value: "porto",
      },
      {
        label: "Coimbra",
        value: "coimbra",
      },
    ],
    placeholder: "Choose an office",
    size: "large",
    inverted: false,
    required: true,
    description: "Select an office for in-person appointments.",
  },
  render: (args) => <SelectExample {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const select = canvas.getByRole("combobox", { name: String(args.label) });
    await expect(select).toBeRequired();
    const option = canvas.getByRole("option", { name: "Lisbon" });
    await userEvent.selectOptions(select, option);
    await expect(select).toHaveValue("lisbon");
  },
};

export const LargeLightFlatEmptyRequiredWithError: Story = {
  args: {
    label: "Office location",
    name: "office",
    options: [
      {
        label: "Lisbon",
        value: "lisbon",
      },
      {
        label: "Porto",
        value: "porto",
      },
      {
        label: "Coimbra",
        value: "coimbra",
      },
    ],
    placeholder: "Choose an office",
    size: "large",
    inverted: false,
    required: true,
    error: "Select an office for in-person appointments.",
  },
  render: (args) => <SelectExample {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const select = canvas.getByRole("combobox", { name: String(args.label) });
    await expect(select).toBeRequired();
    const option = canvas.getByRole("option", { name: "Lisbon" });
    await userEvent.selectOptions(select, option);
    await expect(select).toHaveValue("lisbon");
  },
};

export const LargeLightFlatPresetWithHint: Story = {
  args: {
    label: "Office location",
    name: "office",
    options: [
      {
        label: "Lisbon",
        value: "lisbon",
      },
      {
        label: "Porto",
        value: "porto",
      },
      {
        label: "Coimbra",
        value: "coimbra",
      },
    ],
    placeholder: "Choose an office",
    size: "large",
    inverted: false,
    defaultValue: "porto",
    description: "Select an office for in-person appointments.",
  },
  render: (args) => <SelectExample {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const select = canvas.getByRole("combobox", { name: String(args.label) });
    const option = canvas.getByRole("option", { name: "Lisbon" });
    await userEvent.selectOptions(select, option);
    await expect(select).toHaveValue("lisbon");
  },
};

export const LargeLightFlatPresetWithError: Story = {
  args: {
    label: "Office location",
    name: "office",
    options: [
      {
        label: "Lisbon",
        value: "lisbon",
      },
      {
        label: "Porto",
        value: "porto",
      },
      {
        label: "Coimbra",
        value: "coimbra",
      },
    ],
    placeholder: "Choose an office",
    size: "large",
    inverted: false,
    defaultValue: "porto",
    error: "Select an office for in-person appointments.",
  },
  render: (args) => <SelectExample {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const select = canvas.getByRole("combobox", { name: String(args.label) });
    const option = canvas.getByRole("option", { name: "Lisbon" });
    await userEvent.selectOptions(select, option);
    await expect(select).toHaveValue("lisbon");
  },
};

export const LargeLightFlatDisabledPresetWithHint: Story = {
  args: {
    label: "Office location",
    name: "office",
    options: [
      {
        label: "Lisbon",
        value: "lisbon",
      },
      {
        label: "Porto",
        value: "porto",
      },
      {
        label: "Coimbra",
        value: "coimbra",
      },
    ],
    placeholder: "Choose an office",
    size: "large",
    inverted: false,
    disabled: true,
    defaultValue: "porto",
    description: "Select an office for in-person appointments.",
  },
  render: (args) => <SelectExample {...args} />,
  play: async ({ args, canvas }) => {
    const select = canvas.getByRole("combobox", { name: String(args.label) });
    await expect(select).toBeDisabled();
  },
};

export const LargeLightFlatDisabledPresetWithError: Story = {
  args: {
    label: "Office location",
    name: "office",
    options: [
      {
        label: "Lisbon",
        value: "lisbon",
      },
      {
        label: "Porto",
        value: "porto",
      },
      {
        label: "Coimbra",
        value: "coimbra",
      },
    ],
    placeholder: "Choose an office",
    size: "large",
    inverted: false,
    disabled: true,
    defaultValue: "porto",
    error: "Select an office for in-person appointments.",
  },
  render: (args) => <SelectExample {...args} />,
  play: async ({ args, canvas }) => {
    const select = canvas.getByRole("combobox", { name: String(args.label) });
    await expect(select).toBeDisabled();
  },
};

export const LargeLightGroupedEmptyRequiredWithHint: Story = {
  args: {
    label: "Office location",
    name: "office",
    options: [
      {
        label: "Available offices",
        options: [
          {
            label: "Lisbon",
            value: "lisbon",
          },
          {
            label: "Porto",
            value: "porto",
          },
          {
            label: "Coimbra",
            value: "coimbra",
          },
        ],
      },
    ],
    placeholder: "Choose an office",
    size: "large",
    inverted: false,
    required: true,
    description: "Select an office for in-person appointments.",
  },
  render: (args) => <SelectExample {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const select = canvas.getByRole("combobox", { name: String(args.label) });
    await expect(select).toBeRequired();
    const option = canvas.getByRole("option", { name: "Lisbon" });
    await userEvent.selectOptions(select, option);
    await expect(select).toHaveValue("lisbon");
  },
};

export const LargeLightGroupedEmptyRequiredWithError: Story = {
  args: {
    label: "Office location",
    name: "office",
    options: [
      {
        label: "Available offices",
        options: [
          {
            label: "Lisbon",
            value: "lisbon",
          },
          {
            label: "Porto",
            value: "porto",
          },
          {
            label: "Coimbra",
            value: "coimbra",
          },
        ],
      },
    ],
    placeholder: "Choose an office",
    size: "large",
    inverted: false,
    required: true,
    error: "Select an office for in-person appointments.",
  },
  render: (args) => <SelectExample {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const select = canvas.getByRole("combobox", { name: String(args.label) });
    await expect(select).toBeRequired();
    const option = canvas.getByRole("option", { name: "Lisbon" });
    await userEvent.selectOptions(select, option);
    await expect(select).toHaveValue("lisbon");
  },
};

export const LargeLightGroupedPresetWithHint: Story = {
  args: {
    label: "Office location",
    name: "office",
    options: [
      {
        label: "Available offices",
        options: [
          {
            label: "Lisbon",
            value: "lisbon",
          },
          {
            label: "Porto",
            value: "porto",
          },
          {
            label: "Coimbra",
            value: "coimbra",
          },
        ],
      },
    ],
    placeholder: "Choose an office",
    size: "large",
    inverted: false,
    defaultValue: "porto",
    description: "Select an office for in-person appointments.",
  },
  render: (args) => <SelectExample {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const select = canvas.getByRole("combobox", { name: String(args.label) });
    const option = canvas.getByRole("option", { name: "Lisbon" });
    await userEvent.selectOptions(select, option);
    await expect(select).toHaveValue("lisbon");
  },
};

export const LargeLightGroupedPresetWithError: Story = {
  args: {
    label: "Office location",
    name: "office",
    options: [
      {
        label: "Available offices",
        options: [
          {
            label: "Lisbon",
            value: "lisbon",
          },
          {
            label: "Porto",
            value: "porto",
          },
          {
            label: "Coimbra",
            value: "coimbra",
          },
        ],
      },
    ],
    placeholder: "Choose an office",
    size: "large",
    inverted: false,
    defaultValue: "porto",
    error: "Select an office for in-person appointments.",
  },
  render: (args) => <SelectExample {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const select = canvas.getByRole("combobox", { name: String(args.label) });
    const option = canvas.getByRole("option", { name: "Lisbon" });
    await userEvent.selectOptions(select, option);
    await expect(select).toHaveValue("lisbon");
  },
};

export const LargeLightGroupedDisabledPresetWithHint: Story = {
  args: {
    label: "Office location",
    name: "office",
    options: [
      {
        label: "Available offices",
        options: [
          {
            label: "Lisbon",
            value: "lisbon",
          },
          {
            label: "Porto",
            value: "porto",
          },
          {
            label: "Coimbra",
            value: "coimbra",
          },
        ],
      },
    ],
    placeholder: "Choose an office",
    size: "large",
    inverted: false,
    disabled: true,
    defaultValue: "porto",
    description: "Select an office for in-person appointments.",
  },
  render: (args) => <SelectExample {...args} />,
  play: async ({ args, canvas }) => {
    const select = canvas.getByRole("combobox", { name: String(args.label) });
    await expect(select).toBeDisabled();
  },
};

export const LargeLightGroupedDisabledPresetWithError: Story = {
  args: {
    label: "Office location",
    name: "office",
    options: [
      {
        label: "Available offices",
        options: [
          {
            label: "Lisbon",
            value: "lisbon",
          },
          {
            label: "Porto",
            value: "porto",
          },
          {
            label: "Coimbra",
            value: "coimbra",
          },
        ],
      },
    ],
    placeholder: "Choose an office",
    size: "large",
    inverted: false,
    disabled: true,
    defaultValue: "porto",
    error: "Select an office for in-person appointments.",
  },
  render: (args) => <SelectExample {...args} />,
  play: async ({ args, canvas }) => {
    const select = canvas.getByRole("combobox", { name: String(args.label) });
    await expect(select).toBeDisabled();
  },
};

export const LargeLightUnavailableEmptyRequiredWithHint: Story = {
  args: {
    label: "Office location",
    name: "office",
    options: [
      {
        label: "Lisbon",
        value: "lisbon",
      },
      {
        label: "Porto",
        value: "porto",
      },
      {
        label: "Coimbra",
        value: "coimbra",
        disabled: true,
      },
    ],
    placeholder: "Choose an office",
    size: "large",
    inverted: false,
    required: true,
    description: "Select an office for in-person appointments.",
  },
  render: (args) => <SelectExample {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const select = canvas.getByRole("combobox", { name: String(args.label) });
    await expect(select).toBeRequired();
    const option = canvas.getByRole("option", { name: "Lisbon" });
    await userEvent.selectOptions(select, option);
    await expect(select).toHaveValue("lisbon");
  },
};

export const LargeLightUnavailableEmptyRequiredWithError: Story = {
  args: {
    label: "Office location",
    name: "office",
    options: [
      {
        label: "Lisbon",
        value: "lisbon",
      },
      {
        label: "Porto",
        value: "porto",
      },
      {
        label: "Coimbra",
        value: "coimbra",
        disabled: true,
      },
    ],
    placeholder: "Choose an office",
    size: "large",
    inverted: false,
    required: true,
    error: "Select an office for in-person appointments.",
  },
  render: (args) => <SelectExample {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const select = canvas.getByRole("combobox", { name: String(args.label) });
    await expect(select).toBeRequired();
    const option = canvas.getByRole("option", { name: "Lisbon" });
    await userEvent.selectOptions(select, option);
    await expect(select).toHaveValue("lisbon");
  },
};

export const LargeLightUnavailablePresetWithHint: Story = {
  args: {
    label: "Office location",
    name: "office",
    options: [
      {
        label: "Lisbon",
        value: "lisbon",
      },
      {
        label: "Porto",
        value: "porto",
      },
      {
        label: "Coimbra",
        value: "coimbra",
        disabled: true,
      },
    ],
    placeholder: "Choose an office",
    size: "large",
    inverted: false,
    defaultValue: "porto",
    description: "Select an office for in-person appointments.",
  },
  render: (args) => <SelectExample {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const select = canvas.getByRole("combobox", { name: String(args.label) });
    const option = canvas.getByRole("option", { name: "Lisbon" });
    await userEvent.selectOptions(select, option);
    await expect(select).toHaveValue("lisbon");
  },
};

export const LargeLightUnavailablePresetWithError: Story = {
  args: {
    label: "Office location",
    name: "office",
    options: [
      {
        label: "Lisbon",
        value: "lisbon",
      },
      {
        label: "Porto",
        value: "porto",
      },
      {
        label: "Coimbra",
        value: "coimbra",
        disabled: true,
      },
    ],
    placeholder: "Choose an office",
    size: "large",
    inverted: false,
    defaultValue: "porto",
    error: "Select an office for in-person appointments.",
  },
  render: (args) => <SelectExample {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const select = canvas.getByRole("combobox", { name: String(args.label) });
    const option = canvas.getByRole("option", { name: "Lisbon" });
    await userEvent.selectOptions(select, option);
    await expect(select).toHaveValue("lisbon");
  },
};

export const LargeLightUnavailableDisabledPresetWithHint: Story = {
  args: {
    label: "Office location",
    name: "office",
    options: [
      {
        label: "Lisbon",
        value: "lisbon",
      },
      {
        label: "Porto",
        value: "porto",
      },
      {
        label: "Coimbra",
        value: "coimbra",
        disabled: true,
      },
    ],
    placeholder: "Choose an office",
    size: "large",
    inverted: false,
    disabled: true,
    defaultValue: "porto",
    description: "Select an office for in-person appointments.",
  },
  render: (args) => <SelectExample {...args} />,
  play: async ({ args, canvas }) => {
    const select = canvas.getByRole("combobox", { name: String(args.label) });
    await expect(select).toBeDisabled();
  },
};

export const LargeLightUnavailableDisabledPresetWithError: Story = {
  args: {
    label: "Office location",
    name: "office",
    options: [
      {
        label: "Lisbon",
        value: "lisbon",
      },
      {
        label: "Porto",
        value: "porto",
      },
      {
        label: "Coimbra",
        value: "coimbra",
        disabled: true,
      },
    ],
    placeholder: "Choose an office",
    size: "large",
    inverted: false,
    disabled: true,
    defaultValue: "porto",
    error: "Select an office for in-person appointments.",
  },
  render: (args) => <SelectExample {...args} />,
  play: async ({ args, canvas }) => {
    const select = canvas.getByRole("combobox", { name: String(args.label) });
    await expect(select).toBeDisabled();
  },
};

export const LargeInvertedFlatEmptyRequiredWithHint: Story = {
  args: {
    label: "Office location",
    name: "office",
    options: [
      {
        label: "Lisbon",
        value: "lisbon",
      },
      {
        label: "Porto",
        value: "porto",
      },
      {
        label: "Coimbra",
        value: "coimbra",
      },
    ],
    placeholder: "Choose an office",
    size: "large",
    inverted: true,
    required: true,
    description: "Select an office for in-person appointments.",
  },
  render: (args) => <SelectExample {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const select = canvas.getByRole("combobox", { name: String(args.label) });
    await expect(select).toBeRequired();
    const option = canvas.getByRole("option", { name: "Lisbon" });
    await userEvent.selectOptions(select, option);
    await expect(select).toHaveValue("lisbon");
  },
};

export const LargeInvertedFlatEmptyRequiredWithError: Story = {
  args: {
    label: "Office location",
    name: "office",
    options: [
      {
        label: "Lisbon",
        value: "lisbon",
      },
      {
        label: "Porto",
        value: "porto",
      },
      {
        label: "Coimbra",
        value: "coimbra",
      },
    ],
    placeholder: "Choose an office",
    size: "large",
    inverted: true,
    required: true,
    error: "Select an office for in-person appointments.",
  },
  render: (args) => <SelectExample {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const select = canvas.getByRole("combobox", { name: String(args.label) });
    await expect(select).toBeRequired();
    const option = canvas.getByRole("option", { name: "Lisbon" });
    await userEvent.selectOptions(select, option);
    await expect(select).toHaveValue("lisbon");
  },
};

export const LargeInvertedFlatPresetWithHint: Story = {
  args: {
    label: "Office location",
    name: "office",
    options: [
      {
        label: "Lisbon",
        value: "lisbon",
      },
      {
        label: "Porto",
        value: "porto",
      },
      {
        label: "Coimbra",
        value: "coimbra",
      },
    ],
    placeholder: "Choose an office",
    size: "large",
    inverted: true,
    defaultValue: "porto",
    description: "Select an office for in-person appointments.",
  },
  render: (args) => <SelectExample {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const select = canvas.getByRole("combobox", { name: String(args.label) });
    const option = canvas.getByRole("option", { name: "Lisbon" });
    await userEvent.selectOptions(select, option);
    await expect(select).toHaveValue("lisbon");
  },
};

export const LargeInvertedFlatPresetWithError: Story = {
  args: {
    label: "Office location",
    name: "office",
    options: [
      {
        label: "Lisbon",
        value: "lisbon",
      },
      {
        label: "Porto",
        value: "porto",
      },
      {
        label: "Coimbra",
        value: "coimbra",
      },
    ],
    placeholder: "Choose an office",
    size: "large",
    inverted: true,
    defaultValue: "porto",
    error: "Select an office for in-person appointments.",
  },
  render: (args) => <SelectExample {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const select = canvas.getByRole("combobox", { name: String(args.label) });
    const option = canvas.getByRole("option", { name: "Lisbon" });
    await userEvent.selectOptions(select, option);
    await expect(select).toHaveValue("lisbon");
  },
};

export const LargeInvertedFlatDisabledPresetWithHint: Story = {
  args: {
    label: "Office location",
    name: "office",
    options: [
      {
        label: "Lisbon",
        value: "lisbon",
      },
      {
        label: "Porto",
        value: "porto",
      },
      {
        label: "Coimbra",
        value: "coimbra",
      },
    ],
    placeholder: "Choose an office",
    size: "large",
    inverted: true,
    disabled: true,
    defaultValue: "porto",
    description: "Select an office for in-person appointments.",
  },
  render: (args) => <SelectExample {...args} />,
  play: async ({ args, canvas }) => {
    const select = canvas.getByRole("combobox", { name: String(args.label) });
    await expect(select).toBeDisabled();
  },
};

export const LargeInvertedFlatDisabledPresetWithError: Story = {
  args: {
    label: "Office location",
    name: "office",
    options: [
      {
        label: "Lisbon",
        value: "lisbon",
      },
      {
        label: "Porto",
        value: "porto",
      },
      {
        label: "Coimbra",
        value: "coimbra",
      },
    ],
    placeholder: "Choose an office",
    size: "large",
    inverted: true,
    disabled: true,
    defaultValue: "porto",
    error: "Select an office for in-person appointments.",
  },
  render: (args) => <SelectExample {...args} />,
  play: async ({ args, canvas }) => {
    const select = canvas.getByRole("combobox", { name: String(args.label) });
    await expect(select).toBeDisabled();
  },
};

export const LargeInvertedGroupedEmptyRequiredWithHint: Story = {
  args: {
    label: "Office location",
    name: "office",
    options: [
      {
        label: "Available offices",
        options: [
          {
            label: "Lisbon",
            value: "lisbon",
          },
          {
            label: "Porto",
            value: "porto",
          },
          {
            label: "Coimbra",
            value: "coimbra",
          },
        ],
      },
    ],
    placeholder: "Choose an office",
    size: "large",
    inverted: true,
    required: true,
    description: "Select an office for in-person appointments.",
  },
  render: (args) => <SelectExample {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const select = canvas.getByRole("combobox", { name: String(args.label) });
    await expect(select).toBeRequired();
    const option = canvas.getByRole("option", { name: "Lisbon" });
    await userEvent.selectOptions(select, option);
    await expect(select).toHaveValue("lisbon");
  },
};

export const LargeInvertedGroupedEmptyRequiredWithError: Story = {
  args: {
    label: "Office location",
    name: "office",
    options: [
      {
        label: "Available offices",
        options: [
          {
            label: "Lisbon",
            value: "lisbon",
          },
          {
            label: "Porto",
            value: "porto",
          },
          {
            label: "Coimbra",
            value: "coimbra",
          },
        ],
      },
    ],
    placeholder: "Choose an office",
    size: "large",
    inverted: true,
    required: true,
    error: "Select an office for in-person appointments.",
  },
  render: (args) => <SelectExample {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const select = canvas.getByRole("combobox", { name: String(args.label) });
    await expect(select).toBeRequired();
    const option = canvas.getByRole("option", { name: "Lisbon" });
    await userEvent.selectOptions(select, option);
    await expect(select).toHaveValue("lisbon");
  },
};

export const LargeInvertedGroupedPresetWithHint: Story = {
  args: {
    label: "Office location",
    name: "office",
    options: [
      {
        label: "Available offices",
        options: [
          {
            label: "Lisbon",
            value: "lisbon",
          },
          {
            label: "Porto",
            value: "porto",
          },
          {
            label: "Coimbra",
            value: "coimbra",
          },
        ],
      },
    ],
    placeholder: "Choose an office",
    size: "large",
    inverted: true,
    defaultValue: "porto",
    description: "Select an office for in-person appointments.",
  },
  render: (args) => <SelectExample {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const select = canvas.getByRole("combobox", { name: String(args.label) });
    const option = canvas.getByRole("option", { name: "Lisbon" });
    await userEvent.selectOptions(select, option);
    await expect(select).toHaveValue("lisbon");
  },
};

export const LargeInvertedGroupedPresetWithError: Story = {
  args: {
    label: "Office location",
    name: "office",
    options: [
      {
        label: "Available offices",
        options: [
          {
            label: "Lisbon",
            value: "lisbon",
          },
          {
            label: "Porto",
            value: "porto",
          },
          {
            label: "Coimbra",
            value: "coimbra",
          },
        ],
      },
    ],
    placeholder: "Choose an office",
    size: "large",
    inverted: true,
    defaultValue: "porto",
    error: "Select an office for in-person appointments.",
  },
  render: (args) => <SelectExample {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const select = canvas.getByRole("combobox", { name: String(args.label) });
    const option = canvas.getByRole("option", { name: "Lisbon" });
    await userEvent.selectOptions(select, option);
    await expect(select).toHaveValue("lisbon");
  },
};

export const LargeInvertedGroupedDisabledPresetWithHint: Story = {
  args: {
    label: "Office location",
    name: "office",
    options: [
      {
        label: "Available offices",
        options: [
          {
            label: "Lisbon",
            value: "lisbon",
          },
          {
            label: "Porto",
            value: "porto",
          },
          {
            label: "Coimbra",
            value: "coimbra",
          },
        ],
      },
    ],
    placeholder: "Choose an office",
    size: "large",
    inverted: true,
    disabled: true,
    defaultValue: "porto",
    description: "Select an office for in-person appointments.",
  },
  render: (args) => <SelectExample {...args} />,
  play: async ({ args, canvas }) => {
    const select = canvas.getByRole("combobox", { name: String(args.label) });
    await expect(select).toBeDisabled();
  },
};

export const LargeInvertedGroupedDisabledPresetWithError: Story = {
  args: {
    label: "Office location",
    name: "office",
    options: [
      {
        label: "Available offices",
        options: [
          {
            label: "Lisbon",
            value: "lisbon",
          },
          {
            label: "Porto",
            value: "porto",
          },
          {
            label: "Coimbra",
            value: "coimbra",
          },
        ],
      },
    ],
    placeholder: "Choose an office",
    size: "large",
    inverted: true,
    disabled: true,
    defaultValue: "porto",
    error: "Select an office for in-person appointments.",
  },
  render: (args) => <SelectExample {...args} />,
  play: async ({ args, canvas }) => {
    const select = canvas.getByRole("combobox", { name: String(args.label) });
    await expect(select).toBeDisabled();
  },
};

export const LargeInvertedUnavailableEmptyRequiredWithHint: Story = {
  args: {
    label: "Office location",
    name: "office",
    options: [
      {
        label: "Lisbon",
        value: "lisbon",
      },
      {
        label: "Porto",
        value: "porto",
      },
      {
        label: "Coimbra",
        value: "coimbra",
        disabled: true,
      },
    ],
    placeholder: "Choose an office",
    size: "large",
    inverted: true,
    required: true,
    description: "Select an office for in-person appointments.",
  },
  render: (args) => <SelectExample {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const select = canvas.getByRole("combobox", { name: String(args.label) });
    await expect(select).toBeRequired();
    const option = canvas.getByRole("option", { name: "Lisbon" });
    await userEvent.selectOptions(select, option);
    await expect(select).toHaveValue("lisbon");
  },
};

export const LargeInvertedUnavailableEmptyRequiredWithError: Story = {
  args: {
    label: "Office location",
    name: "office",
    options: [
      {
        label: "Lisbon",
        value: "lisbon",
      },
      {
        label: "Porto",
        value: "porto",
      },
      {
        label: "Coimbra",
        value: "coimbra",
        disabled: true,
      },
    ],
    placeholder: "Choose an office",
    size: "large",
    inverted: true,
    required: true,
    error: "Select an office for in-person appointments.",
  },
  render: (args) => <SelectExample {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const select = canvas.getByRole("combobox", { name: String(args.label) });
    await expect(select).toBeRequired();
    const option = canvas.getByRole("option", { name: "Lisbon" });
    await userEvent.selectOptions(select, option);
    await expect(select).toHaveValue("lisbon");
  },
};

export const LargeInvertedUnavailablePresetWithHint: Story = {
  args: {
    label: "Office location",
    name: "office",
    options: [
      {
        label: "Lisbon",
        value: "lisbon",
      },
      {
        label: "Porto",
        value: "porto",
      },
      {
        label: "Coimbra",
        value: "coimbra",
        disabled: true,
      },
    ],
    placeholder: "Choose an office",
    size: "large",
    inverted: true,
    defaultValue: "porto",
    description: "Select an office for in-person appointments.",
  },
  render: (args) => <SelectExample {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const select = canvas.getByRole("combobox", { name: String(args.label) });
    const option = canvas.getByRole("option", { name: "Lisbon" });
    await userEvent.selectOptions(select, option);
    await expect(select).toHaveValue("lisbon");
  },
};

export const LargeInvertedUnavailablePresetWithError: Story = {
  args: {
    label: "Office location",
    name: "office",
    options: [
      {
        label: "Lisbon",
        value: "lisbon",
      },
      {
        label: "Porto",
        value: "porto",
      },
      {
        label: "Coimbra",
        value: "coimbra",
        disabled: true,
      },
    ],
    placeholder: "Choose an office",
    size: "large",
    inverted: true,
    defaultValue: "porto",
    error: "Select an office for in-person appointments.",
  },
  render: (args) => <SelectExample {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const select = canvas.getByRole("combobox", { name: String(args.label) });
    const option = canvas.getByRole("option", { name: "Lisbon" });
    await userEvent.selectOptions(select, option);
    await expect(select).toHaveValue("lisbon");
  },
};

export const LargeInvertedUnavailableDisabledPresetWithHint: Story = {
  args: {
    label: "Office location",
    name: "office",
    options: [
      {
        label: "Lisbon",
        value: "lisbon",
      },
      {
        label: "Porto",
        value: "porto",
      },
      {
        label: "Coimbra",
        value: "coimbra",
        disabled: true,
      },
    ],
    placeholder: "Choose an office",
    size: "large",
    inverted: true,
    disabled: true,
    defaultValue: "porto",
    description: "Select an office for in-person appointments.",
  },
  render: (args) => <SelectExample {...args} />,
  play: async ({ args, canvas }) => {
    const select = canvas.getByRole("combobox", { name: String(args.label) });
    await expect(select).toBeDisabled();
  },
};

export const LargeInvertedUnavailableDisabledPresetWithError: Story = {
  args: {
    label: "Office location",
    name: "office",
    options: [
      {
        label: "Lisbon",
        value: "lisbon",
      },
      {
        label: "Porto",
        value: "porto",
      },
      {
        label: "Coimbra",
        value: "coimbra",
        disabled: true,
      },
    ],
    placeholder: "Choose an office",
    size: "large",
    inverted: true,
    disabled: true,
    defaultValue: "porto",
    error: "Select an office for in-person appointments.",
  },
  render: (args) => <SelectExample {...args} />,
  play: async ({ args, canvas }) => {
    const select = canvas.getByRole("combobox", { name: String(args.label) });
    await expect(select).toBeDisabled();
  },
};
