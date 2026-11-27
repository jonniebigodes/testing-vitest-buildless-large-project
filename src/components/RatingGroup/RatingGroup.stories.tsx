import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";
import RatingGroup from "./RatingGroup";
import { scenarios } from "./scenarios";

const meta = {
  title: "Components/RatingGroup",
  component: RatingGroup,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
  args: { onValueChange: fn() },
  argTypes: {
    color: { control: "select", options: ["yellow", "blue", "pink", "purple"] },
  },
} satisfies Meta<typeof RatingGroup>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { args: scenarios.Default };
export const FirstStar: Story = { args: scenarios.FirstStar };
export const TwoStars: Story = { args: scenarios.TwoStars };
export const ThreeStars: Story = { args: scenarios.ThreeStars };
export const FourStars: Story = { args: scenarios.FourStars };
export const FullStars: Story = { args: scenarios.FullStars };
export const SmallEmpty: Story = { args: scenarios.SmallEmpty };
export const SmallSelected: Story = { args: scenarios.SmallSelected };
export const SmallWithValue: Story = { args: scenarios.SmallWithValue };
export const LargeEmpty: Story = { args: scenarios.LargeEmpty };
export const LargeSelected: Story = { args: scenarios.LargeSelected };
export const LargeWithValue: Story = { args: scenarios.LargeWithValue };
export const EmptyWithValue: Story = { args: scenarios.EmptyWithValue };
export const ThreePointScale: Story = { args: scenarios.ThreePointScale };
export const FourPointScale: Story = { args: scenarios.FourPointScale };
export const SevenPointScale: Story = { args: scenarios.SevenPointScale };
export const TenPointScale: Story = { args: scenarios.TenPointScale };
export const OneOption: Story = { args: scenarios.OneOption };
export const SingleSelectedOption: Story = {
  args: scenarios.SingleSelectedOption,
};
export const TwoOptionScale: Story = { args: scenarios.TwoOptionScale };
export const AboveMaximum: Story = { args: scenarios.AboveMaximum };
export const BelowMinimum: Story = { args: scenarios.BelowMinimum };
export const RoundedRating: Story = { args: scenarios.RoundedRating };
export const RoundedOptionCount: Story = { args: scenarios.RoundedOptionCount };
export const ZeroCountFallback: Story = { args: scenarios.ZeroCountFallback };
export const ControlledEmpty: Story = { args: scenarios.ControlledEmpty };
export const ControlledSelected: Story = { args: scenarios.ControlledSelected };
export const ControlledOverridesDefault: Story = {
  args: scenarios.ControlledOverridesDefault,
};
export const DisabledEmpty: Story = { args: scenarios.DisabledEmpty };
export const DisabledSelected: Story = { args: scenarios.DisabledSelected };
export const DisabledLarge: Story = { args: scenarios.DisabledLarge };
export const RequiredEmpty: Story = { args: scenarios.RequiredEmpty };
export const RequiredSelected: Story = { args: scenarios.RequiredSelected };
export const RequiredDisabled: Story = { args: scenarios.RequiredDisabled };
export const NamedRating: Story = { args: scenarios.NamedRating };
export const KeyboardSelection: Story = { args: scenarios.KeyboardSelection };
export const KeyboardWrap: Story = { args: scenarios.KeyboardWrap };
export const HeartsEmpty: Story = { args: scenarios.HeartsEmpty };
export const HeartsSelected: Story = { args: scenarios.HeartsSelected };
export const HeartsFull: Story = { args: scenarios.HeartsFull };
export const LargePurpleHearts: Story = { args: scenarios.LargePurpleHearts };
export const SmallBlueHearts: Story = { args: scenarios.SmallBlueHearts };
export const CirclesEmpty: Story = { args: scenarios.CirclesEmpty };
export const CirclesSelected: Story = { args: scenarios.CirclesSelected };
export const PurpleSevenCircles: Story = { args: scenarios.PurpleSevenCircles };
export const LargePinkCircles: Story = { args: scenarios.LargePinkCircles };
export const BlueStars: Story = { args: scenarios.BlueStars };
export const PurpleStars: Story = { args: scenarios.PurpleStars };
export const PinkStars: Story = { args: scenarios.PinkStars };
export const LongLabel: Story = { args: scenarios.LongLabel };
