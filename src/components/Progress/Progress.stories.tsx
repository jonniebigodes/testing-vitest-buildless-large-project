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
