import type { Meta, StoryObj } from "@storybook/react-vite";
import Progress from "./Progress";
import { scenarios } from "./Progress.scenarios";

const meta = {
  title: "Components/Progress",
  component: Progress,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
} satisfies Meta<typeof Progress>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { args: scenarios.Default };
export const Starting: Story = { args: scenarios.Starting };
export const FirstPercent: Story = { args: scenarios.FirstPercent };
export const QuarterComplete: Story = { args: scenarios.QuarterComplete };
export const HalfComplete: Story = { args: scenarios.HalfComplete };
export const ThreeQuartersComplete: Story = { args: scenarios.ThreeQuartersComplete };
export const FinalPercent: Story = { args: scenarios.FinalPercent };
export const Complete: Story = { args: scenarios.Complete };
export const FractionalPercent: Story = { args: scenarios.FractionalPercent };
export const WeightedStep: Story = { args: scenarios.WeightedStep };
export const StepStart: Story = { args: scenarios.StepStart };
export const StepInProgress: Story = { args: scenarios.StepInProgress };
export const StepComplete: Story = { args: scenarios.StepComplete };
export const SingleStep: Story = { args: scenarios.SingleStep };
export const UnitInterval: Story = { args: scenarios.UnitInterval };
export const FractionalMaximum: Story = { args: scenarios.FractionalMaximum };
export const SmallMaximum: Story = { args: scenarios.SmallMaximum };
export const LargeMaximum: Story = { args: scenarios.LargeMaximum };
export const NegativeValue: Story = { args: scenarios.NegativeValue };
export const OverMaximum: Story = { args: scenarios.OverMaximum };
export const ZeroMaximum: Story = { args: scenarios.ZeroMaximum };
export const NegativeMaximum: Story = { args: scenarios.NegativeMaximum };
export const Indeterminate: Story = { args: scenarios.Indeterminate };
export const IndeterminateCustomMaximum: Story = { args: scenarios.IndeterminateCustomMaximum };
export const IndeterminateSmall: Story = { args: scenarios.IndeterminateSmall };
export const IndeterminateLarge: Story = { args: scenarios.IndeterminateLarge };
export const IndeterminateSuccess: Story = { args: scenarios.IndeterminateSuccess };
export const IndeterminateWarning: Story = { args: scenarios.IndeterminateWarning };
export const IndeterminateDanger: Story = { args: scenarios.IndeterminateDanger };
export const IndeterminateHiddenLabel: Story = { args: scenarios.IndeterminateHiddenLabel };
export const IndeterminateDescription: Story = { args: scenarios.IndeterminateDescription };
export const Small: Story = { args: scenarios.Small };
export const Large: Story = { args: scenarios.Large };
export const Success: Story = { args: scenarios.Success };
export const SuccessCompleted: Story = { args: scenarios.SuccessCompleted };
export const Warning: Story = { args: scenarios.Warning };
export const WarningLarge: Story = { args: scenarios.WarningLarge };
export const Danger: Story = { args: scenarios.Danger };
export const DangerSmall: Story = { args: scenarios.DangerSmall };
export const VisuallyHiddenLabel: Story = { args: scenarios.VisuallyHiddenLabel };
export const HiddenLabelWithDescription: Story = { args: scenarios.HiddenLabelWithDescription };
export const WithDescription: Story = { args: scenarios.WithDescription };
export const WithValueText: Story = { args: scenarios.WithValueText };
export const ZeroWithValueText: Story = { args: scenarios.ZeroWithValueText };
export const CompleteWithValueText: Story = { args: scenarios.CompleteWithValueText };
export const CustomUnits: Story = { args: scenarios.CustomUnits };
export const LongLabel: Story = { args: scenarios.LongLabel };
export const LocalizedLabel: Story = { args: scenarios.LocalizedLabel };
export const LongDescription: Story = { args: scenarios.LongDescription };
export const FullWidthIndicator: Story = { args: scenarios.FullWidthIndicator };

// Prop permutations
export const NeutralSmallLabelVisibleWaiting: Story = {
  args: {
    label: "Import progress",
    description: "Files are checked as they arrive.",
    tone: "neutral",
    size: "small",
    showLabel: true,
    max: 12,
  },
  render: (args) => <Progress {...args} />,
};

export const NeutralSmallLabelVisibleStarting: Story = {
  args: {
    label: "Import progress",
    description: "Files are checked as they arrive.",
    tone: "neutral",
    size: "small",
    showLabel: true,
    max: 12,
    value: 0,
    valueText: "No files imported",
  },
  render: (args) => <Progress {...args} />,
};

export const NeutralSmallLabelVisiblePartway: Story = {
  args: {
    label: "Import progress",
    description: "Files are checked as they arrive.",
    tone: "neutral",
    size: "small",
    showLabel: true,
    max: 12,
    value: 7,
    valueText: "7 of 12 files imported",
  },
  render: (args) => <Progress {...args} />,
};

export const NeutralSmallLabelVisibleComplete: Story = {
  args: {
    label: "Import progress",
    description: "Files are checked as they arrive.",
    tone: "neutral",
    size: "small",
    showLabel: true,
    max: 12,
    value: 12,
    valueText: "All files imported",
  },
  render: (args) => <Progress {...args} />,
};

export const NeutralSmallLabelHiddenWaiting: Story = {
  args: {
    label: "Import progress",
    description: "Files are checked as they arrive.",
    tone: "neutral",
    size: "small",
    showLabel: false,
    max: 12,
  },
  render: (args) => <Progress {...args} />,
};

export const NeutralSmallLabelHiddenStarting: Story = {
  args: {
    label: "Import progress",
    description: "Files are checked as they arrive.",
    tone: "neutral",
    size: "small",
    showLabel: false,
    max: 12,
    value: 0,
    valueText: "No files imported",
  },
  render: (args) => <Progress {...args} />,
};

export const NeutralSmallLabelHiddenPartway: Story = {
  args: {
    label: "Import progress",
    description: "Files are checked as they arrive.",
    tone: "neutral",
    size: "small",
    showLabel: false,
    max: 12,
    value: 7,
    valueText: "7 of 12 files imported",
  },
  render: (args) => <Progress {...args} />,
};

export const NeutralSmallLabelHiddenComplete: Story = {
  args: {
    label: "Import progress",
    description: "Files are checked as they arrive.",
    tone: "neutral",
    size: "small",
    showLabel: false,
    max: 12,
    value: 12,
    valueText: "All files imported",
  },
  render: (args) => <Progress {...args} />,
};

export const NeutralMediumLabelVisibleWaiting: Story = {
  args: {
    label: "Import progress",
    description: "Files are checked as they arrive.",
    tone: "neutral",
    size: "medium",
    showLabel: true,
    max: 12,
  },
  render: (args) => <Progress {...args} />,
};

export const NeutralMediumLabelVisibleStarting: Story = {
  args: {
    label: "Import progress",
    description: "Files are checked as they arrive.",
    tone: "neutral",
    size: "medium",
    showLabel: true,
    max: 12,
    value: 0,
    valueText: "No files imported",
  },
  render: (args) => <Progress {...args} />,
};

export const NeutralMediumLabelVisiblePartway: Story = {
  args: {
    label: "Import progress",
    description: "Files are checked as they arrive.",
    tone: "neutral",
    size: "medium",
    showLabel: true,
    max: 12,
    value: 7,
    valueText: "7 of 12 files imported",
  },
  render: (args) => <Progress {...args} />,
};

export const NeutralMediumLabelVisibleComplete: Story = {
  args: {
    label: "Import progress",
    description: "Files are checked as they arrive.",
    tone: "neutral",
    size: "medium",
    showLabel: true,
    max: 12,
    value: 12,
    valueText: "All files imported",
  },
  render: (args) => <Progress {...args} />,
};

export const NeutralMediumLabelHiddenWaiting: Story = {
  args: {
    label: "Import progress",
    description: "Files are checked as they arrive.",
    tone: "neutral",
    size: "medium",
    showLabel: false,
    max: 12,
  },
  render: (args) => <Progress {...args} />,
};

export const NeutralMediumLabelHiddenStarting: Story = {
  args: {
    label: "Import progress",
    description: "Files are checked as they arrive.",
    tone: "neutral",
    size: "medium",
    showLabel: false,
    max: 12,
    value: 0,
    valueText: "No files imported",
  },
  render: (args) => <Progress {...args} />,
};

export const NeutralMediumLabelHiddenPartway: Story = {
  args: {
    label: "Import progress",
    description: "Files are checked as they arrive.",
    tone: "neutral",
    size: "medium",
    showLabel: false,
    max: 12,
    value: 7,
    valueText: "7 of 12 files imported",
  },
  render: (args) => <Progress {...args} />,
};

export const NeutralMediumLabelHiddenComplete: Story = {
  args: {
    label: "Import progress",
    description: "Files are checked as they arrive.",
    tone: "neutral",
    size: "medium",
    showLabel: false,
    max: 12,
    value: 12,
    valueText: "All files imported",
  },
  render: (args) => <Progress {...args} />,
};

export const NeutralLargeLabelVisibleWaiting: Story = {
  args: {
    label: "Import progress",
    description: "Files are checked as they arrive.",
    tone: "neutral",
    size: "large",
    showLabel: true,
    max: 12,
  },
  render: (args) => <Progress {...args} />,
};

export const NeutralLargeLabelVisibleStarting: Story = {
  args: {
    label: "Import progress",
    description: "Files are checked as they arrive.",
    tone: "neutral",
    size: "large",
    showLabel: true,
    max: 12,
    value: 0,
    valueText: "No files imported",
  },
  render: (args) => <Progress {...args} />,
};

export const NeutralLargeLabelVisiblePartway: Story = {
  args: {
    label: "Import progress",
    description: "Files are checked as they arrive.",
    tone: "neutral",
    size: "large",
    showLabel: true,
    max: 12,
    value: 7,
    valueText: "7 of 12 files imported",
  },
  render: (args) => <Progress {...args} />,
};

export const NeutralLargeLabelVisibleComplete: Story = {
  args: {
    label: "Import progress",
    description: "Files are checked as they arrive.",
    tone: "neutral",
    size: "large",
    showLabel: true,
    max: 12,
    value: 12,
    valueText: "All files imported",
  },
  render: (args) => <Progress {...args} />,
};

export const NeutralLargeLabelHiddenWaiting: Story = {
  args: {
    label: "Import progress",
    description: "Files are checked as they arrive.",
    tone: "neutral",
    size: "large",
    showLabel: false,
    max: 12,
  },
  render: (args) => <Progress {...args} />,
};

export const NeutralLargeLabelHiddenStarting: Story = {
  args: {
    label: "Import progress",
    description: "Files are checked as they arrive.",
    tone: "neutral",
    size: "large",
    showLabel: false,
    max: 12,
    value: 0,
    valueText: "No files imported",
  },
  render: (args) => <Progress {...args} />,
};

export const NeutralLargeLabelHiddenPartway: Story = {
  args: {
    label: "Import progress",
    description: "Files are checked as they arrive.",
    tone: "neutral",
    size: "large",
    showLabel: false,
    max: 12,
    value: 7,
    valueText: "7 of 12 files imported",
  },
  render: (args) => <Progress {...args} />,
};

export const NeutralLargeLabelHiddenComplete: Story = {
  args: {
    label: "Import progress",
    description: "Files are checked as they arrive.",
    tone: "neutral",
    size: "large",
    showLabel: false,
    max: 12,
    value: 12,
    valueText: "All files imported",
  },
  render: (args) => <Progress {...args} />,
};

export const SuccessSmallLabelVisibleWaiting: Story = {
  args: {
    label: "Import progress",
    description: "Files are checked as they arrive.",
    tone: "success",
    size: "small",
    showLabel: true,
    max: 12,
  },
  render: (args) => <Progress {...args} />,
};

export const SuccessSmallLabelVisibleStarting: Story = {
  args: {
    label: "Import progress",
    description: "Files are checked as they arrive.",
    tone: "success",
    size: "small",
    showLabel: true,
    max: 12,
    value: 0,
    valueText: "No files imported",
  },
  render: (args) => <Progress {...args} />,
};

export const SuccessSmallLabelVisiblePartway: Story = {
  args: {
    label: "Import progress",
    description: "Files are checked as they arrive.",
    tone: "success",
    size: "small",
    showLabel: true,
    max: 12,
    value: 7,
    valueText: "7 of 12 files imported",
  },
  render: (args) => <Progress {...args} />,
};

export const SuccessSmallLabelVisibleComplete: Story = {
  args: {
    label: "Import progress",
    description: "Files are checked as they arrive.",
    tone: "success",
    size: "small",
    showLabel: true,
    max: 12,
    value: 12,
    valueText: "All files imported",
  },
  render: (args) => <Progress {...args} />,
};

export const SuccessSmallLabelHiddenWaiting: Story = {
  args: {
    label: "Import progress",
    description: "Files are checked as they arrive.",
    tone: "success",
    size: "small",
    showLabel: false,
    max: 12,
  },
  render: (args) => <Progress {...args} />,
};

export const SuccessSmallLabelHiddenStarting: Story = {
  args: {
    label: "Import progress",
    description: "Files are checked as they arrive.",
    tone: "success",
    size: "small",
    showLabel: false,
    max: 12,
    value: 0,
    valueText: "No files imported",
  },
  render: (args) => <Progress {...args} />,
};

export const SuccessSmallLabelHiddenPartway: Story = {
  args: {
    label: "Import progress",
    description: "Files are checked as they arrive.",
    tone: "success",
    size: "small",
    showLabel: false,
    max: 12,
    value: 7,
    valueText: "7 of 12 files imported",
  },
  render: (args) => <Progress {...args} />,
};

export const SuccessSmallLabelHiddenComplete: Story = {
  args: {
    label: "Import progress",
    description: "Files are checked as they arrive.",
    tone: "success",
    size: "small",
    showLabel: false,
    max: 12,
    value: 12,
    valueText: "All files imported",
  },
  render: (args) => <Progress {...args} />,
};

export const SuccessMediumLabelVisibleWaiting: Story = {
  args: {
    label: "Import progress",
    description: "Files are checked as they arrive.",
    tone: "success",
    size: "medium",
    showLabel: true,
    max: 12,
  },
  render: (args) => <Progress {...args} />,
};

export const SuccessMediumLabelVisibleStarting: Story = {
  args: {
    label: "Import progress",
    description: "Files are checked as they arrive.",
    tone: "success",
    size: "medium",
    showLabel: true,
    max: 12,
    value: 0,
    valueText: "No files imported",
  },
  render: (args) => <Progress {...args} />,
};

export const SuccessMediumLabelVisiblePartway: Story = {
  args: {
    label: "Import progress",
    description: "Files are checked as they arrive.",
    tone: "success",
    size: "medium",
    showLabel: true,
    max: 12,
    value: 7,
    valueText: "7 of 12 files imported",
  },
  render: (args) => <Progress {...args} />,
};

export const SuccessMediumLabelVisibleComplete: Story = {
  args: {
    label: "Import progress",
    description: "Files are checked as they arrive.",
    tone: "success",
    size: "medium",
    showLabel: true,
    max: 12,
    value: 12,
    valueText: "All files imported",
  },
  render: (args) => <Progress {...args} />,
};

export const SuccessMediumLabelHiddenWaiting: Story = {
  args: {
    label: "Import progress",
    description: "Files are checked as they arrive.",
    tone: "success",
    size: "medium",
    showLabel: false,
    max: 12,
  },
  render: (args) => <Progress {...args} />,
};

export const SuccessMediumLabelHiddenStarting: Story = {
  args: {
    label: "Import progress",
    description: "Files are checked as they arrive.",
    tone: "success",
    size: "medium",
    showLabel: false,
    max: 12,
    value: 0,
    valueText: "No files imported",
  },
  render: (args) => <Progress {...args} />,
};

export const SuccessMediumLabelHiddenPartway: Story = {
  args: {
    label: "Import progress",
    description: "Files are checked as they arrive.",
    tone: "success",
    size: "medium",
    showLabel: false,
    max: 12,
    value: 7,
    valueText: "7 of 12 files imported",
  },
  render: (args) => <Progress {...args} />,
};

export const SuccessMediumLabelHiddenComplete: Story = {
  args: {
    label: "Import progress",
    description: "Files are checked as they arrive.",
    tone: "success",
    size: "medium",
    showLabel: false,
    max: 12,
    value: 12,
    valueText: "All files imported",
  },
  render: (args) => <Progress {...args} />,
};

export const SuccessLargeLabelVisibleWaiting: Story = {
  args: {
    label: "Import progress",
    description: "Files are checked as they arrive.",
    tone: "success",
    size: "large",
    showLabel: true,
    max: 12,
  },
  render: (args) => <Progress {...args} />,
};

export const SuccessLargeLabelVisibleStarting: Story = {
  args: {
    label: "Import progress",
    description: "Files are checked as they arrive.",
    tone: "success",
    size: "large",
    showLabel: true,
    max: 12,
    value: 0,
    valueText: "No files imported",
  },
  render: (args) => <Progress {...args} />,
};

export const SuccessLargeLabelVisiblePartway: Story = {
  args: {
    label: "Import progress",
    description: "Files are checked as they arrive.",
    tone: "success",
    size: "large",
    showLabel: true,
    max: 12,
    value: 7,
    valueText: "7 of 12 files imported",
  },
  render: (args) => <Progress {...args} />,
};

export const SuccessLargeLabelVisibleComplete: Story = {
  args: {
    label: "Import progress",
    description: "Files are checked as they arrive.",
    tone: "success",
    size: "large",
    showLabel: true,
    max: 12,
    value: 12,
    valueText: "All files imported",
  },
  render: (args) => <Progress {...args} />,
};

export const SuccessLargeLabelHiddenWaiting: Story = {
  args: {
    label: "Import progress",
    description: "Files are checked as they arrive.",
    tone: "success",
    size: "large",
    showLabel: false,
    max: 12,
  },
  render: (args) => <Progress {...args} />,
};

export const SuccessLargeLabelHiddenStarting: Story = {
  args: {
    label: "Import progress",
    description: "Files are checked as they arrive.",
    tone: "success",
    size: "large",
    showLabel: false,
    max: 12,
    value: 0,
    valueText: "No files imported",
  },
  render: (args) => <Progress {...args} />,
};

export const SuccessLargeLabelHiddenPartway: Story = {
  args: {
    label: "Import progress",
    description: "Files are checked as they arrive.",
    tone: "success",
    size: "large",
    showLabel: false,
    max: 12,
    value: 7,
    valueText: "7 of 12 files imported",
  },
  render: (args) => <Progress {...args} />,
};

export const SuccessLargeLabelHiddenComplete: Story = {
  args: {
    label: "Import progress",
    description: "Files are checked as they arrive.",
    tone: "success",
    size: "large",
    showLabel: false,
    max: 12,
    value: 12,
    valueText: "All files imported",
  },
  render: (args) => <Progress {...args} />,
};

export const WarningSmallLabelVisibleWaiting: Story = {
  args: {
    label: "Import progress",
    description: "Files are checked as they arrive.",
    tone: "warning",
    size: "small",
    showLabel: true,
    max: 12,
  },
  render: (args) => <Progress {...args} />,
};

export const WarningSmallLabelVisibleStarting: Story = {
  args: {
    label: "Import progress",
    description: "Files are checked as they arrive.",
    tone: "warning",
    size: "small",
    showLabel: true,
    max: 12,
    value: 0,
    valueText: "No files imported",
  },
  render: (args) => <Progress {...args} />,
};

export const WarningSmallLabelVisiblePartway: Story = {
  args: {
    label: "Import progress",
    description: "Files are checked as they arrive.",
    tone: "warning",
    size: "small",
    showLabel: true,
    max: 12,
    value: 7,
    valueText: "7 of 12 files imported",
  },
  render: (args) => <Progress {...args} />,
};

export const WarningSmallLabelVisibleComplete: Story = {
  args: {
    label: "Import progress",
    description: "Files are checked as they arrive.",
    tone: "warning",
    size: "small",
    showLabel: true,
    max: 12,
    value: 12,
    valueText: "All files imported",
  },
  render: (args) => <Progress {...args} />,
};

export const WarningSmallLabelHiddenWaiting: Story = {
  args: {
    label: "Import progress",
    description: "Files are checked as they arrive.",
    tone: "warning",
    size: "small",
    showLabel: false,
    max: 12,
  },
  render: (args) => <Progress {...args} />,
};

export const WarningSmallLabelHiddenStarting: Story = {
  args: {
    label: "Import progress",
    description: "Files are checked as they arrive.",
    tone: "warning",
    size: "small",
    showLabel: false,
    max: 12,
    value: 0,
    valueText: "No files imported",
  },
  render: (args) => <Progress {...args} />,
};

export const WarningSmallLabelHiddenPartway: Story = {
  args: {
    label: "Import progress",
    description: "Files are checked as they arrive.",
    tone: "warning",
    size: "small",
    showLabel: false,
    max: 12,
    value: 7,
    valueText: "7 of 12 files imported",
  },
  render: (args) => <Progress {...args} />,
};

export const WarningSmallLabelHiddenComplete: Story = {
  args: {
    label: "Import progress",
    description: "Files are checked as they arrive.",
    tone: "warning",
    size: "small",
    showLabel: false,
    max: 12,
    value: 12,
    valueText: "All files imported",
  },
  render: (args) => <Progress {...args} />,
};

export const WarningMediumLabelVisibleWaiting: Story = {
  args: {
    label: "Import progress",
    description: "Files are checked as they arrive.",
    tone: "warning",
    size: "medium",
    showLabel: true,
    max: 12,
  },
  render: (args) => <Progress {...args} />,
};

export const WarningMediumLabelVisibleStarting: Story = {
  args: {
    label: "Import progress",
    description: "Files are checked as they arrive.",
    tone: "warning",
    size: "medium",
    showLabel: true,
    max: 12,
    value: 0,
    valueText: "No files imported",
  },
  render: (args) => <Progress {...args} />,
};

export const WarningMediumLabelVisiblePartway: Story = {
  args: {
    label: "Import progress",
    description: "Files are checked as they arrive.",
    tone: "warning",
    size: "medium",
    showLabel: true,
    max: 12,
    value: 7,
    valueText: "7 of 12 files imported",
  },
  render: (args) => <Progress {...args} />,
};

export const WarningMediumLabelVisibleComplete: Story = {
  args: {
    label: "Import progress",
    description: "Files are checked as they arrive.",
    tone: "warning",
    size: "medium",
    showLabel: true,
    max: 12,
    value: 12,
    valueText: "All files imported",
  },
  render: (args) => <Progress {...args} />,
};

export const WarningMediumLabelHiddenWaiting: Story = {
  args: {
    label: "Import progress",
    description: "Files are checked as they arrive.",
    tone: "warning",
    size: "medium",
    showLabel: false,
    max: 12,
  },
  render: (args) => <Progress {...args} />,
};

export const WarningMediumLabelHiddenStarting: Story = {
  args: {
    label: "Import progress",
    description: "Files are checked as they arrive.",
    tone: "warning",
    size: "medium",
    showLabel: false,
    max: 12,
    value: 0,
    valueText: "No files imported",
  },
  render: (args) => <Progress {...args} />,
};

export const WarningMediumLabelHiddenPartway: Story = {
  args: {
    label: "Import progress",
    description: "Files are checked as they arrive.",
    tone: "warning",
    size: "medium",
    showLabel: false,
    max: 12,
    value: 7,
    valueText: "7 of 12 files imported",
  },
  render: (args) => <Progress {...args} />,
};

export const WarningMediumLabelHiddenComplete: Story = {
  args: {
    label: "Import progress",
    description: "Files are checked as they arrive.",
    tone: "warning",
    size: "medium",
    showLabel: false,
    max: 12,
    value: 12,
    valueText: "All files imported",
  },
  render: (args) => <Progress {...args} />,
};

export const WarningLargeLabelVisibleWaiting: Story = {
  args: {
    label: "Import progress",
    description: "Files are checked as they arrive.",
    tone: "warning",
    size: "large",
    showLabel: true,
    max: 12,
  },
  render: (args) => <Progress {...args} />,
};

export const WarningLargeLabelVisibleStarting: Story = {
  args: {
    label: "Import progress",
    description: "Files are checked as they arrive.",
    tone: "warning",
    size: "large",
    showLabel: true,
    max: 12,
    value: 0,
    valueText: "No files imported",
  },
  render: (args) => <Progress {...args} />,
};

export const WarningLargeLabelVisiblePartway: Story = {
  args: {
    label: "Import progress",
    description: "Files are checked as they arrive.",
    tone: "warning",
    size: "large",
    showLabel: true,
    max: 12,
    value: 7,
    valueText: "7 of 12 files imported",
  },
  render: (args) => <Progress {...args} />,
};

export const WarningLargeLabelVisibleComplete: Story = {
  args: {
    label: "Import progress",
    description: "Files are checked as they arrive.",
    tone: "warning",
    size: "large",
    showLabel: true,
    max: 12,
    value: 12,
    valueText: "All files imported",
  },
  render: (args) => <Progress {...args} />,
};

export const WarningLargeLabelHiddenWaiting: Story = {
  args: {
    label: "Import progress",
    description: "Files are checked as they arrive.",
    tone: "warning",
    size: "large",
    showLabel: false,
    max: 12,
  },
  render: (args) => <Progress {...args} />,
};

export const WarningLargeLabelHiddenStarting: Story = {
  args: {
    label: "Import progress",
    description: "Files are checked as they arrive.",
    tone: "warning",
    size: "large",
    showLabel: false,
    max: 12,
    value: 0,
    valueText: "No files imported",
  },
  render: (args) => <Progress {...args} />,
};

export const WarningLargeLabelHiddenPartway: Story = {
  args: {
    label: "Import progress",
    description: "Files are checked as they arrive.",
    tone: "warning",
    size: "large",
    showLabel: false,
    max: 12,
    value: 7,
    valueText: "7 of 12 files imported",
  },
  render: (args) => <Progress {...args} />,
};

export const WarningLargeLabelHiddenComplete: Story = {
  args: {
    label: "Import progress",
    description: "Files are checked as they arrive.",
    tone: "warning",
    size: "large",
    showLabel: false,
    max: 12,
    value: 12,
    valueText: "All files imported",
  },
  render: (args) => <Progress {...args} />,
};

export const DangerSmallLabelVisibleWaiting: Story = {
  args: {
    label: "Import progress",
    description: "Files are checked as they arrive.",
    tone: "danger",
    size: "small",
    showLabel: true,
    max: 12,
  },
  render: (args) => <Progress {...args} />,
};

export const DangerSmallLabelVisibleStarting: Story = {
  args: {
    label: "Import progress",
    description: "Files are checked as they arrive.",
    tone: "danger",
    size: "small",
    showLabel: true,
    max: 12,
    value: 0,
    valueText: "No files imported",
  },
  render: (args) => <Progress {...args} />,
};

export const DangerSmallLabelVisiblePartway: Story = {
  args: {
    label: "Import progress",
    description: "Files are checked as they arrive.",
    tone: "danger",
    size: "small",
    showLabel: true,
    max: 12,
    value: 7,
    valueText: "7 of 12 files imported",
  },
  render: (args) => <Progress {...args} />,
};

export const DangerSmallLabelVisibleComplete: Story = {
  args: {
    label: "Import progress",
    description: "Files are checked as they arrive.",
    tone: "danger",
    size: "small",
    showLabel: true,
    max: 12,
    value: 12,
    valueText: "All files imported",
  },
  render: (args) => <Progress {...args} />,
};

export const DangerSmallLabelHiddenWaiting: Story = {
  args: {
    label: "Import progress",
    description: "Files are checked as they arrive.",
    tone: "danger",
    size: "small",
    showLabel: false,
    max: 12,
  },
  render: (args) => <Progress {...args} />,
};

export const DangerSmallLabelHiddenStarting: Story = {
  args: {
    label: "Import progress",
    description: "Files are checked as they arrive.",
    tone: "danger",
    size: "small",
    showLabel: false,
    max: 12,
    value: 0,
    valueText: "No files imported",
  },
  render: (args) => <Progress {...args} />,
};

export const DangerSmallLabelHiddenPartway: Story = {
  args: {
    label: "Import progress",
    description: "Files are checked as they arrive.",
    tone: "danger",
    size: "small",
    showLabel: false,
    max: 12,
    value: 7,
    valueText: "7 of 12 files imported",
  },
  render: (args) => <Progress {...args} />,
};

export const DangerSmallLabelHiddenComplete: Story = {
  args: {
    label: "Import progress",
    description: "Files are checked as they arrive.",
    tone: "danger",
    size: "small",
    showLabel: false,
    max: 12,
    value: 12,
    valueText: "All files imported",
  },
  render: (args) => <Progress {...args} />,
};

export const DangerMediumLabelVisibleWaiting: Story = {
  args: {
    label: "Import progress",
    description: "Files are checked as they arrive.",
    tone: "danger",
    size: "medium",
    showLabel: true,
    max: 12,
  },
  render: (args) => <Progress {...args} />,
};

export const DangerMediumLabelVisibleStarting: Story = {
  args: {
    label: "Import progress",
    description: "Files are checked as they arrive.",
    tone: "danger",
    size: "medium",
    showLabel: true,
    max: 12,
    value: 0,
    valueText: "No files imported",
  },
  render: (args) => <Progress {...args} />,
};

export const DangerMediumLabelVisiblePartway: Story = {
  args: {
    label: "Import progress",
    description: "Files are checked as they arrive.",
    tone: "danger",
    size: "medium",
    showLabel: true,
    max: 12,
    value: 7,
    valueText: "7 of 12 files imported",
  },
  render: (args) => <Progress {...args} />,
};

export const DangerMediumLabelVisibleComplete: Story = {
  args: {
    label: "Import progress",
    description: "Files are checked as they arrive.",
    tone: "danger",
    size: "medium",
    showLabel: true,
    max: 12,
    value: 12,
    valueText: "All files imported",
  },
  render: (args) => <Progress {...args} />,
};

export const DangerMediumLabelHiddenWaiting: Story = {
  args: {
    label: "Import progress",
    description: "Files are checked as they arrive.",
    tone: "danger",
    size: "medium",
    showLabel: false,
    max: 12,
  },
  render: (args) => <Progress {...args} />,
};

export const DangerMediumLabelHiddenStarting: Story = {
  args: {
    label: "Import progress",
    description: "Files are checked as they arrive.",
    tone: "danger",
    size: "medium",
    showLabel: false,
    max: 12,
    value: 0,
    valueText: "No files imported",
  },
  render: (args) => <Progress {...args} />,
};

export const DangerMediumLabelHiddenPartway: Story = {
  args: {
    label: "Import progress",
    description: "Files are checked as they arrive.",
    tone: "danger",
    size: "medium",
    showLabel: false,
    max: 12,
    value: 7,
    valueText: "7 of 12 files imported",
  },
  render: (args) => <Progress {...args} />,
};

export const DangerMediumLabelHiddenComplete: Story = {
  args: {
    label: "Import progress",
    description: "Files are checked as they arrive.",
    tone: "danger",
    size: "medium",
    showLabel: false,
    max: 12,
    value: 12,
    valueText: "All files imported",
  },
  render: (args) => <Progress {...args} />,
};

export const DangerLargeLabelVisibleWaiting: Story = {
  args: {
    label: "Import progress",
    description: "Files are checked as they arrive.",
    tone: "danger",
    size: "large",
    showLabel: true,
    max: 12,
  },
  render: (args) => <Progress {...args} />,
};

export const DangerLargeLabelVisibleStarting: Story = {
  args: {
    label: "Import progress",
    description: "Files are checked as they arrive.",
    tone: "danger",
    size: "large",
    showLabel: true,
    max: 12,
    value: 0,
    valueText: "No files imported",
  },
  render: (args) => <Progress {...args} />,
};

export const DangerLargeLabelVisiblePartway: Story = {
  args: {
    label: "Import progress",
    description: "Files are checked as they arrive.",
    tone: "danger",
    size: "large",
    showLabel: true,
    max: 12,
    value: 7,
    valueText: "7 of 12 files imported",
  },
  render: (args) => <Progress {...args} />,
};

export const DangerLargeLabelVisibleComplete: Story = {
  args: {
    label: "Import progress",
    description: "Files are checked as they arrive.",
    tone: "danger",
    size: "large",
    showLabel: true,
    max: 12,
    value: 12,
    valueText: "All files imported",
  },
  render: (args) => <Progress {...args} />,
};

export const DangerLargeLabelHiddenWaiting: Story = {
  args: {
    label: "Import progress",
    description: "Files are checked as they arrive.",
    tone: "danger",
    size: "large",
    showLabel: false,
    max: 12,
  },
  render: (args) => <Progress {...args} />,
};

export const DangerLargeLabelHiddenStarting: Story = {
  args: {
    label: "Import progress",
    description: "Files are checked as they arrive.",
    tone: "danger",
    size: "large",
    showLabel: false,
    max: 12,
    value: 0,
    valueText: "No files imported",
  },
  render: (args) => <Progress {...args} />,
};

export const DangerLargeLabelHiddenPartway: Story = {
  args: {
    label: "Import progress",
    description: "Files are checked as they arrive.",
    tone: "danger",
    size: "large",
    showLabel: false,
    max: 12,
    value: 7,
    valueText: "7 of 12 files imported",
  },
  render: (args) => <Progress {...args} />,
};

export const DangerLargeLabelHiddenComplete: Story = {
  args: {
    label: "Import progress",
    description: "Files are checked as they arrive.",
    tone: "danger",
    size: "large",
    showLabel: false,
    max: 12,
    value: 12,
    valueText: "All files imported",
  },
  render: (args) => <Progress {...args} />,
};
