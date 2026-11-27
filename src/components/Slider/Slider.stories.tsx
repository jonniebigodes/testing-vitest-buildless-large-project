import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";
import Slider from "./Slider";
import { scenarios } from "./scenarios";

const meta = {
  title: "Components/Slider",
  component: Slider,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
  args: { onValueChange: fn() },
  argTypes: {
    color: { control: "select", options: ["blue", "green", "pink", "purple"] },
  },
} satisfies Meta<typeof Slider>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { args: scenarios.Default };
export const AtMinimum: Story = { args: scenarios.AtMinimum };
export const AtMaximum: Story = { args: scenarios.AtMaximum };
export const BelowMidpoint: Story = { args: scenarios.BelowMidpoint };
export const AboveMidpoint: Story = { args: scenarios.AboveMidpoint };
export const Compact: Story = { args: scenarios.Compact };
export const CompactWithBounds: Story = { args: scenarios.CompactWithBounds };
export const Large: Story = { args: scenarios.Large };
export const WithValue: Story = { args: scenarios.WithValue };
export const WithBounds: Story = { args: scenarios.WithBounds };
export const WithBoundsAndValue: Story = { args: scenarios.WithBoundsAndValue };
export const SuppressedReadout: Story = { args: scenarios.SuppressedReadout };
export const FiveStepIncrements: Story = { args: scenarios.FiveStepIncrements };
export const TensIncrements: Story = { args: scenarios.TensIncrements };
export const SingleStep: Story = { args: scenarios.SingleStep };
export const FractionalStep: Story = { args: scenarios.FractionalStep };
export const DecimalStep: Story = { args: scenarios.DecimalStep };
export const HundredthStep: Story = { args: scenarios.HundredthStep };
export const OffsetFractionalStep: Story = {
  args: scenarios.OffsetFractionalStep,
};
export const NegativeMinimum: Story = { args: scenarios.NegativeMinimum };
export const NegativeMaximum: Story = { args: scenarios.NegativeMaximum };
export const CrossesZero: Story = { args: scenarios.CrossesZero };
export const PositiveMinimum: Story = { args: scenarios.PositiveMinimum };
export const EqualBounds: Story = { args: scenarios.EqualBounds };
export const ReversedBounds: Story = { args: scenarios.ReversedBounds };
export const ClampedMinimum: Story = { args: scenarios.ClampedMinimum };
export const ClampedMaximum: Story = { args: scenarios.ClampedMaximum };
export const SnappedDefault: Story = { args: scenarios.SnappedDefault };
export const PartialStepAtMaximum: Story = {
  args: scenarios.PartialStepAtMaximum,
};
export const ControlledValue: Story = { args: scenarios.ControlledValue };
export const ControlledOverridesDefault: Story = {
  args: scenarios.ControlledOverridesDefault,
};
export const ControlledMinimum: Story = { args: scenarios.ControlledMinimum };
export const DisabledDefault: Story = { args: scenarios.DisabledDefault };
export const DisabledWithValue: Story = { args: scenarios.DisabledWithValue };
export const DisabledWithBounds: Story = { args: scenarios.DisabledWithBounds };
export const NamedSlider: Story = { args: scenarios.NamedSlider };
export const Vertical: Story = { args: scenarios.Vertical };
export const VerticalWithValue: Story = { args: scenarios.VerticalWithValue };
export const VerticalWithBounds: Story = { args: scenarios.VerticalWithBounds };
export const VerticalCompact: Story = { args: scenarios.VerticalCompact };
export const VerticalLarge: Story = { args: scenarios.VerticalLarge };
export const VerticalDisabled: Story = { args: scenarios.VerticalDisabled };
export const VerticalAtMinimum: Story = { args: scenarios.VerticalAtMinimum };
export const VerticalControlled: Story = { args: scenarios.VerticalControlled };
export const GreenTrack: Story = { args: scenarios.GreenTrack };
export const PinkTrack: Story = { args: scenarios.PinkTrack };
export const PurpleTrack: Story = { args: scenarios.PurpleTrack };
export const LongLabel: Story = { args: scenarios.LongLabel };
export const FineKeyboardIncrements: Story = {
  args: scenarios.FineKeyboardIncrements,
};
export const InvalidStepFallback: Story = {
  args: scenarios.InvalidStepFallback,
};
