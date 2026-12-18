import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from "storybook/test";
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

// Prop permutations
export const LightShowHexEnabledWarmPresetsNoMessage: Story = {
  args: {
    label: "Project accent",
    name: "accent",
    defaultValue: "#39678d",
    inverted: false,
    showValue: true,
    presets: [
      {
        label: "Apricot",
        value: "#eb9952",
      },
      {
        label: "Clay",
        value: "#a34135",
      },
    ],
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Colorpicker {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const preset = canvas.getByRole("button", { name: "Apricot" });
    await userEvent.click(preset);
    await expect(preset).toHaveAttribute("aria-pressed", "true");
    await expect(canvas.getByLabelText(args.label)).toHaveValue("#eb9952");
  },
};

export const LightShowHexEnabledWarmPresetsWithHint: Story = {
  args: {
    label: "Project accent",
    name: "accent",
    defaultValue: "#39678d",
    inverted: false,
    showValue: true,
    presets: [
      {
        label: "Apricot",
        value: "#eb9952",
      },
      {
        label: "Clay",
        value: "#a34135",
      },
    ],
    description: "Used in the header and project navigation.",
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Colorpicker {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const preset = canvas.getByRole("button", { name: "Apricot" });
    await userEvent.click(preset);
    await expect(preset).toHaveAttribute("aria-pressed", "true");
    await expect(canvas.getByLabelText(args.label)).toHaveValue("#eb9952");
  },
};

export const LightShowHexEnabledWarmPresetsWithError: Story = {
  args: {
    label: "Project accent",
    name: "accent",
    defaultValue: "#39678d",
    inverted: false,
    showValue: true,
    presets: [
      {
        label: "Apricot",
        value: "#eb9952",
      },
      {
        label: "Clay",
        value: "#a34135",
      },
    ],
    error: "Choose an accent from the project palette.",
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Colorpicker {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const preset = canvas.getByRole("button", { name: "Apricot" });
    await userEvent.click(preset);
    await expect(preset).toHaveAttribute("aria-pressed", "true");
    await expect(canvas.getByLabelText(args.label)).toHaveValue("#eb9952");
  },
};

export const LightShowHexEnabledCoolPresetsNoMessage: Story = {
  args: {
    label: "Project accent",
    name: "accent",
    defaultValue: "#39678d",
    inverted: false,
    showValue: true,
    presets: [
      {
        label: "Lagoon",
        value: "#248e86",
      },
      {
        label: "Indigo",
        value: "#413b82",
      },
    ],
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Colorpicker {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const preset = canvas.getByRole("button", { name: "Lagoon" });
    await userEvent.click(preset);
    await expect(preset).toHaveAttribute("aria-pressed", "true");
    await expect(canvas.getByLabelText(args.label)).toHaveValue("#248e86");
  },
};

export const LightShowHexEnabledCoolPresetsWithHint: Story = {
  args: {
    label: "Project accent",
    name: "accent",
    defaultValue: "#39678d",
    inverted: false,
    showValue: true,
    presets: [
      {
        label: "Lagoon",
        value: "#248e86",
      },
      {
        label: "Indigo",
        value: "#413b82",
      },
    ],
    description: "Used in the header and project navigation.",
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Colorpicker {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const preset = canvas.getByRole("button", { name: "Lagoon" });
    await userEvent.click(preset);
    await expect(preset).toHaveAttribute("aria-pressed", "true");
    await expect(canvas.getByLabelText(args.label)).toHaveValue("#248e86");
  },
};

export const LightShowHexEnabledCoolPresetsWithError: Story = {
  args: {
    label: "Project accent",
    name: "accent",
    defaultValue: "#39678d",
    inverted: false,
    showValue: true,
    presets: [
      {
        label: "Lagoon",
        value: "#248e86",
      },
      {
        label: "Indigo",
        value: "#413b82",
      },
    ],
    error: "Choose an accent from the project palette.",
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Colorpicker {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const preset = canvas.getByRole("button", { name: "Lagoon" });
    await userEvent.click(preset);
    await expect(preset).toHaveAttribute("aria-pressed", "true");
    await expect(canvas.getByLabelText(args.label)).toHaveValue("#248e86");
  },
};

export const LightShowHexEnabledSelectedPresetNoMessage: Story = {
  args: {
    label: "Project accent",
    name: "accent",
    defaultValue: "#39678d",
    inverted: false,
    showValue: true,
    presets: [
      {
        label: "Ocean",
        value: "#39678d",
      },
      {
        label: "Forest",
        value: "#287347",
      },
    ],
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Colorpicker {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const preset = canvas.getByRole("button", { name: "Forest" });
    await userEvent.click(preset);
    await expect(preset).toHaveAttribute("aria-pressed", "true");
    await expect(canvas.getByLabelText(args.label)).toHaveValue("#287347");
  },
};

export const LightShowHexEnabledSelectedPresetWithHint: Story = {
  args: {
    label: "Project accent",
    name: "accent",
    defaultValue: "#39678d",
    inverted: false,
    showValue: true,
    presets: [
      {
        label: "Ocean",
        value: "#39678d",
      },
      {
        label: "Forest",
        value: "#287347",
      },
    ],
    description: "Used in the header and project navigation.",
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Colorpicker {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const preset = canvas.getByRole("button", { name: "Forest" });
    await userEvent.click(preset);
    await expect(preset).toHaveAttribute("aria-pressed", "true");
    await expect(canvas.getByLabelText(args.label)).toHaveValue("#287347");
  },
};

export const LightShowHexEnabledSelectedPresetWithError: Story = {
  args: {
    label: "Project accent",
    name: "accent",
    defaultValue: "#39678d",
    inverted: false,
    showValue: true,
    presets: [
      {
        label: "Ocean",
        value: "#39678d",
      },
      {
        label: "Forest",
        value: "#287347",
      },
    ],
    error: "Choose an accent from the project palette.",
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Colorpicker {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const preset = canvas.getByRole("button", { name: "Forest" });
    await userEvent.click(preset);
    await expect(preset).toHaveAttribute("aria-pressed", "true");
    await expect(canvas.getByLabelText(args.label)).toHaveValue("#287347");
  },
};

export const LightShowHexDisabledWarmPresetsNoMessage: Story = {
  args: {
    label: "Project accent",
    name: "accent",
    defaultValue: "#39678d",
    inverted: false,
    showValue: true,
    disabled: true,
    presets: [
      {
        label: "Apricot",
        value: "#eb9952",
      },
      {
        label: "Clay",
        value: "#a34135",
      },
    ],
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Colorpicker {...args} />
    </div>
  ),
  play: async ({ canvas }) => {
    const preset = canvas.getByRole("button", { name: "Apricot" });
    await expect(preset).toBeDisabled();
  },
};

export const LightShowHexDisabledWarmPresetsWithHint: Story = {
  args: {
    label: "Project accent",
    name: "accent",
    defaultValue: "#39678d",
    inverted: false,
    showValue: true,
    disabled: true,
    presets: [
      {
        label: "Apricot",
        value: "#eb9952",
      },
      {
        label: "Clay",
        value: "#a34135",
      },
    ],
    description: "Used in the header and project navigation.",
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Colorpicker {...args} />
    </div>
  ),
  play: async ({ canvas }) => {
    const preset = canvas.getByRole("button", { name: "Apricot" });
    await expect(preset).toBeDisabled();
  },
};

export const LightShowHexDisabledWarmPresetsWithError: Story = {
  args: {
    label: "Project accent",
    name: "accent",
    defaultValue: "#39678d",
    inverted: false,
    showValue: true,
    disabled: true,
    presets: [
      {
        label: "Apricot",
        value: "#eb9952",
      },
      {
        label: "Clay",
        value: "#a34135",
      },
    ],
    error: "Choose an accent from the project palette.",
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Colorpicker {...args} />
    </div>
  ),
  play: async ({ canvas }) => {
    const preset = canvas.getByRole("button", { name: "Apricot" });
    await expect(preset).toBeDisabled();
  },
};

export const LightShowHexDisabledCoolPresetsNoMessage: Story = {
  args: {
    label: "Project accent",
    name: "accent",
    defaultValue: "#39678d",
    inverted: false,
    showValue: true,
    disabled: true,
    presets: [
      {
        label: "Lagoon",
        value: "#248e86",
      },
      {
        label: "Indigo",
        value: "#413b82",
      },
    ],
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Colorpicker {...args} />
    </div>
  ),
  play: async ({ canvas }) => {
    const preset = canvas.getByRole("button", { name: "Lagoon" });
    await expect(preset).toBeDisabled();
  },
};

export const LightShowHexDisabledCoolPresetsWithHint: Story = {
  args: {
    label: "Project accent",
    name: "accent",
    defaultValue: "#39678d",
    inverted: false,
    showValue: true,
    disabled: true,
    presets: [
      {
        label: "Lagoon",
        value: "#248e86",
      },
      {
        label: "Indigo",
        value: "#413b82",
      },
    ],
    description: "Used in the header and project navigation.",
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Colorpicker {...args} />
    </div>
  ),
  play: async ({ canvas }) => {
    const preset = canvas.getByRole("button", { name: "Lagoon" });
    await expect(preset).toBeDisabled();
  },
};

export const LightShowHexDisabledCoolPresetsWithError: Story = {
  args: {
    label: "Project accent",
    name: "accent",
    defaultValue: "#39678d",
    inverted: false,
    showValue: true,
    disabled: true,
    presets: [
      {
        label: "Lagoon",
        value: "#248e86",
      },
      {
        label: "Indigo",
        value: "#413b82",
      },
    ],
    error: "Choose an accent from the project palette.",
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Colorpicker {...args} />
    </div>
  ),
  play: async ({ canvas }) => {
    const preset = canvas.getByRole("button", { name: "Lagoon" });
    await expect(preset).toBeDisabled();
  },
};

export const LightShowHexDisabledSelectedPresetNoMessage: Story = {
  args: {
    label: "Project accent",
    name: "accent",
    defaultValue: "#39678d",
    inverted: false,
    showValue: true,
    disabled: true,
    presets: [
      {
        label: "Ocean",
        value: "#39678d",
      },
      {
        label: "Forest",
        value: "#287347",
      },
    ],
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Colorpicker {...args} />
    </div>
  ),
  play: async ({ canvas }) => {
    const preset = canvas.getByRole("button", { name: "Forest" });
    await expect(preset).toBeDisabled();
  },
};

export const LightShowHexDisabledSelectedPresetWithHint: Story = {
  args: {
    label: "Project accent",
    name: "accent",
    defaultValue: "#39678d",
    inverted: false,
    showValue: true,
    disabled: true,
    presets: [
      {
        label: "Ocean",
        value: "#39678d",
      },
      {
        label: "Forest",
        value: "#287347",
      },
    ],
    description: "Used in the header and project navigation.",
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Colorpicker {...args} />
    </div>
  ),
  play: async ({ canvas }) => {
    const preset = canvas.getByRole("button", { name: "Forest" });
    await expect(preset).toBeDisabled();
  },
};

export const LightShowHexDisabledSelectedPresetWithError: Story = {
  args: {
    label: "Project accent",
    name: "accent",
    defaultValue: "#39678d",
    inverted: false,
    showValue: true,
    disabled: true,
    presets: [
      {
        label: "Ocean",
        value: "#39678d",
      },
      {
        label: "Forest",
        value: "#287347",
      },
    ],
    error: "Choose an accent from the project palette.",
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Colorpicker {...args} />
    </div>
  ),
  play: async ({ canvas }) => {
    const preset = canvas.getByRole("button", { name: "Forest" });
    await expect(preset).toBeDisabled();
  },
};

export const LightHideHexEnabledWarmPresetsNoMessage: Story = {
  args: {
    label: "Project accent",
    name: "accent",
    defaultValue: "#39678d",
    inverted: false,
    showValue: false,
    presets: [
      {
        label: "Apricot",
        value: "#eb9952",
      },
      {
        label: "Clay",
        value: "#a34135",
      },
    ],
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Colorpicker {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const preset = canvas.getByRole("button", { name: "Apricot" });
    await userEvent.click(preset);
    await expect(preset).toHaveAttribute("aria-pressed", "true");
    await expect(canvas.getByLabelText(args.label)).toHaveValue("#eb9952");
  },
};

export const LightHideHexEnabledWarmPresetsWithHint: Story = {
  args: {
    label: "Project accent",
    name: "accent",
    defaultValue: "#39678d",
    inverted: false,
    showValue: false,
    presets: [
      {
        label: "Apricot",
        value: "#eb9952",
      },
      {
        label: "Clay",
        value: "#a34135",
      },
    ],
    description: "Used in the header and project navigation.",
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Colorpicker {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const preset = canvas.getByRole("button", { name: "Apricot" });
    await userEvent.click(preset);
    await expect(preset).toHaveAttribute("aria-pressed", "true");
    await expect(canvas.getByLabelText(args.label)).toHaveValue("#eb9952");
  },
};

export const LightHideHexEnabledWarmPresetsWithError: Story = {
  args: {
    label: "Project accent",
    name: "accent",
    defaultValue: "#39678d",
    inverted: false,
    showValue: false,
    presets: [
      {
        label: "Apricot",
        value: "#eb9952",
      },
      {
        label: "Clay",
        value: "#a34135",
      },
    ],
    error: "Choose an accent from the project palette.",
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Colorpicker {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const preset = canvas.getByRole("button", { name: "Apricot" });
    await userEvent.click(preset);
    await expect(preset).toHaveAttribute("aria-pressed", "true");
    await expect(canvas.getByLabelText(args.label)).toHaveValue("#eb9952");
  },
};

export const LightHideHexEnabledCoolPresetsNoMessage: Story = {
  args: {
    label: "Project accent",
    name: "accent",
    defaultValue: "#39678d",
    inverted: false,
    showValue: false,
    presets: [
      {
        label: "Lagoon",
        value: "#248e86",
      },
      {
        label: "Indigo",
        value: "#413b82",
      },
    ],
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Colorpicker {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const preset = canvas.getByRole("button", { name: "Lagoon" });
    await userEvent.click(preset);
    await expect(preset).toHaveAttribute("aria-pressed", "true");
    await expect(canvas.getByLabelText(args.label)).toHaveValue("#248e86");
  },
};

export const LightHideHexEnabledCoolPresetsWithHint: Story = {
  args: {
    label: "Project accent",
    name: "accent",
    defaultValue: "#39678d",
    inverted: false,
    showValue: false,
    presets: [
      {
        label: "Lagoon",
        value: "#248e86",
      },
      {
        label: "Indigo",
        value: "#413b82",
      },
    ],
    description: "Used in the header and project navigation.",
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Colorpicker {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const preset = canvas.getByRole("button", { name: "Lagoon" });
    await userEvent.click(preset);
    await expect(preset).toHaveAttribute("aria-pressed", "true");
    await expect(canvas.getByLabelText(args.label)).toHaveValue("#248e86");
  },
};

export const LightHideHexEnabledCoolPresetsWithError: Story = {
  args: {
    label: "Project accent",
    name: "accent",
    defaultValue: "#39678d",
    inverted: false,
    showValue: false,
    presets: [
      {
        label: "Lagoon",
        value: "#248e86",
      },
      {
        label: "Indigo",
        value: "#413b82",
      },
    ],
    error: "Choose an accent from the project palette.",
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Colorpicker {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const preset = canvas.getByRole("button", { name: "Lagoon" });
    await userEvent.click(preset);
    await expect(preset).toHaveAttribute("aria-pressed", "true");
    await expect(canvas.getByLabelText(args.label)).toHaveValue("#248e86");
  },
};

export const LightHideHexEnabledSelectedPresetNoMessage: Story = {
  args: {
    label: "Project accent",
    name: "accent",
    defaultValue: "#39678d",
    inverted: false,
    showValue: false,
    presets: [
      {
        label: "Ocean",
        value: "#39678d",
      },
      {
        label: "Forest",
        value: "#287347",
      },
    ],
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Colorpicker {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const preset = canvas.getByRole("button", { name: "Forest" });
    await userEvent.click(preset);
    await expect(preset).toHaveAttribute("aria-pressed", "true");
    await expect(canvas.getByLabelText(args.label)).toHaveValue("#287347");
  },
};

export const LightHideHexEnabledSelectedPresetWithHint: Story = {
  args: {
    label: "Project accent",
    name: "accent",
    defaultValue: "#39678d",
    inverted: false,
    showValue: false,
    presets: [
      {
        label: "Ocean",
        value: "#39678d",
      },
      {
        label: "Forest",
        value: "#287347",
      },
    ],
    description: "Used in the header and project navigation.",
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Colorpicker {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const preset = canvas.getByRole("button", { name: "Forest" });
    await userEvent.click(preset);
    await expect(preset).toHaveAttribute("aria-pressed", "true");
    await expect(canvas.getByLabelText(args.label)).toHaveValue("#287347");
  },
};

export const LightHideHexEnabledSelectedPresetWithError: Story = {
  args: {
    label: "Project accent",
    name: "accent",
    defaultValue: "#39678d",
    inverted: false,
    showValue: false,
    presets: [
      {
        label: "Ocean",
        value: "#39678d",
      },
      {
        label: "Forest",
        value: "#287347",
      },
    ],
    error: "Choose an accent from the project palette.",
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Colorpicker {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const preset = canvas.getByRole("button", { name: "Forest" });
    await userEvent.click(preset);
    await expect(preset).toHaveAttribute("aria-pressed", "true");
    await expect(canvas.getByLabelText(args.label)).toHaveValue("#287347");
  },
};

export const LightHideHexDisabledWarmPresetsNoMessage: Story = {
  args: {
    label: "Project accent",
    name: "accent",
    defaultValue: "#39678d",
    inverted: false,
    showValue: false,
    disabled: true,
    presets: [
      {
        label: "Apricot",
        value: "#eb9952",
      },
      {
        label: "Clay",
        value: "#a34135",
      },
    ],
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Colorpicker {...args} />
    </div>
  ),
  play: async ({ canvas }) => {
    const preset = canvas.getByRole("button", { name: "Apricot" });
    await expect(preset).toBeDisabled();
  },
};

export const LightHideHexDisabledWarmPresetsWithHint: Story = {
  args: {
    label: "Project accent",
    name: "accent",
    defaultValue: "#39678d",
    inverted: false,
    showValue: false,
    disabled: true,
    presets: [
      {
        label: "Apricot",
        value: "#eb9952",
      },
      {
        label: "Clay",
        value: "#a34135",
      },
    ],
    description: "Used in the header and project navigation.",
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Colorpicker {...args} />
    </div>
  ),
  play: async ({ canvas }) => {
    const preset = canvas.getByRole("button", { name: "Apricot" });
    await expect(preset).toBeDisabled();
  },
};

export const LightHideHexDisabledWarmPresetsWithError: Story = {
  args: {
    label: "Project accent",
    name: "accent",
    defaultValue: "#39678d",
    inverted: false,
    showValue: false,
    disabled: true,
    presets: [
      {
        label: "Apricot",
        value: "#eb9952",
      },
      {
        label: "Clay",
        value: "#a34135",
      },
    ],
    error: "Choose an accent from the project palette.",
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Colorpicker {...args} />
    </div>
  ),
  play: async ({ canvas }) => {
    const preset = canvas.getByRole("button", { name: "Apricot" });
    await expect(preset).toBeDisabled();
  },
};

export const LightHideHexDisabledCoolPresetsNoMessage: Story = {
  args: {
    label: "Project accent",
    name: "accent",
    defaultValue: "#39678d",
    inverted: false,
    showValue: false,
    disabled: true,
    presets: [
      {
        label: "Lagoon",
        value: "#248e86",
      },
      {
        label: "Indigo",
        value: "#413b82",
      },
    ],
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Colorpicker {...args} />
    </div>
  ),
  play: async ({ canvas }) => {
    const preset = canvas.getByRole("button", { name: "Lagoon" });
    await expect(preset).toBeDisabled();
  },
};

export const LightHideHexDisabledCoolPresetsWithHint: Story = {
  args: {
    label: "Project accent",
    name: "accent",
    defaultValue: "#39678d",
    inverted: false,
    showValue: false,
    disabled: true,
    presets: [
      {
        label: "Lagoon",
        value: "#248e86",
      },
      {
        label: "Indigo",
        value: "#413b82",
      },
    ],
    description: "Used in the header and project navigation.",
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Colorpicker {...args} />
    </div>
  ),
  play: async ({ canvas }) => {
    const preset = canvas.getByRole("button", { name: "Lagoon" });
    await expect(preset).toBeDisabled();
  },
};

export const LightHideHexDisabledCoolPresetsWithError: Story = {
  args: {
    label: "Project accent",
    name: "accent",
    defaultValue: "#39678d",
    inverted: false,
    showValue: false,
    disabled: true,
    presets: [
      {
        label: "Lagoon",
        value: "#248e86",
      },
      {
        label: "Indigo",
        value: "#413b82",
      },
    ],
    error: "Choose an accent from the project palette.",
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Colorpicker {...args} />
    </div>
  ),
  play: async ({ canvas }) => {
    const preset = canvas.getByRole("button", { name: "Lagoon" });
    await expect(preset).toBeDisabled();
  },
};

export const LightHideHexDisabledSelectedPresetNoMessage: Story = {
  args: {
    label: "Project accent",
    name: "accent",
    defaultValue: "#39678d",
    inverted: false,
    showValue: false,
    disabled: true,
    presets: [
      {
        label: "Ocean",
        value: "#39678d",
      },
      {
        label: "Forest",
        value: "#287347",
      },
    ],
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Colorpicker {...args} />
    </div>
  ),
  play: async ({ canvas }) => {
    const preset = canvas.getByRole("button", { name: "Forest" });
    await expect(preset).toBeDisabled();
  },
};

export const LightHideHexDisabledSelectedPresetWithHint: Story = {
  args: {
    label: "Project accent",
    name: "accent",
    defaultValue: "#39678d",
    inverted: false,
    showValue: false,
    disabled: true,
    presets: [
      {
        label: "Ocean",
        value: "#39678d",
      },
      {
        label: "Forest",
        value: "#287347",
      },
    ],
    description: "Used in the header and project navigation.",
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Colorpicker {...args} />
    </div>
  ),
  play: async ({ canvas }) => {
    const preset = canvas.getByRole("button", { name: "Forest" });
    await expect(preset).toBeDisabled();
  },
};

export const LightHideHexDisabledSelectedPresetWithError: Story = {
  args: {
    label: "Project accent",
    name: "accent",
    defaultValue: "#39678d",
    inverted: false,
    showValue: false,
    disabled: true,
    presets: [
      {
        label: "Ocean",
        value: "#39678d",
      },
      {
        label: "Forest",
        value: "#287347",
      },
    ],
    error: "Choose an accent from the project palette.",
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Colorpicker {...args} />
    </div>
  ),
  play: async ({ canvas }) => {
    const preset = canvas.getByRole("button", { name: "Forest" });
    await expect(preset).toBeDisabled();
  },
};

export const InvertedShowHexEnabledWarmPresetsNoMessage: Story = {
  args: {
    label: "Project accent",
    name: "accent",
    defaultValue: "#39678d",
    inverted: true,
    showValue: true,
    presets: [
      {
        label: "Apricot",
        value: "#eb9952",
      },
      {
        label: "Clay",
        value: "#a34135",
      },
    ],
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Colorpicker {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const preset = canvas.getByRole("button", { name: "Apricot" });
    await userEvent.click(preset);
    await expect(preset).toHaveAttribute("aria-pressed", "true");
    await expect(canvas.getByLabelText(args.label)).toHaveValue("#eb9952");
  },
};

export const InvertedShowHexEnabledWarmPresetsWithHint: Story = {
  args: {
    label: "Project accent",
    name: "accent",
    defaultValue: "#39678d",
    inverted: true,
    showValue: true,
    presets: [
      {
        label: "Apricot",
        value: "#eb9952",
      },
      {
        label: "Clay",
        value: "#a34135",
      },
    ],
    description: "Used in the header and project navigation.",
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Colorpicker {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const preset = canvas.getByRole("button", { name: "Apricot" });
    await userEvent.click(preset);
    await expect(preset).toHaveAttribute("aria-pressed", "true");
    await expect(canvas.getByLabelText(args.label)).toHaveValue("#eb9952");
  },
};

export const InvertedShowHexEnabledWarmPresetsWithError: Story = {
  args: {
    label: "Project accent",
    name: "accent",
    defaultValue: "#39678d",
    inverted: true,
    showValue: true,
    presets: [
      {
        label: "Apricot",
        value: "#eb9952",
      },
      {
        label: "Clay",
        value: "#a34135",
      },
    ],
    error: "Choose an accent from the project palette.",
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Colorpicker {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const preset = canvas.getByRole("button", { name: "Apricot" });
    await userEvent.click(preset);
    await expect(preset).toHaveAttribute("aria-pressed", "true");
    await expect(canvas.getByLabelText(args.label)).toHaveValue("#eb9952");
  },
};

export const InvertedShowHexEnabledCoolPresetsNoMessage: Story = {
  args: {
    label: "Project accent",
    name: "accent",
    defaultValue: "#39678d",
    inverted: true,
    showValue: true,
    presets: [
      {
        label: "Lagoon",
        value: "#248e86",
      },
      {
        label: "Indigo",
        value: "#413b82",
      },
    ],
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Colorpicker {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const preset = canvas.getByRole("button", { name: "Lagoon" });
    await userEvent.click(preset);
    await expect(preset).toHaveAttribute("aria-pressed", "true");
    await expect(canvas.getByLabelText(args.label)).toHaveValue("#248e86");
  },
};

export const InvertedShowHexEnabledCoolPresetsWithHint: Story = {
  args: {
    label: "Project accent",
    name: "accent",
    defaultValue: "#39678d",
    inverted: true,
    showValue: true,
    presets: [
      {
        label: "Lagoon",
        value: "#248e86",
      },
      {
        label: "Indigo",
        value: "#413b82",
      },
    ],
    description: "Used in the header and project navigation.",
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Colorpicker {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const preset = canvas.getByRole("button", { name: "Lagoon" });
    await userEvent.click(preset);
    await expect(preset).toHaveAttribute("aria-pressed", "true");
    await expect(canvas.getByLabelText(args.label)).toHaveValue("#248e86");
  },
};

export const InvertedShowHexEnabledCoolPresetsWithError: Story = {
  args: {
    label: "Project accent",
    name: "accent",
    defaultValue: "#39678d",
    inverted: true,
    showValue: true,
    presets: [
      {
        label: "Lagoon",
        value: "#248e86",
      },
      {
        label: "Indigo",
        value: "#413b82",
      },
    ],
    error: "Choose an accent from the project palette.",
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Colorpicker {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const preset = canvas.getByRole("button", { name: "Lagoon" });
    await userEvent.click(preset);
    await expect(preset).toHaveAttribute("aria-pressed", "true");
    await expect(canvas.getByLabelText(args.label)).toHaveValue("#248e86");
  },
};

export const InvertedShowHexEnabledSelectedPresetNoMessage: Story = {
  args: {
    label: "Project accent",
    name: "accent",
    defaultValue: "#39678d",
    inverted: true,
    showValue: true,
    presets: [
      {
        label: "Ocean",
        value: "#39678d",
      },
      {
        label: "Forest",
        value: "#287347",
      },
    ],
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Colorpicker {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const preset = canvas.getByRole("button", { name: "Forest" });
    await userEvent.click(preset);
    await expect(preset).toHaveAttribute("aria-pressed", "true");
    await expect(canvas.getByLabelText(args.label)).toHaveValue("#287347");
  },
};

export const InvertedShowHexEnabledSelectedPresetWithHint: Story = {
  args: {
    label: "Project accent",
    name: "accent",
    defaultValue: "#39678d",
    inverted: true,
    showValue: true,
    presets: [
      {
        label: "Ocean",
        value: "#39678d",
      },
      {
        label: "Forest",
        value: "#287347",
      },
    ],
    description: "Used in the header and project navigation.",
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Colorpicker {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const preset = canvas.getByRole("button", { name: "Forest" });
    await userEvent.click(preset);
    await expect(preset).toHaveAttribute("aria-pressed", "true");
    await expect(canvas.getByLabelText(args.label)).toHaveValue("#287347");
  },
};

export const InvertedShowHexEnabledSelectedPresetWithError: Story = {
  args: {
    label: "Project accent",
    name: "accent",
    defaultValue: "#39678d",
    inverted: true,
    showValue: true,
    presets: [
      {
        label: "Ocean",
        value: "#39678d",
      },
      {
        label: "Forest",
        value: "#287347",
      },
    ],
    error: "Choose an accent from the project palette.",
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Colorpicker {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const preset = canvas.getByRole("button", { name: "Forest" });
    await userEvent.click(preset);
    await expect(preset).toHaveAttribute("aria-pressed", "true");
    await expect(canvas.getByLabelText(args.label)).toHaveValue("#287347");
  },
};

export const InvertedShowHexDisabledWarmPresetsNoMessage: Story = {
  args: {
    label: "Project accent",
    name: "accent",
    defaultValue: "#39678d",
    inverted: true,
    showValue: true,
    disabled: true,
    presets: [
      {
        label: "Apricot",
        value: "#eb9952",
      },
      {
        label: "Clay",
        value: "#a34135",
      },
    ],
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Colorpicker {...args} />
    </div>
  ),
  play: async ({ canvas }) => {
    const preset = canvas.getByRole("button", { name: "Apricot" });
    await expect(preset).toBeDisabled();
  },
};

export const InvertedShowHexDisabledWarmPresetsWithHint: Story = {
  args: {
    label: "Project accent",
    name: "accent",
    defaultValue: "#39678d",
    inverted: true,
    showValue: true,
    disabled: true,
    presets: [
      {
        label: "Apricot",
        value: "#eb9952",
      },
      {
        label: "Clay",
        value: "#a34135",
      },
    ],
    description: "Used in the header and project navigation.",
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Colorpicker {...args} />
    </div>
  ),
  play: async ({ canvas }) => {
    const preset = canvas.getByRole("button", { name: "Apricot" });
    await expect(preset).toBeDisabled();
  },
};

export const InvertedShowHexDisabledWarmPresetsWithError: Story = {
  args: {
    label: "Project accent",
    name: "accent",
    defaultValue: "#39678d",
    inverted: true,
    showValue: true,
    disabled: true,
    presets: [
      {
        label: "Apricot",
        value: "#eb9952",
      },
      {
        label: "Clay",
        value: "#a34135",
      },
    ],
    error: "Choose an accent from the project palette.",
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Colorpicker {...args} />
    </div>
  ),
  play: async ({ canvas }) => {
    const preset = canvas.getByRole("button", { name: "Apricot" });
    await expect(preset).toBeDisabled();
  },
};

export const InvertedShowHexDisabledCoolPresetsNoMessage: Story = {
  args: {
    label: "Project accent",
    name: "accent",
    defaultValue: "#39678d",
    inverted: true,
    showValue: true,
    disabled: true,
    presets: [
      {
        label: "Lagoon",
        value: "#248e86",
      },
      {
        label: "Indigo",
        value: "#413b82",
      },
    ],
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Colorpicker {...args} />
    </div>
  ),
  play: async ({ canvas }) => {
    const preset = canvas.getByRole("button", { name: "Lagoon" });
    await expect(preset).toBeDisabled();
  },
};

export const InvertedShowHexDisabledCoolPresetsWithHint: Story = {
  args: {
    label: "Project accent",
    name: "accent",
    defaultValue: "#39678d",
    inverted: true,
    showValue: true,
    disabled: true,
    presets: [
      {
        label: "Lagoon",
        value: "#248e86",
      },
      {
        label: "Indigo",
        value: "#413b82",
      },
    ],
    description: "Used in the header and project navigation.",
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Colorpicker {...args} />
    </div>
  ),
  play: async ({ canvas }) => {
    const preset = canvas.getByRole("button", { name: "Lagoon" });
    await expect(preset).toBeDisabled();
  },
};

export const InvertedShowHexDisabledCoolPresetsWithError: Story = {
  args: {
    label: "Project accent",
    name: "accent",
    defaultValue: "#39678d",
    inverted: true,
    showValue: true,
    disabled: true,
    presets: [
      {
        label: "Lagoon",
        value: "#248e86",
      },
      {
        label: "Indigo",
        value: "#413b82",
      },
    ],
    error: "Choose an accent from the project palette.",
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Colorpicker {...args} />
    </div>
  ),
  play: async ({ canvas }) => {
    const preset = canvas.getByRole("button", { name: "Lagoon" });
    await expect(preset).toBeDisabled();
  },
};

export const InvertedShowHexDisabledSelectedPresetNoMessage: Story = {
  args: {
    label: "Project accent",
    name: "accent",
    defaultValue: "#39678d",
    inverted: true,
    showValue: true,
    disabled: true,
    presets: [
      {
        label: "Ocean",
        value: "#39678d",
      },
      {
        label: "Forest",
        value: "#287347",
      },
    ],
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Colorpicker {...args} />
    </div>
  ),
  play: async ({ canvas }) => {
    const preset = canvas.getByRole("button", { name: "Forest" });
    await expect(preset).toBeDisabled();
  },
};

export const InvertedShowHexDisabledSelectedPresetWithHint: Story = {
  args: {
    label: "Project accent",
    name: "accent",
    defaultValue: "#39678d",
    inverted: true,
    showValue: true,
    disabled: true,
    presets: [
      {
        label: "Ocean",
        value: "#39678d",
      },
      {
        label: "Forest",
        value: "#287347",
      },
    ],
    description: "Used in the header and project navigation.",
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Colorpicker {...args} />
    </div>
  ),
  play: async ({ canvas }) => {
    const preset = canvas.getByRole("button", { name: "Forest" });
    await expect(preset).toBeDisabled();
  },
};

export const InvertedShowHexDisabledSelectedPresetWithError: Story = {
  args: {
    label: "Project accent",
    name: "accent",
    defaultValue: "#39678d",
    inverted: true,
    showValue: true,
    disabled: true,
    presets: [
      {
        label: "Ocean",
        value: "#39678d",
      },
      {
        label: "Forest",
        value: "#287347",
      },
    ],
    error: "Choose an accent from the project palette.",
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Colorpicker {...args} />
    </div>
  ),
  play: async ({ canvas }) => {
    const preset = canvas.getByRole("button", { name: "Forest" });
    await expect(preset).toBeDisabled();
  },
};

export const InvertedHideHexEnabledWarmPresetsNoMessage: Story = {
  args: {
    label: "Project accent",
    name: "accent",
    defaultValue: "#39678d",
    inverted: true,
    showValue: false,
    presets: [
      {
        label: "Apricot",
        value: "#eb9952",
      },
      {
        label: "Clay",
        value: "#a34135",
      },
    ],
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Colorpicker {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const preset = canvas.getByRole("button", { name: "Apricot" });
    await userEvent.click(preset);
    await expect(preset).toHaveAttribute("aria-pressed", "true");
    await expect(canvas.getByLabelText(args.label)).toHaveValue("#eb9952");
  },
};

export const InvertedHideHexEnabledWarmPresetsWithHint: Story = {
  args: {
    label: "Project accent",
    name: "accent",
    defaultValue: "#39678d",
    inverted: true,
    showValue: false,
    presets: [
      {
        label: "Apricot",
        value: "#eb9952",
      },
      {
        label: "Clay",
        value: "#a34135",
      },
    ],
    description: "Used in the header and project navigation.",
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Colorpicker {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const preset = canvas.getByRole("button", { name: "Apricot" });
    await userEvent.click(preset);
    await expect(preset).toHaveAttribute("aria-pressed", "true");
    await expect(canvas.getByLabelText(args.label)).toHaveValue("#eb9952");
  },
};

export const InvertedHideHexEnabledWarmPresetsWithError: Story = {
  args: {
    label: "Project accent",
    name: "accent",
    defaultValue: "#39678d",
    inverted: true,
    showValue: false,
    presets: [
      {
        label: "Apricot",
        value: "#eb9952",
      },
      {
        label: "Clay",
        value: "#a34135",
      },
    ],
    error: "Choose an accent from the project palette.",
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Colorpicker {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const preset = canvas.getByRole("button", { name: "Apricot" });
    await userEvent.click(preset);
    await expect(preset).toHaveAttribute("aria-pressed", "true");
    await expect(canvas.getByLabelText(args.label)).toHaveValue("#eb9952");
  },
};

export const InvertedHideHexEnabledCoolPresetsNoMessage: Story = {
  args: {
    label: "Project accent",
    name: "accent",
    defaultValue: "#39678d",
    inverted: true,
    showValue: false,
    presets: [
      {
        label: "Lagoon",
        value: "#248e86",
      },
      {
        label: "Indigo",
        value: "#413b82",
      },
    ],
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Colorpicker {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const preset = canvas.getByRole("button", { name: "Lagoon" });
    await userEvent.click(preset);
    await expect(preset).toHaveAttribute("aria-pressed", "true");
    await expect(canvas.getByLabelText(args.label)).toHaveValue("#248e86");
  },
};

export const InvertedHideHexEnabledCoolPresetsWithHint: Story = {
  args: {
    label: "Project accent",
    name: "accent",
    defaultValue: "#39678d",
    inverted: true,
    showValue: false,
    presets: [
      {
        label: "Lagoon",
        value: "#248e86",
      },
      {
        label: "Indigo",
        value: "#413b82",
      },
    ],
    description: "Used in the header and project navigation.",
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Colorpicker {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const preset = canvas.getByRole("button", { name: "Lagoon" });
    await userEvent.click(preset);
    await expect(preset).toHaveAttribute("aria-pressed", "true");
    await expect(canvas.getByLabelText(args.label)).toHaveValue("#248e86");
  },
};

export const InvertedHideHexEnabledCoolPresetsWithError: Story = {
  args: {
    label: "Project accent",
    name: "accent",
    defaultValue: "#39678d",
    inverted: true,
    showValue: false,
    presets: [
      {
        label: "Lagoon",
        value: "#248e86",
      },
      {
        label: "Indigo",
        value: "#413b82",
      },
    ],
    error: "Choose an accent from the project palette.",
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Colorpicker {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const preset = canvas.getByRole("button", { name: "Lagoon" });
    await userEvent.click(preset);
    await expect(preset).toHaveAttribute("aria-pressed", "true");
    await expect(canvas.getByLabelText(args.label)).toHaveValue("#248e86");
  },
};

export const InvertedHideHexEnabledSelectedPresetNoMessage: Story = {
  args: {
    label: "Project accent",
    name: "accent",
    defaultValue: "#39678d",
    inverted: true,
    showValue: false,
    presets: [
      {
        label: "Ocean",
        value: "#39678d",
      },
      {
        label: "Forest",
        value: "#287347",
      },
    ],
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Colorpicker {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const preset = canvas.getByRole("button", { name: "Forest" });
    await userEvent.click(preset);
    await expect(preset).toHaveAttribute("aria-pressed", "true");
    await expect(canvas.getByLabelText(args.label)).toHaveValue("#287347");
  },
};

export const InvertedHideHexEnabledSelectedPresetWithHint: Story = {
  args: {
    label: "Project accent",
    name: "accent",
    defaultValue: "#39678d",
    inverted: true,
    showValue: false,
    presets: [
      {
        label: "Ocean",
        value: "#39678d",
      },
      {
        label: "Forest",
        value: "#287347",
      },
    ],
    description: "Used in the header and project navigation.",
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Colorpicker {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const preset = canvas.getByRole("button", { name: "Forest" });
    await userEvent.click(preset);
    await expect(preset).toHaveAttribute("aria-pressed", "true");
    await expect(canvas.getByLabelText(args.label)).toHaveValue("#287347");
  },
};

export const InvertedHideHexEnabledSelectedPresetWithError: Story = {
  args: {
    label: "Project accent",
    name: "accent",
    defaultValue: "#39678d",
    inverted: true,
    showValue: false,
    presets: [
      {
        label: "Ocean",
        value: "#39678d",
      },
      {
        label: "Forest",
        value: "#287347",
      },
    ],
    error: "Choose an accent from the project palette.",
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Colorpicker {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const preset = canvas.getByRole("button", { name: "Forest" });
    await userEvent.click(preset);
    await expect(preset).toHaveAttribute("aria-pressed", "true");
    await expect(canvas.getByLabelText(args.label)).toHaveValue("#287347");
  },
};

export const InvertedHideHexDisabledWarmPresetsNoMessage: Story = {
  args: {
    label: "Project accent",
    name: "accent",
    defaultValue: "#39678d",
    inverted: true,
    showValue: false,
    disabled: true,
    presets: [
      {
        label: "Apricot",
        value: "#eb9952",
      },
      {
        label: "Clay",
        value: "#a34135",
      },
    ],
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Colorpicker {...args} />
    </div>
  ),
  play: async ({ canvas }) => {
    const preset = canvas.getByRole("button", { name: "Apricot" });
    await expect(preset).toBeDisabled();
  },
};

export const InvertedHideHexDisabledWarmPresetsWithHint: Story = {
  args: {
    label: "Project accent",
    name: "accent",
    defaultValue: "#39678d",
    inverted: true,
    showValue: false,
    disabled: true,
    presets: [
      {
        label: "Apricot",
        value: "#eb9952",
      },
      {
        label: "Clay",
        value: "#a34135",
      },
    ],
    description: "Used in the header and project navigation.",
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Colorpicker {...args} />
    </div>
  ),
  play: async ({ canvas }) => {
    const preset = canvas.getByRole("button", { name: "Apricot" });
    await expect(preset).toBeDisabled();
  },
};

export const InvertedHideHexDisabledWarmPresetsWithError: Story = {
  args: {
    label: "Project accent",
    name: "accent",
    defaultValue: "#39678d",
    inverted: true,
    showValue: false,
    disabled: true,
    presets: [
      {
        label: "Apricot",
        value: "#eb9952",
      },
      {
        label: "Clay",
        value: "#a34135",
      },
    ],
    error: "Choose an accent from the project palette.",
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Colorpicker {...args} />
    </div>
  ),
  play: async ({ canvas }) => {
    const preset = canvas.getByRole("button", { name: "Apricot" });
    await expect(preset).toBeDisabled();
  },
};

export const InvertedHideHexDisabledCoolPresetsNoMessage: Story = {
  args: {
    label: "Project accent",
    name: "accent",
    defaultValue: "#39678d",
    inverted: true,
    showValue: false,
    disabled: true,
    presets: [
      {
        label: "Lagoon",
        value: "#248e86",
      },
      {
        label: "Indigo",
        value: "#413b82",
      },
    ],
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Colorpicker {...args} />
    </div>
  ),
  play: async ({ canvas }) => {
    const preset = canvas.getByRole("button", { name: "Lagoon" });
    await expect(preset).toBeDisabled();
  },
};

export const InvertedHideHexDisabledCoolPresetsWithHint: Story = {
  args: {
    label: "Project accent",
    name: "accent",
    defaultValue: "#39678d",
    inverted: true,
    showValue: false,
    disabled: true,
    presets: [
      {
        label: "Lagoon",
        value: "#248e86",
      },
      {
        label: "Indigo",
        value: "#413b82",
      },
    ],
    description: "Used in the header and project navigation.",
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Colorpicker {...args} />
    </div>
  ),
  play: async ({ canvas }) => {
    const preset = canvas.getByRole("button", { name: "Lagoon" });
    await expect(preset).toBeDisabled();
  },
};

export const InvertedHideHexDisabledCoolPresetsWithError: Story = {
  args: {
    label: "Project accent",
    name: "accent",
    defaultValue: "#39678d",
    inverted: true,
    showValue: false,
    disabled: true,
    presets: [
      {
        label: "Lagoon",
        value: "#248e86",
      },
      {
        label: "Indigo",
        value: "#413b82",
      },
    ],
    error: "Choose an accent from the project palette.",
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Colorpicker {...args} />
    </div>
  ),
  play: async ({ canvas }) => {
    const preset = canvas.getByRole("button", { name: "Lagoon" });
    await expect(preset).toBeDisabled();
  },
};

export const InvertedHideHexDisabledSelectedPresetNoMessage: Story = {
  args: {
    label: "Project accent",
    name: "accent",
    defaultValue: "#39678d",
    inverted: true,
    showValue: false,
    disabled: true,
    presets: [
      {
        label: "Ocean",
        value: "#39678d",
      },
      {
        label: "Forest",
        value: "#287347",
      },
    ],
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Colorpicker {...args} />
    </div>
  ),
  play: async ({ canvas }) => {
    const preset = canvas.getByRole("button", { name: "Forest" });
    await expect(preset).toBeDisabled();
  },
};

export const InvertedHideHexDisabledSelectedPresetWithHint: Story = {
  args: {
    label: "Project accent",
    name: "accent",
    defaultValue: "#39678d",
    inverted: true,
    showValue: false,
    disabled: true,
    presets: [
      {
        label: "Ocean",
        value: "#39678d",
      },
      {
        label: "Forest",
        value: "#287347",
      },
    ],
    description: "Used in the header and project navigation.",
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Colorpicker {...args} />
    </div>
  ),
  play: async ({ canvas }) => {
    const preset = canvas.getByRole("button", { name: "Forest" });
    await expect(preset).toBeDisabled();
  },
};

export const InvertedHideHexDisabledSelectedPresetWithError: Story = {
  args: {
    label: "Project accent",
    name: "accent",
    defaultValue: "#39678d",
    inverted: true,
    showValue: false,
    disabled: true,
    presets: [
      {
        label: "Ocean",
        value: "#39678d",
      },
      {
        label: "Forest",
        value: "#287347",
      },
    ],
    error: "Choose an accent from the project palette.",
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Colorpicker {...args} />
    </div>
  ),
  play: async ({ canvas }) => {
    const preset = canvas.getByRole("button", { name: "Forest" });
    await expect(preset).toBeDisabled();
  },
};
