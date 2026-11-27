import type { Meta, StoryObj } from "@storybook/react-vite";
import Skeleton from "./Skeleton";
import { skeletonScenarios } from "./Skeleton.scenarios";

const meta = {
  title: "Components/Skeleton",
  component: Skeleton,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
  render: (args) => (
    <div css={{ boxSizing: "border-box", width: "min(24rem, 85vw)", padding: 16, background: args.inverted ? "#1f2937" : "transparent" }}>
      <Skeleton {...args} />
    </div>
  ),
} satisfies Meta<typeof Skeleton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { args: skeletonScenarios.Default };
export const TextColumnAnimatedCustom: Story = { args: skeletonScenarios.TextColumnAnimatedCustom };
export const TextColumnAnimatedInverted: Story = { args: skeletonScenarios.TextColumnAnimatedInverted };
export const TextColumnAnimatedInvertedCustom: Story = { args: skeletonScenarios.TextColumnAnimatedInvertedCustom };
export const TextColumnStill: Story = { args: skeletonScenarios.TextColumnStill };
export const TextColumnStillCustom: Story = { args: skeletonScenarios.TextColumnStillCustom };
export const TextColumnStillInverted: Story = { args: skeletonScenarios.TextColumnStillInverted };
export const TextColumnStillInvertedCustom: Story = { args: skeletonScenarios.TextColumnStillInvertedCustom };
export const TextRowAnimated: Story = { args: skeletonScenarios.TextRowAnimated };
export const TextRowAnimatedCustom: Story = { args: skeletonScenarios.TextRowAnimatedCustom };
export const TextRowAnimatedInverted: Story = { args: skeletonScenarios.TextRowAnimatedInverted };
export const TextRowAnimatedInvertedCustom: Story = { args: skeletonScenarios.TextRowAnimatedInvertedCustom };
export const TextRowStill: Story = { args: skeletonScenarios.TextRowStill };
export const TextRowStillCustom: Story = { args: skeletonScenarios.TextRowStillCustom };
export const TextRowStillInverted: Story = { args: skeletonScenarios.TextRowStillInverted };
export const TextRowStillInvertedCustom: Story = { args: skeletonScenarios.TextRowStillInvertedCustom };
export const RectangleColumnAnimated: Story = { args: skeletonScenarios.RectangleColumnAnimated };
export const RectangleColumnAnimatedCustom: Story = { args: skeletonScenarios.RectangleColumnAnimatedCustom };
export const RectangleColumnAnimatedInverted: Story = { args: skeletonScenarios.RectangleColumnAnimatedInverted };
export const RectangleColumnAnimatedInvertedCustom: Story = { args: skeletonScenarios.RectangleColumnAnimatedInvertedCustom };
export const RectangleColumnStill: Story = { args: skeletonScenarios.RectangleColumnStill };
export const RectangleColumnStillCustom: Story = { args: skeletonScenarios.RectangleColumnStillCustom };
export const RectangleColumnStillInverted: Story = { args: skeletonScenarios.RectangleColumnStillInverted };
export const RectangleColumnStillInvertedCustom: Story = { args: skeletonScenarios.RectangleColumnStillInvertedCustom };
export const RectangleRowAnimated: Story = { args: skeletonScenarios.RectangleRowAnimated };
export const RectangleRowAnimatedCustom: Story = { args: skeletonScenarios.RectangleRowAnimatedCustom };
export const RectangleRowAnimatedInverted: Story = { args: skeletonScenarios.RectangleRowAnimatedInverted };
export const RectangleRowAnimatedInvertedCustom: Story = { args: skeletonScenarios.RectangleRowAnimatedInvertedCustom };
export const RectangleRowStill: Story = { args: skeletonScenarios.RectangleRowStill };
export const RectangleRowStillCustom: Story = { args: skeletonScenarios.RectangleRowStillCustom };
export const RectangleRowStillInverted: Story = { args: skeletonScenarios.RectangleRowStillInverted };
export const RectangleRowStillInvertedCustom: Story = { args: skeletonScenarios.RectangleRowStillInvertedCustom };
export const CircleColumnAnimated: Story = { args: skeletonScenarios.CircleColumnAnimated };
export const CircleColumnAnimatedCustom: Story = { args: skeletonScenarios.CircleColumnAnimatedCustom };
export const CircleColumnAnimatedInverted: Story = { args: skeletonScenarios.CircleColumnAnimatedInverted };
export const ResponsiveCircle: Story = { args: skeletonScenarios.ResponsiveCircle };
export const CircleColumnStill: Story = { args: skeletonScenarios.CircleColumnStill };
export const CircleColumnStillCustom: Story = { args: skeletonScenarios.CircleColumnStillCustom };
export const CircleColumnStillInverted: Story = { args: skeletonScenarios.CircleColumnStillInverted };
export const CircleColumnStillInvertedCustom: Story = { args: skeletonScenarios.CircleColumnStillInvertedCustom };
export const CircleRowAnimated: Story = { args: skeletonScenarios.CircleRowAnimated };
export const CircleRowAnimatedCustom: Story = { args: skeletonScenarios.CircleRowAnimatedCustom };
export const CircleRowAnimatedInverted: Story = { args: skeletonScenarios.CircleRowAnimatedInverted };
export const CircleRowAnimatedInvertedCustom: Story = { args: skeletonScenarios.CircleRowAnimatedInvertedCustom };
export const CircleRowStill: Story = { args: skeletonScenarios.CircleRowStill };
export const CircleRowStillCustom: Story = { args: skeletonScenarios.CircleRowStillCustom };
export const CircleRowStillInverted: Story = { args: skeletonScenarios.CircleRowStillInverted };
export const CircleRowStillInvertedCustom: Story = { args: skeletonScenarios.CircleRowStillInvertedCustom };
export const Decorative: Story = { args: skeletonScenarios.Decorative };
export const FractionalCount: Story = { args: skeletonScenarios.FractionalCount };
