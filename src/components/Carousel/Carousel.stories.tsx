import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn } from "storybook/test";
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

// Prop permutations
export const BlueSmallLoopIndicatorsStart: Story = {
  args: {
    label: "Prepare for your hike",
    slides: [
      {
        id: "map",
        title: "Download the trail map",
        description: "Save a copy for offline use.",
      },
      {
        id: "supplies",
        title: "Pack water and food",
        description: "There are no services along the route.",
      },
      {
        id: "trailhead",
        title: "Find the trailhead",
        description: "Follow the blue markers from the car park.",
      },
    ],
    tone: "blue",
    size: "small",
    loop: true,
    showIndicators: true,
    defaultIndex: 0,
  },
  render: (args) => <Carousel {...args} />,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("group", { name: "1 of 3" })).toBeVisible();
    const next = canvas.getByRole("button", { name: "Next slide" });
    const previous = canvas.getByRole("button", { name: "Previous slide" });
    await userEvent.click(next);
    await expect(canvas.getByRole("group", { name: "2 of 3" })).toBeVisible();
    previous.focus();
    await userEvent.keyboard("{ArrowLeft}");
    await expect(canvas.getByRole("group", { name: "1 of 3" })).toBeVisible();
  },
};

export const BlueSmallLoopIndicatorsMiddle: Story = {
  args: {
    label: "Prepare for your hike",
    slides: [
      {
        id: "map",
        title: "Download the trail map",
        description: "Save a copy for offline use.",
      },
      {
        id: "supplies",
        title: "Pack water and food",
        description: "There are no services along the route.",
      },
      {
        id: "trailhead",
        title: "Find the trailhead",
        description: "Follow the blue markers from the car park.",
      },
    ],
    tone: "blue",
    size: "small",
    loop: true,
    showIndicators: true,
    defaultIndex: 1,
  },
  render: (args) => <Carousel {...args} />,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("group", { name: "2 of 3" })).toBeVisible();
    const next = canvas.getByRole("button", { name: "Next slide" });
    const previous = canvas.getByRole("button", { name: "Previous slide" });
    await userEvent.click(next);
    await expect(canvas.getByRole("group", { name: "3 of 3" })).toBeVisible();
    previous.focus();
    await userEvent.keyboard("{ArrowLeft}");
    await expect(canvas.getByRole("group", { name: "2 of 3" })).toBeVisible();
  },
};

export const BlueSmallLoopIndicatorsEnd: Story = {
  args: {
    label: "Prepare for your hike",
    slides: [
      {
        id: "map",
        title: "Download the trail map",
        description: "Save a copy for offline use.",
      },
      {
        id: "supplies",
        title: "Pack water and food",
        description: "There are no services along the route.",
      },
      {
        id: "trailhead",
        title: "Find the trailhead",
        description: "Follow the blue markers from the car park.",
      },
    ],
    tone: "blue",
    size: "small",
    loop: true,
    showIndicators: true,
    defaultIndex: 2,
  },
  render: (args) => <Carousel {...args} />,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("group", { name: "3 of 3" })).toBeVisible();
    const next = canvas.getByRole("button", { name: "Next slide" });
    const previous = canvas.getByRole("button", { name: "Previous slide" });
    await userEvent.click(next);
    await expect(canvas.getByRole("group", { name: "1 of 3" })).toBeVisible();
    previous.focus();
    await userEvent.keyboard("{ArrowLeft}");
    await expect(canvas.getByRole("group", { name: "3 of 3" })).toBeVisible();
  },
};

export const BlueSmallLoopNoIndicatorsStart: Story = {
  args: {
    label: "Prepare for your hike",
    slides: [
      {
        id: "map",
        title: "Download the trail map",
        description: "Save a copy for offline use.",
      },
      {
        id: "supplies",
        title: "Pack water and food",
        description: "There are no services along the route.",
      },
      {
        id: "trailhead",
        title: "Find the trailhead",
        description: "Follow the blue markers from the car park.",
      },
    ],
    tone: "blue",
    size: "small",
    loop: true,
    showIndicators: false,
    defaultIndex: 0,
  },
  render: (args) => <Carousel {...args} />,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("group", { name: "1 of 3" })).toBeVisible();
    const next = canvas.getByRole("button", { name: "Next slide" });
    const previous = canvas.getByRole("button", { name: "Previous slide" });
    await userEvent.click(next);
    await expect(canvas.getByRole("group", { name: "2 of 3" })).toBeVisible();
    previous.focus();
    await userEvent.keyboard("{ArrowLeft}");
    await expect(canvas.getByRole("group", { name: "1 of 3" })).toBeVisible();
  },
};

export const BlueSmallLoopNoIndicatorsMiddle: Story = {
  args: {
    label: "Prepare for your hike",
    slides: [
      {
        id: "map",
        title: "Download the trail map",
        description: "Save a copy for offline use.",
      },
      {
        id: "supplies",
        title: "Pack water and food",
        description: "There are no services along the route.",
      },
      {
        id: "trailhead",
        title: "Find the trailhead",
        description: "Follow the blue markers from the car park.",
      },
    ],
    tone: "blue",
    size: "small",
    loop: true,
    showIndicators: false,
    defaultIndex: 1,
  },
  render: (args) => <Carousel {...args} />,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("group", { name: "2 of 3" })).toBeVisible();
    const next = canvas.getByRole("button", { name: "Next slide" });
    const previous = canvas.getByRole("button", { name: "Previous slide" });
    await userEvent.click(next);
    await expect(canvas.getByRole("group", { name: "3 of 3" })).toBeVisible();
    previous.focus();
    await userEvent.keyboard("{ArrowLeft}");
    await expect(canvas.getByRole("group", { name: "2 of 3" })).toBeVisible();
  },
};

export const BlueSmallLoopNoIndicatorsEnd: Story = {
  args: {
    label: "Prepare for your hike",
    slides: [
      {
        id: "map",
        title: "Download the trail map",
        description: "Save a copy for offline use.",
      },
      {
        id: "supplies",
        title: "Pack water and food",
        description: "There are no services along the route.",
      },
      {
        id: "trailhead",
        title: "Find the trailhead",
        description: "Follow the blue markers from the car park.",
      },
    ],
    tone: "blue",
    size: "small",
    loop: true,
    showIndicators: false,
    defaultIndex: 2,
  },
  render: (args) => <Carousel {...args} />,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("group", { name: "3 of 3" })).toBeVisible();
    const next = canvas.getByRole("button", { name: "Next slide" });
    const previous = canvas.getByRole("button", { name: "Previous slide" });
    await userEvent.click(next);
    await expect(canvas.getByRole("group", { name: "1 of 3" })).toBeVisible();
    previous.focus();
    await userEvent.keyboard("{ArrowLeft}");
    await expect(canvas.getByRole("group", { name: "3 of 3" })).toBeVisible();
  },
};

export const BlueSmallStopAtEndsIndicatorsStart: Story = {
  args: {
    label: "Prepare for your hike",
    slides: [
      {
        id: "map",
        title: "Download the trail map",
        description: "Save a copy for offline use.",
      },
      {
        id: "supplies",
        title: "Pack water and food",
        description: "There are no services along the route.",
      },
      {
        id: "trailhead",
        title: "Find the trailhead",
        description: "Follow the blue markers from the car park.",
      },
    ],
    tone: "blue",
    size: "small",
    loop: false,
    showIndicators: true,
    defaultIndex: 0,
  },
  render: (args) => <Carousel {...args} />,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("group", { name: "1 of 3" })).toBeVisible();
    const next = canvas.getByRole("button", { name: "Next slide" });
    const previous = canvas.getByRole("button", { name: "Previous slide" });
    await userEvent.click(next);
    await expect(canvas.getByRole("group", { name: "2 of 3" })).toBeVisible();
    previous.focus();
    await userEvent.keyboard("{ArrowLeft}");
    await expect(canvas.getByRole("group", { name: "1 of 3" })).toBeVisible();
  },
};

export const BlueSmallStopAtEndsIndicatorsMiddle: Story = {
  args: {
    label: "Prepare for your hike",
    slides: [
      {
        id: "map",
        title: "Download the trail map",
        description: "Save a copy for offline use.",
      },
      {
        id: "supplies",
        title: "Pack water and food",
        description: "There are no services along the route.",
      },
      {
        id: "trailhead",
        title: "Find the trailhead",
        description: "Follow the blue markers from the car park.",
      },
    ],
    tone: "blue",
    size: "small",
    loop: false,
    showIndicators: true,
    defaultIndex: 1,
  },
  render: (args) => <Carousel {...args} />,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("group", { name: "2 of 3" })).toBeVisible();
    const next = canvas.getByRole("button", { name: "Next slide" });
    const previous = canvas.getByRole("button", { name: "Previous slide" });
    await userEvent.click(next);
    await expect(canvas.getByRole("group", { name: "3 of 3" })).toBeVisible();
    previous.focus();
    await userEvent.keyboard("{ArrowLeft}");
    await expect(canvas.getByRole("group", { name: "2 of 3" })).toBeVisible();
  },
};

export const BlueSmallStopAtEndsIndicatorsEnd: Story = {
  args: {
    label: "Prepare for your hike",
    slides: [
      {
        id: "map",
        title: "Download the trail map",
        description: "Save a copy for offline use.",
      },
      {
        id: "supplies",
        title: "Pack water and food",
        description: "There are no services along the route.",
      },
      {
        id: "trailhead",
        title: "Find the trailhead",
        description: "Follow the blue markers from the car park.",
      },
    ],
    tone: "blue",
    size: "small",
    loop: false,
    showIndicators: true,
    defaultIndex: 2,
  },
  render: (args) => <Carousel {...args} />,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("group", { name: "3 of 3" })).toBeVisible();
    const next = canvas.getByRole("button", { name: "Next slide" });
    const previous = canvas.getByRole("button", { name: "Previous slide" });
    await expect(next).toBeDisabled();
    await userEvent.click(previous);
    await expect(canvas.getByRole("group", { name: "2 of 3" })).toBeVisible();
    await userEvent.click(next);
    await expect(canvas.getByRole("group", { name: "3 of 3" })).toBeVisible();
  },
};

export const BlueSmallStopAtEndsNoIndicatorsStart: Story = {
  args: {
    label: "Prepare for your hike",
    slides: [
      {
        id: "map",
        title: "Download the trail map",
        description: "Save a copy for offline use.",
      },
      {
        id: "supplies",
        title: "Pack water and food",
        description: "There are no services along the route.",
      },
      {
        id: "trailhead",
        title: "Find the trailhead",
        description: "Follow the blue markers from the car park.",
      },
    ],
    tone: "blue",
    size: "small",
    loop: false,
    showIndicators: false,
    defaultIndex: 0,
  },
  render: (args) => <Carousel {...args} />,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("group", { name: "1 of 3" })).toBeVisible();
    const next = canvas.getByRole("button", { name: "Next slide" });
    const previous = canvas.getByRole("button", { name: "Previous slide" });
    await userEvent.click(next);
    await expect(canvas.getByRole("group", { name: "2 of 3" })).toBeVisible();
    previous.focus();
    await userEvent.keyboard("{ArrowLeft}");
    await expect(canvas.getByRole("group", { name: "1 of 3" })).toBeVisible();
  },
};

export const BlueSmallStopAtEndsNoIndicatorsMiddle: Story = {
  args: {
    label: "Prepare for your hike",
    slides: [
      {
        id: "map",
        title: "Download the trail map",
        description: "Save a copy for offline use.",
      },
      {
        id: "supplies",
        title: "Pack water and food",
        description: "There are no services along the route.",
      },
      {
        id: "trailhead",
        title: "Find the trailhead",
        description: "Follow the blue markers from the car park.",
      },
    ],
    tone: "blue",
    size: "small",
    loop: false,
    showIndicators: false,
    defaultIndex: 1,
  },
  render: (args) => <Carousel {...args} />,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("group", { name: "2 of 3" })).toBeVisible();
    const next = canvas.getByRole("button", { name: "Next slide" });
    const previous = canvas.getByRole("button", { name: "Previous slide" });
    await userEvent.click(next);
    await expect(canvas.getByRole("group", { name: "3 of 3" })).toBeVisible();
    previous.focus();
    await userEvent.keyboard("{ArrowLeft}");
    await expect(canvas.getByRole("group", { name: "2 of 3" })).toBeVisible();
  },
};

export const BlueSmallStopAtEndsNoIndicatorsEnd: Story = {
  args: {
    label: "Prepare for your hike",
    slides: [
      {
        id: "map",
        title: "Download the trail map",
        description: "Save a copy for offline use.",
      },
      {
        id: "supplies",
        title: "Pack water and food",
        description: "There are no services along the route.",
      },
      {
        id: "trailhead",
        title: "Find the trailhead",
        description: "Follow the blue markers from the car park.",
      },
    ],
    tone: "blue",
    size: "small",
    loop: false,
    showIndicators: false,
    defaultIndex: 2,
  },
  render: (args) => <Carousel {...args} />,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("group", { name: "3 of 3" })).toBeVisible();
    const next = canvas.getByRole("button", { name: "Next slide" });
    const previous = canvas.getByRole("button", { name: "Previous slide" });
    await expect(next).toBeDisabled();
    await userEvent.click(previous);
    await expect(canvas.getByRole("group", { name: "2 of 3" })).toBeVisible();
    await userEvent.click(next);
    await expect(canvas.getByRole("group", { name: "3 of 3" })).toBeVisible();
  },
};

export const BlueMediumLoopIndicatorsStart: Story = {
  args: {
    label: "Prepare for your hike",
    slides: [
      {
        id: "map",
        title: "Download the trail map",
        description: "Save a copy for offline use.",
      },
      {
        id: "supplies",
        title: "Pack water and food",
        description: "There are no services along the route.",
      },
      {
        id: "trailhead",
        title: "Find the trailhead",
        description: "Follow the blue markers from the car park.",
      },
    ],
    tone: "blue",
    size: "medium",
    loop: true,
    showIndicators: true,
    defaultIndex: 0,
  },
  render: (args) => <Carousel {...args} />,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("group", { name: "1 of 3" })).toBeVisible();
    const next = canvas.getByRole("button", { name: "Next slide" });
    const previous = canvas.getByRole("button", { name: "Previous slide" });
    await userEvent.click(next);
    await expect(canvas.getByRole("group", { name: "2 of 3" })).toBeVisible();
    previous.focus();
    await userEvent.keyboard("{ArrowLeft}");
    await expect(canvas.getByRole("group", { name: "1 of 3" })).toBeVisible();
  },
};

export const BlueMediumLoopIndicatorsMiddle: Story = {
  args: {
    label: "Prepare for your hike",
    slides: [
      {
        id: "map",
        title: "Download the trail map",
        description: "Save a copy for offline use.",
      },
      {
        id: "supplies",
        title: "Pack water and food",
        description: "There are no services along the route.",
      },
      {
        id: "trailhead",
        title: "Find the trailhead",
        description: "Follow the blue markers from the car park.",
      },
    ],
    tone: "blue",
    size: "medium",
    loop: true,
    showIndicators: true,
    defaultIndex: 1,
  },
  render: (args) => <Carousel {...args} />,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("group", { name: "2 of 3" })).toBeVisible();
    const next = canvas.getByRole("button", { name: "Next slide" });
    const previous = canvas.getByRole("button", { name: "Previous slide" });
    await userEvent.click(next);
    await expect(canvas.getByRole("group", { name: "3 of 3" })).toBeVisible();
    previous.focus();
    await userEvent.keyboard("{ArrowLeft}");
    await expect(canvas.getByRole("group", { name: "2 of 3" })).toBeVisible();
  },
};

export const BlueMediumLoopIndicatorsEnd: Story = {
  args: {
    label: "Prepare for your hike",
    slides: [
      {
        id: "map",
        title: "Download the trail map",
        description: "Save a copy for offline use.",
      },
      {
        id: "supplies",
        title: "Pack water and food",
        description: "There are no services along the route.",
      },
      {
        id: "trailhead",
        title: "Find the trailhead",
        description: "Follow the blue markers from the car park.",
      },
    ],
    tone: "blue",
    size: "medium",
    loop: true,
    showIndicators: true,
    defaultIndex: 2,
  },
  render: (args) => <Carousel {...args} />,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("group", { name: "3 of 3" })).toBeVisible();
    const next = canvas.getByRole("button", { name: "Next slide" });
    const previous = canvas.getByRole("button", { name: "Previous slide" });
    await userEvent.click(next);
    await expect(canvas.getByRole("group", { name: "1 of 3" })).toBeVisible();
    previous.focus();
    await userEvent.keyboard("{ArrowLeft}");
    await expect(canvas.getByRole("group", { name: "3 of 3" })).toBeVisible();
  },
};

export const BlueMediumLoopNoIndicatorsStart: Story = {
  args: {
    label: "Prepare for your hike",
    slides: [
      {
        id: "map",
        title: "Download the trail map",
        description: "Save a copy for offline use.",
      },
      {
        id: "supplies",
        title: "Pack water and food",
        description: "There are no services along the route.",
      },
      {
        id: "trailhead",
        title: "Find the trailhead",
        description: "Follow the blue markers from the car park.",
      },
    ],
    tone: "blue",
    size: "medium",
    loop: true,
    showIndicators: false,
    defaultIndex: 0,
  },
  render: (args) => <Carousel {...args} />,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("group", { name: "1 of 3" })).toBeVisible();
    const next = canvas.getByRole("button", { name: "Next slide" });
    const previous = canvas.getByRole("button", { name: "Previous slide" });
    await userEvent.click(next);
    await expect(canvas.getByRole("group", { name: "2 of 3" })).toBeVisible();
    previous.focus();
    await userEvent.keyboard("{ArrowLeft}");
    await expect(canvas.getByRole("group", { name: "1 of 3" })).toBeVisible();
  },
};

export const BlueMediumLoopNoIndicatorsMiddle: Story = {
  args: {
    label: "Prepare for your hike",
    slides: [
      {
        id: "map",
        title: "Download the trail map",
        description: "Save a copy for offline use.",
      },
      {
        id: "supplies",
        title: "Pack water and food",
        description: "There are no services along the route.",
      },
      {
        id: "trailhead",
        title: "Find the trailhead",
        description: "Follow the blue markers from the car park.",
      },
    ],
    tone: "blue",
    size: "medium",
    loop: true,
    showIndicators: false,
    defaultIndex: 1,
  },
  render: (args) => <Carousel {...args} />,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("group", { name: "2 of 3" })).toBeVisible();
    const next = canvas.getByRole("button", { name: "Next slide" });
    const previous = canvas.getByRole("button", { name: "Previous slide" });
    await userEvent.click(next);
    await expect(canvas.getByRole("group", { name: "3 of 3" })).toBeVisible();
    previous.focus();
    await userEvent.keyboard("{ArrowLeft}");
    await expect(canvas.getByRole("group", { name: "2 of 3" })).toBeVisible();
  },
};

export const BlueMediumLoopNoIndicatorsEnd: Story = {
  args: {
    label: "Prepare for your hike",
    slides: [
      {
        id: "map",
        title: "Download the trail map",
        description: "Save a copy for offline use.",
      },
      {
        id: "supplies",
        title: "Pack water and food",
        description: "There are no services along the route.",
      },
      {
        id: "trailhead",
        title: "Find the trailhead",
        description: "Follow the blue markers from the car park.",
      },
    ],
    tone: "blue",
    size: "medium",
    loop: true,
    showIndicators: false,
    defaultIndex: 2,
  },
  render: (args) => <Carousel {...args} />,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("group", { name: "3 of 3" })).toBeVisible();
    const next = canvas.getByRole("button", { name: "Next slide" });
    const previous = canvas.getByRole("button", { name: "Previous slide" });
    await userEvent.click(next);
    await expect(canvas.getByRole("group", { name: "1 of 3" })).toBeVisible();
    previous.focus();
    await userEvent.keyboard("{ArrowLeft}");
    await expect(canvas.getByRole("group", { name: "3 of 3" })).toBeVisible();
  },
};

export const BlueMediumStopAtEndsIndicatorsStart: Story = {
  args: {
    label: "Prepare for your hike",
    slides: [
      {
        id: "map",
        title: "Download the trail map",
        description: "Save a copy for offline use.",
      },
      {
        id: "supplies",
        title: "Pack water and food",
        description: "There are no services along the route.",
      },
      {
        id: "trailhead",
        title: "Find the trailhead",
        description: "Follow the blue markers from the car park.",
      },
    ],
    tone: "blue",
    size: "medium",
    loop: false,
    showIndicators: true,
    defaultIndex: 0,
  },
  render: (args) => <Carousel {...args} />,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("group", { name: "1 of 3" })).toBeVisible();
    const next = canvas.getByRole("button", { name: "Next slide" });
    const previous = canvas.getByRole("button", { name: "Previous slide" });
    await userEvent.click(next);
    await expect(canvas.getByRole("group", { name: "2 of 3" })).toBeVisible();
    previous.focus();
    await userEvent.keyboard("{ArrowLeft}");
    await expect(canvas.getByRole("group", { name: "1 of 3" })).toBeVisible();
  },
};

export const BlueMediumStopAtEndsIndicatorsMiddle: Story = {
  args: {
    label: "Prepare for your hike",
    slides: [
      {
        id: "map",
        title: "Download the trail map",
        description: "Save a copy for offline use.",
      },
      {
        id: "supplies",
        title: "Pack water and food",
        description: "There are no services along the route.",
      },
      {
        id: "trailhead",
        title: "Find the trailhead",
        description: "Follow the blue markers from the car park.",
      },
    ],
    tone: "blue",
    size: "medium",
    loop: false,
    showIndicators: true,
    defaultIndex: 1,
  },
  render: (args) => <Carousel {...args} />,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("group", { name: "2 of 3" })).toBeVisible();
    const next = canvas.getByRole("button", { name: "Next slide" });
    const previous = canvas.getByRole("button", { name: "Previous slide" });
    await userEvent.click(next);
    await expect(canvas.getByRole("group", { name: "3 of 3" })).toBeVisible();
    previous.focus();
    await userEvent.keyboard("{ArrowLeft}");
    await expect(canvas.getByRole("group", { name: "2 of 3" })).toBeVisible();
  },
};

export const BlueMediumStopAtEndsIndicatorsEnd: Story = {
  args: {
    label: "Prepare for your hike",
    slides: [
      {
        id: "map",
        title: "Download the trail map",
        description: "Save a copy for offline use.",
      },
      {
        id: "supplies",
        title: "Pack water and food",
        description: "There are no services along the route.",
      },
      {
        id: "trailhead",
        title: "Find the trailhead",
        description: "Follow the blue markers from the car park.",
      },
    ],
    tone: "blue",
    size: "medium",
    loop: false,
    showIndicators: true,
    defaultIndex: 2,
  },
  render: (args) => <Carousel {...args} />,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("group", { name: "3 of 3" })).toBeVisible();
    const next = canvas.getByRole("button", { name: "Next slide" });
    const previous = canvas.getByRole("button", { name: "Previous slide" });
    await expect(next).toBeDisabled();
    await userEvent.click(previous);
    await expect(canvas.getByRole("group", { name: "2 of 3" })).toBeVisible();
    await userEvent.click(next);
    await expect(canvas.getByRole("group", { name: "3 of 3" })).toBeVisible();
  },
};

export const BlueMediumStopAtEndsNoIndicatorsStart: Story = {
  args: {
    label: "Prepare for your hike",
    slides: [
      {
        id: "map",
        title: "Download the trail map",
        description: "Save a copy for offline use.",
      },
      {
        id: "supplies",
        title: "Pack water and food",
        description: "There are no services along the route.",
      },
      {
        id: "trailhead",
        title: "Find the trailhead",
        description: "Follow the blue markers from the car park.",
      },
    ],
    tone: "blue",
    size: "medium",
    loop: false,
    showIndicators: false,
    defaultIndex: 0,
  },
  render: (args) => <Carousel {...args} />,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("group", { name: "1 of 3" })).toBeVisible();
    const next = canvas.getByRole("button", { name: "Next slide" });
    const previous = canvas.getByRole("button", { name: "Previous slide" });
    await userEvent.click(next);
    await expect(canvas.getByRole("group", { name: "2 of 3" })).toBeVisible();
    previous.focus();
    await userEvent.keyboard("{ArrowLeft}");
    await expect(canvas.getByRole("group", { name: "1 of 3" })).toBeVisible();
  },
};

export const BlueMediumStopAtEndsNoIndicatorsMiddle: Story = {
  args: {
    label: "Prepare for your hike",
    slides: [
      {
        id: "map",
        title: "Download the trail map",
        description: "Save a copy for offline use.",
      },
      {
        id: "supplies",
        title: "Pack water and food",
        description: "There are no services along the route.",
      },
      {
        id: "trailhead",
        title: "Find the trailhead",
        description: "Follow the blue markers from the car park.",
      },
    ],
    tone: "blue",
    size: "medium",
    loop: false,
    showIndicators: false,
    defaultIndex: 1,
  },
  render: (args) => <Carousel {...args} />,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("group", { name: "2 of 3" })).toBeVisible();
    const next = canvas.getByRole("button", { name: "Next slide" });
    const previous = canvas.getByRole("button", { name: "Previous slide" });
    await userEvent.click(next);
    await expect(canvas.getByRole("group", { name: "3 of 3" })).toBeVisible();
    previous.focus();
    await userEvent.keyboard("{ArrowLeft}");
    await expect(canvas.getByRole("group", { name: "2 of 3" })).toBeVisible();
  },
};

export const BlueMediumStopAtEndsNoIndicatorsEnd: Story = {
  args: {
    label: "Prepare for your hike",
    slides: [
      {
        id: "map",
        title: "Download the trail map",
        description: "Save a copy for offline use.",
      },
      {
        id: "supplies",
        title: "Pack water and food",
        description: "There are no services along the route.",
      },
      {
        id: "trailhead",
        title: "Find the trailhead",
        description: "Follow the blue markers from the car park.",
      },
    ],
    tone: "blue",
    size: "medium",
    loop: false,
    showIndicators: false,
    defaultIndex: 2,
  },
  render: (args) => <Carousel {...args} />,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("group", { name: "3 of 3" })).toBeVisible();
    const next = canvas.getByRole("button", { name: "Next slide" });
    const previous = canvas.getByRole("button", { name: "Previous slide" });
    await expect(next).toBeDisabled();
    await userEvent.click(previous);
    await expect(canvas.getByRole("group", { name: "2 of 3" })).toBeVisible();
    await userEvent.click(next);
    await expect(canvas.getByRole("group", { name: "3 of 3" })).toBeVisible();
  },
};

export const BlueLargeLoopIndicatorsStart: Story = {
  args: {
    label: "Prepare for your hike",
    slides: [
      {
        id: "map",
        title: "Download the trail map",
        description: "Save a copy for offline use.",
      },
      {
        id: "supplies",
        title: "Pack water and food",
        description: "There are no services along the route.",
      },
      {
        id: "trailhead",
        title: "Find the trailhead",
        description: "Follow the blue markers from the car park.",
      },
    ],
    tone: "blue",
    size: "large",
    loop: true,
    showIndicators: true,
    defaultIndex: 0,
  },
  render: (args) => <Carousel {...args} />,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("group", { name: "1 of 3" })).toBeVisible();
    const next = canvas.getByRole("button", { name: "Next slide" });
    const previous = canvas.getByRole("button", { name: "Previous slide" });
    await userEvent.click(next);
    await expect(canvas.getByRole("group", { name: "2 of 3" })).toBeVisible();
    previous.focus();
    await userEvent.keyboard("{ArrowLeft}");
    await expect(canvas.getByRole("group", { name: "1 of 3" })).toBeVisible();
  },
};

export const BlueLargeLoopIndicatorsMiddle: Story = {
  args: {
    label: "Prepare for your hike",
    slides: [
      {
        id: "map",
        title: "Download the trail map",
        description: "Save a copy for offline use.",
      },
      {
        id: "supplies",
        title: "Pack water and food",
        description: "There are no services along the route.",
      },
      {
        id: "trailhead",
        title: "Find the trailhead",
        description: "Follow the blue markers from the car park.",
      },
    ],
    tone: "blue",
    size: "large",
    loop: true,
    showIndicators: true,
    defaultIndex: 1,
  },
  render: (args) => <Carousel {...args} />,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("group", { name: "2 of 3" })).toBeVisible();
    const next = canvas.getByRole("button", { name: "Next slide" });
    const previous = canvas.getByRole("button", { name: "Previous slide" });
    await userEvent.click(next);
    await expect(canvas.getByRole("group", { name: "3 of 3" })).toBeVisible();
    previous.focus();
    await userEvent.keyboard("{ArrowLeft}");
    await expect(canvas.getByRole("group", { name: "2 of 3" })).toBeVisible();
  },
};

export const BlueLargeLoopIndicatorsEnd: Story = {
  args: {
    label: "Prepare for your hike",
    slides: [
      {
        id: "map",
        title: "Download the trail map",
        description: "Save a copy for offline use.",
      },
      {
        id: "supplies",
        title: "Pack water and food",
        description: "There are no services along the route.",
      },
      {
        id: "trailhead",
        title: "Find the trailhead",
        description: "Follow the blue markers from the car park.",
      },
    ],
    tone: "blue",
    size: "large",
    loop: true,
    showIndicators: true,
    defaultIndex: 2,
  },
  render: (args) => <Carousel {...args} />,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("group", { name: "3 of 3" })).toBeVisible();
    const next = canvas.getByRole("button", { name: "Next slide" });
    const previous = canvas.getByRole("button", { name: "Previous slide" });
    await userEvent.click(next);
    await expect(canvas.getByRole("group", { name: "1 of 3" })).toBeVisible();
    previous.focus();
    await userEvent.keyboard("{ArrowLeft}");
    await expect(canvas.getByRole("group", { name: "3 of 3" })).toBeVisible();
  },
};

export const BlueLargeLoopNoIndicatorsStart: Story = {
  args: {
    label: "Prepare for your hike",
    slides: [
      {
        id: "map",
        title: "Download the trail map",
        description: "Save a copy for offline use.",
      },
      {
        id: "supplies",
        title: "Pack water and food",
        description: "There are no services along the route.",
      },
      {
        id: "trailhead",
        title: "Find the trailhead",
        description: "Follow the blue markers from the car park.",
      },
    ],
    tone: "blue",
    size: "large",
    loop: true,
    showIndicators: false,
    defaultIndex: 0,
  },
  render: (args) => <Carousel {...args} />,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("group", { name: "1 of 3" })).toBeVisible();
    const next = canvas.getByRole("button", { name: "Next slide" });
    const previous = canvas.getByRole("button", { name: "Previous slide" });
    await userEvent.click(next);
    await expect(canvas.getByRole("group", { name: "2 of 3" })).toBeVisible();
    previous.focus();
    await userEvent.keyboard("{ArrowLeft}");
    await expect(canvas.getByRole("group", { name: "1 of 3" })).toBeVisible();
  },
};

export const BlueLargeLoopNoIndicatorsMiddle: Story = {
  args: {
    label: "Prepare for your hike",
    slides: [
      {
        id: "map",
        title: "Download the trail map",
        description: "Save a copy for offline use.",
      },
      {
        id: "supplies",
        title: "Pack water and food",
        description: "There are no services along the route.",
      },
      {
        id: "trailhead",
        title: "Find the trailhead",
        description: "Follow the blue markers from the car park.",
      },
    ],
    tone: "blue",
    size: "large",
    loop: true,
    showIndicators: false,
    defaultIndex: 1,
  },
  render: (args) => <Carousel {...args} />,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("group", { name: "2 of 3" })).toBeVisible();
    const next = canvas.getByRole("button", { name: "Next slide" });
    const previous = canvas.getByRole("button", { name: "Previous slide" });
    await userEvent.click(next);
    await expect(canvas.getByRole("group", { name: "3 of 3" })).toBeVisible();
    previous.focus();
    await userEvent.keyboard("{ArrowLeft}");
    await expect(canvas.getByRole("group", { name: "2 of 3" })).toBeVisible();
  },
};

export const BlueLargeLoopNoIndicatorsEnd: Story = {
  args: {
    label: "Prepare for your hike",
    slides: [
      {
        id: "map",
        title: "Download the trail map",
        description: "Save a copy for offline use.",
      },
      {
        id: "supplies",
        title: "Pack water and food",
        description: "There are no services along the route.",
      },
      {
        id: "trailhead",
        title: "Find the trailhead",
        description: "Follow the blue markers from the car park.",
      },
    ],
    tone: "blue",
    size: "large",
    loop: true,
    showIndicators: false,
    defaultIndex: 2,
  },
  render: (args) => <Carousel {...args} />,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("group", { name: "3 of 3" })).toBeVisible();
    const next = canvas.getByRole("button", { name: "Next slide" });
    const previous = canvas.getByRole("button", { name: "Previous slide" });
    await userEvent.click(next);
    await expect(canvas.getByRole("group", { name: "1 of 3" })).toBeVisible();
    previous.focus();
    await userEvent.keyboard("{ArrowLeft}");
    await expect(canvas.getByRole("group", { name: "3 of 3" })).toBeVisible();
  },
};

export const BlueLargeStopAtEndsIndicatorsStart: Story = {
  args: {
    label: "Prepare for your hike",
    slides: [
      {
        id: "map",
        title: "Download the trail map",
        description: "Save a copy for offline use.",
      },
      {
        id: "supplies",
        title: "Pack water and food",
        description: "There are no services along the route.",
      },
      {
        id: "trailhead",
        title: "Find the trailhead",
        description: "Follow the blue markers from the car park.",
      },
    ],
    tone: "blue",
    size: "large",
    loop: false,
    showIndicators: true,
    defaultIndex: 0,
  },
  render: (args) => <Carousel {...args} />,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("group", { name: "1 of 3" })).toBeVisible();
    const next = canvas.getByRole("button", { name: "Next slide" });
    const previous = canvas.getByRole("button", { name: "Previous slide" });
    await userEvent.click(next);
    await expect(canvas.getByRole("group", { name: "2 of 3" })).toBeVisible();
    previous.focus();
    await userEvent.keyboard("{ArrowLeft}");
    await expect(canvas.getByRole("group", { name: "1 of 3" })).toBeVisible();
  },
};

export const BlueLargeStopAtEndsIndicatorsMiddle: Story = {
  args: {
    label: "Prepare for your hike",
    slides: [
      {
        id: "map",
        title: "Download the trail map",
        description: "Save a copy for offline use.",
      },
      {
        id: "supplies",
        title: "Pack water and food",
        description: "There are no services along the route.",
      },
      {
        id: "trailhead",
        title: "Find the trailhead",
        description: "Follow the blue markers from the car park.",
      },
    ],
    tone: "blue",
    size: "large",
    loop: false,
    showIndicators: true,
    defaultIndex: 1,
  },
  render: (args) => <Carousel {...args} />,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("group", { name: "2 of 3" })).toBeVisible();
    const next = canvas.getByRole("button", { name: "Next slide" });
    const previous = canvas.getByRole("button", { name: "Previous slide" });
    await userEvent.click(next);
    await expect(canvas.getByRole("group", { name: "3 of 3" })).toBeVisible();
    previous.focus();
    await userEvent.keyboard("{ArrowLeft}");
    await expect(canvas.getByRole("group", { name: "2 of 3" })).toBeVisible();
  },
};

export const BlueLargeStopAtEndsIndicatorsEnd: Story = {
  args: {
    label: "Prepare for your hike",
    slides: [
      {
        id: "map",
        title: "Download the trail map",
        description: "Save a copy for offline use.",
      },
      {
        id: "supplies",
        title: "Pack water and food",
        description: "There are no services along the route.",
      },
      {
        id: "trailhead",
        title: "Find the trailhead",
        description: "Follow the blue markers from the car park.",
      },
    ],
    tone: "blue",
    size: "large",
    loop: false,
    showIndicators: true,
    defaultIndex: 2,
  },
  render: (args) => <Carousel {...args} />,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("group", { name: "3 of 3" })).toBeVisible();
    const next = canvas.getByRole("button", { name: "Next slide" });
    const previous = canvas.getByRole("button", { name: "Previous slide" });
    await expect(next).toBeDisabled();
    await userEvent.click(previous);
    await expect(canvas.getByRole("group", { name: "2 of 3" })).toBeVisible();
    await userEvent.click(next);
    await expect(canvas.getByRole("group", { name: "3 of 3" })).toBeVisible();
  },
};

export const BlueLargeStopAtEndsNoIndicatorsStart: Story = {
  args: {
    label: "Prepare for your hike",
    slides: [
      {
        id: "map",
        title: "Download the trail map",
        description: "Save a copy for offline use.",
      },
      {
        id: "supplies",
        title: "Pack water and food",
        description: "There are no services along the route.",
      },
      {
        id: "trailhead",
        title: "Find the trailhead",
        description: "Follow the blue markers from the car park.",
      },
    ],
    tone: "blue",
    size: "large",
    loop: false,
    showIndicators: false,
    defaultIndex: 0,
  },
  render: (args) => <Carousel {...args} />,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("group", { name: "1 of 3" })).toBeVisible();
    const next = canvas.getByRole("button", { name: "Next slide" });
    const previous = canvas.getByRole("button", { name: "Previous slide" });
    await userEvent.click(next);
    await expect(canvas.getByRole("group", { name: "2 of 3" })).toBeVisible();
    previous.focus();
    await userEvent.keyboard("{ArrowLeft}");
    await expect(canvas.getByRole("group", { name: "1 of 3" })).toBeVisible();
  },
};

export const BlueLargeStopAtEndsNoIndicatorsMiddle: Story = {
  args: {
    label: "Prepare for your hike",
    slides: [
      {
        id: "map",
        title: "Download the trail map",
        description: "Save a copy for offline use.",
      },
      {
        id: "supplies",
        title: "Pack water and food",
        description: "There are no services along the route.",
      },
      {
        id: "trailhead",
        title: "Find the trailhead",
        description: "Follow the blue markers from the car park.",
      },
    ],
    tone: "blue",
    size: "large",
    loop: false,
    showIndicators: false,
    defaultIndex: 1,
  },
  render: (args) => <Carousel {...args} />,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("group", { name: "2 of 3" })).toBeVisible();
    const next = canvas.getByRole("button", { name: "Next slide" });
    const previous = canvas.getByRole("button", { name: "Previous slide" });
    await userEvent.click(next);
    await expect(canvas.getByRole("group", { name: "3 of 3" })).toBeVisible();
    previous.focus();
    await userEvent.keyboard("{ArrowLeft}");
    await expect(canvas.getByRole("group", { name: "2 of 3" })).toBeVisible();
  },
};

export const BlueLargeStopAtEndsNoIndicatorsEnd: Story = {
  args: {
    label: "Prepare for your hike",
    slides: [
      {
        id: "map",
        title: "Download the trail map",
        description: "Save a copy for offline use.",
      },
      {
        id: "supplies",
        title: "Pack water and food",
        description: "There are no services along the route.",
      },
      {
        id: "trailhead",
        title: "Find the trailhead",
        description: "Follow the blue markers from the car park.",
      },
    ],
    tone: "blue",
    size: "large",
    loop: false,
    showIndicators: false,
    defaultIndex: 2,
  },
  render: (args) => <Carousel {...args} />,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("group", { name: "3 of 3" })).toBeVisible();
    const next = canvas.getByRole("button", { name: "Next slide" });
    const previous = canvas.getByRole("button", { name: "Previous slide" });
    await expect(next).toBeDisabled();
    await userEvent.click(previous);
    await expect(canvas.getByRole("group", { name: "2 of 3" })).toBeVisible();
    await userEvent.click(next);
    await expect(canvas.getByRole("group", { name: "3 of 3" })).toBeVisible();
  },
};

export const GreenSmallLoopIndicatorsStart: Story = {
  args: {
    label: "Prepare for your hike",
    slides: [
      {
        id: "map",
        title: "Download the trail map",
        description: "Save a copy for offline use.",
      },
      {
        id: "supplies",
        title: "Pack water and food",
        description: "There are no services along the route.",
      },
      {
        id: "trailhead",
        title: "Find the trailhead",
        description: "Follow the blue markers from the car park.",
      },
    ],
    tone: "green",
    size: "small",
    loop: true,
    showIndicators: true,
    defaultIndex: 0,
  },
  render: (args) => <Carousel {...args} />,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("group", { name: "1 of 3" })).toBeVisible();
    const next = canvas.getByRole("button", { name: "Next slide" });
    const previous = canvas.getByRole("button", { name: "Previous slide" });
    await userEvent.click(next);
    await expect(canvas.getByRole("group", { name: "2 of 3" })).toBeVisible();
    previous.focus();
    await userEvent.keyboard("{ArrowLeft}");
    await expect(canvas.getByRole("group", { name: "1 of 3" })).toBeVisible();
  },
};

export const GreenSmallLoopIndicatorsMiddle: Story = {
  args: {
    label: "Prepare for your hike",
    slides: [
      {
        id: "map",
        title: "Download the trail map",
        description: "Save a copy for offline use.",
      },
      {
        id: "supplies",
        title: "Pack water and food",
        description: "There are no services along the route.",
      },
      {
        id: "trailhead",
        title: "Find the trailhead",
        description: "Follow the blue markers from the car park.",
      },
    ],
    tone: "green",
    size: "small",
    loop: true,
    showIndicators: true,
    defaultIndex: 1,
  },
  render: (args) => <Carousel {...args} />,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("group", { name: "2 of 3" })).toBeVisible();
    const next = canvas.getByRole("button", { name: "Next slide" });
    const previous = canvas.getByRole("button", { name: "Previous slide" });
    await userEvent.click(next);
    await expect(canvas.getByRole("group", { name: "3 of 3" })).toBeVisible();
    previous.focus();
    await userEvent.keyboard("{ArrowLeft}");
    await expect(canvas.getByRole("group", { name: "2 of 3" })).toBeVisible();
  },
};

export const GreenSmallLoopIndicatorsEnd: Story = {
  args: {
    label: "Prepare for your hike",
    slides: [
      {
        id: "map",
        title: "Download the trail map",
        description: "Save a copy for offline use.",
      },
      {
        id: "supplies",
        title: "Pack water and food",
        description: "There are no services along the route.",
      },
      {
        id: "trailhead",
        title: "Find the trailhead",
        description: "Follow the blue markers from the car park.",
      },
    ],
    tone: "green",
    size: "small",
    loop: true,
    showIndicators: true,
    defaultIndex: 2,
  },
  render: (args) => <Carousel {...args} />,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("group", { name: "3 of 3" })).toBeVisible();
    const next = canvas.getByRole("button", { name: "Next slide" });
    const previous = canvas.getByRole("button", { name: "Previous slide" });
    await userEvent.click(next);
    await expect(canvas.getByRole("group", { name: "1 of 3" })).toBeVisible();
    previous.focus();
    await userEvent.keyboard("{ArrowLeft}");
    await expect(canvas.getByRole("group", { name: "3 of 3" })).toBeVisible();
  },
};

export const GreenSmallLoopNoIndicatorsStart: Story = {
  args: {
    label: "Prepare for your hike",
    slides: [
      {
        id: "map",
        title: "Download the trail map",
        description: "Save a copy for offline use.",
      },
      {
        id: "supplies",
        title: "Pack water and food",
        description: "There are no services along the route.",
      },
      {
        id: "trailhead",
        title: "Find the trailhead",
        description: "Follow the blue markers from the car park.",
      },
    ],
    tone: "green",
    size: "small",
    loop: true,
    showIndicators: false,
    defaultIndex: 0,
  },
  render: (args) => <Carousel {...args} />,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("group", { name: "1 of 3" })).toBeVisible();
    const next = canvas.getByRole("button", { name: "Next slide" });
    const previous = canvas.getByRole("button", { name: "Previous slide" });
    await userEvent.click(next);
    await expect(canvas.getByRole("group", { name: "2 of 3" })).toBeVisible();
    previous.focus();
    await userEvent.keyboard("{ArrowLeft}");
    await expect(canvas.getByRole("group", { name: "1 of 3" })).toBeVisible();
  },
};

export const GreenSmallLoopNoIndicatorsMiddle: Story = {
  args: {
    label: "Prepare for your hike",
    slides: [
      {
        id: "map",
        title: "Download the trail map",
        description: "Save a copy for offline use.",
      },
      {
        id: "supplies",
        title: "Pack water and food",
        description: "There are no services along the route.",
      },
      {
        id: "trailhead",
        title: "Find the trailhead",
        description: "Follow the blue markers from the car park.",
      },
    ],
    tone: "green",
    size: "small",
    loop: true,
    showIndicators: false,
    defaultIndex: 1,
  },
  render: (args) => <Carousel {...args} />,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("group", { name: "2 of 3" })).toBeVisible();
    const next = canvas.getByRole("button", { name: "Next slide" });
    const previous = canvas.getByRole("button", { name: "Previous slide" });
    await userEvent.click(next);
    await expect(canvas.getByRole("group", { name: "3 of 3" })).toBeVisible();
    previous.focus();
    await userEvent.keyboard("{ArrowLeft}");
    await expect(canvas.getByRole("group", { name: "2 of 3" })).toBeVisible();
  },
};

export const GreenSmallLoopNoIndicatorsEnd: Story = {
  args: {
    label: "Prepare for your hike",
    slides: [
      {
        id: "map",
        title: "Download the trail map",
        description: "Save a copy for offline use.",
      },
      {
        id: "supplies",
        title: "Pack water and food",
        description: "There are no services along the route.",
      },
      {
        id: "trailhead",
        title: "Find the trailhead",
        description: "Follow the blue markers from the car park.",
      },
    ],
    tone: "green",
    size: "small",
    loop: true,
    showIndicators: false,
    defaultIndex: 2,
  },
  render: (args) => <Carousel {...args} />,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("group", { name: "3 of 3" })).toBeVisible();
    const next = canvas.getByRole("button", { name: "Next slide" });
    const previous = canvas.getByRole("button", { name: "Previous slide" });
    await userEvent.click(next);
    await expect(canvas.getByRole("group", { name: "1 of 3" })).toBeVisible();
    previous.focus();
    await userEvent.keyboard("{ArrowLeft}");
    await expect(canvas.getByRole("group", { name: "3 of 3" })).toBeVisible();
  },
};

export const GreenSmallStopAtEndsIndicatorsStart: Story = {
  args: {
    label: "Prepare for your hike",
    slides: [
      {
        id: "map",
        title: "Download the trail map",
        description: "Save a copy for offline use.",
      },
      {
        id: "supplies",
        title: "Pack water and food",
        description: "There are no services along the route.",
      },
      {
        id: "trailhead",
        title: "Find the trailhead",
        description: "Follow the blue markers from the car park.",
      },
    ],
    tone: "green",
    size: "small",
    loop: false,
    showIndicators: true,
    defaultIndex: 0,
  },
  render: (args) => <Carousel {...args} />,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("group", { name: "1 of 3" })).toBeVisible();
    const next = canvas.getByRole("button", { name: "Next slide" });
    const previous = canvas.getByRole("button", { name: "Previous slide" });
    await userEvent.click(next);
    await expect(canvas.getByRole("group", { name: "2 of 3" })).toBeVisible();
    previous.focus();
    await userEvent.keyboard("{ArrowLeft}");
    await expect(canvas.getByRole("group", { name: "1 of 3" })).toBeVisible();
  },
};

export const GreenSmallStopAtEndsIndicatorsMiddle: Story = {
  args: {
    label: "Prepare for your hike",
    slides: [
      {
        id: "map",
        title: "Download the trail map",
        description: "Save a copy for offline use.",
      },
      {
        id: "supplies",
        title: "Pack water and food",
        description: "There are no services along the route.",
      },
      {
        id: "trailhead",
        title: "Find the trailhead",
        description: "Follow the blue markers from the car park.",
      },
    ],
    tone: "green",
    size: "small",
    loop: false,
    showIndicators: true,
    defaultIndex: 1,
  },
  render: (args) => <Carousel {...args} />,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("group", { name: "2 of 3" })).toBeVisible();
    const next = canvas.getByRole("button", { name: "Next slide" });
    const previous = canvas.getByRole("button", { name: "Previous slide" });
    await userEvent.click(next);
    await expect(canvas.getByRole("group", { name: "3 of 3" })).toBeVisible();
    previous.focus();
    await userEvent.keyboard("{ArrowLeft}");
    await expect(canvas.getByRole("group", { name: "2 of 3" })).toBeVisible();
  },
};

export const GreenSmallStopAtEndsIndicatorsEnd: Story = {
  args: {
    label: "Prepare for your hike",
    slides: [
      {
        id: "map",
        title: "Download the trail map",
        description: "Save a copy for offline use.",
      },
      {
        id: "supplies",
        title: "Pack water and food",
        description: "There are no services along the route.",
      },
      {
        id: "trailhead",
        title: "Find the trailhead",
        description: "Follow the blue markers from the car park.",
      },
    ],
    tone: "green",
    size: "small",
    loop: false,
    showIndicators: true,
    defaultIndex: 2,
  },
  render: (args) => <Carousel {...args} />,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("group", { name: "3 of 3" })).toBeVisible();
    const next = canvas.getByRole("button", { name: "Next slide" });
    const previous = canvas.getByRole("button", { name: "Previous slide" });
    await expect(next).toBeDisabled();
    await userEvent.click(previous);
    await expect(canvas.getByRole("group", { name: "2 of 3" })).toBeVisible();
    await userEvent.click(next);
    await expect(canvas.getByRole("group", { name: "3 of 3" })).toBeVisible();
  },
};

export const GreenSmallStopAtEndsNoIndicatorsStart: Story = {
  args: {
    label: "Prepare for your hike",
    slides: [
      {
        id: "map",
        title: "Download the trail map",
        description: "Save a copy for offline use.",
      },
      {
        id: "supplies",
        title: "Pack water and food",
        description: "There are no services along the route.",
      },
      {
        id: "trailhead",
        title: "Find the trailhead",
        description: "Follow the blue markers from the car park.",
      },
    ],
    tone: "green",
    size: "small",
    loop: false,
    showIndicators: false,
    defaultIndex: 0,
  },
  render: (args) => <Carousel {...args} />,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("group", { name: "1 of 3" })).toBeVisible();
    const next = canvas.getByRole("button", { name: "Next slide" });
    const previous = canvas.getByRole("button", { name: "Previous slide" });
    await userEvent.click(next);
    await expect(canvas.getByRole("group", { name: "2 of 3" })).toBeVisible();
    previous.focus();
    await userEvent.keyboard("{ArrowLeft}");
    await expect(canvas.getByRole("group", { name: "1 of 3" })).toBeVisible();
  },
};

export const GreenSmallStopAtEndsNoIndicatorsMiddle: Story = {
  args: {
    label: "Prepare for your hike",
    slides: [
      {
        id: "map",
        title: "Download the trail map",
        description: "Save a copy for offline use.",
      },
      {
        id: "supplies",
        title: "Pack water and food",
        description: "There are no services along the route.",
      },
      {
        id: "trailhead",
        title: "Find the trailhead",
        description: "Follow the blue markers from the car park.",
      },
    ],
    tone: "green",
    size: "small",
    loop: false,
    showIndicators: false,
    defaultIndex: 1,
  },
  render: (args) => <Carousel {...args} />,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("group", { name: "2 of 3" })).toBeVisible();
    const next = canvas.getByRole("button", { name: "Next slide" });
    const previous = canvas.getByRole("button", { name: "Previous slide" });
    await userEvent.click(next);
    await expect(canvas.getByRole("group", { name: "3 of 3" })).toBeVisible();
    previous.focus();
    await userEvent.keyboard("{ArrowLeft}");
    await expect(canvas.getByRole("group", { name: "2 of 3" })).toBeVisible();
  },
};

export const GreenSmallStopAtEndsNoIndicatorsEnd: Story = {
  args: {
    label: "Prepare for your hike",
    slides: [
      {
        id: "map",
        title: "Download the trail map",
        description: "Save a copy for offline use.",
      },
      {
        id: "supplies",
        title: "Pack water and food",
        description: "There are no services along the route.",
      },
      {
        id: "trailhead",
        title: "Find the trailhead",
        description: "Follow the blue markers from the car park.",
      },
    ],
    tone: "green",
    size: "small",
    loop: false,
    showIndicators: false,
    defaultIndex: 2,
  },
  render: (args) => <Carousel {...args} />,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("group", { name: "3 of 3" })).toBeVisible();
    const next = canvas.getByRole("button", { name: "Next slide" });
    const previous = canvas.getByRole("button", { name: "Previous slide" });
    await expect(next).toBeDisabled();
    await userEvent.click(previous);
    await expect(canvas.getByRole("group", { name: "2 of 3" })).toBeVisible();
    await userEvent.click(next);
    await expect(canvas.getByRole("group", { name: "3 of 3" })).toBeVisible();
  },
};

export const GreenMediumLoopIndicatorsStart: Story = {
  args: {
    label: "Prepare for your hike",
    slides: [
      {
        id: "map",
        title: "Download the trail map",
        description: "Save a copy for offline use.",
      },
      {
        id: "supplies",
        title: "Pack water and food",
        description: "There are no services along the route.",
      },
      {
        id: "trailhead",
        title: "Find the trailhead",
        description: "Follow the blue markers from the car park.",
      },
    ],
    tone: "green",
    size: "medium",
    loop: true,
    showIndicators: true,
    defaultIndex: 0,
  },
  render: (args) => <Carousel {...args} />,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("group", { name: "1 of 3" })).toBeVisible();
    const next = canvas.getByRole("button", { name: "Next slide" });
    const previous = canvas.getByRole("button", { name: "Previous slide" });
    await userEvent.click(next);
    await expect(canvas.getByRole("group", { name: "2 of 3" })).toBeVisible();
    previous.focus();
    await userEvent.keyboard("{ArrowLeft}");
    await expect(canvas.getByRole("group", { name: "1 of 3" })).toBeVisible();
  },
};

export const GreenMediumLoopIndicatorsMiddle: Story = {
  args: {
    label: "Prepare for your hike",
    slides: [
      {
        id: "map",
        title: "Download the trail map",
        description: "Save a copy for offline use.",
      },
      {
        id: "supplies",
        title: "Pack water and food",
        description: "There are no services along the route.",
      },
      {
        id: "trailhead",
        title: "Find the trailhead",
        description: "Follow the blue markers from the car park.",
      },
    ],
    tone: "green",
    size: "medium",
    loop: true,
    showIndicators: true,
    defaultIndex: 1,
  },
  render: (args) => <Carousel {...args} />,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("group", { name: "2 of 3" })).toBeVisible();
    const next = canvas.getByRole("button", { name: "Next slide" });
    const previous = canvas.getByRole("button", { name: "Previous slide" });
    await userEvent.click(next);
    await expect(canvas.getByRole("group", { name: "3 of 3" })).toBeVisible();
    previous.focus();
    await userEvent.keyboard("{ArrowLeft}");
    await expect(canvas.getByRole("group", { name: "2 of 3" })).toBeVisible();
  },
};

export const GreenMediumLoopIndicatorsEnd: Story = {
  args: {
    label: "Prepare for your hike",
    slides: [
      {
        id: "map",
        title: "Download the trail map",
        description: "Save a copy for offline use.",
      },
      {
        id: "supplies",
        title: "Pack water and food",
        description: "There are no services along the route.",
      },
      {
        id: "trailhead",
        title: "Find the trailhead",
        description: "Follow the blue markers from the car park.",
      },
    ],
    tone: "green",
    size: "medium",
    loop: true,
    showIndicators: true,
    defaultIndex: 2,
  },
  render: (args) => <Carousel {...args} />,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("group", { name: "3 of 3" })).toBeVisible();
    const next = canvas.getByRole("button", { name: "Next slide" });
    const previous = canvas.getByRole("button", { name: "Previous slide" });
    await userEvent.click(next);
    await expect(canvas.getByRole("group", { name: "1 of 3" })).toBeVisible();
    previous.focus();
    await userEvent.keyboard("{ArrowLeft}");
    await expect(canvas.getByRole("group", { name: "3 of 3" })).toBeVisible();
  },
};

export const GreenMediumLoopNoIndicatorsStart: Story = {
  args: {
    label: "Prepare for your hike",
    slides: [
      {
        id: "map",
        title: "Download the trail map",
        description: "Save a copy for offline use.",
      },
      {
        id: "supplies",
        title: "Pack water and food",
        description: "There are no services along the route.",
      },
      {
        id: "trailhead",
        title: "Find the trailhead",
        description: "Follow the blue markers from the car park.",
      },
    ],
    tone: "green",
    size: "medium",
    loop: true,
    showIndicators: false,
    defaultIndex: 0,
  },
  render: (args) => <Carousel {...args} />,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("group", { name: "1 of 3" })).toBeVisible();
    const next = canvas.getByRole("button", { name: "Next slide" });
    const previous = canvas.getByRole("button", { name: "Previous slide" });
    await userEvent.click(next);
    await expect(canvas.getByRole("group", { name: "2 of 3" })).toBeVisible();
    previous.focus();
    await userEvent.keyboard("{ArrowLeft}");
    await expect(canvas.getByRole("group", { name: "1 of 3" })).toBeVisible();
  },
};

export const GreenMediumLoopNoIndicatorsMiddle: Story = {
  args: {
    label: "Prepare for your hike",
    slides: [
      {
        id: "map",
        title: "Download the trail map",
        description: "Save a copy for offline use.",
      },
      {
        id: "supplies",
        title: "Pack water and food",
        description: "There are no services along the route.",
      },
      {
        id: "trailhead",
        title: "Find the trailhead",
        description: "Follow the blue markers from the car park.",
      },
    ],
    tone: "green",
    size: "medium",
    loop: true,
    showIndicators: false,
    defaultIndex: 1,
  },
  render: (args) => <Carousel {...args} />,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("group", { name: "2 of 3" })).toBeVisible();
    const next = canvas.getByRole("button", { name: "Next slide" });
    const previous = canvas.getByRole("button", { name: "Previous slide" });
    await userEvent.click(next);
    await expect(canvas.getByRole("group", { name: "3 of 3" })).toBeVisible();
    previous.focus();
    await userEvent.keyboard("{ArrowLeft}");
    await expect(canvas.getByRole("group", { name: "2 of 3" })).toBeVisible();
  },
};

export const GreenMediumLoopNoIndicatorsEnd: Story = {
  args: {
    label: "Prepare for your hike",
    slides: [
      {
        id: "map",
        title: "Download the trail map",
        description: "Save a copy for offline use.",
      },
      {
        id: "supplies",
        title: "Pack water and food",
        description: "There are no services along the route.",
      },
      {
        id: "trailhead",
        title: "Find the trailhead",
        description: "Follow the blue markers from the car park.",
      },
    ],
    tone: "green",
    size: "medium",
    loop: true,
    showIndicators: false,
    defaultIndex: 2,
  },
  render: (args) => <Carousel {...args} />,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("group", { name: "3 of 3" })).toBeVisible();
    const next = canvas.getByRole("button", { name: "Next slide" });
    const previous = canvas.getByRole("button", { name: "Previous slide" });
    await userEvent.click(next);
    await expect(canvas.getByRole("group", { name: "1 of 3" })).toBeVisible();
    previous.focus();
    await userEvent.keyboard("{ArrowLeft}");
    await expect(canvas.getByRole("group", { name: "3 of 3" })).toBeVisible();
  },
};

export const GreenMediumStopAtEndsIndicatorsStart: Story = {
  args: {
    label: "Prepare for your hike",
    slides: [
      {
        id: "map",
        title: "Download the trail map",
        description: "Save a copy for offline use.",
      },
      {
        id: "supplies",
        title: "Pack water and food",
        description: "There are no services along the route.",
      },
      {
        id: "trailhead",
        title: "Find the trailhead",
        description: "Follow the blue markers from the car park.",
      },
    ],
    tone: "green",
    size: "medium",
    loop: false,
    showIndicators: true,
    defaultIndex: 0,
  },
  render: (args) => <Carousel {...args} />,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("group", { name: "1 of 3" })).toBeVisible();
    const next = canvas.getByRole("button", { name: "Next slide" });
    const previous = canvas.getByRole("button", { name: "Previous slide" });
    await userEvent.click(next);
    await expect(canvas.getByRole("group", { name: "2 of 3" })).toBeVisible();
    previous.focus();
    await userEvent.keyboard("{ArrowLeft}");
    await expect(canvas.getByRole("group", { name: "1 of 3" })).toBeVisible();
  },
};

export const GreenMediumStopAtEndsIndicatorsMiddle: Story = {
  args: {
    label: "Prepare for your hike",
    slides: [
      {
        id: "map",
        title: "Download the trail map",
        description: "Save a copy for offline use.",
      },
      {
        id: "supplies",
        title: "Pack water and food",
        description: "There are no services along the route.",
      },
      {
        id: "trailhead",
        title: "Find the trailhead",
        description: "Follow the blue markers from the car park.",
      },
    ],
    tone: "green",
    size: "medium",
    loop: false,
    showIndicators: true,
    defaultIndex: 1,
  },
  render: (args) => <Carousel {...args} />,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("group", { name: "2 of 3" })).toBeVisible();
    const next = canvas.getByRole("button", { name: "Next slide" });
    const previous = canvas.getByRole("button", { name: "Previous slide" });
    await userEvent.click(next);
    await expect(canvas.getByRole("group", { name: "3 of 3" })).toBeVisible();
    previous.focus();
    await userEvent.keyboard("{ArrowLeft}");
    await expect(canvas.getByRole("group", { name: "2 of 3" })).toBeVisible();
  },
};

export const GreenMediumStopAtEndsIndicatorsEnd: Story = {
  args: {
    label: "Prepare for your hike",
    slides: [
      {
        id: "map",
        title: "Download the trail map",
        description: "Save a copy for offline use.",
      },
      {
        id: "supplies",
        title: "Pack water and food",
        description: "There are no services along the route.",
      },
      {
        id: "trailhead",
        title: "Find the trailhead",
        description: "Follow the blue markers from the car park.",
      },
    ],
    tone: "green",
    size: "medium",
    loop: false,
    showIndicators: true,
    defaultIndex: 2,
  },
  render: (args) => <Carousel {...args} />,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("group", { name: "3 of 3" })).toBeVisible();
    const next = canvas.getByRole("button", { name: "Next slide" });
    const previous = canvas.getByRole("button", { name: "Previous slide" });
    await expect(next).toBeDisabled();
    await userEvent.click(previous);
    await expect(canvas.getByRole("group", { name: "2 of 3" })).toBeVisible();
    await userEvent.click(next);
    await expect(canvas.getByRole("group", { name: "3 of 3" })).toBeVisible();
  },
};

export const GreenMediumStopAtEndsNoIndicatorsStart: Story = {
  args: {
    label: "Prepare for your hike",
    slides: [
      {
        id: "map",
        title: "Download the trail map",
        description: "Save a copy for offline use.",
      },
      {
        id: "supplies",
        title: "Pack water and food",
        description: "There are no services along the route.",
      },
      {
        id: "trailhead",
        title: "Find the trailhead",
        description: "Follow the blue markers from the car park.",
      },
    ],
    tone: "green",
    size: "medium",
    loop: false,
    showIndicators: false,
    defaultIndex: 0,
  },
  render: (args) => <Carousel {...args} />,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("group", { name: "1 of 3" })).toBeVisible();
    const next = canvas.getByRole("button", { name: "Next slide" });
    const previous = canvas.getByRole("button", { name: "Previous slide" });
    await userEvent.click(next);
    await expect(canvas.getByRole("group", { name: "2 of 3" })).toBeVisible();
    previous.focus();
    await userEvent.keyboard("{ArrowLeft}");
    await expect(canvas.getByRole("group", { name: "1 of 3" })).toBeVisible();
  },
};

export const GreenMediumStopAtEndsNoIndicatorsMiddle: Story = {
  args: {
    label: "Prepare for your hike",
    slides: [
      {
        id: "map",
        title: "Download the trail map",
        description: "Save a copy for offline use.",
      },
      {
        id: "supplies",
        title: "Pack water and food",
        description: "There are no services along the route.",
      },
      {
        id: "trailhead",
        title: "Find the trailhead",
        description: "Follow the blue markers from the car park.",
      },
    ],
    tone: "green",
    size: "medium",
    loop: false,
    showIndicators: false,
    defaultIndex: 1,
  },
  render: (args) => <Carousel {...args} />,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("group", { name: "2 of 3" })).toBeVisible();
    const next = canvas.getByRole("button", { name: "Next slide" });
    const previous = canvas.getByRole("button", { name: "Previous slide" });
    await userEvent.click(next);
    await expect(canvas.getByRole("group", { name: "3 of 3" })).toBeVisible();
    previous.focus();
    await userEvent.keyboard("{ArrowLeft}");
    await expect(canvas.getByRole("group", { name: "2 of 3" })).toBeVisible();
  },
};

export const GreenMediumStopAtEndsNoIndicatorsEnd: Story = {
  args: {
    label: "Prepare for your hike",
    slides: [
      {
        id: "map",
        title: "Download the trail map",
        description: "Save a copy for offline use.",
      },
      {
        id: "supplies",
        title: "Pack water and food",
        description: "There are no services along the route.",
      },
      {
        id: "trailhead",
        title: "Find the trailhead",
        description: "Follow the blue markers from the car park.",
      },
    ],
    tone: "green",
    size: "medium",
    loop: false,
    showIndicators: false,
    defaultIndex: 2,
  },
  render: (args) => <Carousel {...args} />,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("group", { name: "3 of 3" })).toBeVisible();
    const next = canvas.getByRole("button", { name: "Next slide" });
    const previous = canvas.getByRole("button", { name: "Previous slide" });
    await expect(next).toBeDisabled();
    await userEvent.click(previous);
    await expect(canvas.getByRole("group", { name: "2 of 3" })).toBeVisible();
    await userEvent.click(next);
    await expect(canvas.getByRole("group", { name: "3 of 3" })).toBeVisible();
  },
};

export const GreenLargeLoopIndicatorsStart: Story = {
  args: {
    label: "Prepare for your hike",
    slides: [
      {
        id: "map",
        title: "Download the trail map",
        description: "Save a copy for offline use.",
      },
      {
        id: "supplies",
        title: "Pack water and food",
        description: "There are no services along the route.",
      },
      {
        id: "trailhead",
        title: "Find the trailhead",
        description: "Follow the blue markers from the car park.",
      },
    ],
    tone: "green",
    size: "large",
    loop: true,
    showIndicators: true,
    defaultIndex: 0,
  },
  render: (args) => <Carousel {...args} />,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("group", { name: "1 of 3" })).toBeVisible();
    const next = canvas.getByRole("button", { name: "Next slide" });
    const previous = canvas.getByRole("button", { name: "Previous slide" });
    await userEvent.click(next);
    await expect(canvas.getByRole("group", { name: "2 of 3" })).toBeVisible();
    previous.focus();
    await userEvent.keyboard("{ArrowLeft}");
    await expect(canvas.getByRole("group", { name: "1 of 3" })).toBeVisible();
  },
};

export const GreenLargeLoopIndicatorsMiddle: Story = {
  args: {
    label: "Prepare for your hike",
    slides: [
      {
        id: "map",
        title: "Download the trail map",
        description: "Save a copy for offline use.",
      },
      {
        id: "supplies",
        title: "Pack water and food",
        description: "There are no services along the route.",
      },
      {
        id: "trailhead",
        title: "Find the trailhead",
        description: "Follow the blue markers from the car park.",
      },
    ],
    tone: "green",
    size: "large",
    loop: true,
    showIndicators: true,
    defaultIndex: 1,
  },
  render: (args) => <Carousel {...args} />,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("group", { name: "2 of 3" })).toBeVisible();
    const next = canvas.getByRole("button", { name: "Next slide" });
    const previous = canvas.getByRole("button", { name: "Previous slide" });
    await userEvent.click(next);
    await expect(canvas.getByRole("group", { name: "3 of 3" })).toBeVisible();
    previous.focus();
    await userEvent.keyboard("{ArrowLeft}");
    await expect(canvas.getByRole("group", { name: "2 of 3" })).toBeVisible();
  },
};

export const GreenLargeLoopIndicatorsEnd: Story = {
  args: {
    label: "Prepare for your hike",
    slides: [
      {
        id: "map",
        title: "Download the trail map",
        description: "Save a copy for offline use.",
      },
      {
        id: "supplies",
        title: "Pack water and food",
        description: "There are no services along the route.",
      },
      {
        id: "trailhead",
        title: "Find the trailhead",
        description: "Follow the blue markers from the car park.",
      },
    ],
    tone: "green",
    size: "large",
    loop: true,
    showIndicators: true,
    defaultIndex: 2,
  },
  render: (args) => <Carousel {...args} />,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("group", { name: "3 of 3" })).toBeVisible();
    const next = canvas.getByRole("button", { name: "Next slide" });
    const previous = canvas.getByRole("button", { name: "Previous slide" });
    await userEvent.click(next);
    await expect(canvas.getByRole("group", { name: "1 of 3" })).toBeVisible();
    previous.focus();
    await userEvent.keyboard("{ArrowLeft}");
    await expect(canvas.getByRole("group", { name: "3 of 3" })).toBeVisible();
  },
};

export const GreenLargeLoopNoIndicatorsStart: Story = {
  args: {
    label: "Prepare for your hike",
    slides: [
      {
        id: "map",
        title: "Download the trail map",
        description: "Save a copy for offline use.",
      },
      {
        id: "supplies",
        title: "Pack water and food",
        description: "There are no services along the route.",
      },
      {
        id: "trailhead",
        title: "Find the trailhead",
        description: "Follow the blue markers from the car park.",
      },
    ],
    tone: "green",
    size: "large",
    loop: true,
    showIndicators: false,
    defaultIndex: 0,
  },
  render: (args) => <Carousel {...args} />,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("group", { name: "1 of 3" })).toBeVisible();
    const next = canvas.getByRole("button", { name: "Next slide" });
    const previous = canvas.getByRole("button", { name: "Previous slide" });
    await userEvent.click(next);
    await expect(canvas.getByRole("group", { name: "2 of 3" })).toBeVisible();
    previous.focus();
    await userEvent.keyboard("{ArrowLeft}");
    await expect(canvas.getByRole("group", { name: "1 of 3" })).toBeVisible();
  },
};

export const GreenLargeLoopNoIndicatorsMiddle: Story = {
  args: {
    label: "Prepare for your hike",
    slides: [
      {
        id: "map",
        title: "Download the trail map",
        description: "Save a copy for offline use.",
      },
      {
        id: "supplies",
        title: "Pack water and food",
        description: "There are no services along the route.",
      },
      {
        id: "trailhead",
        title: "Find the trailhead",
        description: "Follow the blue markers from the car park.",
      },
    ],
    tone: "green",
    size: "large",
    loop: true,
    showIndicators: false,
    defaultIndex: 1,
  },
  render: (args) => <Carousel {...args} />,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("group", { name: "2 of 3" })).toBeVisible();
    const next = canvas.getByRole("button", { name: "Next slide" });
    const previous = canvas.getByRole("button", { name: "Previous slide" });
    await userEvent.click(next);
    await expect(canvas.getByRole("group", { name: "3 of 3" })).toBeVisible();
    previous.focus();
    await userEvent.keyboard("{ArrowLeft}");
    await expect(canvas.getByRole("group", { name: "2 of 3" })).toBeVisible();
  },
};

export const GreenLargeLoopNoIndicatorsEnd: Story = {
  args: {
    label: "Prepare for your hike",
    slides: [
      {
        id: "map",
        title: "Download the trail map",
        description: "Save a copy for offline use.",
      },
      {
        id: "supplies",
        title: "Pack water and food",
        description: "There are no services along the route.",
      },
      {
        id: "trailhead",
        title: "Find the trailhead",
        description: "Follow the blue markers from the car park.",
      },
    ],
    tone: "green",
    size: "large",
    loop: true,
    showIndicators: false,
    defaultIndex: 2,
  },
  render: (args) => <Carousel {...args} />,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("group", { name: "3 of 3" })).toBeVisible();
    const next = canvas.getByRole("button", { name: "Next slide" });
    const previous = canvas.getByRole("button", { name: "Previous slide" });
    await userEvent.click(next);
    await expect(canvas.getByRole("group", { name: "1 of 3" })).toBeVisible();
    previous.focus();
    await userEvent.keyboard("{ArrowLeft}");
    await expect(canvas.getByRole("group", { name: "3 of 3" })).toBeVisible();
  },
};

export const GreenLargeStopAtEndsIndicatorsStart: Story = {
  args: {
    label: "Prepare for your hike",
    slides: [
      {
        id: "map",
        title: "Download the trail map",
        description: "Save a copy for offline use.",
      },
      {
        id: "supplies",
        title: "Pack water and food",
        description: "There are no services along the route.",
      },
      {
        id: "trailhead",
        title: "Find the trailhead",
        description: "Follow the blue markers from the car park.",
      },
    ],
    tone: "green",
    size: "large",
    loop: false,
    showIndicators: true,
    defaultIndex: 0,
  },
  render: (args) => <Carousel {...args} />,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("group", { name: "1 of 3" })).toBeVisible();
    const next = canvas.getByRole("button", { name: "Next slide" });
    const previous = canvas.getByRole("button", { name: "Previous slide" });
    await userEvent.click(next);
    await expect(canvas.getByRole("group", { name: "2 of 3" })).toBeVisible();
    previous.focus();
    await userEvent.keyboard("{ArrowLeft}");
    await expect(canvas.getByRole("group", { name: "1 of 3" })).toBeVisible();
  },
};

export const GreenLargeStopAtEndsIndicatorsMiddle: Story = {
  args: {
    label: "Prepare for your hike",
    slides: [
      {
        id: "map",
        title: "Download the trail map",
        description: "Save a copy for offline use.",
      },
      {
        id: "supplies",
        title: "Pack water and food",
        description: "There are no services along the route.",
      },
      {
        id: "trailhead",
        title: "Find the trailhead",
        description: "Follow the blue markers from the car park.",
      },
    ],
    tone: "green",
    size: "large",
    loop: false,
    showIndicators: true,
    defaultIndex: 1,
  },
  render: (args) => <Carousel {...args} />,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("group", { name: "2 of 3" })).toBeVisible();
    const next = canvas.getByRole("button", { name: "Next slide" });
    const previous = canvas.getByRole("button", { name: "Previous slide" });
    await userEvent.click(next);
    await expect(canvas.getByRole("group", { name: "3 of 3" })).toBeVisible();
    previous.focus();
    await userEvent.keyboard("{ArrowLeft}");
    await expect(canvas.getByRole("group", { name: "2 of 3" })).toBeVisible();
  },
};

export const GreenLargeStopAtEndsIndicatorsEnd: Story = {
  args: {
    label: "Prepare for your hike",
    slides: [
      {
        id: "map",
        title: "Download the trail map",
        description: "Save a copy for offline use.",
      },
      {
        id: "supplies",
        title: "Pack water and food",
        description: "There are no services along the route.",
      },
      {
        id: "trailhead",
        title: "Find the trailhead",
        description: "Follow the blue markers from the car park.",
      },
    ],
    tone: "green",
    size: "large",
    loop: false,
    showIndicators: true,
    defaultIndex: 2,
  },
  render: (args) => <Carousel {...args} />,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("group", { name: "3 of 3" })).toBeVisible();
    const next = canvas.getByRole("button", { name: "Next slide" });
    const previous = canvas.getByRole("button", { name: "Previous slide" });
    await expect(next).toBeDisabled();
    await userEvent.click(previous);
    await expect(canvas.getByRole("group", { name: "2 of 3" })).toBeVisible();
    await userEvent.click(next);
    await expect(canvas.getByRole("group", { name: "3 of 3" })).toBeVisible();
  },
};

export const GreenLargeStopAtEndsNoIndicatorsStart: Story = {
  args: {
    label: "Prepare for your hike",
    slides: [
      {
        id: "map",
        title: "Download the trail map",
        description: "Save a copy for offline use.",
      },
      {
        id: "supplies",
        title: "Pack water and food",
        description: "There are no services along the route.",
      },
      {
        id: "trailhead",
        title: "Find the trailhead",
        description: "Follow the blue markers from the car park.",
      },
    ],
    tone: "green",
    size: "large",
    loop: false,
    showIndicators: false,
    defaultIndex: 0,
  },
  render: (args) => <Carousel {...args} />,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("group", { name: "1 of 3" })).toBeVisible();
    const next = canvas.getByRole("button", { name: "Next slide" });
    const previous = canvas.getByRole("button", { name: "Previous slide" });
    await userEvent.click(next);
    await expect(canvas.getByRole("group", { name: "2 of 3" })).toBeVisible();
    previous.focus();
    await userEvent.keyboard("{ArrowLeft}");
    await expect(canvas.getByRole("group", { name: "1 of 3" })).toBeVisible();
  },
};

export const GreenLargeStopAtEndsNoIndicatorsMiddle: Story = {
  args: {
    label: "Prepare for your hike",
    slides: [
      {
        id: "map",
        title: "Download the trail map",
        description: "Save a copy for offline use.",
      },
      {
        id: "supplies",
        title: "Pack water and food",
        description: "There are no services along the route.",
      },
      {
        id: "trailhead",
        title: "Find the trailhead",
        description: "Follow the blue markers from the car park.",
      },
    ],
    tone: "green",
    size: "large",
    loop: false,
    showIndicators: false,
    defaultIndex: 1,
  },
  render: (args) => <Carousel {...args} />,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("group", { name: "2 of 3" })).toBeVisible();
    const next = canvas.getByRole("button", { name: "Next slide" });
    const previous = canvas.getByRole("button", { name: "Previous slide" });
    await userEvent.click(next);
    await expect(canvas.getByRole("group", { name: "3 of 3" })).toBeVisible();
    previous.focus();
    await userEvent.keyboard("{ArrowLeft}");
    await expect(canvas.getByRole("group", { name: "2 of 3" })).toBeVisible();
  },
};

export const GreenLargeStopAtEndsNoIndicatorsEnd: Story = {
  args: {
    label: "Prepare for your hike",
    slides: [
      {
        id: "map",
        title: "Download the trail map",
        description: "Save a copy for offline use.",
      },
      {
        id: "supplies",
        title: "Pack water and food",
        description: "There are no services along the route.",
      },
      {
        id: "trailhead",
        title: "Find the trailhead",
        description: "Follow the blue markers from the car park.",
      },
    ],
    tone: "green",
    size: "large",
    loop: false,
    showIndicators: false,
    defaultIndex: 2,
  },
  render: (args) => <Carousel {...args} />,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("group", { name: "3 of 3" })).toBeVisible();
    const next = canvas.getByRole("button", { name: "Next slide" });
    const previous = canvas.getByRole("button", { name: "Previous slide" });
    await expect(next).toBeDisabled();
    await userEvent.click(previous);
    await expect(canvas.getByRole("group", { name: "2 of 3" })).toBeVisible();
    await userEvent.click(next);
    await expect(canvas.getByRole("group", { name: "3 of 3" })).toBeVisible();
  },
};

export const PurpleSmallLoopIndicatorsStart: Story = {
  args: {
    label: "Prepare for your hike",
    slides: [
      {
        id: "map",
        title: "Download the trail map",
        description: "Save a copy for offline use.",
      },
      {
        id: "supplies",
        title: "Pack water and food",
        description: "There are no services along the route.",
      },
      {
        id: "trailhead",
        title: "Find the trailhead",
        description: "Follow the blue markers from the car park.",
      },
    ],
    tone: "purple",
    size: "small",
    loop: true,
    showIndicators: true,
    defaultIndex: 0,
  },
  render: (args) => <Carousel {...args} />,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("group", { name: "1 of 3" })).toBeVisible();
    const next = canvas.getByRole("button", { name: "Next slide" });
    const previous = canvas.getByRole("button", { name: "Previous slide" });
    await userEvent.click(next);
    await expect(canvas.getByRole("group", { name: "2 of 3" })).toBeVisible();
    previous.focus();
    await userEvent.keyboard("{ArrowLeft}");
    await expect(canvas.getByRole("group", { name: "1 of 3" })).toBeVisible();
  },
};

export const PurpleSmallLoopIndicatorsMiddle: Story = {
  args: {
    label: "Prepare for your hike",
    slides: [
      {
        id: "map",
        title: "Download the trail map",
        description: "Save a copy for offline use.",
      },
      {
        id: "supplies",
        title: "Pack water and food",
        description: "There are no services along the route.",
      },
      {
        id: "trailhead",
        title: "Find the trailhead",
        description: "Follow the blue markers from the car park.",
      },
    ],
    tone: "purple",
    size: "small",
    loop: true,
    showIndicators: true,
    defaultIndex: 1,
  },
  render: (args) => <Carousel {...args} />,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("group", { name: "2 of 3" })).toBeVisible();
    const next = canvas.getByRole("button", { name: "Next slide" });
    const previous = canvas.getByRole("button", { name: "Previous slide" });
    await userEvent.click(next);
    await expect(canvas.getByRole("group", { name: "3 of 3" })).toBeVisible();
    previous.focus();
    await userEvent.keyboard("{ArrowLeft}");
    await expect(canvas.getByRole("group", { name: "2 of 3" })).toBeVisible();
  },
};

export const PurpleSmallLoopIndicatorsEnd: Story = {
  args: {
    label: "Prepare for your hike",
    slides: [
      {
        id: "map",
        title: "Download the trail map",
        description: "Save a copy for offline use.",
      },
      {
        id: "supplies",
        title: "Pack water and food",
        description: "There are no services along the route.",
      },
      {
        id: "trailhead",
        title: "Find the trailhead",
        description: "Follow the blue markers from the car park.",
      },
    ],
    tone: "purple",
    size: "small",
    loop: true,
    showIndicators: true,
    defaultIndex: 2,
  },
  render: (args) => <Carousel {...args} />,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("group", { name: "3 of 3" })).toBeVisible();
    const next = canvas.getByRole("button", { name: "Next slide" });
    const previous = canvas.getByRole("button", { name: "Previous slide" });
    await userEvent.click(next);
    await expect(canvas.getByRole("group", { name: "1 of 3" })).toBeVisible();
    previous.focus();
    await userEvent.keyboard("{ArrowLeft}");
    await expect(canvas.getByRole("group", { name: "3 of 3" })).toBeVisible();
  },
};

export const PurpleSmallLoopNoIndicatorsStart: Story = {
  args: {
    label: "Prepare for your hike",
    slides: [
      {
        id: "map",
        title: "Download the trail map",
        description: "Save a copy for offline use.",
      },
      {
        id: "supplies",
        title: "Pack water and food",
        description: "There are no services along the route.",
      },
      {
        id: "trailhead",
        title: "Find the trailhead",
        description: "Follow the blue markers from the car park.",
      },
    ],
    tone: "purple",
    size: "small",
    loop: true,
    showIndicators: false,
    defaultIndex: 0,
  },
  render: (args) => <Carousel {...args} />,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("group", { name: "1 of 3" })).toBeVisible();
    const next = canvas.getByRole("button", { name: "Next slide" });
    const previous = canvas.getByRole("button", { name: "Previous slide" });
    await userEvent.click(next);
    await expect(canvas.getByRole("group", { name: "2 of 3" })).toBeVisible();
    previous.focus();
    await userEvent.keyboard("{ArrowLeft}");
    await expect(canvas.getByRole("group", { name: "1 of 3" })).toBeVisible();
  },
};

export const PurpleSmallLoopNoIndicatorsMiddle: Story = {
  args: {
    label: "Prepare for your hike",
    slides: [
      {
        id: "map",
        title: "Download the trail map",
        description: "Save a copy for offline use.",
      },
      {
        id: "supplies",
        title: "Pack water and food",
        description: "There are no services along the route.",
      },
      {
        id: "trailhead",
        title: "Find the trailhead",
        description: "Follow the blue markers from the car park.",
      },
    ],
    tone: "purple",
    size: "small",
    loop: true,
    showIndicators: false,
    defaultIndex: 1,
  },
  render: (args) => <Carousel {...args} />,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("group", { name: "2 of 3" })).toBeVisible();
    const next = canvas.getByRole("button", { name: "Next slide" });
    const previous = canvas.getByRole("button", { name: "Previous slide" });
    await userEvent.click(next);
    await expect(canvas.getByRole("group", { name: "3 of 3" })).toBeVisible();
    previous.focus();
    await userEvent.keyboard("{ArrowLeft}");
    await expect(canvas.getByRole("group", { name: "2 of 3" })).toBeVisible();
  },
};

export const PurpleSmallLoopNoIndicatorsEnd: Story = {
  args: {
    label: "Prepare for your hike",
    slides: [
      {
        id: "map",
        title: "Download the trail map",
        description: "Save a copy for offline use.",
      },
      {
        id: "supplies",
        title: "Pack water and food",
        description: "There are no services along the route.",
      },
      {
        id: "trailhead",
        title: "Find the trailhead",
        description: "Follow the blue markers from the car park.",
      },
    ],
    tone: "purple",
    size: "small",
    loop: true,
    showIndicators: false,
    defaultIndex: 2,
  },
  render: (args) => <Carousel {...args} />,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("group", { name: "3 of 3" })).toBeVisible();
    const next = canvas.getByRole("button", { name: "Next slide" });
    const previous = canvas.getByRole("button", { name: "Previous slide" });
    await userEvent.click(next);
    await expect(canvas.getByRole("group", { name: "1 of 3" })).toBeVisible();
    previous.focus();
    await userEvent.keyboard("{ArrowLeft}");
    await expect(canvas.getByRole("group", { name: "3 of 3" })).toBeVisible();
  },
};

export const PurpleSmallStopAtEndsIndicatorsStart: Story = {
  args: {
    label: "Prepare for your hike",
    slides: [
      {
        id: "map",
        title: "Download the trail map",
        description: "Save a copy for offline use.",
      },
      {
        id: "supplies",
        title: "Pack water and food",
        description: "There are no services along the route.",
      },
      {
        id: "trailhead",
        title: "Find the trailhead",
        description: "Follow the blue markers from the car park.",
      },
    ],
    tone: "purple",
    size: "small",
    loop: false,
    showIndicators: true,
    defaultIndex: 0,
  },
  render: (args) => <Carousel {...args} />,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("group", { name: "1 of 3" })).toBeVisible();
    const next = canvas.getByRole("button", { name: "Next slide" });
    const previous = canvas.getByRole("button", { name: "Previous slide" });
    await userEvent.click(next);
    await expect(canvas.getByRole("group", { name: "2 of 3" })).toBeVisible();
    previous.focus();
    await userEvent.keyboard("{ArrowLeft}");
    await expect(canvas.getByRole("group", { name: "1 of 3" })).toBeVisible();
  },
};

export const PurpleSmallStopAtEndsIndicatorsMiddle: Story = {
  args: {
    label: "Prepare for your hike",
    slides: [
      {
        id: "map",
        title: "Download the trail map",
        description: "Save a copy for offline use.",
      },
      {
        id: "supplies",
        title: "Pack water and food",
        description: "There are no services along the route.",
      },
      {
        id: "trailhead",
        title: "Find the trailhead",
        description: "Follow the blue markers from the car park.",
      },
    ],
    tone: "purple",
    size: "small",
    loop: false,
    showIndicators: true,
    defaultIndex: 1,
  },
  render: (args) => <Carousel {...args} />,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("group", { name: "2 of 3" })).toBeVisible();
    const next = canvas.getByRole("button", { name: "Next slide" });
    const previous = canvas.getByRole("button", { name: "Previous slide" });
    await userEvent.click(next);
    await expect(canvas.getByRole("group", { name: "3 of 3" })).toBeVisible();
    previous.focus();
    await userEvent.keyboard("{ArrowLeft}");
    await expect(canvas.getByRole("group", { name: "2 of 3" })).toBeVisible();
  },
};

export const PurpleSmallStopAtEndsIndicatorsEnd: Story = {
  args: {
    label: "Prepare for your hike",
    slides: [
      {
        id: "map",
        title: "Download the trail map",
        description: "Save a copy for offline use.",
      },
      {
        id: "supplies",
        title: "Pack water and food",
        description: "There are no services along the route.",
      },
      {
        id: "trailhead",
        title: "Find the trailhead",
        description: "Follow the blue markers from the car park.",
      },
    ],
    tone: "purple",
    size: "small",
    loop: false,
    showIndicators: true,
    defaultIndex: 2,
  },
  render: (args) => <Carousel {...args} />,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("group", { name: "3 of 3" })).toBeVisible();
    const next = canvas.getByRole("button", { name: "Next slide" });
    const previous = canvas.getByRole("button", { name: "Previous slide" });
    await expect(next).toBeDisabled();
    await userEvent.click(previous);
    await expect(canvas.getByRole("group", { name: "2 of 3" })).toBeVisible();
    await userEvent.click(next);
    await expect(canvas.getByRole("group", { name: "3 of 3" })).toBeVisible();
  },
};

export const PurpleSmallStopAtEndsNoIndicatorsStart: Story = {
  args: {
    label: "Prepare for your hike",
    slides: [
      {
        id: "map",
        title: "Download the trail map",
        description: "Save a copy for offline use.",
      },
      {
        id: "supplies",
        title: "Pack water and food",
        description: "There are no services along the route.",
      },
      {
        id: "trailhead",
        title: "Find the trailhead",
        description: "Follow the blue markers from the car park.",
      },
    ],
    tone: "purple",
    size: "small",
    loop: false,
    showIndicators: false,
    defaultIndex: 0,
  },
  render: (args) => <Carousel {...args} />,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("group", { name: "1 of 3" })).toBeVisible();
    const next = canvas.getByRole("button", { name: "Next slide" });
    const previous = canvas.getByRole("button", { name: "Previous slide" });
    await userEvent.click(next);
    await expect(canvas.getByRole("group", { name: "2 of 3" })).toBeVisible();
    previous.focus();
    await userEvent.keyboard("{ArrowLeft}");
    await expect(canvas.getByRole("group", { name: "1 of 3" })).toBeVisible();
  },
};

export const PurpleSmallStopAtEndsNoIndicatorsMiddle: Story = {
  args: {
    label: "Prepare for your hike",
    slides: [
      {
        id: "map",
        title: "Download the trail map",
        description: "Save a copy for offline use.",
      },
      {
        id: "supplies",
        title: "Pack water and food",
        description: "There are no services along the route.",
      },
      {
        id: "trailhead",
        title: "Find the trailhead",
        description: "Follow the blue markers from the car park.",
      },
    ],
    tone: "purple",
    size: "small",
    loop: false,
    showIndicators: false,
    defaultIndex: 1,
  },
  render: (args) => <Carousel {...args} />,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("group", { name: "2 of 3" })).toBeVisible();
    const next = canvas.getByRole("button", { name: "Next slide" });
    const previous = canvas.getByRole("button", { name: "Previous slide" });
    await userEvent.click(next);
    await expect(canvas.getByRole("group", { name: "3 of 3" })).toBeVisible();
    previous.focus();
    await userEvent.keyboard("{ArrowLeft}");
    await expect(canvas.getByRole("group", { name: "2 of 3" })).toBeVisible();
  },
};

export const PurpleSmallStopAtEndsNoIndicatorsEnd: Story = {
  args: {
    label: "Prepare for your hike",
    slides: [
      {
        id: "map",
        title: "Download the trail map",
        description: "Save a copy for offline use.",
      },
      {
        id: "supplies",
        title: "Pack water and food",
        description: "There are no services along the route.",
      },
      {
        id: "trailhead",
        title: "Find the trailhead",
        description: "Follow the blue markers from the car park.",
      },
    ],
    tone: "purple",
    size: "small",
    loop: false,
    showIndicators: false,
    defaultIndex: 2,
  },
  render: (args) => <Carousel {...args} />,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("group", { name: "3 of 3" })).toBeVisible();
    const next = canvas.getByRole("button", { name: "Next slide" });
    const previous = canvas.getByRole("button", { name: "Previous slide" });
    await expect(next).toBeDisabled();
    await userEvent.click(previous);
    await expect(canvas.getByRole("group", { name: "2 of 3" })).toBeVisible();
    await userEvent.click(next);
    await expect(canvas.getByRole("group", { name: "3 of 3" })).toBeVisible();
  },
};

export const PurpleMediumLoopIndicatorsStart: Story = {
  args: {
    label: "Prepare for your hike",
    slides: [
      {
        id: "map",
        title: "Download the trail map",
        description: "Save a copy for offline use.",
      },
      {
        id: "supplies",
        title: "Pack water and food",
        description: "There are no services along the route.",
      },
      {
        id: "trailhead",
        title: "Find the trailhead",
        description: "Follow the blue markers from the car park.",
      },
    ],
    tone: "purple",
    size: "medium",
    loop: true,
    showIndicators: true,
    defaultIndex: 0,
  },
  render: (args) => <Carousel {...args} />,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("group", { name: "1 of 3" })).toBeVisible();
    const next = canvas.getByRole("button", { name: "Next slide" });
    const previous = canvas.getByRole("button", { name: "Previous slide" });
    await userEvent.click(next);
    await expect(canvas.getByRole("group", { name: "2 of 3" })).toBeVisible();
    previous.focus();
    await userEvent.keyboard("{ArrowLeft}");
    await expect(canvas.getByRole("group", { name: "1 of 3" })).toBeVisible();
  },
};

export const PurpleMediumLoopIndicatorsMiddle: Story = {
  args: {
    label: "Prepare for your hike",
    slides: [
      {
        id: "map",
        title: "Download the trail map",
        description: "Save a copy for offline use.",
      },
      {
        id: "supplies",
        title: "Pack water and food",
        description: "There are no services along the route.",
      },
      {
        id: "trailhead",
        title: "Find the trailhead",
        description: "Follow the blue markers from the car park.",
      },
    ],
    tone: "purple",
    size: "medium",
    loop: true,
    showIndicators: true,
    defaultIndex: 1,
  },
  render: (args) => <Carousel {...args} />,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("group", { name: "2 of 3" })).toBeVisible();
    const next = canvas.getByRole("button", { name: "Next slide" });
    const previous = canvas.getByRole("button", { name: "Previous slide" });
    await userEvent.click(next);
    await expect(canvas.getByRole("group", { name: "3 of 3" })).toBeVisible();
    previous.focus();
    await userEvent.keyboard("{ArrowLeft}");
    await expect(canvas.getByRole("group", { name: "2 of 3" })).toBeVisible();
  },
};

export const PurpleMediumLoopIndicatorsEnd: Story = {
  args: {
    label: "Prepare for your hike",
    slides: [
      {
        id: "map",
        title: "Download the trail map",
        description: "Save a copy for offline use.",
      },
      {
        id: "supplies",
        title: "Pack water and food",
        description: "There are no services along the route.",
      },
      {
        id: "trailhead",
        title: "Find the trailhead",
        description: "Follow the blue markers from the car park.",
      },
    ],
    tone: "purple",
    size: "medium",
    loop: true,
    showIndicators: true,
    defaultIndex: 2,
  },
  render: (args) => <Carousel {...args} />,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("group", { name: "3 of 3" })).toBeVisible();
    const next = canvas.getByRole("button", { name: "Next slide" });
    const previous = canvas.getByRole("button", { name: "Previous slide" });
    await userEvent.click(next);
    await expect(canvas.getByRole("group", { name: "1 of 3" })).toBeVisible();
    previous.focus();
    await userEvent.keyboard("{ArrowLeft}");
    await expect(canvas.getByRole("group", { name: "3 of 3" })).toBeVisible();
  },
};

export const PurpleMediumLoopNoIndicatorsStart: Story = {
  args: {
    label: "Prepare for your hike",
    slides: [
      {
        id: "map",
        title: "Download the trail map",
        description: "Save a copy for offline use.",
      },
      {
        id: "supplies",
        title: "Pack water and food",
        description: "There are no services along the route.",
      },
      {
        id: "trailhead",
        title: "Find the trailhead",
        description: "Follow the blue markers from the car park.",
      },
    ],
    tone: "purple",
    size: "medium",
    loop: true,
    showIndicators: false,
    defaultIndex: 0,
  },
  render: (args) => <Carousel {...args} />,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("group", { name: "1 of 3" })).toBeVisible();
    const next = canvas.getByRole("button", { name: "Next slide" });
    const previous = canvas.getByRole("button", { name: "Previous slide" });
    await userEvent.click(next);
    await expect(canvas.getByRole("group", { name: "2 of 3" })).toBeVisible();
    previous.focus();
    await userEvent.keyboard("{ArrowLeft}");
    await expect(canvas.getByRole("group", { name: "1 of 3" })).toBeVisible();
  },
};

export const PurpleMediumLoopNoIndicatorsMiddle: Story = {
  args: {
    label: "Prepare for your hike",
    slides: [
      {
        id: "map",
        title: "Download the trail map",
        description: "Save a copy for offline use.",
      },
      {
        id: "supplies",
        title: "Pack water and food",
        description: "There are no services along the route.",
      },
      {
        id: "trailhead",
        title: "Find the trailhead",
        description: "Follow the blue markers from the car park.",
      },
    ],
    tone: "purple",
    size: "medium",
    loop: true,
    showIndicators: false,
    defaultIndex: 1,
  },
  render: (args) => <Carousel {...args} />,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("group", { name: "2 of 3" })).toBeVisible();
    const next = canvas.getByRole("button", { name: "Next slide" });
    const previous = canvas.getByRole("button", { name: "Previous slide" });
    await userEvent.click(next);
    await expect(canvas.getByRole("group", { name: "3 of 3" })).toBeVisible();
    previous.focus();
    await userEvent.keyboard("{ArrowLeft}");
    await expect(canvas.getByRole("group", { name: "2 of 3" })).toBeVisible();
  },
};

export const PurpleMediumLoopNoIndicatorsEnd: Story = {
  args: {
    label: "Prepare for your hike",
    slides: [
      {
        id: "map",
        title: "Download the trail map",
        description: "Save a copy for offline use.",
      },
      {
        id: "supplies",
        title: "Pack water and food",
        description: "There are no services along the route.",
      },
      {
        id: "trailhead",
        title: "Find the trailhead",
        description: "Follow the blue markers from the car park.",
      },
    ],
    tone: "purple",
    size: "medium",
    loop: true,
    showIndicators: false,
    defaultIndex: 2,
  },
  render: (args) => <Carousel {...args} />,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("group", { name: "3 of 3" })).toBeVisible();
    const next = canvas.getByRole("button", { name: "Next slide" });
    const previous = canvas.getByRole("button", { name: "Previous slide" });
    await userEvent.click(next);
    await expect(canvas.getByRole("group", { name: "1 of 3" })).toBeVisible();
    previous.focus();
    await userEvent.keyboard("{ArrowLeft}");
    await expect(canvas.getByRole("group", { name: "3 of 3" })).toBeVisible();
  },
};

export const PurpleMediumStopAtEndsIndicatorsStart: Story = {
  args: {
    label: "Prepare for your hike",
    slides: [
      {
        id: "map",
        title: "Download the trail map",
        description: "Save a copy for offline use.",
      },
      {
        id: "supplies",
        title: "Pack water and food",
        description: "There are no services along the route.",
      },
      {
        id: "trailhead",
        title: "Find the trailhead",
        description: "Follow the blue markers from the car park.",
      },
    ],
    tone: "purple",
    size: "medium",
    loop: false,
    showIndicators: true,
    defaultIndex: 0,
  },
  render: (args) => <Carousel {...args} />,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("group", { name: "1 of 3" })).toBeVisible();
    const next = canvas.getByRole("button", { name: "Next slide" });
    const previous = canvas.getByRole("button", { name: "Previous slide" });
    await userEvent.click(next);
    await expect(canvas.getByRole("group", { name: "2 of 3" })).toBeVisible();
    previous.focus();
    await userEvent.keyboard("{ArrowLeft}");
    await expect(canvas.getByRole("group", { name: "1 of 3" })).toBeVisible();
  },
};

export const PurpleMediumStopAtEndsIndicatorsMiddle: Story = {
  args: {
    label: "Prepare for your hike",
    slides: [
      {
        id: "map",
        title: "Download the trail map",
        description: "Save a copy for offline use.",
      },
      {
        id: "supplies",
        title: "Pack water and food",
        description: "There are no services along the route.",
      },
      {
        id: "trailhead",
        title: "Find the trailhead",
        description: "Follow the blue markers from the car park.",
      },
    ],
    tone: "purple",
    size: "medium",
    loop: false,
    showIndicators: true,
    defaultIndex: 1,
  },
  render: (args) => <Carousel {...args} />,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("group", { name: "2 of 3" })).toBeVisible();
    const next = canvas.getByRole("button", { name: "Next slide" });
    const previous = canvas.getByRole("button", { name: "Previous slide" });
    await userEvent.click(next);
    await expect(canvas.getByRole("group", { name: "3 of 3" })).toBeVisible();
    previous.focus();
    await userEvent.keyboard("{ArrowLeft}");
    await expect(canvas.getByRole("group", { name: "2 of 3" })).toBeVisible();
  },
};

export const PurpleMediumStopAtEndsIndicatorsEnd: Story = {
  args: {
    label: "Prepare for your hike",
    slides: [
      {
        id: "map",
        title: "Download the trail map",
        description: "Save a copy for offline use.",
      },
      {
        id: "supplies",
        title: "Pack water and food",
        description: "There are no services along the route.",
      },
      {
        id: "trailhead",
        title: "Find the trailhead",
        description: "Follow the blue markers from the car park.",
      },
    ],
    tone: "purple",
    size: "medium",
    loop: false,
    showIndicators: true,
    defaultIndex: 2,
  },
  render: (args) => <Carousel {...args} />,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("group", { name: "3 of 3" })).toBeVisible();
    const next = canvas.getByRole("button", { name: "Next slide" });
    const previous = canvas.getByRole("button", { name: "Previous slide" });
    await expect(next).toBeDisabled();
    await userEvent.click(previous);
    await expect(canvas.getByRole("group", { name: "2 of 3" })).toBeVisible();
    await userEvent.click(next);
    await expect(canvas.getByRole("group", { name: "3 of 3" })).toBeVisible();
  },
};

export const PurpleMediumStopAtEndsNoIndicatorsStart: Story = {
  args: {
    label: "Prepare for your hike",
    slides: [
      {
        id: "map",
        title: "Download the trail map",
        description: "Save a copy for offline use.",
      },
      {
        id: "supplies",
        title: "Pack water and food",
        description: "There are no services along the route.",
      },
      {
        id: "trailhead",
        title: "Find the trailhead",
        description: "Follow the blue markers from the car park.",
      },
    ],
    tone: "purple",
    size: "medium",
    loop: false,
    showIndicators: false,
    defaultIndex: 0,
  },
  render: (args) => <Carousel {...args} />,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("group", { name: "1 of 3" })).toBeVisible();
    const next = canvas.getByRole("button", { name: "Next slide" });
    const previous = canvas.getByRole("button", { name: "Previous slide" });
    await userEvent.click(next);
    await expect(canvas.getByRole("group", { name: "2 of 3" })).toBeVisible();
    previous.focus();
    await userEvent.keyboard("{ArrowLeft}");
    await expect(canvas.getByRole("group", { name: "1 of 3" })).toBeVisible();
  },
};

export const PurpleMediumStopAtEndsNoIndicatorsMiddle: Story = {
  args: {
    label: "Prepare for your hike",
    slides: [
      {
        id: "map",
        title: "Download the trail map",
        description: "Save a copy for offline use.",
      },
      {
        id: "supplies",
        title: "Pack water and food",
        description: "There are no services along the route.",
      },
      {
        id: "trailhead",
        title: "Find the trailhead",
        description: "Follow the blue markers from the car park.",
      },
    ],
    tone: "purple",
    size: "medium",
    loop: false,
    showIndicators: false,
    defaultIndex: 1,
  },
  render: (args) => <Carousel {...args} />,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("group", { name: "2 of 3" })).toBeVisible();
    const next = canvas.getByRole("button", { name: "Next slide" });
    const previous = canvas.getByRole("button", { name: "Previous slide" });
    await userEvent.click(next);
    await expect(canvas.getByRole("group", { name: "3 of 3" })).toBeVisible();
    previous.focus();
    await userEvent.keyboard("{ArrowLeft}");
    await expect(canvas.getByRole("group", { name: "2 of 3" })).toBeVisible();
  },
};

export const PurpleMediumStopAtEndsNoIndicatorsEnd: Story = {
  args: {
    label: "Prepare for your hike",
    slides: [
      {
        id: "map",
        title: "Download the trail map",
        description: "Save a copy for offline use.",
      },
      {
        id: "supplies",
        title: "Pack water and food",
        description: "There are no services along the route.",
      },
      {
        id: "trailhead",
        title: "Find the trailhead",
        description: "Follow the blue markers from the car park.",
      },
    ],
    tone: "purple",
    size: "medium",
    loop: false,
    showIndicators: false,
    defaultIndex: 2,
  },
  render: (args) => <Carousel {...args} />,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("group", { name: "3 of 3" })).toBeVisible();
    const next = canvas.getByRole("button", { name: "Next slide" });
    const previous = canvas.getByRole("button", { name: "Previous slide" });
    await expect(next).toBeDisabled();
    await userEvent.click(previous);
    await expect(canvas.getByRole("group", { name: "2 of 3" })).toBeVisible();
    await userEvent.click(next);
    await expect(canvas.getByRole("group", { name: "3 of 3" })).toBeVisible();
  },
};

export const PurpleLargeLoopIndicatorsStart: Story = {
  args: {
    label: "Prepare for your hike",
    slides: [
      {
        id: "map",
        title: "Download the trail map",
        description: "Save a copy for offline use.",
      },
      {
        id: "supplies",
        title: "Pack water and food",
        description: "There are no services along the route.",
      },
      {
        id: "trailhead",
        title: "Find the trailhead",
        description: "Follow the blue markers from the car park.",
      },
    ],
    tone: "purple",
    size: "large",
    loop: true,
    showIndicators: true,
    defaultIndex: 0,
  },
  render: (args) => <Carousel {...args} />,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("group", { name: "1 of 3" })).toBeVisible();
    const next = canvas.getByRole("button", { name: "Next slide" });
    const previous = canvas.getByRole("button", { name: "Previous slide" });
    await userEvent.click(next);
    await expect(canvas.getByRole("group", { name: "2 of 3" })).toBeVisible();
    previous.focus();
    await userEvent.keyboard("{ArrowLeft}");
    await expect(canvas.getByRole("group", { name: "1 of 3" })).toBeVisible();
  },
};

export const PurpleLargeLoopIndicatorsMiddle: Story = {
  args: {
    label: "Prepare for your hike",
    slides: [
      {
        id: "map",
        title: "Download the trail map",
        description: "Save a copy for offline use.",
      },
      {
        id: "supplies",
        title: "Pack water and food",
        description: "There are no services along the route.",
      },
      {
        id: "trailhead",
        title: "Find the trailhead",
        description: "Follow the blue markers from the car park.",
      },
    ],
    tone: "purple",
    size: "large",
    loop: true,
    showIndicators: true,
    defaultIndex: 1,
  },
  render: (args) => <Carousel {...args} />,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("group", { name: "2 of 3" })).toBeVisible();
    const next = canvas.getByRole("button", { name: "Next slide" });
    const previous = canvas.getByRole("button", { name: "Previous slide" });
    await userEvent.click(next);
    await expect(canvas.getByRole("group", { name: "3 of 3" })).toBeVisible();
    previous.focus();
    await userEvent.keyboard("{ArrowLeft}");
    await expect(canvas.getByRole("group", { name: "2 of 3" })).toBeVisible();
  },
};

export const PurpleLargeLoopIndicatorsEnd: Story = {
  args: {
    label: "Prepare for your hike",
    slides: [
      {
        id: "map",
        title: "Download the trail map",
        description: "Save a copy for offline use.",
      },
      {
        id: "supplies",
        title: "Pack water and food",
        description: "There are no services along the route.",
      },
      {
        id: "trailhead",
        title: "Find the trailhead",
        description: "Follow the blue markers from the car park.",
      },
    ],
    tone: "purple",
    size: "large",
    loop: true,
    showIndicators: true,
    defaultIndex: 2,
  },
  render: (args) => <Carousel {...args} />,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("group", { name: "3 of 3" })).toBeVisible();
    const next = canvas.getByRole("button", { name: "Next slide" });
    const previous = canvas.getByRole("button", { name: "Previous slide" });
    await userEvent.click(next);
    await expect(canvas.getByRole("group", { name: "1 of 3" })).toBeVisible();
    previous.focus();
    await userEvent.keyboard("{ArrowLeft}");
    await expect(canvas.getByRole("group", { name: "3 of 3" })).toBeVisible();
  },
};

export const PurpleLargeLoopNoIndicatorsStart: Story = {
  args: {
    label: "Prepare for your hike",
    slides: [
      {
        id: "map",
        title: "Download the trail map",
        description: "Save a copy for offline use.",
      },
      {
        id: "supplies",
        title: "Pack water and food",
        description: "There are no services along the route.",
      },
      {
        id: "trailhead",
        title: "Find the trailhead",
        description: "Follow the blue markers from the car park.",
      },
    ],
    tone: "purple",
    size: "large",
    loop: true,
    showIndicators: false,
    defaultIndex: 0,
  },
  render: (args) => <Carousel {...args} />,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("group", { name: "1 of 3" })).toBeVisible();
    const next = canvas.getByRole("button", { name: "Next slide" });
    const previous = canvas.getByRole("button", { name: "Previous slide" });
    await userEvent.click(next);
    await expect(canvas.getByRole("group", { name: "2 of 3" })).toBeVisible();
    previous.focus();
    await userEvent.keyboard("{ArrowLeft}");
    await expect(canvas.getByRole("group", { name: "1 of 3" })).toBeVisible();
  },
};

export const PurpleLargeLoopNoIndicatorsMiddle: Story = {
  args: {
    label: "Prepare for your hike",
    slides: [
      {
        id: "map",
        title: "Download the trail map",
        description: "Save a copy for offline use.",
      },
      {
        id: "supplies",
        title: "Pack water and food",
        description: "There are no services along the route.",
      },
      {
        id: "trailhead",
        title: "Find the trailhead",
        description: "Follow the blue markers from the car park.",
      },
    ],
    tone: "purple",
    size: "large",
    loop: true,
    showIndicators: false,
    defaultIndex: 1,
  },
  render: (args) => <Carousel {...args} />,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("group", { name: "2 of 3" })).toBeVisible();
    const next = canvas.getByRole("button", { name: "Next slide" });
    const previous = canvas.getByRole("button", { name: "Previous slide" });
    await userEvent.click(next);
    await expect(canvas.getByRole("group", { name: "3 of 3" })).toBeVisible();
    previous.focus();
    await userEvent.keyboard("{ArrowLeft}");
    await expect(canvas.getByRole("group", { name: "2 of 3" })).toBeVisible();
  },
};

export const PurpleLargeLoopNoIndicatorsEnd: Story = {
  args: {
    label: "Prepare for your hike",
    slides: [
      {
        id: "map",
        title: "Download the trail map",
        description: "Save a copy for offline use.",
      },
      {
        id: "supplies",
        title: "Pack water and food",
        description: "There are no services along the route.",
      },
      {
        id: "trailhead",
        title: "Find the trailhead",
        description: "Follow the blue markers from the car park.",
      },
    ],
    tone: "purple",
    size: "large",
    loop: true,
    showIndicators: false,
    defaultIndex: 2,
  },
  render: (args) => <Carousel {...args} />,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("group", { name: "3 of 3" })).toBeVisible();
    const next = canvas.getByRole("button", { name: "Next slide" });
    const previous = canvas.getByRole("button", { name: "Previous slide" });
    await userEvent.click(next);
    await expect(canvas.getByRole("group", { name: "1 of 3" })).toBeVisible();
    previous.focus();
    await userEvent.keyboard("{ArrowLeft}");
    await expect(canvas.getByRole("group", { name: "3 of 3" })).toBeVisible();
  },
};

export const PurpleLargeStopAtEndsIndicatorsStart: Story = {
  args: {
    label: "Prepare for your hike",
    slides: [
      {
        id: "map",
        title: "Download the trail map",
        description: "Save a copy for offline use.",
      },
      {
        id: "supplies",
        title: "Pack water and food",
        description: "There are no services along the route.",
      },
      {
        id: "trailhead",
        title: "Find the trailhead",
        description: "Follow the blue markers from the car park.",
      },
    ],
    tone: "purple",
    size: "large",
    loop: false,
    showIndicators: true,
    defaultIndex: 0,
  },
  render: (args) => <Carousel {...args} />,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("group", { name: "1 of 3" })).toBeVisible();
    const next = canvas.getByRole("button", { name: "Next slide" });
    const previous = canvas.getByRole("button", { name: "Previous slide" });
    await userEvent.click(next);
    await expect(canvas.getByRole("group", { name: "2 of 3" })).toBeVisible();
    previous.focus();
    await userEvent.keyboard("{ArrowLeft}");
    await expect(canvas.getByRole("group", { name: "1 of 3" })).toBeVisible();
  },
};

export const PurpleLargeStopAtEndsIndicatorsMiddle: Story = {
  args: {
    label: "Prepare for your hike",
    slides: [
      {
        id: "map",
        title: "Download the trail map",
        description: "Save a copy for offline use.",
      },
      {
        id: "supplies",
        title: "Pack water and food",
        description: "There are no services along the route.",
      },
      {
        id: "trailhead",
        title: "Find the trailhead",
        description: "Follow the blue markers from the car park.",
      },
    ],
    tone: "purple",
    size: "large",
    loop: false,
    showIndicators: true,
    defaultIndex: 1,
  },
  render: (args) => <Carousel {...args} />,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("group", { name: "2 of 3" })).toBeVisible();
    const next = canvas.getByRole("button", { name: "Next slide" });
    const previous = canvas.getByRole("button", { name: "Previous slide" });
    await userEvent.click(next);
    await expect(canvas.getByRole("group", { name: "3 of 3" })).toBeVisible();
    previous.focus();
    await userEvent.keyboard("{ArrowLeft}");
    await expect(canvas.getByRole("group", { name: "2 of 3" })).toBeVisible();
  },
};

export const PurpleLargeStopAtEndsIndicatorsEnd: Story = {
  args: {
    label: "Prepare for your hike",
    slides: [
      {
        id: "map",
        title: "Download the trail map",
        description: "Save a copy for offline use.",
      },
      {
        id: "supplies",
        title: "Pack water and food",
        description: "There are no services along the route.",
      },
      {
        id: "trailhead",
        title: "Find the trailhead",
        description: "Follow the blue markers from the car park.",
      },
    ],
    tone: "purple",
    size: "large",
    loop: false,
    showIndicators: true,
    defaultIndex: 2,
  },
  render: (args) => <Carousel {...args} />,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("group", { name: "3 of 3" })).toBeVisible();
    const next = canvas.getByRole("button", { name: "Next slide" });
    const previous = canvas.getByRole("button", { name: "Previous slide" });
    await expect(next).toBeDisabled();
    await userEvent.click(previous);
    await expect(canvas.getByRole("group", { name: "2 of 3" })).toBeVisible();
    await userEvent.click(next);
    await expect(canvas.getByRole("group", { name: "3 of 3" })).toBeVisible();
  },
};

export const PurpleLargeStopAtEndsNoIndicatorsStart: Story = {
  args: {
    label: "Prepare for your hike",
    slides: [
      {
        id: "map",
        title: "Download the trail map",
        description: "Save a copy for offline use.",
      },
      {
        id: "supplies",
        title: "Pack water and food",
        description: "There are no services along the route.",
      },
      {
        id: "trailhead",
        title: "Find the trailhead",
        description: "Follow the blue markers from the car park.",
      },
    ],
    tone: "purple",
    size: "large",
    loop: false,
    showIndicators: false,
    defaultIndex: 0,
  },
  render: (args) => <Carousel {...args} />,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("group", { name: "1 of 3" })).toBeVisible();
    const next = canvas.getByRole("button", { name: "Next slide" });
    const previous = canvas.getByRole("button", { name: "Previous slide" });
    await userEvent.click(next);
    await expect(canvas.getByRole("group", { name: "2 of 3" })).toBeVisible();
    previous.focus();
    await userEvent.keyboard("{ArrowLeft}");
    await expect(canvas.getByRole("group", { name: "1 of 3" })).toBeVisible();
  },
};

export const PurpleLargeStopAtEndsNoIndicatorsMiddle: Story = {
  args: {
    label: "Prepare for your hike",
    slides: [
      {
        id: "map",
        title: "Download the trail map",
        description: "Save a copy for offline use.",
      },
      {
        id: "supplies",
        title: "Pack water and food",
        description: "There are no services along the route.",
      },
      {
        id: "trailhead",
        title: "Find the trailhead",
        description: "Follow the blue markers from the car park.",
      },
    ],
    tone: "purple",
    size: "large",
    loop: false,
    showIndicators: false,
    defaultIndex: 1,
  },
  render: (args) => <Carousel {...args} />,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("group", { name: "2 of 3" })).toBeVisible();
    const next = canvas.getByRole("button", { name: "Next slide" });
    const previous = canvas.getByRole("button", { name: "Previous slide" });
    await userEvent.click(next);
    await expect(canvas.getByRole("group", { name: "3 of 3" })).toBeVisible();
    previous.focus();
    await userEvent.keyboard("{ArrowLeft}");
    await expect(canvas.getByRole("group", { name: "2 of 3" })).toBeVisible();
  },
};

export const PurpleLargeStopAtEndsNoIndicatorsEnd: Story = {
  args: {
    label: "Prepare for your hike",
    slides: [
      {
        id: "map",
        title: "Download the trail map",
        description: "Save a copy for offline use.",
      },
      {
        id: "supplies",
        title: "Pack water and food",
        description: "There are no services along the route.",
      },
      {
        id: "trailhead",
        title: "Find the trailhead",
        description: "Follow the blue markers from the car park.",
      },
    ],
    tone: "purple",
    size: "large",
    loop: false,
    showIndicators: false,
    defaultIndex: 2,
  },
  render: (args) => <Carousel {...args} />,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("group", { name: "3 of 3" })).toBeVisible();
    const next = canvas.getByRole("button", { name: "Next slide" });
    const previous = canvas.getByRole("button", { name: "Previous slide" });
    await expect(next).toBeDisabled();
    await userEvent.click(previous);
    await expect(canvas.getByRole("group", { name: "2 of 3" })).toBeVisible();
    await userEvent.click(next);
    await expect(canvas.getByRole("group", { name: "3 of 3" })).toBeVisible();
  },
};

export const NeutralSmallLoopIndicatorsStart: Story = {
  args: {
    label: "Prepare for your hike",
    slides: [
      {
        id: "map",
        title: "Download the trail map",
        description: "Save a copy for offline use.",
      },
      {
        id: "supplies",
        title: "Pack water and food",
        description: "There are no services along the route.",
      },
      {
        id: "trailhead",
        title: "Find the trailhead",
        description: "Follow the blue markers from the car park.",
      },
    ],
    tone: "neutral",
    size: "small",
    loop: true,
    showIndicators: true,
    defaultIndex: 0,
  },
  render: (args) => <Carousel {...args} />,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("group", { name: "1 of 3" })).toBeVisible();
    const next = canvas.getByRole("button", { name: "Next slide" });
    const previous = canvas.getByRole("button", { name: "Previous slide" });
    await userEvent.click(next);
    await expect(canvas.getByRole("group", { name: "2 of 3" })).toBeVisible();
    previous.focus();
    await userEvent.keyboard("{ArrowLeft}");
    await expect(canvas.getByRole("group", { name: "1 of 3" })).toBeVisible();
  },
};

export const NeutralSmallLoopIndicatorsMiddle: Story = {
  args: {
    label: "Prepare for your hike",
    slides: [
      {
        id: "map",
        title: "Download the trail map",
        description: "Save a copy for offline use.",
      },
      {
        id: "supplies",
        title: "Pack water and food",
        description: "There are no services along the route.",
      },
      {
        id: "trailhead",
        title: "Find the trailhead",
        description: "Follow the blue markers from the car park.",
      },
    ],
    tone: "neutral",
    size: "small",
    loop: true,
    showIndicators: true,
    defaultIndex: 1,
  },
  render: (args) => <Carousel {...args} />,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("group", { name: "2 of 3" })).toBeVisible();
    const next = canvas.getByRole("button", { name: "Next slide" });
    const previous = canvas.getByRole("button", { name: "Previous slide" });
    await userEvent.click(next);
    await expect(canvas.getByRole("group", { name: "3 of 3" })).toBeVisible();
    previous.focus();
    await userEvent.keyboard("{ArrowLeft}");
    await expect(canvas.getByRole("group", { name: "2 of 3" })).toBeVisible();
  },
};

export const NeutralSmallLoopIndicatorsEnd: Story = {
  args: {
    label: "Prepare for your hike",
    slides: [
      {
        id: "map",
        title: "Download the trail map",
        description: "Save a copy for offline use.",
      },
      {
        id: "supplies",
        title: "Pack water and food",
        description: "There are no services along the route.",
      },
      {
        id: "trailhead",
        title: "Find the trailhead",
        description: "Follow the blue markers from the car park.",
      },
    ],
    tone: "neutral",
    size: "small",
    loop: true,
    showIndicators: true,
    defaultIndex: 2,
  },
  render: (args) => <Carousel {...args} />,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("group", { name: "3 of 3" })).toBeVisible();
    const next = canvas.getByRole("button", { name: "Next slide" });
    const previous = canvas.getByRole("button", { name: "Previous slide" });
    await userEvent.click(next);
    await expect(canvas.getByRole("group", { name: "1 of 3" })).toBeVisible();
    previous.focus();
    await userEvent.keyboard("{ArrowLeft}");
    await expect(canvas.getByRole("group", { name: "3 of 3" })).toBeVisible();
  },
};

export const NeutralSmallLoopNoIndicatorsStart: Story = {
  args: {
    label: "Prepare for your hike",
    slides: [
      {
        id: "map",
        title: "Download the trail map",
        description: "Save a copy for offline use.",
      },
      {
        id: "supplies",
        title: "Pack water and food",
        description: "There are no services along the route.",
      },
      {
        id: "trailhead",
        title: "Find the trailhead",
        description: "Follow the blue markers from the car park.",
      },
    ],
    tone: "neutral",
    size: "small",
    loop: true,
    showIndicators: false,
    defaultIndex: 0,
  },
  render: (args) => <Carousel {...args} />,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("group", { name: "1 of 3" })).toBeVisible();
    const next = canvas.getByRole("button", { name: "Next slide" });
    const previous = canvas.getByRole("button", { name: "Previous slide" });
    await userEvent.click(next);
    await expect(canvas.getByRole("group", { name: "2 of 3" })).toBeVisible();
    previous.focus();
    await userEvent.keyboard("{ArrowLeft}");
    await expect(canvas.getByRole("group", { name: "1 of 3" })).toBeVisible();
  },
};

export const NeutralSmallLoopNoIndicatorsMiddle: Story = {
  args: {
    label: "Prepare for your hike",
    slides: [
      {
        id: "map",
        title: "Download the trail map",
        description: "Save a copy for offline use.",
      },
      {
        id: "supplies",
        title: "Pack water and food",
        description: "There are no services along the route.",
      },
      {
        id: "trailhead",
        title: "Find the trailhead",
        description: "Follow the blue markers from the car park.",
      },
    ],
    tone: "neutral",
    size: "small",
    loop: true,
    showIndicators: false,
    defaultIndex: 1,
  },
  render: (args) => <Carousel {...args} />,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("group", { name: "2 of 3" })).toBeVisible();
    const next = canvas.getByRole("button", { name: "Next slide" });
    const previous = canvas.getByRole("button", { name: "Previous slide" });
    await userEvent.click(next);
    await expect(canvas.getByRole("group", { name: "3 of 3" })).toBeVisible();
    previous.focus();
    await userEvent.keyboard("{ArrowLeft}");
    await expect(canvas.getByRole("group", { name: "2 of 3" })).toBeVisible();
  },
};

export const NeutralSmallLoopNoIndicatorsEnd: Story = {
  args: {
    label: "Prepare for your hike",
    slides: [
      {
        id: "map",
        title: "Download the trail map",
        description: "Save a copy for offline use.",
      },
      {
        id: "supplies",
        title: "Pack water and food",
        description: "There are no services along the route.",
      },
      {
        id: "trailhead",
        title: "Find the trailhead",
        description: "Follow the blue markers from the car park.",
      },
    ],
    tone: "neutral",
    size: "small",
    loop: true,
    showIndicators: false,
    defaultIndex: 2,
  },
  render: (args) => <Carousel {...args} />,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("group", { name: "3 of 3" })).toBeVisible();
    const next = canvas.getByRole("button", { name: "Next slide" });
    const previous = canvas.getByRole("button", { name: "Previous slide" });
    await userEvent.click(next);
    await expect(canvas.getByRole("group", { name: "1 of 3" })).toBeVisible();
    previous.focus();
    await userEvent.keyboard("{ArrowLeft}");
    await expect(canvas.getByRole("group", { name: "3 of 3" })).toBeVisible();
  },
};

export const NeutralSmallStopAtEndsIndicatorsStart: Story = {
  args: {
    label: "Prepare for your hike",
    slides: [
      {
        id: "map",
        title: "Download the trail map",
        description: "Save a copy for offline use.",
      },
      {
        id: "supplies",
        title: "Pack water and food",
        description: "There are no services along the route.",
      },
      {
        id: "trailhead",
        title: "Find the trailhead",
        description: "Follow the blue markers from the car park.",
      },
    ],
    tone: "neutral",
    size: "small",
    loop: false,
    showIndicators: true,
    defaultIndex: 0,
  },
  render: (args) => <Carousel {...args} />,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("group", { name: "1 of 3" })).toBeVisible();
    const next = canvas.getByRole("button", { name: "Next slide" });
    const previous = canvas.getByRole("button", { name: "Previous slide" });
    await userEvent.click(next);
    await expect(canvas.getByRole("group", { name: "2 of 3" })).toBeVisible();
    previous.focus();
    await userEvent.keyboard("{ArrowLeft}");
    await expect(canvas.getByRole("group", { name: "1 of 3" })).toBeVisible();
  },
};

export const NeutralSmallStopAtEndsIndicatorsMiddle: Story = {
  args: {
    label: "Prepare for your hike",
    slides: [
      {
        id: "map",
        title: "Download the trail map",
        description: "Save a copy for offline use.",
      },
      {
        id: "supplies",
        title: "Pack water and food",
        description: "There are no services along the route.",
      },
      {
        id: "trailhead",
        title: "Find the trailhead",
        description: "Follow the blue markers from the car park.",
      },
    ],
    tone: "neutral",
    size: "small",
    loop: false,
    showIndicators: true,
    defaultIndex: 1,
  },
  render: (args) => <Carousel {...args} />,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("group", { name: "2 of 3" })).toBeVisible();
    const next = canvas.getByRole("button", { name: "Next slide" });
    const previous = canvas.getByRole("button", { name: "Previous slide" });
    await userEvent.click(next);
    await expect(canvas.getByRole("group", { name: "3 of 3" })).toBeVisible();
    previous.focus();
    await userEvent.keyboard("{ArrowLeft}");
    await expect(canvas.getByRole("group", { name: "2 of 3" })).toBeVisible();
  },
};

export const NeutralSmallStopAtEndsIndicatorsEnd: Story = {
  args: {
    label: "Prepare for your hike",
    slides: [
      {
        id: "map",
        title: "Download the trail map",
        description: "Save a copy for offline use.",
      },
      {
        id: "supplies",
        title: "Pack water and food",
        description: "There are no services along the route.",
      },
      {
        id: "trailhead",
        title: "Find the trailhead",
        description: "Follow the blue markers from the car park.",
      },
    ],
    tone: "neutral",
    size: "small",
    loop: false,
    showIndicators: true,
    defaultIndex: 2,
  },
  render: (args) => <Carousel {...args} />,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("group", { name: "3 of 3" })).toBeVisible();
    const next = canvas.getByRole("button", { name: "Next slide" });
    const previous = canvas.getByRole("button", { name: "Previous slide" });
    await expect(next).toBeDisabled();
    await userEvent.click(previous);
    await expect(canvas.getByRole("group", { name: "2 of 3" })).toBeVisible();
    await userEvent.click(next);
    await expect(canvas.getByRole("group", { name: "3 of 3" })).toBeVisible();
  },
};

export const NeutralSmallStopAtEndsNoIndicatorsStart: Story = {
  args: {
    label: "Prepare for your hike",
    slides: [
      {
        id: "map",
        title: "Download the trail map",
        description: "Save a copy for offline use.",
      },
      {
        id: "supplies",
        title: "Pack water and food",
        description: "There are no services along the route.",
      },
      {
        id: "trailhead",
        title: "Find the trailhead",
        description: "Follow the blue markers from the car park.",
      },
    ],
    tone: "neutral",
    size: "small",
    loop: false,
    showIndicators: false,
    defaultIndex: 0,
  },
  render: (args) => <Carousel {...args} />,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("group", { name: "1 of 3" })).toBeVisible();
    const next = canvas.getByRole("button", { name: "Next slide" });
    const previous = canvas.getByRole("button", { name: "Previous slide" });
    await userEvent.click(next);
    await expect(canvas.getByRole("group", { name: "2 of 3" })).toBeVisible();
    previous.focus();
    await userEvent.keyboard("{ArrowLeft}");
    await expect(canvas.getByRole("group", { name: "1 of 3" })).toBeVisible();
  },
};

export const NeutralSmallStopAtEndsNoIndicatorsMiddle: Story = {
  args: {
    label: "Prepare for your hike",
    slides: [
      {
        id: "map",
        title: "Download the trail map",
        description: "Save a copy for offline use.",
      },
      {
        id: "supplies",
        title: "Pack water and food",
        description: "There are no services along the route.",
      },
      {
        id: "trailhead",
        title: "Find the trailhead",
        description: "Follow the blue markers from the car park.",
      },
    ],
    tone: "neutral",
    size: "small",
    loop: false,
    showIndicators: false,
    defaultIndex: 1,
  },
  render: (args) => <Carousel {...args} />,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("group", { name: "2 of 3" })).toBeVisible();
    const next = canvas.getByRole("button", { name: "Next slide" });
    const previous = canvas.getByRole("button", { name: "Previous slide" });
    await userEvent.click(next);
    await expect(canvas.getByRole("group", { name: "3 of 3" })).toBeVisible();
    previous.focus();
    await userEvent.keyboard("{ArrowLeft}");
    await expect(canvas.getByRole("group", { name: "2 of 3" })).toBeVisible();
  },
};

export const NeutralSmallStopAtEndsNoIndicatorsEnd: Story = {
  args: {
    label: "Prepare for your hike",
    slides: [
      {
        id: "map",
        title: "Download the trail map",
        description: "Save a copy for offline use.",
      },
      {
        id: "supplies",
        title: "Pack water and food",
        description: "There are no services along the route.",
      },
      {
        id: "trailhead",
        title: "Find the trailhead",
        description: "Follow the blue markers from the car park.",
      },
    ],
    tone: "neutral",
    size: "small",
    loop: false,
    showIndicators: false,
    defaultIndex: 2,
  },
  render: (args) => <Carousel {...args} />,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("group", { name: "3 of 3" })).toBeVisible();
    const next = canvas.getByRole("button", { name: "Next slide" });
    const previous = canvas.getByRole("button", { name: "Previous slide" });
    await expect(next).toBeDisabled();
    await userEvent.click(previous);
    await expect(canvas.getByRole("group", { name: "2 of 3" })).toBeVisible();
    await userEvent.click(next);
    await expect(canvas.getByRole("group", { name: "3 of 3" })).toBeVisible();
  },
};

export const NeutralMediumLoopIndicatorsStart: Story = {
  args: {
    label: "Prepare for your hike",
    slides: [
      {
        id: "map",
        title: "Download the trail map",
        description: "Save a copy for offline use.",
      },
      {
        id: "supplies",
        title: "Pack water and food",
        description: "There are no services along the route.",
      },
      {
        id: "trailhead",
        title: "Find the trailhead",
        description: "Follow the blue markers from the car park.",
      },
    ],
    tone: "neutral",
    size: "medium",
    loop: true,
    showIndicators: true,
    defaultIndex: 0,
  },
  render: (args) => <Carousel {...args} />,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("group", { name: "1 of 3" })).toBeVisible();
    const next = canvas.getByRole("button", { name: "Next slide" });
    const previous = canvas.getByRole("button", { name: "Previous slide" });
    await userEvent.click(next);
    await expect(canvas.getByRole("group", { name: "2 of 3" })).toBeVisible();
    previous.focus();
    await userEvent.keyboard("{ArrowLeft}");
    await expect(canvas.getByRole("group", { name: "1 of 3" })).toBeVisible();
  },
};

export const NeutralMediumLoopIndicatorsMiddle: Story = {
  args: {
    label: "Prepare for your hike",
    slides: [
      {
        id: "map",
        title: "Download the trail map",
        description: "Save a copy for offline use.",
      },
      {
        id: "supplies",
        title: "Pack water and food",
        description: "There are no services along the route.",
      },
      {
        id: "trailhead",
        title: "Find the trailhead",
        description: "Follow the blue markers from the car park.",
      },
    ],
    tone: "neutral",
    size: "medium",
    loop: true,
    showIndicators: true,
    defaultIndex: 1,
  },
  render: (args) => <Carousel {...args} />,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("group", { name: "2 of 3" })).toBeVisible();
    const next = canvas.getByRole("button", { name: "Next slide" });
    const previous = canvas.getByRole("button", { name: "Previous slide" });
    await userEvent.click(next);
    await expect(canvas.getByRole("group", { name: "3 of 3" })).toBeVisible();
    previous.focus();
    await userEvent.keyboard("{ArrowLeft}");
    await expect(canvas.getByRole("group", { name: "2 of 3" })).toBeVisible();
  },
};

export const NeutralMediumLoopIndicatorsEnd: Story = {
  args: {
    label: "Prepare for your hike",
    slides: [
      {
        id: "map",
        title: "Download the trail map",
        description: "Save a copy for offline use.",
      },
      {
        id: "supplies",
        title: "Pack water and food",
        description: "There are no services along the route.",
      },
      {
        id: "trailhead",
        title: "Find the trailhead",
        description: "Follow the blue markers from the car park.",
      },
    ],
    tone: "neutral",
    size: "medium",
    loop: true,
    showIndicators: true,
    defaultIndex: 2,
  },
  render: (args) => <Carousel {...args} />,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("group", { name: "3 of 3" })).toBeVisible();
    const next = canvas.getByRole("button", { name: "Next slide" });
    const previous = canvas.getByRole("button", { name: "Previous slide" });
    await userEvent.click(next);
    await expect(canvas.getByRole("group", { name: "1 of 3" })).toBeVisible();
    previous.focus();
    await userEvent.keyboard("{ArrowLeft}");
    await expect(canvas.getByRole("group", { name: "3 of 3" })).toBeVisible();
  },
};

export const NeutralMediumLoopNoIndicatorsStart: Story = {
  args: {
    label: "Prepare for your hike",
    slides: [
      {
        id: "map",
        title: "Download the trail map",
        description: "Save a copy for offline use.",
      },
      {
        id: "supplies",
        title: "Pack water and food",
        description: "There are no services along the route.",
      },
      {
        id: "trailhead",
        title: "Find the trailhead",
        description: "Follow the blue markers from the car park.",
      },
    ],
    tone: "neutral",
    size: "medium",
    loop: true,
    showIndicators: false,
    defaultIndex: 0,
  },
  render: (args) => <Carousel {...args} />,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("group", { name: "1 of 3" })).toBeVisible();
    const next = canvas.getByRole("button", { name: "Next slide" });
    const previous = canvas.getByRole("button", { name: "Previous slide" });
    await userEvent.click(next);
    await expect(canvas.getByRole("group", { name: "2 of 3" })).toBeVisible();
    previous.focus();
    await userEvent.keyboard("{ArrowLeft}");
    await expect(canvas.getByRole("group", { name: "1 of 3" })).toBeVisible();
  },
};

export const NeutralMediumLoopNoIndicatorsMiddle: Story = {
  args: {
    label: "Prepare for your hike",
    slides: [
      {
        id: "map",
        title: "Download the trail map",
        description: "Save a copy for offline use.",
      },
      {
        id: "supplies",
        title: "Pack water and food",
        description: "There are no services along the route.",
      },
      {
        id: "trailhead",
        title: "Find the trailhead",
        description: "Follow the blue markers from the car park.",
      },
    ],
    tone: "neutral",
    size: "medium",
    loop: true,
    showIndicators: false,
    defaultIndex: 1,
  },
  render: (args) => <Carousel {...args} />,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("group", { name: "2 of 3" })).toBeVisible();
    const next = canvas.getByRole("button", { name: "Next slide" });
    const previous = canvas.getByRole("button", { name: "Previous slide" });
    await userEvent.click(next);
    await expect(canvas.getByRole("group", { name: "3 of 3" })).toBeVisible();
    previous.focus();
    await userEvent.keyboard("{ArrowLeft}");
    await expect(canvas.getByRole("group", { name: "2 of 3" })).toBeVisible();
  },
};

export const NeutralMediumLoopNoIndicatorsEnd: Story = {
  args: {
    label: "Prepare for your hike",
    slides: [
      {
        id: "map",
        title: "Download the trail map",
        description: "Save a copy for offline use.",
      },
      {
        id: "supplies",
        title: "Pack water and food",
        description: "There are no services along the route.",
      },
      {
        id: "trailhead",
        title: "Find the trailhead",
        description: "Follow the blue markers from the car park.",
      },
    ],
    tone: "neutral",
    size: "medium",
    loop: true,
    showIndicators: false,
    defaultIndex: 2,
  },
  render: (args) => <Carousel {...args} />,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("group", { name: "3 of 3" })).toBeVisible();
    const next = canvas.getByRole("button", { name: "Next slide" });
    const previous = canvas.getByRole("button", { name: "Previous slide" });
    await userEvent.click(next);
    await expect(canvas.getByRole("group", { name: "1 of 3" })).toBeVisible();
    previous.focus();
    await userEvent.keyboard("{ArrowLeft}");
    await expect(canvas.getByRole("group", { name: "3 of 3" })).toBeVisible();
  },
};

export const NeutralMediumStopAtEndsIndicatorsStart: Story = {
  args: {
    label: "Prepare for your hike",
    slides: [
      {
        id: "map",
        title: "Download the trail map",
        description: "Save a copy for offline use.",
      },
      {
        id: "supplies",
        title: "Pack water and food",
        description: "There are no services along the route.",
      },
      {
        id: "trailhead",
        title: "Find the trailhead",
        description: "Follow the blue markers from the car park.",
      },
    ],
    tone: "neutral",
    size: "medium",
    loop: false,
    showIndicators: true,
    defaultIndex: 0,
  },
  render: (args) => <Carousel {...args} />,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("group", { name: "1 of 3" })).toBeVisible();
    const next = canvas.getByRole("button", { name: "Next slide" });
    const previous = canvas.getByRole("button", { name: "Previous slide" });
    await userEvent.click(next);
    await expect(canvas.getByRole("group", { name: "2 of 3" })).toBeVisible();
    previous.focus();
    await userEvent.keyboard("{ArrowLeft}");
    await expect(canvas.getByRole("group", { name: "1 of 3" })).toBeVisible();
  },
};

export const NeutralMediumStopAtEndsIndicatorsMiddle: Story = {
  args: {
    label: "Prepare for your hike",
    slides: [
      {
        id: "map",
        title: "Download the trail map",
        description: "Save a copy for offline use.",
      },
      {
        id: "supplies",
        title: "Pack water and food",
        description: "There are no services along the route.",
      },
      {
        id: "trailhead",
        title: "Find the trailhead",
        description: "Follow the blue markers from the car park.",
      },
    ],
    tone: "neutral",
    size: "medium",
    loop: false,
    showIndicators: true,
    defaultIndex: 1,
  },
  render: (args) => <Carousel {...args} />,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("group", { name: "2 of 3" })).toBeVisible();
    const next = canvas.getByRole("button", { name: "Next slide" });
    const previous = canvas.getByRole("button", { name: "Previous slide" });
    await userEvent.click(next);
    await expect(canvas.getByRole("group", { name: "3 of 3" })).toBeVisible();
    previous.focus();
    await userEvent.keyboard("{ArrowLeft}");
    await expect(canvas.getByRole("group", { name: "2 of 3" })).toBeVisible();
  },
};

export const NeutralMediumStopAtEndsIndicatorsEnd: Story = {
  args: {
    label: "Prepare for your hike",
    slides: [
      {
        id: "map",
        title: "Download the trail map",
        description: "Save a copy for offline use.",
      },
      {
        id: "supplies",
        title: "Pack water and food",
        description: "There are no services along the route.",
      },
      {
        id: "trailhead",
        title: "Find the trailhead",
        description: "Follow the blue markers from the car park.",
      },
    ],
    tone: "neutral",
    size: "medium",
    loop: false,
    showIndicators: true,
    defaultIndex: 2,
  },
  render: (args) => <Carousel {...args} />,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("group", { name: "3 of 3" })).toBeVisible();
    const next = canvas.getByRole("button", { name: "Next slide" });
    const previous = canvas.getByRole("button", { name: "Previous slide" });
    await expect(next).toBeDisabled();
    await userEvent.click(previous);
    await expect(canvas.getByRole("group", { name: "2 of 3" })).toBeVisible();
    await userEvent.click(next);
    await expect(canvas.getByRole("group", { name: "3 of 3" })).toBeVisible();
  },
};

export const NeutralMediumStopAtEndsNoIndicatorsStart: Story = {
  args: {
    label: "Prepare for your hike",
    slides: [
      {
        id: "map",
        title: "Download the trail map",
        description: "Save a copy for offline use.",
      },
      {
        id: "supplies",
        title: "Pack water and food",
        description: "There are no services along the route.",
      },
      {
        id: "trailhead",
        title: "Find the trailhead",
        description: "Follow the blue markers from the car park.",
      },
    ],
    tone: "neutral",
    size: "medium",
    loop: false,
    showIndicators: false,
    defaultIndex: 0,
  },
  render: (args) => <Carousel {...args} />,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("group", { name: "1 of 3" })).toBeVisible();
    const next = canvas.getByRole("button", { name: "Next slide" });
    const previous = canvas.getByRole("button", { name: "Previous slide" });
    await userEvent.click(next);
    await expect(canvas.getByRole("group", { name: "2 of 3" })).toBeVisible();
    previous.focus();
    await userEvent.keyboard("{ArrowLeft}");
    await expect(canvas.getByRole("group", { name: "1 of 3" })).toBeVisible();
  },
};

export const NeutralMediumStopAtEndsNoIndicatorsMiddle: Story = {
  args: {
    label: "Prepare for your hike",
    slides: [
      {
        id: "map",
        title: "Download the trail map",
        description: "Save a copy for offline use.",
      },
      {
        id: "supplies",
        title: "Pack water and food",
        description: "There are no services along the route.",
      },
      {
        id: "trailhead",
        title: "Find the trailhead",
        description: "Follow the blue markers from the car park.",
      },
    ],
    tone: "neutral",
    size: "medium",
    loop: false,
    showIndicators: false,
    defaultIndex: 1,
  },
  render: (args) => <Carousel {...args} />,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("group", { name: "2 of 3" })).toBeVisible();
    const next = canvas.getByRole("button", { name: "Next slide" });
    const previous = canvas.getByRole("button", { name: "Previous slide" });
    await userEvent.click(next);
    await expect(canvas.getByRole("group", { name: "3 of 3" })).toBeVisible();
    previous.focus();
    await userEvent.keyboard("{ArrowLeft}");
    await expect(canvas.getByRole("group", { name: "2 of 3" })).toBeVisible();
  },
};

export const NeutralMediumStopAtEndsNoIndicatorsEnd: Story = {
  args: {
    label: "Prepare for your hike",
    slides: [
      {
        id: "map",
        title: "Download the trail map",
        description: "Save a copy for offline use.",
      },
      {
        id: "supplies",
        title: "Pack water and food",
        description: "There are no services along the route.",
      },
      {
        id: "trailhead",
        title: "Find the trailhead",
        description: "Follow the blue markers from the car park.",
      },
    ],
    tone: "neutral",
    size: "medium",
    loop: false,
    showIndicators: false,
    defaultIndex: 2,
  },
  render: (args) => <Carousel {...args} />,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("group", { name: "3 of 3" })).toBeVisible();
    const next = canvas.getByRole("button", { name: "Next slide" });
    const previous = canvas.getByRole("button", { name: "Previous slide" });
    await expect(next).toBeDisabled();
    await userEvent.click(previous);
    await expect(canvas.getByRole("group", { name: "2 of 3" })).toBeVisible();
    await userEvent.click(next);
    await expect(canvas.getByRole("group", { name: "3 of 3" })).toBeVisible();
  },
};

export const NeutralLargeLoopIndicatorsStart: Story = {
  args: {
    label: "Prepare for your hike",
    slides: [
      {
        id: "map",
        title: "Download the trail map",
        description: "Save a copy for offline use.",
      },
      {
        id: "supplies",
        title: "Pack water and food",
        description: "There are no services along the route.",
      },
      {
        id: "trailhead",
        title: "Find the trailhead",
        description: "Follow the blue markers from the car park.",
      },
    ],
    tone: "neutral",
    size: "large",
    loop: true,
    showIndicators: true,
    defaultIndex: 0,
  },
  render: (args) => <Carousel {...args} />,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("group", { name: "1 of 3" })).toBeVisible();
    const next = canvas.getByRole("button", { name: "Next slide" });
    const previous = canvas.getByRole("button", { name: "Previous slide" });
    await userEvent.click(next);
    await expect(canvas.getByRole("group", { name: "2 of 3" })).toBeVisible();
    previous.focus();
    await userEvent.keyboard("{ArrowLeft}");
    await expect(canvas.getByRole("group", { name: "1 of 3" })).toBeVisible();
  },
};

export const NeutralLargeLoopIndicatorsMiddle: Story = {
  args: {
    label: "Prepare for your hike",
    slides: [
      {
        id: "map",
        title: "Download the trail map",
        description: "Save a copy for offline use.",
      },
      {
        id: "supplies",
        title: "Pack water and food",
        description: "There are no services along the route.",
      },
      {
        id: "trailhead",
        title: "Find the trailhead",
        description: "Follow the blue markers from the car park.",
      },
    ],
    tone: "neutral",
    size: "large",
    loop: true,
    showIndicators: true,
    defaultIndex: 1,
  },
  render: (args) => <Carousel {...args} />,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("group", { name: "2 of 3" })).toBeVisible();
    const next = canvas.getByRole("button", { name: "Next slide" });
    const previous = canvas.getByRole("button", { name: "Previous slide" });
    await userEvent.click(next);
    await expect(canvas.getByRole("group", { name: "3 of 3" })).toBeVisible();
    previous.focus();
    await userEvent.keyboard("{ArrowLeft}");
    await expect(canvas.getByRole("group", { name: "2 of 3" })).toBeVisible();
  },
};

export const NeutralLargeLoopIndicatorsEnd: Story = {
  args: {
    label: "Prepare for your hike",
    slides: [
      {
        id: "map",
        title: "Download the trail map",
        description: "Save a copy for offline use.",
      },
      {
        id: "supplies",
        title: "Pack water and food",
        description: "There are no services along the route.",
      },
      {
        id: "trailhead",
        title: "Find the trailhead",
        description: "Follow the blue markers from the car park.",
      },
    ],
    tone: "neutral",
    size: "large",
    loop: true,
    showIndicators: true,
    defaultIndex: 2,
  },
  render: (args) => <Carousel {...args} />,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("group", { name: "3 of 3" })).toBeVisible();
    const next = canvas.getByRole("button", { name: "Next slide" });
    const previous = canvas.getByRole("button", { name: "Previous slide" });
    await userEvent.click(next);
    await expect(canvas.getByRole("group", { name: "1 of 3" })).toBeVisible();
    previous.focus();
    await userEvent.keyboard("{ArrowLeft}");
    await expect(canvas.getByRole("group", { name: "3 of 3" })).toBeVisible();
  },
};

export const NeutralLargeLoopNoIndicatorsStart: Story = {
  args: {
    label: "Prepare for your hike",
    slides: [
      {
        id: "map",
        title: "Download the trail map",
        description: "Save a copy for offline use.",
      },
      {
        id: "supplies",
        title: "Pack water and food",
        description: "There are no services along the route.",
      },
      {
        id: "trailhead",
        title: "Find the trailhead",
        description: "Follow the blue markers from the car park.",
      },
    ],
    tone: "neutral",
    size: "large",
    loop: true,
    showIndicators: false,
    defaultIndex: 0,
  },
  render: (args) => <Carousel {...args} />,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("group", { name: "1 of 3" })).toBeVisible();
    const next = canvas.getByRole("button", { name: "Next slide" });
    const previous = canvas.getByRole("button", { name: "Previous slide" });
    await userEvent.click(next);
    await expect(canvas.getByRole("group", { name: "2 of 3" })).toBeVisible();
    previous.focus();
    await userEvent.keyboard("{ArrowLeft}");
    await expect(canvas.getByRole("group", { name: "1 of 3" })).toBeVisible();
  },
};

export const NeutralLargeLoopNoIndicatorsMiddle: Story = {
  args: {
    label: "Prepare for your hike",
    slides: [
      {
        id: "map",
        title: "Download the trail map",
        description: "Save a copy for offline use.",
      },
      {
        id: "supplies",
        title: "Pack water and food",
        description: "There are no services along the route.",
      },
      {
        id: "trailhead",
        title: "Find the trailhead",
        description: "Follow the blue markers from the car park.",
      },
    ],
    tone: "neutral",
    size: "large",
    loop: true,
    showIndicators: false,
    defaultIndex: 1,
  },
  render: (args) => <Carousel {...args} />,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("group", { name: "2 of 3" })).toBeVisible();
    const next = canvas.getByRole("button", { name: "Next slide" });
    const previous = canvas.getByRole("button", { name: "Previous slide" });
    await userEvent.click(next);
    await expect(canvas.getByRole("group", { name: "3 of 3" })).toBeVisible();
    previous.focus();
    await userEvent.keyboard("{ArrowLeft}");
    await expect(canvas.getByRole("group", { name: "2 of 3" })).toBeVisible();
  },
};

export const NeutralLargeLoopNoIndicatorsEnd: Story = {
  args: {
    label: "Prepare for your hike",
    slides: [
      {
        id: "map",
        title: "Download the trail map",
        description: "Save a copy for offline use.",
      },
      {
        id: "supplies",
        title: "Pack water and food",
        description: "There are no services along the route.",
      },
      {
        id: "trailhead",
        title: "Find the trailhead",
        description: "Follow the blue markers from the car park.",
      },
    ],
    tone: "neutral",
    size: "large",
    loop: true,
    showIndicators: false,
    defaultIndex: 2,
  },
  render: (args) => <Carousel {...args} />,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("group", { name: "3 of 3" })).toBeVisible();
    const next = canvas.getByRole("button", { name: "Next slide" });
    const previous = canvas.getByRole("button", { name: "Previous slide" });
    await userEvent.click(next);
    await expect(canvas.getByRole("group", { name: "1 of 3" })).toBeVisible();
    previous.focus();
    await userEvent.keyboard("{ArrowLeft}");
    await expect(canvas.getByRole("group", { name: "3 of 3" })).toBeVisible();
  },
};

export const NeutralLargeStopAtEndsIndicatorsStart: Story = {
  args: {
    label: "Prepare for your hike",
    slides: [
      {
        id: "map",
        title: "Download the trail map",
        description: "Save a copy for offline use.",
      },
      {
        id: "supplies",
        title: "Pack water and food",
        description: "There are no services along the route.",
      },
      {
        id: "trailhead",
        title: "Find the trailhead",
        description: "Follow the blue markers from the car park.",
      },
    ],
    tone: "neutral",
    size: "large",
    loop: false,
    showIndicators: true,
    defaultIndex: 0,
  },
  render: (args) => <Carousel {...args} />,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("group", { name: "1 of 3" })).toBeVisible();
    const next = canvas.getByRole("button", { name: "Next slide" });
    const previous = canvas.getByRole("button", { name: "Previous slide" });
    await userEvent.click(next);
    await expect(canvas.getByRole("group", { name: "2 of 3" })).toBeVisible();
    previous.focus();
    await userEvent.keyboard("{ArrowLeft}");
    await expect(canvas.getByRole("group", { name: "1 of 3" })).toBeVisible();
  },
};

export const NeutralLargeStopAtEndsIndicatorsMiddle: Story = {
  args: {
    label: "Prepare for your hike",
    slides: [
      {
        id: "map",
        title: "Download the trail map",
        description: "Save a copy for offline use.",
      },
      {
        id: "supplies",
        title: "Pack water and food",
        description: "There are no services along the route.",
      },
      {
        id: "trailhead",
        title: "Find the trailhead",
        description: "Follow the blue markers from the car park.",
      },
    ],
    tone: "neutral",
    size: "large",
    loop: false,
    showIndicators: true,
    defaultIndex: 1,
  },
  render: (args) => <Carousel {...args} />,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("group", { name: "2 of 3" })).toBeVisible();
    const next = canvas.getByRole("button", { name: "Next slide" });
    const previous = canvas.getByRole("button", { name: "Previous slide" });
    await userEvent.click(next);
    await expect(canvas.getByRole("group", { name: "3 of 3" })).toBeVisible();
    previous.focus();
    await userEvent.keyboard("{ArrowLeft}");
    await expect(canvas.getByRole("group", { name: "2 of 3" })).toBeVisible();
  },
};

export const NeutralLargeStopAtEndsIndicatorsEnd: Story = {
  args: {
    label: "Prepare for your hike",
    slides: [
      {
        id: "map",
        title: "Download the trail map",
        description: "Save a copy for offline use.",
      },
      {
        id: "supplies",
        title: "Pack water and food",
        description: "There are no services along the route.",
      },
      {
        id: "trailhead",
        title: "Find the trailhead",
        description: "Follow the blue markers from the car park.",
      },
    ],
    tone: "neutral",
    size: "large",
    loop: false,
    showIndicators: true,
    defaultIndex: 2,
  },
  render: (args) => <Carousel {...args} />,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("group", { name: "3 of 3" })).toBeVisible();
    const next = canvas.getByRole("button", { name: "Next slide" });
    const previous = canvas.getByRole("button", { name: "Previous slide" });
    await expect(next).toBeDisabled();
    await userEvent.click(previous);
    await expect(canvas.getByRole("group", { name: "2 of 3" })).toBeVisible();
    await userEvent.click(next);
    await expect(canvas.getByRole("group", { name: "3 of 3" })).toBeVisible();
  },
};

export const NeutralLargeStopAtEndsNoIndicatorsStart: Story = {
  args: {
    label: "Prepare for your hike",
    slides: [
      {
        id: "map",
        title: "Download the trail map",
        description: "Save a copy for offline use.",
      },
      {
        id: "supplies",
        title: "Pack water and food",
        description: "There are no services along the route.",
      },
      {
        id: "trailhead",
        title: "Find the trailhead",
        description: "Follow the blue markers from the car park.",
      },
    ],
    tone: "neutral",
    size: "large",
    loop: false,
    showIndicators: false,
    defaultIndex: 0,
  },
  render: (args) => <Carousel {...args} />,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("group", { name: "1 of 3" })).toBeVisible();
    const next = canvas.getByRole("button", { name: "Next slide" });
    const previous = canvas.getByRole("button", { name: "Previous slide" });
    await userEvent.click(next);
    await expect(canvas.getByRole("group", { name: "2 of 3" })).toBeVisible();
    previous.focus();
    await userEvent.keyboard("{ArrowLeft}");
    await expect(canvas.getByRole("group", { name: "1 of 3" })).toBeVisible();
  },
};

export const NeutralLargeStopAtEndsNoIndicatorsMiddle: Story = {
  args: {
    label: "Prepare for your hike",
    slides: [
      {
        id: "map",
        title: "Download the trail map",
        description: "Save a copy for offline use.",
      },
      {
        id: "supplies",
        title: "Pack water and food",
        description: "There are no services along the route.",
      },
      {
        id: "trailhead",
        title: "Find the trailhead",
        description: "Follow the blue markers from the car park.",
      },
    ],
    tone: "neutral",
    size: "large",
    loop: false,
    showIndicators: false,
    defaultIndex: 1,
  },
  render: (args) => <Carousel {...args} />,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("group", { name: "2 of 3" })).toBeVisible();
    const next = canvas.getByRole("button", { name: "Next slide" });
    const previous = canvas.getByRole("button", { name: "Previous slide" });
    await userEvent.click(next);
    await expect(canvas.getByRole("group", { name: "3 of 3" })).toBeVisible();
    previous.focus();
    await userEvent.keyboard("{ArrowLeft}");
    await expect(canvas.getByRole("group", { name: "2 of 3" })).toBeVisible();
  },
};

export const NeutralLargeStopAtEndsNoIndicatorsEnd: Story = {
  args: {
    label: "Prepare for your hike",
    slides: [
      {
        id: "map",
        title: "Download the trail map",
        description: "Save a copy for offline use.",
      },
      {
        id: "supplies",
        title: "Pack water and food",
        description: "There are no services along the route.",
      },
      {
        id: "trailhead",
        title: "Find the trailhead",
        description: "Follow the blue markers from the car park.",
      },
    ],
    tone: "neutral",
    size: "large",
    loop: false,
    showIndicators: false,
    defaultIndex: 2,
  },
  render: (args) => <Carousel {...args} />,
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("group", { name: "3 of 3" })).toBeVisible();
    const next = canvas.getByRole("button", { name: "Next slide" });
    const previous = canvas.getByRole("button", { name: "Previous slide" });
    await expect(next).toBeDisabled();
    await userEvent.click(previous);
    await expect(canvas.getByRole("group", { name: "2 of 3" })).toBeVisible();
    await userEvent.click(next);
    await expect(canvas.getByRole("group", { name: "3 of 3" })).toBeVisible();
  },
};
