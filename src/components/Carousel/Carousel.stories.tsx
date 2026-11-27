import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";
import Carousel from "./Carousel";
import { scenarios } from "./scenarios";

const meta = {
  title: "Components/Carousel",
  component: Carousel,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
  args: { onSlideChange: fn() },
} satisfies Meta<typeof Carousel>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { args: scenarios.Default };
export const Empty: Story = { args: scenarios.Empty };
export const Single: Story = { args: scenarios.Single };
export const SingleLoop: Story = { args: scenarios.SingleLoop };
export const TwoSlides: Story = { args: scenarios.TwoSlides };
export const TwoSlidesLast: Story = { args: scenarios.TwoSlidesLast };
export const MiddleSlide: Story = { args: scenarios.MiddleSlide };
export const LastSlide: Story = { args: scenarios.LastSlide };
export const FirstLoop: Story = { args: scenarios.FirstLoop };
export const LastLoop: Story = { args: scenarios.LastLoop };
export const MiddleLoop: Story = { args: scenarios.MiddleLoop };
export const BelowRange: Story = { args: scenarios.BelowRange };
export const AboveRange: Story = { args: scenarios.AboveRange };
export const FractionalIndex: Story = { args: scenarios.FractionalIndex };
export const ControlledFirst: Story = { args: scenarios.ControlledFirst };
export const ControlledMiddle: Story = { args: scenarios.ControlledMiddle };
export const ControlledLast: Story = { args: scenarios.ControlledLast };
export const ControlledLoop: Story = { args: scenarios.ControlledLoop };
export const ControlledOverridesDefault: Story = {
  args: scenarios.ControlledOverridesDefault,
};
export const NoIndicators: Story = { args: scenarios.NoIndicators };
export const NoIndicatorsMiddle: Story = { args: scenarios.NoIndicatorsMiddle };
export const NoIndicatorsLast: Story = { args: scenarios.NoIndicatorsLast };
export const NoIndicatorsLoop: Story = { args: scenarios.NoIndicatorsLoop };
export const Compact: Story = { args: scenarios.Compact };
export const CompactNoIndicators: Story = {
  args: scenarios.CompactNoIndicators,
};
export const CompactManyIndicators: Story = {
  args: scenarios.CompactManyIndicators,
};
export const CompactGreen: Story = { args: scenarios.CompactGreen };
export const CompactPurple: Story = { args: scenarios.CompactPurple };
export const Wide: Story = { args: scenarios.Wide };
export const WideLast: Story = { args: scenarios.WideLast };
export const WideGreen: Story = { args: scenarios.WideGreen };
export const WidePurple: Story = { args: scenarios.WidePurple };
export const Green: Story = { args: scenarios.Green };
export const Purple: Story = { args: scenarios.Purple };
export const Neutral: Story = { args: scenarios.Neutral };
export const NeutralSelected: Story = { args: scenarios.NeutralSelected };
export const TitlesOnly: Story = { args: scenarios.TitlesOnly };
export const DifferentDescriptions: Story = {
  args: scenarios.DifferentDescriptions,
};
export const LongTitle: Story = { args: scenarios.LongTitle };
export const LongTextCompact: Story = { args: scenarios.LongTextCompact };
export const LongTextWide: Story = { args: scenarios.LongTextWide };
export const KeyboardNext: Story = { args: scenarios.KeyboardNext };
export const KeyboardPrevious: Story = { args: scenarios.KeyboardPrevious };
export const KeyboardHome: Story = { args: scenarios.KeyboardHome };
export const KeyboardEnd: Story = { args: scenarios.KeyboardEnd };
export const KeyboardLoop: Story = { args: scenarios.KeyboardLoop };
export const IndicatorJump: Story = { args: scenarios.IndicatorJump };
export const IndicatorStaysSelected: Story = {
  args: scenarios.IndicatorStaysSelected,
};
export const MixedCollection: Story = { args: scenarios.MixedCollection };
export const SevenSlides: Story = { args: scenarios.SevenSlides };
