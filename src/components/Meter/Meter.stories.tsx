import type { Meta, StoryObj } from "@storybook/react-vite";
import Meter from "./Meter";
import { scenarios } from "./Meter.scenarios";

const meta = {
  title: "Components/Meter",
  component: Meter,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
} satisfies Meta<typeof Meter>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { args: scenarios.Default };
export const Empty: Story = { args: scenarios.Empty };
export const Full: Story = { args: scenarios.Full };
export const NearEmpty: Story = { args: scenarios.NearEmpty };
export const NearFull: Story = { args: scenarios.NearFull };
export const Half: Story = { args: scenarios.Half };
export const FractionalValue: Story = { args: scenarios.FractionalValue };
export const FractionalRange: Story = { args: scenarios.FractionalRange };
export const FivePointScale: Story = { args: scenarios.FivePointScale };
export const UnitInterval: Story = { args: scenarios.UnitInterval };
export const LargeRange: Story = { args: scenarios.LargeRange };
export const NonZeroMinimum: Story = { args: scenarios.NonZeroMinimum };
export const SignedRangeNegative: Story = { args: scenarios.SignedRangeNegative };
export const SignedRangeAtZero: Story = { args: scenarios.SignedRangeAtZero };
export const SignedRangePositive: Story = { args: scenarios.SignedRangePositive };
export const NegativeOnlyRange: Story = { args: scenarios.NegativeOnlyRange };
export const BelowDefaultRange: Story = { args: scenarios.BelowDefaultRange };
export const AboveDefaultRange: Story = { args: scenarios.AboveDefaultRange };
export const BelowCustomRange: Story = { args: scenarios.BelowCustomRange };
export const AboveCustomRange: Story = { args: scenarios.AboveCustomRange };
export const EqualBounds: Story = { args: scenarios.EqualBounds };
export const InvertedBounds: Story = { args: scenarios.InvertedBounds };
export const LowerThresholdOnly: Story = { args: scenarios.LowerThresholdOnly };
export const UpperThresholdOnly: Story = { args: scenarios.UpperThresholdOnly };
export const BothThresholds: Story = { args: scenarios.BothThresholds };
export const ThresholdAtMinimum: Story = { args: scenarios.ThresholdAtMinimum };
export const ThresholdAtMaximum: Story = { args: scenarios.ThresholdAtMaximum };
export const OutsideThresholds: Story = { args: scenarios.OutsideThresholds };
export const ReversedThresholds: Story = { args: scenarios.ReversedThresholds };
export const ExactLowerThreshold: Story = { args: scenarios.ExactLowerThreshold };
export const ExactUpperThreshold: Story = { args: scenarios.ExactUpperThreshold };
export const OptimalMiddle: Story = { args: scenarios.OptimalMiddle };
export const BelowOptimalMiddle: Story = { args: scenarios.BelowOptimalMiddle };
export const AboveOptimalMiddle: Story = { args: scenarios.AboveOptimalMiddle };
export const OptimalLow: Story = { args: scenarios.OptimalLow };
export const CautionAboveOptimalLow: Story = { args: scenarios.CautionAboveOptimalLow };
export const CriticalAboveOptimalLow: Story = { args: scenarios.CriticalAboveOptimalLow };
export const OptimalHigh: Story = { args: scenarios.OptimalHigh };
export const CautionBelowOptimalHigh: Story = { args: scenarios.CautionBelowOptimalHigh };
export const CriticalBelowOptimalHigh: Story = { args: scenarios.CriticalBelowOptimalHigh };
export const OptimumBelowRange: Story = { args: scenarios.OptimumBelowRange };
export const OptimumAboveRange: Story = { args: scenarios.OptimumAboveRange };
export const Small: Story = { args: scenarios.Small };
export const Large: Story = { args: scenarios.Large };
export const VisuallyHiddenLabel: Story = { args: scenarios.VisuallyHiddenLabel };
export const WithDescription: Story = { args: scenarios.WithDescription };
export const WithValueText: Story = { args: scenarios.WithValueText };
export const HiddenLabelWithDescription: Story = { args: scenarios.HiddenLabelWithDescription };
export const LongLabel: Story = { args: scenarios.LongLabel };
export const LocalizedLabel: Story = { args: scenarios.LocalizedLabel };

// Prop permutations
export const SmallLabelVisibleOptimumLowBelowLow: Story = {
  args: {
    label: "Temperature",
    value: -12,
    min: -20,
    max: 40,
    low: -5,
    high: 25,
    size: "small",
    showLabel: true,
    optimum: -10,
    valueText: "12 degrees below zero",
  },
  render: (args) => <Meter {...args} />,
};

export const SmallLabelVisibleOptimumLowAtLow: Story = {
  args: {
    label: "Temperature",
    value: -5,
    min: -20,
    max: 40,
    low: -5,
    high: 25,
    size: "small",
    showLabel: true,
    optimum: -10,
    valueText: "5 degrees below zero",
  },
  render: (args) => <Meter {...args} />,
};

export const SmallLabelVisibleOptimumLowBetweenThresholds: Story = {
  args: {
    label: "Temperature",
    value: 15,
    min: -20,
    max: 40,
    low: -5,
    high: 25,
    size: "small",
    showLabel: true,
    optimum: -10,
    valueText: "15 degrees",
  },
  render: (args) => <Meter {...args} />,
};

export const SmallLabelVisibleOptimumLowAtHigh: Story = {
  args: {
    label: "Temperature",
    value: 25,
    min: -20,
    max: 40,
    low: -5,
    high: 25,
    size: "small",
    showLabel: true,
    optimum: -10,
    valueText: "25 degrees",
  },
  render: (args) => <Meter {...args} />,
};

export const SmallLabelVisibleOptimumLowAboveHigh: Story = {
  args: {
    label: "Temperature",
    value: 32,
    min: -20,
    max: 40,
    low: -5,
    high: 25,
    size: "small",
    showLabel: true,
    optimum: -10,
    valueText: "32 degrees",
  },
  render: (args) => <Meter {...args} />,
};

export const SmallLabelVisibleOptimumMiddleBelowLow: Story = {
  args: {
    label: "Temperature",
    value: -12,
    min: -20,
    max: 40,
    low: -5,
    high: 25,
    size: "small",
    showLabel: true,
    optimum: 10,
    valueText: "12 degrees below zero",
  },
  render: (args) => <Meter {...args} />,
};

export const SmallLabelVisibleOptimumMiddleAtLow: Story = {
  args: {
    label: "Temperature",
    value: -5,
    min: -20,
    max: 40,
    low: -5,
    high: 25,
    size: "small",
    showLabel: true,
    optimum: 10,
    valueText: "5 degrees below zero",
  },
  render: (args) => <Meter {...args} />,
};

export const SmallLabelVisibleOptimumMiddleBetweenThresholds: Story = {
  args: {
    label: "Temperature",
    value: 15,
    min: -20,
    max: 40,
    low: -5,
    high: 25,
    size: "small",
    showLabel: true,
    optimum: 10,
    valueText: "15 degrees",
  },
  render: (args) => <Meter {...args} />,
};

export const SmallLabelVisibleOptimumMiddleAtHigh: Story = {
  args: {
    label: "Temperature",
    value: 25,
    min: -20,
    max: 40,
    low: -5,
    high: 25,
    size: "small",
    showLabel: true,
    optimum: 10,
    valueText: "25 degrees",
  },
  render: (args) => <Meter {...args} />,
};

export const SmallLabelVisibleOptimumMiddleAboveHigh: Story = {
  args: {
    label: "Temperature",
    value: 32,
    min: -20,
    max: 40,
    low: -5,
    high: 25,
    size: "small",
    showLabel: true,
    optimum: 10,
    valueText: "32 degrees",
  },
  render: (args) => <Meter {...args} />,
};

export const SmallLabelVisibleOptimumHighBelowLow: Story = {
  args: {
    label: "Temperature",
    value: -12,
    min: -20,
    max: 40,
    low: -5,
    high: 25,
    size: "small",
    showLabel: true,
    optimum: 30,
    valueText: "12 degrees below zero",
  },
  render: (args) => <Meter {...args} />,
};

export const SmallLabelVisibleOptimumHighAtLow: Story = {
  args: {
    label: "Temperature",
    value: -5,
    min: -20,
    max: 40,
    low: -5,
    high: 25,
    size: "small",
    showLabel: true,
    optimum: 30,
    valueText: "5 degrees below zero",
  },
  render: (args) => <Meter {...args} />,
};

export const SmallLabelVisibleOptimumHighBetweenThresholds: Story = {
  args: {
    label: "Temperature",
    value: 15,
    min: -20,
    max: 40,
    low: -5,
    high: 25,
    size: "small",
    showLabel: true,
    optimum: 30,
    valueText: "15 degrees",
  },
  render: (args) => <Meter {...args} />,
};

export const SmallLabelVisibleOptimumHighAtHigh: Story = {
  args: {
    label: "Temperature",
    value: 25,
    min: -20,
    max: 40,
    low: -5,
    high: 25,
    size: "small",
    showLabel: true,
    optimum: 30,
    valueText: "25 degrees",
  },
  render: (args) => <Meter {...args} />,
};

export const SmallLabelVisibleOptimumHighAboveHigh: Story = {
  args: {
    label: "Temperature",
    value: 32,
    min: -20,
    max: 40,
    low: -5,
    high: 25,
    size: "small",
    showLabel: true,
    optimum: 30,
    valueText: "32 degrees",
  },
  render: (args) => <Meter {...args} />,
};

export const SmallLabelHiddenOptimumLowBelowLow: Story = {
  args: {
    label: "Temperature",
    value: -12,
    min: -20,
    max: 40,
    low: -5,
    high: 25,
    size: "small",
    showLabel: false,
    optimum: -10,
    valueText: "12 degrees below zero",
  },
  render: (args) => <Meter {...args} />,
};

export const SmallLabelHiddenOptimumLowAtLow: Story = {
  args: {
    label: "Temperature",
    value: -5,
    min: -20,
    max: 40,
    low: -5,
    high: 25,
    size: "small",
    showLabel: false,
    optimum: -10,
    valueText: "5 degrees below zero",
  },
  render: (args) => <Meter {...args} />,
};

export const SmallLabelHiddenOptimumLowBetweenThresholds: Story = {
  args: {
    label: "Temperature",
    value: 15,
    min: -20,
    max: 40,
    low: -5,
    high: 25,
    size: "small",
    showLabel: false,
    optimum: -10,
    valueText: "15 degrees",
  },
  render: (args) => <Meter {...args} />,
};

export const SmallLabelHiddenOptimumLowAtHigh: Story = {
  args: {
    label: "Temperature",
    value: 25,
    min: -20,
    max: 40,
    low: -5,
    high: 25,
    size: "small",
    showLabel: false,
    optimum: -10,
    valueText: "25 degrees",
  },
  render: (args) => <Meter {...args} />,
};

export const SmallLabelHiddenOptimumLowAboveHigh: Story = {
  args: {
    label: "Temperature",
    value: 32,
    min: -20,
    max: 40,
    low: -5,
    high: 25,
    size: "small",
    showLabel: false,
    optimum: -10,
    valueText: "32 degrees",
  },
  render: (args) => <Meter {...args} />,
};

export const SmallLabelHiddenOptimumMiddleBelowLow: Story = {
  args: {
    label: "Temperature",
    value: -12,
    min: -20,
    max: 40,
    low: -5,
    high: 25,
    size: "small",
    showLabel: false,
    optimum: 10,
    valueText: "12 degrees below zero",
  },
  render: (args) => <Meter {...args} />,
};

export const SmallLabelHiddenOptimumMiddleAtLow: Story = {
  args: {
    label: "Temperature",
    value: -5,
    min: -20,
    max: 40,
    low: -5,
    high: 25,
    size: "small",
    showLabel: false,
    optimum: 10,
    valueText: "5 degrees below zero",
  },
  render: (args) => <Meter {...args} />,
};

export const SmallLabelHiddenOptimumMiddleBetweenThresholds: Story = {
  args: {
    label: "Temperature",
    value: 15,
    min: -20,
    max: 40,
    low: -5,
    high: 25,
    size: "small",
    showLabel: false,
    optimum: 10,
    valueText: "15 degrees",
  },
  render: (args) => <Meter {...args} />,
};

export const SmallLabelHiddenOptimumMiddleAtHigh: Story = {
  args: {
    label: "Temperature",
    value: 25,
    min: -20,
    max: 40,
    low: -5,
    high: 25,
    size: "small",
    showLabel: false,
    optimum: 10,
    valueText: "25 degrees",
  },
  render: (args) => <Meter {...args} />,
};

export const SmallLabelHiddenOptimumMiddleAboveHigh: Story = {
  args: {
    label: "Temperature",
    value: 32,
    min: -20,
    max: 40,
    low: -5,
    high: 25,
    size: "small",
    showLabel: false,
    optimum: 10,
    valueText: "32 degrees",
  },
  render: (args) => <Meter {...args} />,
};

export const SmallLabelHiddenOptimumHighBelowLow: Story = {
  args: {
    label: "Temperature",
    value: -12,
    min: -20,
    max: 40,
    low: -5,
    high: 25,
    size: "small",
    showLabel: false,
    optimum: 30,
    valueText: "12 degrees below zero",
  },
  render: (args) => <Meter {...args} />,
};

export const SmallLabelHiddenOptimumHighAtLow: Story = {
  args: {
    label: "Temperature",
    value: -5,
    min: -20,
    max: 40,
    low: -5,
    high: 25,
    size: "small",
    showLabel: false,
    optimum: 30,
    valueText: "5 degrees below zero",
  },
  render: (args) => <Meter {...args} />,
};

export const SmallLabelHiddenOptimumHighBetweenThresholds: Story = {
  args: {
    label: "Temperature",
    value: 15,
    min: -20,
    max: 40,
    low: -5,
    high: 25,
    size: "small",
    showLabel: false,
    optimum: 30,
    valueText: "15 degrees",
  },
  render: (args) => <Meter {...args} />,
};

export const SmallLabelHiddenOptimumHighAtHigh: Story = {
  args: {
    label: "Temperature",
    value: 25,
    min: -20,
    max: 40,
    low: -5,
    high: 25,
    size: "small",
    showLabel: false,
    optimum: 30,
    valueText: "25 degrees",
  },
  render: (args) => <Meter {...args} />,
};

export const SmallLabelHiddenOptimumHighAboveHigh: Story = {
  args: {
    label: "Temperature",
    value: 32,
    min: -20,
    max: 40,
    low: -5,
    high: 25,
    size: "small",
    showLabel: false,
    optimum: 30,
    valueText: "32 degrees",
  },
  render: (args) => <Meter {...args} />,
};

export const MediumLabelVisibleOptimumLowBelowLow: Story = {
  args: {
    label: "Temperature",
    value: -12,
    min: -20,
    max: 40,
    low: -5,
    high: 25,
    size: "medium",
    showLabel: true,
    optimum: -10,
    valueText: "12 degrees below zero",
  },
  render: (args) => <Meter {...args} />,
};

export const MediumLabelVisibleOptimumLowAtLow: Story = {
  args: {
    label: "Temperature",
    value: -5,
    min: -20,
    max: 40,
    low: -5,
    high: 25,
    size: "medium",
    showLabel: true,
    optimum: -10,
    valueText: "5 degrees below zero",
  },
  render: (args) => <Meter {...args} />,
};

export const MediumLabelVisibleOptimumLowBetweenThresholds: Story = {
  args: {
    label: "Temperature",
    value: 15,
    min: -20,
    max: 40,
    low: -5,
    high: 25,
    size: "medium",
    showLabel: true,
    optimum: -10,
    valueText: "15 degrees",
  },
  render: (args) => <Meter {...args} />,
};

export const MediumLabelVisibleOptimumLowAtHigh: Story = {
  args: {
    label: "Temperature",
    value: 25,
    min: -20,
    max: 40,
    low: -5,
    high: 25,
    size: "medium",
    showLabel: true,
    optimum: -10,
    valueText: "25 degrees",
  },
  render: (args) => <Meter {...args} />,
};

export const MediumLabelVisibleOptimumLowAboveHigh: Story = {
  args: {
    label: "Temperature",
    value: 32,
    min: -20,
    max: 40,
    low: -5,
    high: 25,
    size: "medium",
    showLabel: true,
    optimum: -10,
    valueText: "32 degrees",
  },
  render: (args) => <Meter {...args} />,
};

export const MediumLabelVisibleOptimumMiddleBelowLow: Story = {
  args: {
    label: "Temperature",
    value: -12,
    min: -20,
    max: 40,
    low: -5,
    high: 25,
    size: "medium",
    showLabel: true,
    optimum: 10,
    valueText: "12 degrees below zero",
  },
  render: (args) => <Meter {...args} />,
};

export const MediumLabelVisibleOptimumMiddleAtLow: Story = {
  args: {
    label: "Temperature",
    value: -5,
    min: -20,
    max: 40,
    low: -5,
    high: 25,
    size: "medium",
    showLabel: true,
    optimum: 10,
    valueText: "5 degrees below zero",
  },
  render: (args) => <Meter {...args} />,
};

export const MediumLabelVisibleOptimumMiddleBetweenThresholds: Story = {
  args: {
    label: "Temperature",
    value: 15,
    min: -20,
    max: 40,
    low: -5,
    high: 25,
    size: "medium",
    showLabel: true,
    optimum: 10,
    valueText: "15 degrees",
  },
  render: (args) => <Meter {...args} />,
};

export const MediumLabelVisibleOptimumMiddleAtHigh: Story = {
  args: {
    label: "Temperature",
    value: 25,
    min: -20,
    max: 40,
    low: -5,
    high: 25,
    size: "medium",
    showLabel: true,
    optimum: 10,
    valueText: "25 degrees",
  },
  render: (args) => <Meter {...args} />,
};

export const MediumLabelVisibleOptimumMiddleAboveHigh: Story = {
  args: {
    label: "Temperature",
    value: 32,
    min: -20,
    max: 40,
    low: -5,
    high: 25,
    size: "medium",
    showLabel: true,
    optimum: 10,
    valueText: "32 degrees",
  },
  render: (args) => <Meter {...args} />,
};

export const MediumLabelVisibleOptimumHighBelowLow: Story = {
  args: {
    label: "Temperature",
    value: -12,
    min: -20,
    max: 40,
    low: -5,
    high: 25,
    size: "medium",
    showLabel: true,
    optimum: 30,
    valueText: "12 degrees below zero",
  },
  render: (args) => <Meter {...args} />,
};

export const MediumLabelVisibleOptimumHighAtLow: Story = {
  args: {
    label: "Temperature",
    value: -5,
    min: -20,
    max: 40,
    low: -5,
    high: 25,
    size: "medium",
    showLabel: true,
    optimum: 30,
    valueText: "5 degrees below zero",
  },
  render: (args) => <Meter {...args} />,
};

export const MediumLabelVisibleOptimumHighBetweenThresholds: Story = {
  args: {
    label: "Temperature",
    value: 15,
    min: -20,
    max: 40,
    low: -5,
    high: 25,
    size: "medium",
    showLabel: true,
    optimum: 30,
    valueText: "15 degrees",
  },
  render: (args) => <Meter {...args} />,
};

export const MediumLabelVisibleOptimumHighAtHigh: Story = {
  args: {
    label: "Temperature",
    value: 25,
    min: -20,
    max: 40,
    low: -5,
    high: 25,
    size: "medium",
    showLabel: true,
    optimum: 30,
    valueText: "25 degrees",
  },
  render: (args) => <Meter {...args} />,
};

export const MediumLabelVisibleOptimumHighAboveHigh: Story = {
  args: {
    label: "Temperature",
    value: 32,
    min: -20,
    max: 40,
    low: -5,
    high: 25,
    size: "medium",
    showLabel: true,
    optimum: 30,
    valueText: "32 degrees",
  },
  render: (args) => <Meter {...args} />,
};

export const MediumLabelHiddenOptimumLowBelowLow: Story = {
  args: {
    label: "Temperature",
    value: -12,
    min: -20,
    max: 40,
    low: -5,
    high: 25,
    size: "medium",
    showLabel: false,
    optimum: -10,
    valueText: "12 degrees below zero",
  },
  render: (args) => <Meter {...args} />,
};

export const MediumLabelHiddenOptimumLowAtLow: Story = {
  args: {
    label: "Temperature",
    value: -5,
    min: -20,
    max: 40,
    low: -5,
    high: 25,
    size: "medium",
    showLabel: false,
    optimum: -10,
    valueText: "5 degrees below zero",
  },
  render: (args) => <Meter {...args} />,
};

export const MediumLabelHiddenOptimumLowBetweenThresholds: Story = {
  args: {
    label: "Temperature",
    value: 15,
    min: -20,
    max: 40,
    low: -5,
    high: 25,
    size: "medium",
    showLabel: false,
    optimum: -10,
    valueText: "15 degrees",
  },
  render: (args) => <Meter {...args} />,
};

export const MediumLabelHiddenOptimumLowAtHigh: Story = {
  args: {
    label: "Temperature",
    value: 25,
    min: -20,
    max: 40,
    low: -5,
    high: 25,
    size: "medium",
    showLabel: false,
    optimum: -10,
    valueText: "25 degrees",
  },
  render: (args) => <Meter {...args} />,
};

export const MediumLabelHiddenOptimumLowAboveHigh: Story = {
  args: {
    label: "Temperature",
    value: 32,
    min: -20,
    max: 40,
    low: -5,
    high: 25,
    size: "medium",
    showLabel: false,
    optimum: -10,
    valueText: "32 degrees",
  },
  render: (args) => <Meter {...args} />,
};

export const MediumLabelHiddenOptimumMiddleBelowLow: Story = {
  args: {
    label: "Temperature",
    value: -12,
    min: -20,
    max: 40,
    low: -5,
    high: 25,
    size: "medium",
    showLabel: false,
    optimum: 10,
    valueText: "12 degrees below zero",
  },
  render: (args) => <Meter {...args} />,
};

export const MediumLabelHiddenOptimumMiddleAtLow: Story = {
  args: {
    label: "Temperature",
    value: -5,
    min: -20,
    max: 40,
    low: -5,
    high: 25,
    size: "medium",
    showLabel: false,
    optimum: 10,
    valueText: "5 degrees below zero",
  },
  render: (args) => <Meter {...args} />,
};

export const MediumLabelHiddenOptimumMiddleBetweenThresholds: Story = {
  args: {
    label: "Temperature",
    value: 15,
    min: -20,
    max: 40,
    low: -5,
    high: 25,
    size: "medium",
    showLabel: false,
    optimum: 10,
    valueText: "15 degrees",
  },
  render: (args) => <Meter {...args} />,
};

export const MediumLabelHiddenOptimumMiddleAtHigh: Story = {
  args: {
    label: "Temperature",
    value: 25,
    min: -20,
    max: 40,
    low: -5,
    high: 25,
    size: "medium",
    showLabel: false,
    optimum: 10,
    valueText: "25 degrees",
  },
  render: (args) => <Meter {...args} />,
};

export const MediumLabelHiddenOptimumMiddleAboveHigh: Story = {
  args: {
    label: "Temperature",
    value: 32,
    min: -20,
    max: 40,
    low: -5,
    high: 25,
    size: "medium",
    showLabel: false,
    optimum: 10,
    valueText: "32 degrees",
  },
  render: (args) => <Meter {...args} />,
};

export const MediumLabelHiddenOptimumHighBelowLow: Story = {
  args: {
    label: "Temperature",
    value: -12,
    min: -20,
    max: 40,
    low: -5,
    high: 25,
    size: "medium",
    showLabel: false,
    optimum: 30,
    valueText: "12 degrees below zero",
  },
  render: (args) => <Meter {...args} />,
};

export const MediumLabelHiddenOptimumHighAtLow: Story = {
  args: {
    label: "Temperature",
    value: -5,
    min: -20,
    max: 40,
    low: -5,
    high: 25,
    size: "medium",
    showLabel: false,
    optimum: 30,
    valueText: "5 degrees below zero",
  },
  render: (args) => <Meter {...args} />,
};

export const MediumLabelHiddenOptimumHighBetweenThresholds: Story = {
  args: {
    label: "Temperature",
    value: 15,
    min: -20,
    max: 40,
    low: -5,
    high: 25,
    size: "medium",
    showLabel: false,
    optimum: 30,
    valueText: "15 degrees",
  },
  render: (args) => <Meter {...args} />,
};

export const MediumLabelHiddenOptimumHighAtHigh: Story = {
  args: {
    label: "Temperature",
    value: 25,
    min: -20,
    max: 40,
    low: -5,
    high: 25,
    size: "medium",
    showLabel: false,
    optimum: 30,
    valueText: "25 degrees",
  },
  render: (args) => <Meter {...args} />,
};

export const MediumLabelHiddenOptimumHighAboveHigh: Story = {
  args: {
    label: "Temperature",
    value: 32,
    min: -20,
    max: 40,
    low: -5,
    high: 25,
    size: "medium",
    showLabel: false,
    optimum: 30,
    valueText: "32 degrees",
  },
  render: (args) => <Meter {...args} />,
};

export const LargeLabelVisibleOptimumLowBelowLow: Story = {
  args: {
    label: "Temperature",
    value: -12,
    min: -20,
    max: 40,
    low: -5,
    high: 25,
    size: "large",
    showLabel: true,
    optimum: -10,
    valueText: "12 degrees below zero",
  },
  render: (args) => <Meter {...args} />,
};

export const LargeLabelVisibleOptimumLowAtLow: Story = {
  args: {
    label: "Temperature",
    value: -5,
    min: -20,
    max: 40,
    low: -5,
    high: 25,
    size: "large",
    showLabel: true,
    optimum: -10,
    valueText: "5 degrees below zero",
  },
  render: (args) => <Meter {...args} />,
};

export const LargeLabelVisibleOptimumLowBetweenThresholds: Story = {
  args: {
    label: "Temperature",
    value: 15,
    min: -20,
    max: 40,
    low: -5,
    high: 25,
    size: "large",
    showLabel: true,
    optimum: -10,
    valueText: "15 degrees",
  },
  render: (args) => <Meter {...args} />,
};

export const LargeLabelVisibleOptimumLowAtHigh: Story = {
  args: {
    label: "Temperature",
    value: 25,
    min: -20,
    max: 40,
    low: -5,
    high: 25,
    size: "large",
    showLabel: true,
    optimum: -10,
    valueText: "25 degrees",
  },
  render: (args) => <Meter {...args} />,
};

export const LargeLabelVisibleOptimumLowAboveHigh: Story = {
  args: {
    label: "Temperature",
    value: 32,
    min: -20,
    max: 40,
    low: -5,
    high: 25,
    size: "large",
    showLabel: true,
    optimum: -10,
    valueText: "32 degrees",
  },
  render: (args) => <Meter {...args} />,
};

export const LargeLabelVisibleOptimumMiddleBelowLow: Story = {
  args: {
    label: "Temperature",
    value: -12,
    min: -20,
    max: 40,
    low: -5,
    high: 25,
    size: "large",
    showLabel: true,
    optimum: 10,
    valueText: "12 degrees below zero",
  },
  render: (args) => <Meter {...args} />,
};

export const LargeLabelVisibleOptimumMiddleAtLow: Story = {
  args: {
    label: "Temperature",
    value: -5,
    min: -20,
    max: 40,
    low: -5,
    high: 25,
    size: "large",
    showLabel: true,
    optimum: 10,
    valueText: "5 degrees below zero",
  },
  render: (args) => <Meter {...args} />,
};

export const LargeLabelVisibleOptimumMiddleBetweenThresholds: Story = {
  args: {
    label: "Temperature",
    value: 15,
    min: -20,
    max: 40,
    low: -5,
    high: 25,
    size: "large",
    showLabel: true,
    optimum: 10,
    valueText: "15 degrees",
  },
  render: (args) => <Meter {...args} />,
};

export const LargeLabelVisibleOptimumMiddleAtHigh: Story = {
  args: {
    label: "Temperature",
    value: 25,
    min: -20,
    max: 40,
    low: -5,
    high: 25,
    size: "large",
    showLabel: true,
    optimum: 10,
    valueText: "25 degrees",
  },
  render: (args) => <Meter {...args} />,
};

export const LargeLabelVisibleOptimumMiddleAboveHigh: Story = {
  args: {
    label: "Temperature",
    value: 32,
    min: -20,
    max: 40,
    low: -5,
    high: 25,
    size: "large",
    showLabel: true,
    optimum: 10,
    valueText: "32 degrees",
  },
  render: (args) => <Meter {...args} />,
};

export const LargeLabelVisibleOptimumHighBelowLow: Story = {
  args: {
    label: "Temperature",
    value: -12,
    min: -20,
    max: 40,
    low: -5,
    high: 25,
    size: "large",
    showLabel: true,
    optimum: 30,
    valueText: "12 degrees below zero",
  },
  render: (args) => <Meter {...args} />,
};

export const LargeLabelVisibleOptimumHighAtLow: Story = {
  args: {
    label: "Temperature",
    value: -5,
    min: -20,
    max: 40,
    low: -5,
    high: 25,
    size: "large",
    showLabel: true,
    optimum: 30,
    valueText: "5 degrees below zero",
  },
  render: (args) => <Meter {...args} />,
};

export const LargeLabelVisibleOptimumHighBetweenThresholds: Story = {
  args: {
    label: "Temperature",
    value: 15,
    min: -20,
    max: 40,
    low: -5,
    high: 25,
    size: "large",
    showLabel: true,
    optimum: 30,
    valueText: "15 degrees",
  },
  render: (args) => <Meter {...args} />,
};

export const LargeLabelVisibleOptimumHighAtHigh: Story = {
  args: {
    label: "Temperature",
    value: 25,
    min: -20,
    max: 40,
    low: -5,
    high: 25,
    size: "large",
    showLabel: true,
    optimum: 30,
    valueText: "25 degrees",
  },
  render: (args) => <Meter {...args} />,
};

export const LargeLabelVisibleOptimumHighAboveHigh: Story = {
  args: {
    label: "Temperature",
    value: 32,
    min: -20,
    max: 40,
    low: -5,
    high: 25,
    size: "large",
    showLabel: true,
    optimum: 30,
    valueText: "32 degrees",
  },
  render: (args) => <Meter {...args} />,
};

export const LargeLabelHiddenOptimumLowBelowLow: Story = {
  args: {
    label: "Temperature",
    value: -12,
    min: -20,
    max: 40,
    low: -5,
    high: 25,
    size: "large",
    showLabel: false,
    optimum: -10,
    valueText: "12 degrees below zero",
  },
  render: (args) => <Meter {...args} />,
};

export const LargeLabelHiddenOptimumLowAtLow: Story = {
  args: {
    label: "Temperature",
    value: -5,
    min: -20,
    max: 40,
    low: -5,
    high: 25,
    size: "large",
    showLabel: false,
    optimum: -10,
    valueText: "5 degrees below zero",
  },
  render: (args) => <Meter {...args} />,
};

export const LargeLabelHiddenOptimumLowBetweenThresholds: Story = {
  args: {
    label: "Temperature",
    value: 15,
    min: -20,
    max: 40,
    low: -5,
    high: 25,
    size: "large",
    showLabel: false,
    optimum: -10,
    valueText: "15 degrees",
  },
  render: (args) => <Meter {...args} />,
};

export const LargeLabelHiddenOptimumLowAtHigh: Story = {
  args: {
    label: "Temperature",
    value: 25,
    min: -20,
    max: 40,
    low: -5,
    high: 25,
    size: "large",
    showLabel: false,
    optimum: -10,
    valueText: "25 degrees",
  },
  render: (args) => <Meter {...args} />,
};

export const LargeLabelHiddenOptimumLowAboveHigh: Story = {
  args: {
    label: "Temperature",
    value: 32,
    min: -20,
    max: 40,
    low: -5,
    high: 25,
    size: "large",
    showLabel: false,
    optimum: -10,
    valueText: "32 degrees",
  },
  render: (args) => <Meter {...args} />,
};

export const LargeLabelHiddenOptimumMiddleBelowLow: Story = {
  args: {
    label: "Temperature",
    value: -12,
    min: -20,
    max: 40,
    low: -5,
    high: 25,
    size: "large",
    showLabel: false,
    optimum: 10,
    valueText: "12 degrees below zero",
  },
  render: (args) => <Meter {...args} />,
};

export const LargeLabelHiddenOptimumMiddleAtLow: Story = {
  args: {
    label: "Temperature",
    value: -5,
    min: -20,
    max: 40,
    low: -5,
    high: 25,
    size: "large",
    showLabel: false,
    optimum: 10,
    valueText: "5 degrees below zero",
  },
  render: (args) => <Meter {...args} />,
};

export const LargeLabelHiddenOptimumMiddleBetweenThresholds: Story = {
  args: {
    label: "Temperature",
    value: 15,
    min: -20,
    max: 40,
    low: -5,
    high: 25,
    size: "large",
    showLabel: false,
    optimum: 10,
    valueText: "15 degrees",
  },
  render: (args) => <Meter {...args} />,
};

export const LargeLabelHiddenOptimumMiddleAtHigh: Story = {
  args: {
    label: "Temperature",
    value: 25,
    min: -20,
    max: 40,
    low: -5,
    high: 25,
    size: "large",
    showLabel: false,
    optimum: 10,
    valueText: "25 degrees",
  },
  render: (args) => <Meter {...args} />,
};

export const LargeLabelHiddenOptimumMiddleAboveHigh: Story = {
  args: {
    label: "Temperature",
    value: 32,
    min: -20,
    max: 40,
    low: -5,
    high: 25,
    size: "large",
    showLabel: false,
    optimum: 10,
    valueText: "32 degrees",
  },
  render: (args) => <Meter {...args} />,
};

export const LargeLabelHiddenOptimumHighBelowLow: Story = {
  args: {
    label: "Temperature",
    value: -12,
    min: -20,
    max: 40,
    low: -5,
    high: 25,
    size: "large",
    showLabel: false,
    optimum: 30,
    valueText: "12 degrees below zero",
  },
  render: (args) => <Meter {...args} />,
};

export const LargeLabelHiddenOptimumHighAtLow: Story = {
  args: {
    label: "Temperature",
    value: -5,
    min: -20,
    max: 40,
    low: -5,
    high: 25,
    size: "large",
    showLabel: false,
    optimum: 30,
    valueText: "5 degrees below zero",
  },
  render: (args) => <Meter {...args} />,
};

export const LargeLabelHiddenOptimumHighBetweenThresholds: Story = {
  args: {
    label: "Temperature",
    value: 15,
    min: -20,
    max: 40,
    low: -5,
    high: 25,
    size: "large",
    showLabel: false,
    optimum: 30,
    valueText: "15 degrees",
  },
  render: (args) => <Meter {...args} />,
};

export const LargeLabelHiddenOptimumHighAtHigh: Story = {
  args: {
    label: "Temperature",
    value: 25,
    min: -20,
    max: 40,
    low: -5,
    high: 25,
    size: "large",
    showLabel: false,
    optimum: 30,
    valueText: "25 degrees",
  },
  render: (args) => <Meter {...args} />,
};

export const LargeLabelHiddenOptimumHighAboveHigh: Story = {
  args: {
    label: "Temperature",
    value: 32,
    min: -20,
    max: 40,
    low: -5,
    high: 25,
    size: "large",
    showLabel: false,
    optimum: 30,
    valueText: "32 degrees",
  },
  render: (args) => <Meter {...args} />,
};
