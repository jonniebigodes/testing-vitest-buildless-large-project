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
