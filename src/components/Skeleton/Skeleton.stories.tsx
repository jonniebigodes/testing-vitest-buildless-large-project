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

// Prop permutations
export const TextRowLightAnimatedDecorative: Story = {
  args: {
    label: "Loading the workspace",
    shape: "text",
    direction: "row",
    inverted: false,
    animated: true,
    decorative: true,
    count: 2,
  },
  render: (args) => (
    <div css={{ boxSizing: "border-box", width: "min(24rem, 85vw)", padding: 16, background: args.inverted ? "#1f2937" : "transparent" }}>
      <Skeleton {...args} />
    </div>
  ),
};

export const TextRowLightAnimatedSingle: Story = {
  args: {
    label: "Loading the workspace",
    shape: "text",
    direction: "row",
    inverted: false,
    animated: true,
    count: 1,
  },
  render: (args) => (
    <div css={{ boxSizing: "border-box", width: "min(24rem, 85vw)", padding: 16, background: args.inverted ? "#1f2937" : "transparent" }}>
      <Skeleton {...args} />
    </div>
  ),
};

export const TextRowLightAnimatedResponsive: Story = {
  args: {
    label: "Loading the workspace",
    shape: "text",
    direction: "row",
    inverted: false,
    animated: true,
    width: "28%",
    count: 3,
  },
  render: (args) => (
    <div css={{ boxSizing: "border-box", width: "min(24rem, 85vw)", padding: 16, background: args.inverted ? "#1f2937" : "transparent" }}>
      <Skeleton {...args} />
    </div>
  ),
};

export const TextRowLightStaticDecorative: Story = {
  args: {
    label: "Loading the workspace",
    shape: "text",
    direction: "row",
    inverted: false,
    animated: false,
    decorative: true,
    count: 2,
  },
  render: (args) => (
    <div css={{ boxSizing: "border-box", width: "min(24rem, 85vw)", padding: 16, background: args.inverted ? "#1f2937" : "transparent" }}>
      <Skeleton {...args} />
    </div>
  ),
};

export const TextRowLightStaticSingle: Story = {
  args: {
    label: "Loading the workspace",
    shape: "text",
    direction: "row",
    inverted: false,
    animated: false,
    count: 1,
  },
  render: (args) => (
    <div css={{ boxSizing: "border-box", width: "min(24rem, 85vw)", padding: 16, background: args.inverted ? "#1f2937" : "transparent" }}>
      <Skeleton {...args} />
    </div>
  ),
};

export const TextRowLightStaticResponsive: Story = {
  args: {
    label: "Loading the workspace",
    shape: "text",
    direction: "row",
    inverted: false,
    animated: false,
    width: "28%",
    count: 3,
  },
  render: (args) => (
    <div css={{ boxSizing: "border-box", width: "min(24rem, 85vw)", padding: 16, background: args.inverted ? "#1f2937" : "transparent" }}>
      <Skeleton {...args} />
    </div>
  ),
};

export const TextRowInvertedAnimatedDecorative: Story = {
  args: {
    label: "Loading the workspace",
    shape: "text",
    direction: "row",
    inverted: true,
    animated: true,
    decorative: true,
    count: 2,
  },
  render: (args) => (
    <div css={{ boxSizing: "border-box", width: "min(24rem, 85vw)", padding: 16, background: args.inverted ? "#1f2937" : "transparent" }}>
      <Skeleton {...args} />
    </div>
  ),
};

export const TextRowInvertedAnimatedSingle: Story = {
  args: {
    label: "Loading the workspace",
    shape: "text",
    direction: "row",
    inverted: true,
    animated: true,
    count: 1,
  },
  render: (args) => (
    <div css={{ boxSizing: "border-box", width: "min(24rem, 85vw)", padding: 16, background: args.inverted ? "#1f2937" : "transparent" }}>
      <Skeleton {...args} />
    </div>
  ),
};

export const TextRowInvertedAnimatedResponsive: Story = {
  args: {
    label: "Loading the workspace",
    shape: "text",
    direction: "row",
    inverted: true,
    animated: true,
    width: "28%",
    count: 3,
  },
  render: (args) => (
    <div css={{ boxSizing: "border-box", width: "min(24rem, 85vw)", padding: 16, background: args.inverted ? "#1f2937" : "transparent" }}>
      <Skeleton {...args} />
    </div>
  ),
};

export const TextRowInvertedStaticDecorative: Story = {
  args: {
    label: "Loading the workspace",
    shape: "text",
    direction: "row",
    inverted: true,
    animated: false,
    decorative: true,
    count: 2,
  },
  render: (args) => (
    <div css={{ boxSizing: "border-box", width: "min(24rem, 85vw)", padding: 16, background: args.inverted ? "#1f2937" : "transparent" }}>
      <Skeleton {...args} />
    </div>
  ),
};

export const TextRowInvertedStaticSingle: Story = {
  args: {
    label: "Loading the workspace",
    shape: "text",
    direction: "row",
    inverted: true,
    animated: false,
    count: 1,
  },
  render: (args) => (
    <div css={{ boxSizing: "border-box", width: "min(24rem, 85vw)", padding: 16, background: args.inverted ? "#1f2937" : "transparent" }}>
      <Skeleton {...args} />
    </div>
  ),
};

export const TextRowInvertedStaticResponsive: Story = {
  args: {
    label: "Loading the workspace",
    shape: "text",
    direction: "row",
    inverted: true,
    animated: false,
    width: "28%",
    count: 3,
  },
  render: (args) => (
    <div css={{ boxSizing: "border-box", width: "min(24rem, 85vw)", padding: 16, background: args.inverted ? "#1f2937" : "transparent" }}>
      <Skeleton {...args} />
    </div>
  ),
};

export const TextColumnLightAnimatedDecorative: Story = {
  args: {
    label: "Loading the workspace",
    shape: "text",
    direction: "column",
    inverted: false,
    animated: true,
    decorative: true,
    count: 2,
  },
  render: (args) => (
    <div css={{ boxSizing: "border-box", width: "min(24rem, 85vw)", padding: 16, background: args.inverted ? "#1f2937" : "transparent" }}>
      <Skeleton {...args} />
    </div>
  ),
};

export const TextColumnLightAnimatedSingle: Story = {
  args: {
    label: "Loading the workspace",
    shape: "text",
    direction: "column",
    inverted: false,
    animated: true,
    count: 1,
  },
  render: (args) => (
    <div css={{ boxSizing: "border-box", width: "min(24rem, 85vw)", padding: 16, background: args.inverted ? "#1f2937" : "transparent" }}>
      <Skeleton {...args} />
    </div>
  ),
};

export const TextColumnLightAnimatedResponsive: Story = {
  args: {
    label: "Loading the workspace",
    shape: "text",
    direction: "column",
    inverted: false,
    animated: true,
    width: "28%",
    count: 3,
  },
  render: (args) => (
    <div css={{ boxSizing: "border-box", width: "min(24rem, 85vw)", padding: 16, background: args.inverted ? "#1f2937" : "transparent" }}>
      <Skeleton {...args} />
    </div>
  ),
};

export const TextColumnLightStaticDecorative: Story = {
  args: {
    label: "Loading the workspace",
    shape: "text",
    direction: "column",
    inverted: false,
    animated: false,
    decorative: true,
    count: 2,
  },
  render: (args) => (
    <div css={{ boxSizing: "border-box", width: "min(24rem, 85vw)", padding: 16, background: args.inverted ? "#1f2937" : "transparent" }}>
      <Skeleton {...args} />
    </div>
  ),
};

export const TextColumnLightStaticSingle: Story = {
  args: {
    label: "Loading the workspace",
    shape: "text",
    direction: "column",
    inverted: false,
    animated: false,
    count: 1,
  },
  render: (args) => (
    <div css={{ boxSizing: "border-box", width: "min(24rem, 85vw)", padding: 16, background: args.inverted ? "#1f2937" : "transparent" }}>
      <Skeleton {...args} />
    </div>
  ),
};

export const TextColumnLightStaticResponsive: Story = {
  args: {
    label: "Loading the workspace",
    shape: "text",
    direction: "column",
    inverted: false,
    animated: false,
    width: "28%",
    count: 3,
  },
  render: (args) => (
    <div css={{ boxSizing: "border-box", width: "min(24rem, 85vw)", padding: 16, background: args.inverted ? "#1f2937" : "transparent" }}>
      <Skeleton {...args} />
    </div>
  ),
};

export const TextColumnInvertedAnimatedDecorative: Story = {
  args: {
    label: "Loading the workspace",
    shape: "text",
    direction: "column",
    inverted: true,
    animated: true,
    decorative: true,
    count: 2,
  },
  render: (args) => (
    <div css={{ boxSizing: "border-box", width: "min(24rem, 85vw)", padding: 16, background: args.inverted ? "#1f2937" : "transparent" }}>
      <Skeleton {...args} />
    </div>
  ),
};

export const TextColumnInvertedAnimatedSingle: Story = {
  args: {
    label: "Loading the workspace",
    shape: "text",
    direction: "column",
    inverted: true,
    animated: true,
    count: 1,
  },
  render: (args) => (
    <div css={{ boxSizing: "border-box", width: "min(24rem, 85vw)", padding: 16, background: args.inverted ? "#1f2937" : "transparent" }}>
      <Skeleton {...args} />
    </div>
  ),
};

export const TextColumnInvertedAnimatedResponsive: Story = {
  args: {
    label: "Loading the workspace",
    shape: "text",
    direction: "column",
    inverted: true,
    animated: true,
    width: "28%",
    count: 3,
  },
  render: (args) => (
    <div css={{ boxSizing: "border-box", width: "min(24rem, 85vw)", padding: 16, background: args.inverted ? "#1f2937" : "transparent" }}>
      <Skeleton {...args} />
    </div>
  ),
};

export const TextColumnInvertedStaticDecorative: Story = {
  args: {
    label: "Loading the workspace",
    shape: "text",
    direction: "column",
    inverted: true,
    animated: false,
    decorative: true,
    count: 2,
  },
  render: (args) => (
    <div css={{ boxSizing: "border-box", width: "min(24rem, 85vw)", padding: 16, background: args.inverted ? "#1f2937" : "transparent" }}>
      <Skeleton {...args} />
    </div>
  ),
};

export const TextColumnInvertedStaticSingle: Story = {
  args: {
    label: "Loading the workspace",
    shape: "text",
    direction: "column",
    inverted: true,
    animated: false,
    count: 1,
  },
  render: (args) => (
    <div css={{ boxSizing: "border-box", width: "min(24rem, 85vw)", padding: 16, background: args.inverted ? "#1f2937" : "transparent" }}>
      <Skeleton {...args} />
    </div>
  ),
};

export const TextColumnInvertedStaticResponsive: Story = {
  args: {
    label: "Loading the workspace",
    shape: "text",
    direction: "column",
    inverted: true,
    animated: false,
    width: "28%",
    count: 3,
  },
  render: (args) => (
    <div css={{ boxSizing: "border-box", width: "min(24rem, 85vw)", padding: 16, background: args.inverted ? "#1f2937" : "transparent" }}>
      <Skeleton {...args} />
    </div>
  ),
};

export const RectangleRowLightAnimatedDecorative: Story = {
  args: {
    label: "Loading the workspace",
    shape: "rectangle",
    direction: "row",
    inverted: false,
    animated: true,
    decorative: true,
    count: 2,
  },
  render: (args) => (
    <div css={{ boxSizing: "border-box", width: "min(24rem, 85vw)", padding: 16, background: args.inverted ? "#1f2937" : "transparent" }}>
      <Skeleton {...args} />
    </div>
  ),
};

export const RectangleRowLightAnimatedSingle: Story = {
  args: {
    label: "Loading the workspace",
    shape: "rectangle",
    direction: "row",
    inverted: false,
    animated: true,
    count: 1,
  },
  render: (args) => (
    <div css={{ boxSizing: "border-box", width: "min(24rem, 85vw)", padding: 16, background: args.inverted ? "#1f2937" : "transparent" }}>
      <Skeleton {...args} />
    </div>
  ),
};

export const RectangleRowLightAnimatedResponsive: Story = {
  args: {
    label: "Loading the workspace",
    shape: "rectangle",
    direction: "row",
    inverted: false,
    animated: true,
    width: "28%",
    count: 3,
  },
  render: (args) => (
    <div css={{ boxSizing: "border-box", width: "min(24rem, 85vw)", padding: 16, background: args.inverted ? "#1f2937" : "transparent" }}>
      <Skeleton {...args} />
    </div>
  ),
};

export const RectangleRowLightStaticDecorative: Story = {
  args: {
    label: "Loading the workspace",
    shape: "rectangle",
    direction: "row",
    inverted: false,
    animated: false,
    decorative: true,
    count: 2,
  },
  render: (args) => (
    <div css={{ boxSizing: "border-box", width: "min(24rem, 85vw)", padding: 16, background: args.inverted ? "#1f2937" : "transparent" }}>
      <Skeleton {...args} />
    </div>
  ),
};

export const RectangleRowLightStaticSingle: Story = {
  args: {
    label: "Loading the workspace",
    shape: "rectangle",
    direction: "row",
    inverted: false,
    animated: false,
    count: 1,
  },
  render: (args) => (
    <div css={{ boxSizing: "border-box", width: "min(24rem, 85vw)", padding: 16, background: args.inverted ? "#1f2937" : "transparent" }}>
      <Skeleton {...args} />
    </div>
  ),
};

export const RectangleRowLightStaticResponsive: Story = {
  args: {
    label: "Loading the workspace",
    shape: "rectangle",
    direction: "row",
    inverted: false,
    animated: false,
    width: "28%",
    count: 3,
  },
  render: (args) => (
    <div css={{ boxSizing: "border-box", width: "min(24rem, 85vw)", padding: 16, background: args.inverted ? "#1f2937" : "transparent" }}>
      <Skeleton {...args} />
    </div>
  ),
};

export const RectangleRowInvertedAnimatedDecorative: Story = {
  args: {
    label: "Loading the workspace",
    shape: "rectangle",
    direction: "row",
    inverted: true,
    animated: true,
    decorative: true,
    count: 2,
  },
  render: (args) => (
    <div css={{ boxSizing: "border-box", width: "min(24rem, 85vw)", padding: 16, background: args.inverted ? "#1f2937" : "transparent" }}>
      <Skeleton {...args} />
    </div>
  ),
};

export const RectangleRowInvertedAnimatedSingle: Story = {
  args: {
    label: "Loading the workspace",
    shape: "rectangle",
    direction: "row",
    inverted: true,
    animated: true,
    count: 1,
  },
  render: (args) => (
    <div css={{ boxSizing: "border-box", width: "min(24rem, 85vw)", padding: 16, background: args.inverted ? "#1f2937" : "transparent" }}>
      <Skeleton {...args} />
    </div>
  ),
};

export const RectangleRowInvertedAnimatedResponsive: Story = {
  args: {
    label: "Loading the workspace",
    shape: "rectangle",
    direction: "row",
    inverted: true,
    animated: true,
    width: "28%",
    count: 3,
  },
  render: (args) => (
    <div css={{ boxSizing: "border-box", width: "min(24rem, 85vw)", padding: 16, background: args.inverted ? "#1f2937" : "transparent" }}>
      <Skeleton {...args} />
    </div>
  ),
};

export const RectangleRowInvertedStaticDecorative: Story = {
  args: {
    label: "Loading the workspace",
    shape: "rectangle",
    direction: "row",
    inverted: true,
    animated: false,
    decorative: true,
    count: 2,
  },
  render: (args) => (
    <div css={{ boxSizing: "border-box", width: "min(24rem, 85vw)", padding: 16, background: args.inverted ? "#1f2937" : "transparent" }}>
      <Skeleton {...args} />
    </div>
  ),
};

export const RectangleRowInvertedStaticSingle: Story = {
  args: {
    label: "Loading the workspace",
    shape: "rectangle",
    direction: "row",
    inverted: true,
    animated: false,
    count: 1,
  },
  render: (args) => (
    <div css={{ boxSizing: "border-box", width: "min(24rem, 85vw)", padding: 16, background: args.inverted ? "#1f2937" : "transparent" }}>
      <Skeleton {...args} />
    </div>
  ),
};

export const RectangleRowInvertedStaticResponsive: Story = {
  args: {
    label: "Loading the workspace",
    shape: "rectangle",
    direction: "row",
    inverted: true,
    animated: false,
    width: "28%",
    count: 3,
  },
  render: (args) => (
    <div css={{ boxSizing: "border-box", width: "min(24rem, 85vw)", padding: 16, background: args.inverted ? "#1f2937" : "transparent" }}>
      <Skeleton {...args} />
    </div>
  ),
};

export const RectangleColumnLightAnimatedDecorative: Story = {
  args: {
    label: "Loading the workspace",
    shape: "rectangle",
    direction: "column",
    inverted: false,
    animated: true,
    decorative: true,
    count: 2,
  },
  render: (args) => (
    <div css={{ boxSizing: "border-box", width: "min(24rem, 85vw)", padding: 16, background: args.inverted ? "#1f2937" : "transparent" }}>
      <Skeleton {...args} />
    </div>
  ),
};

export const RectangleColumnLightAnimatedSingle: Story = {
  args: {
    label: "Loading the workspace",
    shape: "rectangle",
    direction: "column",
    inverted: false,
    animated: true,
    count: 1,
  },
  render: (args) => (
    <div css={{ boxSizing: "border-box", width: "min(24rem, 85vw)", padding: 16, background: args.inverted ? "#1f2937" : "transparent" }}>
      <Skeleton {...args} />
    </div>
  ),
};

export const RectangleColumnLightAnimatedResponsive: Story = {
  args: {
    label: "Loading the workspace",
    shape: "rectangle",
    direction: "column",
    inverted: false,
    animated: true,
    width: "28%",
    count: 3,
  },
  render: (args) => (
    <div css={{ boxSizing: "border-box", width: "min(24rem, 85vw)", padding: 16, background: args.inverted ? "#1f2937" : "transparent" }}>
      <Skeleton {...args} />
    </div>
  ),
};

export const RectangleColumnLightStaticDecorative: Story = {
  args: {
    label: "Loading the workspace",
    shape: "rectangle",
    direction: "column",
    inverted: false,
    animated: false,
    decorative: true,
    count: 2,
  },
  render: (args) => (
    <div css={{ boxSizing: "border-box", width: "min(24rem, 85vw)", padding: 16, background: args.inverted ? "#1f2937" : "transparent" }}>
      <Skeleton {...args} />
    </div>
  ),
};

export const RectangleColumnLightStaticSingle: Story = {
  args: {
    label: "Loading the workspace",
    shape: "rectangle",
    direction: "column",
    inverted: false,
    animated: false,
    count: 1,
  },
  render: (args) => (
    <div css={{ boxSizing: "border-box", width: "min(24rem, 85vw)", padding: 16, background: args.inverted ? "#1f2937" : "transparent" }}>
      <Skeleton {...args} />
    </div>
  ),
};

export const RectangleColumnLightStaticResponsive: Story = {
  args: {
    label: "Loading the workspace",
    shape: "rectangle",
    direction: "column",
    inverted: false,
    animated: false,
    width: "28%",
    count: 3,
  },
  render: (args) => (
    <div css={{ boxSizing: "border-box", width: "min(24rem, 85vw)", padding: 16, background: args.inverted ? "#1f2937" : "transparent" }}>
      <Skeleton {...args} />
    </div>
  ),
};

export const RectangleColumnInvertedAnimatedDecorative: Story = {
  args: {
    label: "Loading the workspace",
    shape: "rectangle",
    direction: "column",
    inverted: true,
    animated: true,
    decorative: true,
    count: 2,
  },
  render: (args) => (
    <div css={{ boxSizing: "border-box", width: "min(24rem, 85vw)", padding: 16, background: args.inverted ? "#1f2937" : "transparent" }}>
      <Skeleton {...args} />
    </div>
  ),
};

export const RectangleColumnInvertedAnimatedSingle: Story = {
  args: {
    label: "Loading the workspace",
    shape: "rectangle",
    direction: "column",
    inverted: true,
    animated: true,
    count: 1,
  },
  render: (args) => (
    <div css={{ boxSizing: "border-box", width: "min(24rem, 85vw)", padding: 16, background: args.inverted ? "#1f2937" : "transparent" }}>
      <Skeleton {...args} />
    </div>
  ),
};

export const RectangleColumnInvertedAnimatedResponsive: Story = {
  args: {
    label: "Loading the workspace",
    shape: "rectangle",
    direction: "column",
    inverted: true,
    animated: true,
    width: "28%",
    count: 3,
  },
  render: (args) => (
    <div css={{ boxSizing: "border-box", width: "min(24rem, 85vw)", padding: 16, background: args.inverted ? "#1f2937" : "transparent" }}>
      <Skeleton {...args} />
    </div>
  ),
};

export const RectangleColumnInvertedStaticDecorative: Story = {
  args: {
    label: "Loading the workspace",
    shape: "rectangle",
    direction: "column",
    inverted: true,
    animated: false,
    decorative: true,
    count: 2,
  },
  render: (args) => (
    <div css={{ boxSizing: "border-box", width: "min(24rem, 85vw)", padding: 16, background: args.inverted ? "#1f2937" : "transparent" }}>
      <Skeleton {...args} />
    </div>
  ),
};

export const RectangleColumnInvertedStaticSingle: Story = {
  args: {
    label: "Loading the workspace",
    shape: "rectangle",
    direction: "column",
    inverted: true,
    animated: false,
    count: 1,
  },
  render: (args) => (
    <div css={{ boxSizing: "border-box", width: "min(24rem, 85vw)", padding: 16, background: args.inverted ? "#1f2937" : "transparent" }}>
      <Skeleton {...args} />
    </div>
  ),
};

export const RectangleColumnInvertedStaticResponsive: Story = {
  args: {
    label: "Loading the workspace",
    shape: "rectangle",
    direction: "column",
    inverted: true,
    animated: false,
    width: "28%",
    count: 3,
  },
  render: (args) => (
    <div css={{ boxSizing: "border-box", width: "min(24rem, 85vw)", padding: 16, background: args.inverted ? "#1f2937" : "transparent" }}>
      <Skeleton {...args} />
    </div>
  ),
};

export const CircleRowLightAnimatedDecorative: Story = {
  args: {
    label: "Loading the workspace",
    shape: "circle",
    direction: "row",
    inverted: false,
    animated: true,
    decorative: true,
    count: 2,
  },
  render: (args) => (
    <div css={{ boxSizing: "border-box", width: "min(24rem, 85vw)", padding: 16, background: args.inverted ? "#1f2937" : "transparent" }}>
      <Skeleton {...args} />
    </div>
  ),
};

export const CircleRowLightAnimatedSingle: Story = {
  args: {
    label: "Loading the workspace",
    shape: "circle",
    direction: "row",
    inverted: false,
    animated: true,
    count: 1,
  },
  render: (args) => (
    <div css={{ boxSizing: "border-box", width: "min(24rem, 85vw)", padding: 16, background: args.inverted ? "#1f2937" : "transparent" }}>
      <Skeleton {...args} />
    </div>
  ),
};

export const CircleRowLightAnimatedResponsive: Story = {
  args: {
    label: "Loading the workspace",
    shape: "circle",
    direction: "row",
    inverted: false,
    animated: true,
    width: "28%",
    count: 3,
  },
  render: (args) => (
    <div css={{ boxSizing: "border-box", width: "min(24rem, 85vw)", padding: 16, background: args.inverted ? "#1f2937" : "transparent" }}>
      <Skeleton {...args} />
    </div>
  ),
};

export const CircleRowLightStaticDecorative: Story = {
  args: {
    label: "Loading the workspace",
    shape: "circle",
    direction: "row",
    inverted: false,
    animated: false,
    decorative: true,
    count: 2,
  },
  render: (args) => (
    <div css={{ boxSizing: "border-box", width: "min(24rem, 85vw)", padding: 16, background: args.inverted ? "#1f2937" : "transparent" }}>
      <Skeleton {...args} />
    </div>
  ),
};

export const CircleRowLightStaticSingle: Story = {
  args: {
    label: "Loading the workspace",
    shape: "circle",
    direction: "row",
    inverted: false,
    animated: false,
    count: 1,
  },
  render: (args) => (
    <div css={{ boxSizing: "border-box", width: "min(24rem, 85vw)", padding: 16, background: args.inverted ? "#1f2937" : "transparent" }}>
      <Skeleton {...args} />
    </div>
  ),
};

export const CircleRowLightStaticResponsive: Story = {
  args: {
    label: "Loading the workspace",
    shape: "circle",
    direction: "row",
    inverted: false,
    animated: false,
    width: "28%",
    count: 3,
  },
  render: (args) => (
    <div css={{ boxSizing: "border-box", width: "min(24rem, 85vw)", padding: 16, background: args.inverted ? "#1f2937" : "transparent" }}>
      <Skeleton {...args} />
    </div>
  ),
};

export const CircleRowInvertedAnimatedDecorative: Story = {
  args: {
    label: "Loading the workspace",
    shape: "circle",
    direction: "row",
    inverted: true,
    animated: true,
    decorative: true,
    count: 2,
  },
  render: (args) => (
    <div css={{ boxSizing: "border-box", width: "min(24rem, 85vw)", padding: 16, background: args.inverted ? "#1f2937" : "transparent" }}>
      <Skeleton {...args} />
    </div>
  ),
};

export const CircleRowInvertedAnimatedSingle: Story = {
  args: {
    label: "Loading the workspace",
    shape: "circle",
    direction: "row",
    inverted: true,
    animated: true,
    count: 1,
  },
  render: (args) => (
    <div css={{ boxSizing: "border-box", width: "min(24rem, 85vw)", padding: 16, background: args.inverted ? "#1f2937" : "transparent" }}>
      <Skeleton {...args} />
    </div>
  ),
};

export const CircleRowInvertedAnimatedResponsive: Story = {
  args: {
    label: "Loading the workspace",
    shape: "circle",
    direction: "row",
    inverted: true,
    animated: true,
    width: "28%",
    count: 3,
  },
  render: (args) => (
    <div css={{ boxSizing: "border-box", width: "min(24rem, 85vw)", padding: 16, background: args.inverted ? "#1f2937" : "transparent" }}>
      <Skeleton {...args} />
    </div>
  ),
};

export const CircleRowInvertedStaticDecorative: Story = {
  args: {
    label: "Loading the workspace",
    shape: "circle",
    direction: "row",
    inverted: true,
    animated: false,
    decorative: true,
    count: 2,
  },
  render: (args) => (
    <div css={{ boxSizing: "border-box", width: "min(24rem, 85vw)", padding: 16, background: args.inverted ? "#1f2937" : "transparent" }}>
      <Skeleton {...args} />
    </div>
  ),
};

export const CircleRowInvertedStaticSingle: Story = {
  args: {
    label: "Loading the workspace",
    shape: "circle",
    direction: "row",
    inverted: true,
    animated: false,
    count: 1,
  },
  render: (args) => (
    <div css={{ boxSizing: "border-box", width: "min(24rem, 85vw)", padding: 16, background: args.inverted ? "#1f2937" : "transparent" }}>
      <Skeleton {...args} />
    </div>
  ),
};

export const CircleRowInvertedStaticResponsive: Story = {
  args: {
    label: "Loading the workspace",
    shape: "circle",
    direction: "row",
    inverted: true,
    animated: false,
    width: "28%",
    count: 3,
  },
  render: (args) => (
    <div css={{ boxSizing: "border-box", width: "min(24rem, 85vw)", padding: 16, background: args.inverted ? "#1f2937" : "transparent" }}>
      <Skeleton {...args} />
    </div>
  ),
};

export const CircleColumnLightAnimatedDecorative: Story = {
  args: {
    label: "Loading the workspace",
    shape: "circle",
    direction: "column",
    inverted: false,
    animated: true,
    decorative: true,
    count: 2,
  },
  render: (args) => (
    <div css={{ boxSizing: "border-box", width: "min(24rem, 85vw)", padding: 16, background: args.inverted ? "#1f2937" : "transparent" }}>
      <Skeleton {...args} />
    </div>
  ),
};

export const CircleColumnLightAnimatedSingle: Story = {
  args: {
    label: "Loading the workspace",
    shape: "circle",
    direction: "column",
    inverted: false,
    animated: true,
    count: 1,
  },
  render: (args) => (
    <div css={{ boxSizing: "border-box", width: "min(24rem, 85vw)", padding: 16, background: args.inverted ? "#1f2937" : "transparent" }}>
      <Skeleton {...args} />
    </div>
  ),
};

export const CircleColumnLightAnimatedResponsive: Story = {
  args: {
    label: "Loading the workspace",
    shape: "circle",
    direction: "column",
    inverted: false,
    animated: true,
    width: "28%",
    count: 3,
  },
  render: (args) => (
    <div css={{ boxSizing: "border-box", width: "min(24rem, 85vw)", padding: 16, background: args.inverted ? "#1f2937" : "transparent" }}>
      <Skeleton {...args} />
    </div>
  ),
};

export const CircleColumnLightStaticDecorative: Story = {
  args: {
    label: "Loading the workspace",
    shape: "circle",
    direction: "column",
    inverted: false,
    animated: false,
    decorative: true,
    count: 2,
  },
  render: (args) => (
    <div css={{ boxSizing: "border-box", width: "min(24rem, 85vw)", padding: 16, background: args.inverted ? "#1f2937" : "transparent" }}>
      <Skeleton {...args} />
    </div>
  ),
};

export const CircleColumnLightStaticSingle: Story = {
  args: {
    label: "Loading the workspace",
    shape: "circle",
    direction: "column",
    inverted: false,
    animated: false,
    count: 1,
  },
  render: (args) => (
    <div css={{ boxSizing: "border-box", width: "min(24rem, 85vw)", padding: 16, background: args.inverted ? "#1f2937" : "transparent" }}>
      <Skeleton {...args} />
    </div>
  ),
};

export const CircleColumnLightStaticResponsive: Story = {
  args: {
    label: "Loading the workspace",
    shape: "circle",
    direction: "column",
    inverted: false,
    animated: false,
    width: "28%",
    count: 3,
  },
  render: (args) => (
    <div css={{ boxSizing: "border-box", width: "min(24rem, 85vw)", padding: 16, background: args.inverted ? "#1f2937" : "transparent" }}>
      <Skeleton {...args} />
    </div>
  ),
};

export const CircleColumnInvertedAnimatedDecorative: Story = {
  args: {
    label: "Loading the workspace",
    shape: "circle",
    direction: "column",
    inverted: true,
    animated: true,
    decorative: true,
    count: 2,
  },
  render: (args) => (
    <div css={{ boxSizing: "border-box", width: "min(24rem, 85vw)", padding: 16, background: args.inverted ? "#1f2937" : "transparent" }}>
      <Skeleton {...args} />
    </div>
  ),
};

export const CircleColumnInvertedAnimatedSingle: Story = {
  args: {
    label: "Loading the workspace",
    shape: "circle",
    direction: "column",
    inverted: true,
    animated: true,
    count: 1,
  },
  render: (args) => (
    <div css={{ boxSizing: "border-box", width: "min(24rem, 85vw)", padding: 16, background: args.inverted ? "#1f2937" : "transparent" }}>
      <Skeleton {...args} />
    </div>
  ),
};

export const CircleColumnInvertedAnimatedResponsive: Story = {
  args: {
    label: "Loading the workspace",
    shape: "circle",
    direction: "column",
    inverted: true,
    animated: true,
    width: "28%",
    count: 3,
  },
  render: (args) => (
    <div css={{ boxSizing: "border-box", width: "min(24rem, 85vw)", padding: 16, background: args.inverted ? "#1f2937" : "transparent" }}>
      <Skeleton {...args} />
    </div>
  ),
};

export const CircleColumnInvertedStaticDecorative: Story = {
  args: {
    label: "Loading the workspace",
    shape: "circle",
    direction: "column",
    inverted: true,
    animated: false,
    decorative: true,
    count: 2,
  },
  render: (args) => (
    <div css={{ boxSizing: "border-box", width: "min(24rem, 85vw)", padding: 16, background: args.inverted ? "#1f2937" : "transparent" }}>
      <Skeleton {...args} />
    </div>
  ),
};

export const CircleColumnInvertedStaticSingle: Story = {
  args: {
    label: "Loading the workspace",
    shape: "circle",
    direction: "column",
    inverted: true,
    animated: false,
    count: 1,
  },
  render: (args) => (
    <div css={{ boxSizing: "border-box", width: "min(24rem, 85vw)", padding: 16, background: args.inverted ? "#1f2937" : "transparent" }}>
      <Skeleton {...args} />
    </div>
  ),
};

export const CircleColumnInvertedStaticResponsive: Story = {
  args: {
    label: "Loading the workspace",
    shape: "circle",
    direction: "column",
    inverted: true,
    animated: false,
    width: "28%",
    count: 3,
  },
  render: (args) => (
    <div css={{ boxSizing: "border-box", width: "min(24rem, 85vw)", padding: 16, background: args.inverted ? "#1f2937" : "transparent" }}>
      <Skeleton {...args} />
    </div>
  ),
};
