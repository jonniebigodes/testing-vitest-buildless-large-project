import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn } from "storybook/test";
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

// Prop permutations
export const StarYellowSmallThreePointRequiredShowValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "star",
    color: "yellow",
    size: "small",
    count: 3,
    required: true,
    showValue: true,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas, userEvent }) => {
    const second = canvas.getByRole("radio", { name: "2 of 3" });
    await userEvent.click(second);
    await expect(second).toBeChecked();
  },
};

export const StarYellowSmallThreePointRequiredHideValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "star",
    color: "yellow",
    size: "small",
    count: 3,
    required: true,
    showValue: false,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas, userEvent }) => {
    const second = canvas.getByRole("radio", { name: "2 of 3" });
    await userEvent.click(second);
    await expect(second).toBeChecked();
  },
};

export const StarYellowSmallFivePointPresetShowValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "star",
    color: "yellow",
    size: "small",
    count: 5,
    defaultValue: 3,
    showValue: true,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas, userEvent }) => {
    const second = canvas.getByRole("radio", { name: "2 of 5" });
    await userEvent.click(second);
    await expect(second).toBeChecked();
  },
};

export const StarYellowSmallFivePointPresetHideValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "star",
    color: "yellow",
    size: "small",
    count: 5,
    defaultValue: 3,
    showValue: false,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas, userEvent }) => {
    const second = canvas.getByRole("radio", { name: "2 of 5" });
    await userEvent.click(second);
    await expect(second).toBeChecked();
  },
};

export const StarYellowSmallSevenPointDisabledShowValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "star",
    color: "yellow",
    size: "small",
    count: 7,
    defaultValue: 5,
    disabled: true,
    showValue: true,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas }) => {
    const second = canvas.getByRole("radio", { name: "2 of 7" });
    await expect(second).toBeDisabled();
  },
};

export const StarYellowSmallSevenPointDisabledHideValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "star",
    color: "yellow",
    size: "small",
    count: 7,
    defaultValue: 5,
    disabled: true,
    showValue: false,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas }) => {
    const second = canvas.getByRole("radio", { name: "2 of 7" });
    await expect(second).toBeDisabled();
  },
};

export const StarYellowMediumThreePointRequiredShowValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "star",
    color: "yellow",
    size: "medium",
    count: 3,
    required: true,
    showValue: true,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas, userEvent }) => {
    const second = canvas.getByRole("radio", { name: "2 of 3" });
    await userEvent.click(second);
    await expect(second).toBeChecked();
  },
};

export const StarYellowMediumThreePointRequiredHideValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "star",
    color: "yellow",
    size: "medium",
    count: 3,
    required: true,
    showValue: false,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas, userEvent }) => {
    const second = canvas.getByRole("radio", { name: "2 of 3" });
    await userEvent.click(second);
    await expect(second).toBeChecked();
  },
};

export const StarYellowMediumFivePointPresetShowValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "star",
    color: "yellow",
    size: "medium",
    count: 5,
    defaultValue: 3,
    showValue: true,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas, userEvent }) => {
    const second = canvas.getByRole("radio", { name: "2 of 5" });
    await userEvent.click(second);
    await expect(second).toBeChecked();
  },
};

export const StarYellowMediumFivePointPresetHideValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "star",
    color: "yellow",
    size: "medium",
    count: 5,
    defaultValue: 3,
    showValue: false,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas, userEvent }) => {
    const second = canvas.getByRole("radio", { name: "2 of 5" });
    await userEvent.click(second);
    await expect(second).toBeChecked();
  },
};

export const StarYellowMediumSevenPointDisabledShowValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "star",
    color: "yellow",
    size: "medium",
    count: 7,
    defaultValue: 5,
    disabled: true,
    showValue: true,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas }) => {
    const second = canvas.getByRole("radio", { name: "2 of 7" });
    await expect(second).toBeDisabled();
  },
};

export const StarYellowMediumSevenPointDisabledHideValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "star",
    color: "yellow",
    size: "medium",
    count: 7,
    defaultValue: 5,
    disabled: true,
    showValue: false,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas }) => {
    const second = canvas.getByRole("radio", { name: "2 of 7" });
    await expect(second).toBeDisabled();
  },
};

export const StarYellowLargeThreePointRequiredShowValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "star",
    color: "yellow",
    size: "large",
    count: 3,
    required: true,
    showValue: true,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas, userEvent }) => {
    const second = canvas.getByRole("radio", { name: "2 of 3" });
    await userEvent.click(second);
    await expect(second).toBeChecked();
  },
};

export const StarYellowLargeThreePointRequiredHideValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "star",
    color: "yellow",
    size: "large",
    count: 3,
    required: true,
    showValue: false,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas, userEvent }) => {
    const second = canvas.getByRole("radio", { name: "2 of 3" });
    await userEvent.click(second);
    await expect(second).toBeChecked();
  },
};

export const StarYellowLargeFivePointPresetShowValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "star",
    color: "yellow",
    size: "large",
    count: 5,
    defaultValue: 3,
    showValue: true,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas, userEvent }) => {
    const second = canvas.getByRole("radio", { name: "2 of 5" });
    await userEvent.click(second);
    await expect(second).toBeChecked();
  },
};

export const StarYellowLargeFivePointPresetHideValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "star",
    color: "yellow",
    size: "large",
    count: 5,
    defaultValue: 3,
    showValue: false,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas, userEvent }) => {
    const second = canvas.getByRole("radio", { name: "2 of 5" });
    await userEvent.click(second);
    await expect(second).toBeChecked();
  },
};

export const StarYellowLargeSevenPointDisabledShowValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "star",
    color: "yellow",
    size: "large",
    count: 7,
    defaultValue: 5,
    disabled: true,
    showValue: true,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas }) => {
    const second = canvas.getByRole("radio", { name: "2 of 7" });
    await expect(second).toBeDisabled();
  },
};

export const StarYellowLargeSevenPointDisabledHideValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "star",
    color: "yellow",
    size: "large",
    count: 7,
    defaultValue: 5,
    disabled: true,
    showValue: false,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas }) => {
    const second = canvas.getByRole("radio", { name: "2 of 7" });
    await expect(second).toBeDisabled();
  },
};

export const StarBlueSmallThreePointRequiredShowValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "star",
    color: "blue",
    size: "small",
    count: 3,
    required: true,
    showValue: true,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas, userEvent }) => {
    const second = canvas.getByRole("radio", { name: "2 of 3" });
    await userEvent.click(second);
    await expect(second).toBeChecked();
  },
};

export const StarBlueSmallThreePointRequiredHideValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "star",
    color: "blue",
    size: "small",
    count: 3,
    required: true,
    showValue: false,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas, userEvent }) => {
    const second = canvas.getByRole("radio", { name: "2 of 3" });
    await userEvent.click(second);
    await expect(second).toBeChecked();
  },
};

export const StarBlueSmallFivePointPresetShowValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "star",
    color: "blue",
    size: "small",
    count: 5,
    defaultValue: 3,
    showValue: true,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas, userEvent }) => {
    const second = canvas.getByRole("radio", { name: "2 of 5" });
    await userEvent.click(second);
    await expect(second).toBeChecked();
  },
};

export const StarBlueSmallFivePointPresetHideValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "star",
    color: "blue",
    size: "small",
    count: 5,
    defaultValue: 3,
    showValue: false,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas, userEvent }) => {
    const second = canvas.getByRole("radio", { name: "2 of 5" });
    await userEvent.click(second);
    await expect(second).toBeChecked();
  },
};

export const StarBlueSmallSevenPointDisabledShowValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "star",
    color: "blue",
    size: "small",
    count: 7,
    defaultValue: 5,
    disabled: true,
    showValue: true,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas }) => {
    const second = canvas.getByRole("radio", { name: "2 of 7" });
    await expect(second).toBeDisabled();
  },
};

export const StarBlueSmallSevenPointDisabledHideValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "star",
    color: "blue",
    size: "small",
    count: 7,
    defaultValue: 5,
    disabled: true,
    showValue: false,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas }) => {
    const second = canvas.getByRole("radio", { name: "2 of 7" });
    await expect(second).toBeDisabled();
  },
};

export const StarBlueMediumThreePointRequiredShowValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "star",
    color: "blue",
    size: "medium",
    count: 3,
    required: true,
    showValue: true,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas, userEvent }) => {
    const second = canvas.getByRole("radio", { name: "2 of 3" });
    await userEvent.click(second);
    await expect(second).toBeChecked();
  },
};

export const StarBlueMediumThreePointRequiredHideValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "star",
    color: "blue",
    size: "medium",
    count: 3,
    required: true,
    showValue: false,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas, userEvent }) => {
    const second = canvas.getByRole("radio", { name: "2 of 3" });
    await userEvent.click(second);
    await expect(second).toBeChecked();
  },
};

export const StarBlueMediumFivePointPresetShowValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "star",
    color: "blue",
    size: "medium",
    count: 5,
    defaultValue: 3,
    showValue: true,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas, userEvent }) => {
    const second = canvas.getByRole("radio", { name: "2 of 5" });
    await userEvent.click(second);
    await expect(second).toBeChecked();
  },
};

export const StarBlueMediumFivePointPresetHideValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "star",
    color: "blue",
    size: "medium",
    count: 5,
    defaultValue: 3,
    showValue: false,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas, userEvent }) => {
    const second = canvas.getByRole("radio", { name: "2 of 5" });
    await userEvent.click(second);
    await expect(second).toBeChecked();
  },
};

export const StarBlueMediumSevenPointDisabledShowValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "star",
    color: "blue",
    size: "medium",
    count: 7,
    defaultValue: 5,
    disabled: true,
    showValue: true,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas }) => {
    const second = canvas.getByRole("radio", { name: "2 of 7" });
    await expect(second).toBeDisabled();
  },
};

export const StarBlueMediumSevenPointDisabledHideValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "star",
    color: "blue",
    size: "medium",
    count: 7,
    defaultValue: 5,
    disabled: true,
    showValue: false,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas }) => {
    const second = canvas.getByRole("radio", { name: "2 of 7" });
    await expect(second).toBeDisabled();
  },
};

export const StarBlueLargeThreePointRequiredShowValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "star",
    color: "blue",
    size: "large",
    count: 3,
    required: true,
    showValue: true,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas, userEvent }) => {
    const second = canvas.getByRole("radio", { name: "2 of 3" });
    await userEvent.click(second);
    await expect(second).toBeChecked();
  },
};

export const StarBlueLargeThreePointRequiredHideValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "star",
    color: "blue",
    size: "large",
    count: 3,
    required: true,
    showValue: false,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas, userEvent }) => {
    const second = canvas.getByRole("radio", { name: "2 of 3" });
    await userEvent.click(second);
    await expect(second).toBeChecked();
  },
};

export const StarBlueLargeFivePointPresetShowValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "star",
    color: "blue",
    size: "large",
    count: 5,
    defaultValue: 3,
    showValue: true,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas, userEvent }) => {
    const second = canvas.getByRole("radio", { name: "2 of 5" });
    await userEvent.click(second);
    await expect(second).toBeChecked();
  },
};

export const StarBlueLargeFivePointPresetHideValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "star",
    color: "blue",
    size: "large",
    count: 5,
    defaultValue: 3,
    showValue: false,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas, userEvent }) => {
    const second = canvas.getByRole("radio", { name: "2 of 5" });
    await userEvent.click(second);
    await expect(second).toBeChecked();
  },
};

export const StarBlueLargeSevenPointDisabledShowValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "star",
    color: "blue",
    size: "large",
    count: 7,
    defaultValue: 5,
    disabled: true,
    showValue: true,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas }) => {
    const second = canvas.getByRole("radio", { name: "2 of 7" });
    await expect(second).toBeDisabled();
  },
};

export const StarBlueLargeSevenPointDisabledHideValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "star",
    color: "blue",
    size: "large",
    count: 7,
    defaultValue: 5,
    disabled: true,
    showValue: false,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas }) => {
    const second = canvas.getByRole("radio", { name: "2 of 7" });
    await expect(second).toBeDisabled();
  },
};

export const StarPinkSmallThreePointRequiredShowValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "star",
    color: "pink",
    size: "small",
    count: 3,
    required: true,
    showValue: true,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas, userEvent }) => {
    const second = canvas.getByRole("radio", { name: "2 of 3" });
    await userEvent.click(second);
    await expect(second).toBeChecked();
  },
};

export const StarPinkSmallThreePointRequiredHideValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "star",
    color: "pink",
    size: "small",
    count: 3,
    required: true,
    showValue: false,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas, userEvent }) => {
    const second = canvas.getByRole("radio", { name: "2 of 3" });
    await userEvent.click(second);
    await expect(second).toBeChecked();
  },
};

export const StarPinkSmallFivePointPresetShowValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "star",
    color: "pink",
    size: "small",
    count: 5,
    defaultValue: 3,
    showValue: true,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas, userEvent }) => {
    const second = canvas.getByRole("radio", { name: "2 of 5" });
    await userEvent.click(second);
    await expect(second).toBeChecked();
  },
};

export const StarPinkSmallFivePointPresetHideValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "star",
    color: "pink",
    size: "small",
    count: 5,
    defaultValue: 3,
    showValue: false,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas, userEvent }) => {
    const second = canvas.getByRole("radio", { name: "2 of 5" });
    await userEvent.click(second);
    await expect(second).toBeChecked();
  },
};

export const StarPinkSmallSevenPointDisabledShowValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "star",
    color: "pink",
    size: "small",
    count: 7,
    defaultValue: 5,
    disabled: true,
    showValue: true,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas }) => {
    const second = canvas.getByRole("radio", { name: "2 of 7" });
    await expect(second).toBeDisabled();
  },
};

export const StarPinkSmallSevenPointDisabledHideValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "star",
    color: "pink",
    size: "small",
    count: 7,
    defaultValue: 5,
    disabled: true,
    showValue: false,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas }) => {
    const second = canvas.getByRole("radio", { name: "2 of 7" });
    await expect(second).toBeDisabled();
  },
};

export const StarPinkMediumThreePointRequiredShowValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "star",
    color: "pink",
    size: "medium",
    count: 3,
    required: true,
    showValue: true,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas, userEvent }) => {
    const second = canvas.getByRole("radio", { name: "2 of 3" });
    await userEvent.click(second);
    await expect(second).toBeChecked();
  },
};

export const StarPinkMediumThreePointRequiredHideValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "star",
    color: "pink",
    size: "medium",
    count: 3,
    required: true,
    showValue: false,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas, userEvent }) => {
    const second = canvas.getByRole("radio", { name: "2 of 3" });
    await userEvent.click(second);
    await expect(second).toBeChecked();
  },
};

export const StarPinkMediumFivePointPresetShowValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "star",
    color: "pink",
    size: "medium",
    count: 5,
    defaultValue: 3,
    showValue: true,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas, userEvent }) => {
    const second = canvas.getByRole("radio", { name: "2 of 5" });
    await userEvent.click(second);
    await expect(second).toBeChecked();
  },
};

export const StarPinkMediumFivePointPresetHideValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "star",
    color: "pink",
    size: "medium",
    count: 5,
    defaultValue: 3,
    showValue: false,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas, userEvent }) => {
    const second = canvas.getByRole("radio", { name: "2 of 5" });
    await userEvent.click(second);
    await expect(second).toBeChecked();
  },
};

export const StarPinkMediumSevenPointDisabledShowValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "star",
    color: "pink",
    size: "medium",
    count: 7,
    defaultValue: 5,
    disabled: true,
    showValue: true,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas }) => {
    const second = canvas.getByRole("radio", { name: "2 of 7" });
    await expect(second).toBeDisabled();
  },
};

export const StarPinkMediumSevenPointDisabledHideValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "star",
    color: "pink",
    size: "medium",
    count: 7,
    defaultValue: 5,
    disabled: true,
    showValue: false,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas }) => {
    const second = canvas.getByRole("radio", { name: "2 of 7" });
    await expect(second).toBeDisabled();
  },
};

export const StarPinkLargeThreePointRequiredShowValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "star",
    color: "pink",
    size: "large",
    count: 3,
    required: true,
    showValue: true,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas, userEvent }) => {
    const second = canvas.getByRole("radio", { name: "2 of 3" });
    await userEvent.click(second);
    await expect(second).toBeChecked();
  },
};

export const StarPinkLargeThreePointRequiredHideValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "star",
    color: "pink",
    size: "large",
    count: 3,
    required: true,
    showValue: false,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas, userEvent }) => {
    const second = canvas.getByRole("radio", { name: "2 of 3" });
    await userEvent.click(second);
    await expect(second).toBeChecked();
  },
};

export const StarPinkLargeFivePointPresetShowValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "star",
    color: "pink",
    size: "large",
    count: 5,
    defaultValue: 3,
    showValue: true,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas, userEvent }) => {
    const second = canvas.getByRole("radio", { name: "2 of 5" });
    await userEvent.click(second);
    await expect(second).toBeChecked();
  },
};

export const StarPinkLargeFivePointPresetHideValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "star",
    color: "pink",
    size: "large",
    count: 5,
    defaultValue: 3,
    showValue: false,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas, userEvent }) => {
    const second = canvas.getByRole("radio", { name: "2 of 5" });
    await userEvent.click(second);
    await expect(second).toBeChecked();
  },
};

export const StarPinkLargeSevenPointDisabledShowValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "star",
    color: "pink",
    size: "large",
    count: 7,
    defaultValue: 5,
    disabled: true,
    showValue: true,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas }) => {
    const second = canvas.getByRole("radio", { name: "2 of 7" });
    await expect(second).toBeDisabled();
  },
};

export const StarPinkLargeSevenPointDisabledHideValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "star",
    color: "pink",
    size: "large",
    count: 7,
    defaultValue: 5,
    disabled: true,
    showValue: false,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas }) => {
    const second = canvas.getByRole("radio", { name: "2 of 7" });
    await expect(second).toBeDisabled();
  },
};

export const StarPurpleSmallThreePointRequiredShowValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "star",
    color: "purple",
    size: "small",
    count: 3,
    required: true,
    showValue: true,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas, userEvent }) => {
    const second = canvas.getByRole("radio", { name: "2 of 3" });
    await userEvent.click(second);
    await expect(second).toBeChecked();
  },
};

export const StarPurpleSmallThreePointRequiredHideValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "star",
    color: "purple",
    size: "small",
    count: 3,
    required: true,
    showValue: false,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas, userEvent }) => {
    const second = canvas.getByRole("radio", { name: "2 of 3" });
    await userEvent.click(second);
    await expect(second).toBeChecked();
  },
};

export const StarPurpleSmallFivePointPresetShowValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "star",
    color: "purple",
    size: "small",
    count: 5,
    defaultValue: 3,
    showValue: true,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas, userEvent }) => {
    const second = canvas.getByRole("radio", { name: "2 of 5" });
    await userEvent.click(second);
    await expect(second).toBeChecked();
  },
};

export const StarPurpleSmallFivePointPresetHideValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "star",
    color: "purple",
    size: "small",
    count: 5,
    defaultValue: 3,
    showValue: false,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas, userEvent }) => {
    const second = canvas.getByRole("radio", { name: "2 of 5" });
    await userEvent.click(second);
    await expect(second).toBeChecked();
  },
};

export const StarPurpleSmallSevenPointDisabledShowValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "star",
    color: "purple",
    size: "small",
    count: 7,
    defaultValue: 5,
    disabled: true,
    showValue: true,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas }) => {
    const second = canvas.getByRole("radio", { name: "2 of 7" });
    await expect(second).toBeDisabled();
  },
};

export const StarPurpleSmallSevenPointDisabledHideValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "star",
    color: "purple",
    size: "small",
    count: 7,
    defaultValue: 5,
    disabled: true,
    showValue: false,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas }) => {
    const second = canvas.getByRole("radio", { name: "2 of 7" });
    await expect(second).toBeDisabled();
  },
};

export const StarPurpleMediumThreePointRequiredShowValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "star",
    color: "purple",
    size: "medium",
    count: 3,
    required: true,
    showValue: true,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas, userEvent }) => {
    const second = canvas.getByRole("radio", { name: "2 of 3" });
    await userEvent.click(second);
    await expect(second).toBeChecked();
  },
};

export const StarPurpleMediumThreePointRequiredHideValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "star",
    color: "purple",
    size: "medium",
    count: 3,
    required: true,
    showValue: false,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas, userEvent }) => {
    const second = canvas.getByRole("radio", { name: "2 of 3" });
    await userEvent.click(second);
    await expect(second).toBeChecked();
  },
};

export const StarPurpleMediumFivePointPresetShowValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "star",
    color: "purple",
    size: "medium",
    count: 5,
    defaultValue: 3,
    showValue: true,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas, userEvent }) => {
    const second = canvas.getByRole("radio", { name: "2 of 5" });
    await userEvent.click(second);
    await expect(second).toBeChecked();
  },
};

export const StarPurpleMediumFivePointPresetHideValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "star",
    color: "purple",
    size: "medium",
    count: 5,
    defaultValue: 3,
    showValue: false,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas, userEvent }) => {
    const second = canvas.getByRole("radio", { name: "2 of 5" });
    await userEvent.click(second);
    await expect(second).toBeChecked();
  },
};

export const StarPurpleMediumSevenPointDisabledShowValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "star",
    color: "purple",
    size: "medium",
    count: 7,
    defaultValue: 5,
    disabled: true,
    showValue: true,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas }) => {
    const second = canvas.getByRole("radio", { name: "2 of 7" });
    await expect(second).toBeDisabled();
  },
};

export const StarPurpleMediumSevenPointDisabledHideValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "star",
    color: "purple",
    size: "medium",
    count: 7,
    defaultValue: 5,
    disabled: true,
    showValue: false,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas }) => {
    const second = canvas.getByRole("radio", { name: "2 of 7" });
    await expect(second).toBeDisabled();
  },
};

export const StarPurpleLargeThreePointRequiredShowValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "star",
    color: "purple",
    size: "large",
    count: 3,
    required: true,
    showValue: true,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas, userEvent }) => {
    const second = canvas.getByRole("radio", { name: "2 of 3" });
    await userEvent.click(second);
    await expect(second).toBeChecked();
  },
};

export const StarPurpleLargeThreePointRequiredHideValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "star",
    color: "purple",
    size: "large",
    count: 3,
    required: true,
    showValue: false,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas, userEvent }) => {
    const second = canvas.getByRole("radio", { name: "2 of 3" });
    await userEvent.click(second);
    await expect(second).toBeChecked();
  },
};

export const StarPurpleLargeFivePointPresetShowValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "star",
    color: "purple",
    size: "large",
    count: 5,
    defaultValue: 3,
    showValue: true,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas, userEvent }) => {
    const second = canvas.getByRole("radio", { name: "2 of 5" });
    await userEvent.click(second);
    await expect(second).toBeChecked();
  },
};

export const StarPurpleLargeFivePointPresetHideValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "star",
    color: "purple",
    size: "large",
    count: 5,
    defaultValue: 3,
    showValue: false,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas, userEvent }) => {
    const second = canvas.getByRole("radio", { name: "2 of 5" });
    await userEvent.click(second);
    await expect(second).toBeChecked();
  },
};

export const StarPurpleLargeSevenPointDisabledShowValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "star",
    color: "purple",
    size: "large",
    count: 7,
    defaultValue: 5,
    disabled: true,
    showValue: true,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas }) => {
    const second = canvas.getByRole("radio", { name: "2 of 7" });
    await expect(second).toBeDisabled();
  },
};

export const StarPurpleLargeSevenPointDisabledHideValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "star",
    color: "purple",
    size: "large",
    count: 7,
    defaultValue: 5,
    disabled: true,
    showValue: false,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas }) => {
    const second = canvas.getByRole("radio", { name: "2 of 7" });
    await expect(second).toBeDisabled();
  },
};

export const HeartYellowSmallThreePointRequiredShowValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "heart",
    color: "yellow",
    size: "small",
    count: 3,
    required: true,
    showValue: true,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas, userEvent }) => {
    const second = canvas.getByRole("radio", { name: "2 of 3" });
    await userEvent.click(second);
    await expect(second).toBeChecked();
  },
};

export const HeartYellowSmallThreePointRequiredHideValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "heart",
    color: "yellow",
    size: "small",
    count: 3,
    required: true,
    showValue: false,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas, userEvent }) => {
    const second = canvas.getByRole("radio", { name: "2 of 3" });
    await userEvent.click(second);
    await expect(second).toBeChecked();
  },
};

export const HeartYellowSmallFivePointPresetShowValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "heart",
    color: "yellow",
    size: "small",
    count: 5,
    defaultValue: 3,
    showValue: true,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas, userEvent }) => {
    const second = canvas.getByRole("radio", { name: "2 of 5" });
    await userEvent.click(second);
    await expect(second).toBeChecked();
  },
};

export const HeartYellowSmallFivePointPresetHideValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "heart",
    color: "yellow",
    size: "small",
    count: 5,
    defaultValue: 3,
    showValue: false,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas, userEvent }) => {
    const second = canvas.getByRole("radio", { name: "2 of 5" });
    await userEvent.click(second);
    await expect(second).toBeChecked();
  },
};

export const HeartYellowSmallSevenPointDisabledShowValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "heart",
    color: "yellow",
    size: "small",
    count: 7,
    defaultValue: 5,
    disabled: true,
    showValue: true,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas }) => {
    const second = canvas.getByRole("radio", { name: "2 of 7" });
    await expect(second).toBeDisabled();
  },
};

export const HeartYellowSmallSevenPointDisabledHideValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "heart",
    color: "yellow",
    size: "small",
    count: 7,
    defaultValue: 5,
    disabled: true,
    showValue: false,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas }) => {
    const second = canvas.getByRole("radio", { name: "2 of 7" });
    await expect(second).toBeDisabled();
  },
};

export const HeartYellowMediumThreePointRequiredShowValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "heart",
    color: "yellow",
    size: "medium",
    count: 3,
    required: true,
    showValue: true,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas, userEvent }) => {
    const second = canvas.getByRole("radio", { name: "2 of 3" });
    await userEvent.click(second);
    await expect(second).toBeChecked();
  },
};

export const HeartYellowMediumThreePointRequiredHideValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "heart",
    color: "yellow",
    size: "medium",
    count: 3,
    required: true,
    showValue: false,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas, userEvent }) => {
    const second = canvas.getByRole("radio", { name: "2 of 3" });
    await userEvent.click(second);
    await expect(second).toBeChecked();
  },
};

export const HeartYellowMediumFivePointPresetShowValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "heart",
    color: "yellow",
    size: "medium",
    count: 5,
    defaultValue: 3,
    showValue: true,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas, userEvent }) => {
    const second = canvas.getByRole("radio", { name: "2 of 5" });
    await userEvent.click(second);
    await expect(second).toBeChecked();
  },
};

export const HeartYellowMediumFivePointPresetHideValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "heart",
    color: "yellow",
    size: "medium",
    count: 5,
    defaultValue: 3,
    showValue: false,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas, userEvent }) => {
    const second = canvas.getByRole("radio", { name: "2 of 5" });
    await userEvent.click(second);
    await expect(second).toBeChecked();
  },
};

export const HeartYellowMediumSevenPointDisabledShowValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "heart",
    color: "yellow",
    size: "medium",
    count: 7,
    defaultValue: 5,
    disabled: true,
    showValue: true,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas }) => {
    const second = canvas.getByRole("radio", { name: "2 of 7" });
    await expect(second).toBeDisabled();
  },
};

export const HeartYellowMediumSevenPointDisabledHideValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "heart",
    color: "yellow",
    size: "medium",
    count: 7,
    defaultValue: 5,
    disabled: true,
    showValue: false,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas }) => {
    const second = canvas.getByRole("radio", { name: "2 of 7" });
    await expect(second).toBeDisabled();
  },
};

export const HeartYellowLargeThreePointRequiredShowValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "heart",
    color: "yellow",
    size: "large",
    count: 3,
    required: true,
    showValue: true,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas, userEvent }) => {
    const second = canvas.getByRole("radio", { name: "2 of 3" });
    await userEvent.click(second);
    await expect(second).toBeChecked();
  },
};

export const HeartYellowLargeThreePointRequiredHideValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "heart",
    color: "yellow",
    size: "large",
    count: 3,
    required: true,
    showValue: false,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas, userEvent }) => {
    const second = canvas.getByRole("radio", { name: "2 of 3" });
    await userEvent.click(second);
    await expect(second).toBeChecked();
  },
};

export const HeartYellowLargeFivePointPresetShowValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "heart",
    color: "yellow",
    size: "large",
    count: 5,
    defaultValue: 3,
    showValue: true,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas, userEvent }) => {
    const second = canvas.getByRole("radio", { name: "2 of 5" });
    await userEvent.click(second);
    await expect(second).toBeChecked();
  },
};

export const HeartYellowLargeFivePointPresetHideValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "heart",
    color: "yellow",
    size: "large",
    count: 5,
    defaultValue: 3,
    showValue: false,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas, userEvent }) => {
    const second = canvas.getByRole("radio", { name: "2 of 5" });
    await userEvent.click(second);
    await expect(second).toBeChecked();
  },
};

export const HeartYellowLargeSevenPointDisabledShowValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "heart",
    color: "yellow",
    size: "large",
    count: 7,
    defaultValue: 5,
    disabled: true,
    showValue: true,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas }) => {
    const second = canvas.getByRole("radio", { name: "2 of 7" });
    await expect(second).toBeDisabled();
  },
};

export const HeartYellowLargeSevenPointDisabledHideValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "heart",
    color: "yellow",
    size: "large",
    count: 7,
    defaultValue: 5,
    disabled: true,
    showValue: false,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas }) => {
    const second = canvas.getByRole("radio", { name: "2 of 7" });
    await expect(second).toBeDisabled();
  },
};

export const HeartBlueSmallThreePointRequiredShowValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "heart",
    color: "blue",
    size: "small",
    count: 3,
    required: true,
    showValue: true,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas, userEvent }) => {
    const second = canvas.getByRole("radio", { name: "2 of 3" });
    await userEvent.click(second);
    await expect(second).toBeChecked();
  },
};

export const HeartBlueSmallThreePointRequiredHideValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "heart",
    color: "blue",
    size: "small",
    count: 3,
    required: true,
    showValue: false,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas, userEvent }) => {
    const second = canvas.getByRole("radio", { name: "2 of 3" });
    await userEvent.click(second);
    await expect(second).toBeChecked();
  },
};

export const HeartBlueSmallFivePointPresetShowValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "heart",
    color: "blue",
    size: "small",
    count: 5,
    defaultValue: 3,
    showValue: true,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas, userEvent }) => {
    const second = canvas.getByRole("radio", { name: "2 of 5" });
    await userEvent.click(second);
    await expect(second).toBeChecked();
  },
};

export const HeartBlueSmallFivePointPresetHideValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "heart",
    color: "blue",
    size: "small",
    count: 5,
    defaultValue: 3,
    showValue: false,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas, userEvent }) => {
    const second = canvas.getByRole("radio", { name: "2 of 5" });
    await userEvent.click(second);
    await expect(second).toBeChecked();
  },
};

export const HeartBlueSmallSevenPointDisabledShowValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "heart",
    color: "blue",
    size: "small",
    count: 7,
    defaultValue: 5,
    disabled: true,
    showValue: true,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas }) => {
    const second = canvas.getByRole("radio", { name: "2 of 7" });
    await expect(second).toBeDisabled();
  },
};

export const HeartBlueSmallSevenPointDisabledHideValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "heart",
    color: "blue",
    size: "small",
    count: 7,
    defaultValue: 5,
    disabled: true,
    showValue: false,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas }) => {
    const second = canvas.getByRole("radio", { name: "2 of 7" });
    await expect(second).toBeDisabled();
  },
};

export const HeartBlueMediumThreePointRequiredShowValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "heart",
    color: "blue",
    size: "medium",
    count: 3,
    required: true,
    showValue: true,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas, userEvent }) => {
    const second = canvas.getByRole("radio", { name: "2 of 3" });
    await userEvent.click(second);
    await expect(second).toBeChecked();
  },
};

export const HeartBlueMediumThreePointRequiredHideValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "heart",
    color: "blue",
    size: "medium",
    count: 3,
    required: true,
    showValue: false,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas, userEvent }) => {
    const second = canvas.getByRole("radio", { name: "2 of 3" });
    await userEvent.click(second);
    await expect(second).toBeChecked();
  },
};

export const HeartBlueMediumFivePointPresetShowValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "heart",
    color: "blue",
    size: "medium",
    count: 5,
    defaultValue: 3,
    showValue: true,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas, userEvent }) => {
    const second = canvas.getByRole("radio", { name: "2 of 5" });
    await userEvent.click(second);
    await expect(second).toBeChecked();
  },
};

export const HeartBlueMediumFivePointPresetHideValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "heart",
    color: "blue",
    size: "medium",
    count: 5,
    defaultValue: 3,
    showValue: false,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas, userEvent }) => {
    const second = canvas.getByRole("radio", { name: "2 of 5" });
    await userEvent.click(second);
    await expect(second).toBeChecked();
  },
};

export const HeartBlueMediumSevenPointDisabledShowValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "heart",
    color: "blue",
    size: "medium",
    count: 7,
    defaultValue: 5,
    disabled: true,
    showValue: true,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas }) => {
    const second = canvas.getByRole("radio", { name: "2 of 7" });
    await expect(second).toBeDisabled();
  },
};

export const HeartBlueMediumSevenPointDisabledHideValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "heart",
    color: "blue",
    size: "medium",
    count: 7,
    defaultValue: 5,
    disabled: true,
    showValue: false,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas }) => {
    const second = canvas.getByRole("radio", { name: "2 of 7" });
    await expect(second).toBeDisabled();
  },
};

export const HeartBlueLargeThreePointRequiredShowValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "heart",
    color: "blue",
    size: "large",
    count: 3,
    required: true,
    showValue: true,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas, userEvent }) => {
    const second = canvas.getByRole("radio", { name: "2 of 3" });
    await userEvent.click(second);
    await expect(second).toBeChecked();
  },
};

export const HeartBlueLargeThreePointRequiredHideValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "heart",
    color: "blue",
    size: "large",
    count: 3,
    required: true,
    showValue: false,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas, userEvent }) => {
    const second = canvas.getByRole("radio", { name: "2 of 3" });
    await userEvent.click(second);
    await expect(second).toBeChecked();
  },
};

export const HeartBlueLargeFivePointPresetShowValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "heart",
    color: "blue",
    size: "large",
    count: 5,
    defaultValue: 3,
    showValue: true,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas, userEvent }) => {
    const second = canvas.getByRole("radio", { name: "2 of 5" });
    await userEvent.click(second);
    await expect(second).toBeChecked();
  },
};

export const HeartBlueLargeFivePointPresetHideValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "heart",
    color: "blue",
    size: "large",
    count: 5,
    defaultValue: 3,
    showValue: false,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas, userEvent }) => {
    const second = canvas.getByRole("radio", { name: "2 of 5" });
    await userEvent.click(second);
    await expect(second).toBeChecked();
  },
};

export const HeartBlueLargeSevenPointDisabledShowValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "heart",
    color: "blue",
    size: "large",
    count: 7,
    defaultValue: 5,
    disabled: true,
    showValue: true,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas }) => {
    const second = canvas.getByRole("radio", { name: "2 of 7" });
    await expect(second).toBeDisabled();
  },
};

export const HeartBlueLargeSevenPointDisabledHideValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "heart",
    color: "blue",
    size: "large",
    count: 7,
    defaultValue: 5,
    disabled: true,
    showValue: false,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas }) => {
    const second = canvas.getByRole("radio", { name: "2 of 7" });
    await expect(second).toBeDisabled();
  },
};

export const HeartPinkSmallThreePointRequiredShowValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "heart",
    color: "pink",
    size: "small",
    count: 3,
    required: true,
    showValue: true,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas, userEvent }) => {
    const second = canvas.getByRole("radio", { name: "2 of 3" });
    await userEvent.click(second);
    await expect(second).toBeChecked();
  },
};

export const HeartPinkSmallThreePointRequiredHideValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "heart",
    color: "pink",
    size: "small",
    count: 3,
    required: true,
    showValue: false,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas, userEvent }) => {
    const second = canvas.getByRole("radio", { name: "2 of 3" });
    await userEvent.click(second);
    await expect(second).toBeChecked();
  },
};

export const HeartPinkSmallFivePointPresetShowValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "heart",
    color: "pink",
    size: "small",
    count: 5,
    defaultValue: 3,
    showValue: true,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas, userEvent }) => {
    const second = canvas.getByRole("radio", { name: "2 of 5" });
    await userEvent.click(second);
    await expect(second).toBeChecked();
  },
};

export const HeartPinkSmallFivePointPresetHideValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "heart",
    color: "pink",
    size: "small",
    count: 5,
    defaultValue: 3,
    showValue: false,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas, userEvent }) => {
    const second = canvas.getByRole("radio", { name: "2 of 5" });
    await userEvent.click(second);
    await expect(second).toBeChecked();
  },
};

export const HeartPinkSmallSevenPointDisabledShowValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "heart",
    color: "pink",
    size: "small",
    count: 7,
    defaultValue: 5,
    disabled: true,
    showValue: true,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas }) => {
    const second = canvas.getByRole("radio", { name: "2 of 7" });
    await expect(second).toBeDisabled();
  },
};

export const HeartPinkSmallSevenPointDisabledHideValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "heart",
    color: "pink",
    size: "small",
    count: 7,
    defaultValue: 5,
    disabled: true,
    showValue: false,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas }) => {
    const second = canvas.getByRole("radio", { name: "2 of 7" });
    await expect(second).toBeDisabled();
  },
};

export const HeartPinkMediumThreePointRequiredShowValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "heart",
    color: "pink",
    size: "medium",
    count: 3,
    required: true,
    showValue: true,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas, userEvent }) => {
    const second = canvas.getByRole("radio", { name: "2 of 3" });
    await userEvent.click(second);
    await expect(second).toBeChecked();
  },
};

export const HeartPinkMediumThreePointRequiredHideValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "heart",
    color: "pink",
    size: "medium",
    count: 3,
    required: true,
    showValue: false,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas, userEvent }) => {
    const second = canvas.getByRole("radio", { name: "2 of 3" });
    await userEvent.click(second);
    await expect(second).toBeChecked();
  },
};

export const HeartPinkMediumFivePointPresetShowValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "heart",
    color: "pink",
    size: "medium",
    count: 5,
    defaultValue: 3,
    showValue: true,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas, userEvent }) => {
    const second = canvas.getByRole("radio", { name: "2 of 5" });
    await userEvent.click(second);
    await expect(second).toBeChecked();
  },
};

export const HeartPinkMediumFivePointPresetHideValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "heart",
    color: "pink",
    size: "medium",
    count: 5,
    defaultValue: 3,
    showValue: false,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas, userEvent }) => {
    const second = canvas.getByRole("radio", { name: "2 of 5" });
    await userEvent.click(second);
    await expect(second).toBeChecked();
  },
};

export const HeartPinkMediumSevenPointDisabledShowValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "heart",
    color: "pink",
    size: "medium",
    count: 7,
    defaultValue: 5,
    disabled: true,
    showValue: true,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas }) => {
    const second = canvas.getByRole("radio", { name: "2 of 7" });
    await expect(second).toBeDisabled();
  },
};

export const HeartPinkMediumSevenPointDisabledHideValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "heart",
    color: "pink",
    size: "medium",
    count: 7,
    defaultValue: 5,
    disabled: true,
    showValue: false,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas }) => {
    const second = canvas.getByRole("radio", { name: "2 of 7" });
    await expect(second).toBeDisabled();
  },
};

export const HeartPinkLargeThreePointRequiredShowValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "heart",
    color: "pink",
    size: "large",
    count: 3,
    required: true,
    showValue: true,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas, userEvent }) => {
    const second = canvas.getByRole("radio", { name: "2 of 3" });
    await userEvent.click(second);
    await expect(second).toBeChecked();
  },
};

export const HeartPinkLargeThreePointRequiredHideValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "heart",
    color: "pink",
    size: "large",
    count: 3,
    required: true,
    showValue: false,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas, userEvent }) => {
    const second = canvas.getByRole("radio", { name: "2 of 3" });
    await userEvent.click(second);
    await expect(second).toBeChecked();
  },
};

export const HeartPinkLargeFivePointPresetShowValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "heart",
    color: "pink",
    size: "large",
    count: 5,
    defaultValue: 3,
    showValue: true,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas, userEvent }) => {
    const second = canvas.getByRole("radio", { name: "2 of 5" });
    await userEvent.click(second);
    await expect(second).toBeChecked();
  },
};

export const HeartPinkLargeFivePointPresetHideValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "heart",
    color: "pink",
    size: "large",
    count: 5,
    defaultValue: 3,
    showValue: false,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas, userEvent }) => {
    const second = canvas.getByRole("radio", { name: "2 of 5" });
    await userEvent.click(second);
    await expect(second).toBeChecked();
  },
};

export const HeartPinkLargeSevenPointDisabledShowValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "heart",
    color: "pink",
    size: "large",
    count: 7,
    defaultValue: 5,
    disabled: true,
    showValue: true,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas }) => {
    const second = canvas.getByRole("radio", { name: "2 of 7" });
    await expect(second).toBeDisabled();
  },
};

export const HeartPinkLargeSevenPointDisabledHideValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "heart",
    color: "pink",
    size: "large",
    count: 7,
    defaultValue: 5,
    disabled: true,
    showValue: false,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas }) => {
    const second = canvas.getByRole("radio", { name: "2 of 7" });
    await expect(second).toBeDisabled();
  },
};

export const HeartPurpleSmallThreePointRequiredShowValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "heart",
    color: "purple",
    size: "small",
    count: 3,
    required: true,
    showValue: true,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas, userEvent }) => {
    const second = canvas.getByRole("radio", { name: "2 of 3" });
    await userEvent.click(second);
    await expect(second).toBeChecked();
  },
};

export const HeartPurpleSmallThreePointRequiredHideValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "heart",
    color: "purple",
    size: "small",
    count: 3,
    required: true,
    showValue: false,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas, userEvent }) => {
    const second = canvas.getByRole("radio", { name: "2 of 3" });
    await userEvent.click(second);
    await expect(second).toBeChecked();
  },
};

export const HeartPurpleSmallFivePointPresetShowValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "heart",
    color: "purple",
    size: "small",
    count: 5,
    defaultValue: 3,
    showValue: true,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas, userEvent }) => {
    const second = canvas.getByRole("radio", { name: "2 of 5" });
    await userEvent.click(second);
    await expect(second).toBeChecked();
  },
};

export const HeartPurpleSmallFivePointPresetHideValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "heart",
    color: "purple",
    size: "small",
    count: 5,
    defaultValue: 3,
    showValue: false,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas, userEvent }) => {
    const second = canvas.getByRole("radio", { name: "2 of 5" });
    await userEvent.click(second);
    await expect(second).toBeChecked();
  },
};

export const HeartPurpleSmallSevenPointDisabledShowValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "heart",
    color: "purple",
    size: "small",
    count: 7,
    defaultValue: 5,
    disabled: true,
    showValue: true,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas }) => {
    const second = canvas.getByRole("radio", { name: "2 of 7" });
    await expect(second).toBeDisabled();
  },
};

export const HeartPurpleSmallSevenPointDisabledHideValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "heart",
    color: "purple",
    size: "small",
    count: 7,
    defaultValue: 5,
    disabled: true,
    showValue: false,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas }) => {
    const second = canvas.getByRole("radio", { name: "2 of 7" });
    await expect(second).toBeDisabled();
  },
};

export const HeartPurpleMediumThreePointRequiredShowValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "heart",
    color: "purple",
    size: "medium",
    count: 3,
    required: true,
    showValue: true,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas, userEvent }) => {
    const second = canvas.getByRole("radio", { name: "2 of 3" });
    await userEvent.click(second);
    await expect(second).toBeChecked();
  },
};

export const HeartPurpleMediumThreePointRequiredHideValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "heart",
    color: "purple",
    size: "medium",
    count: 3,
    required: true,
    showValue: false,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas, userEvent }) => {
    const second = canvas.getByRole("radio", { name: "2 of 3" });
    await userEvent.click(second);
    await expect(second).toBeChecked();
  },
};

export const HeartPurpleMediumFivePointPresetShowValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "heart",
    color: "purple",
    size: "medium",
    count: 5,
    defaultValue: 3,
    showValue: true,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas, userEvent }) => {
    const second = canvas.getByRole("radio", { name: "2 of 5" });
    await userEvent.click(second);
    await expect(second).toBeChecked();
  },
};

export const HeartPurpleMediumFivePointPresetHideValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "heart",
    color: "purple",
    size: "medium",
    count: 5,
    defaultValue: 3,
    showValue: false,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas, userEvent }) => {
    const second = canvas.getByRole("radio", { name: "2 of 5" });
    await userEvent.click(second);
    await expect(second).toBeChecked();
  },
};

export const HeartPurpleMediumSevenPointDisabledShowValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "heart",
    color: "purple",
    size: "medium",
    count: 7,
    defaultValue: 5,
    disabled: true,
    showValue: true,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas }) => {
    const second = canvas.getByRole("radio", { name: "2 of 7" });
    await expect(second).toBeDisabled();
  },
};

export const HeartPurpleMediumSevenPointDisabledHideValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "heart",
    color: "purple",
    size: "medium",
    count: 7,
    defaultValue: 5,
    disabled: true,
    showValue: false,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas }) => {
    const second = canvas.getByRole("radio", { name: "2 of 7" });
    await expect(second).toBeDisabled();
  },
};

export const HeartPurpleLargeThreePointRequiredShowValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "heart",
    color: "purple",
    size: "large",
    count: 3,
    required: true,
    showValue: true,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas, userEvent }) => {
    const second = canvas.getByRole("radio", { name: "2 of 3" });
    await userEvent.click(second);
    await expect(second).toBeChecked();
  },
};

export const HeartPurpleLargeThreePointRequiredHideValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "heart",
    color: "purple",
    size: "large",
    count: 3,
    required: true,
    showValue: false,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas, userEvent }) => {
    const second = canvas.getByRole("radio", { name: "2 of 3" });
    await userEvent.click(second);
    await expect(second).toBeChecked();
  },
};

export const HeartPurpleLargeFivePointPresetShowValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "heart",
    color: "purple",
    size: "large",
    count: 5,
    defaultValue: 3,
    showValue: true,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas, userEvent }) => {
    const second = canvas.getByRole("radio", { name: "2 of 5" });
    await userEvent.click(second);
    await expect(second).toBeChecked();
  },
};

export const HeartPurpleLargeFivePointPresetHideValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "heart",
    color: "purple",
    size: "large",
    count: 5,
    defaultValue: 3,
    showValue: false,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas, userEvent }) => {
    const second = canvas.getByRole("radio", { name: "2 of 5" });
    await userEvent.click(second);
    await expect(second).toBeChecked();
  },
};

export const HeartPurpleLargeSevenPointDisabledShowValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "heart",
    color: "purple",
    size: "large",
    count: 7,
    defaultValue: 5,
    disabled: true,
    showValue: true,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas }) => {
    const second = canvas.getByRole("radio", { name: "2 of 7" });
    await expect(second).toBeDisabled();
  },
};

export const HeartPurpleLargeSevenPointDisabledHideValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "heart",
    color: "purple",
    size: "large",
    count: 7,
    defaultValue: 5,
    disabled: true,
    showValue: false,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas }) => {
    const second = canvas.getByRole("radio", { name: "2 of 7" });
    await expect(second).toBeDisabled();
  },
};

export const CircleYellowSmallThreePointRequiredShowValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "circle",
    color: "yellow",
    size: "small",
    count: 3,
    required: true,
    showValue: true,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas, userEvent }) => {
    const second = canvas.getByRole("radio", { name: "2 of 3" });
    await userEvent.click(second);
    await expect(second).toBeChecked();
  },
};

export const CircleYellowSmallThreePointRequiredHideValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "circle",
    color: "yellow",
    size: "small",
    count: 3,
    required: true,
    showValue: false,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas, userEvent }) => {
    const second = canvas.getByRole("radio", { name: "2 of 3" });
    await userEvent.click(second);
    await expect(second).toBeChecked();
  },
};

export const CircleYellowSmallFivePointPresetShowValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "circle",
    color: "yellow",
    size: "small",
    count: 5,
    defaultValue: 3,
    showValue: true,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas, userEvent }) => {
    const second = canvas.getByRole("radio", { name: "2 of 5" });
    await userEvent.click(second);
    await expect(second).toBeChecked();
  },
};

export const CircleYellowSmallFivePointPresetHideValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "circle",
    color: "yellow",
    size: "small",
    count: 5,
    defaultValue: 3,
    showValue: false,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas, userEvent }) => {
    const second = canvas.getByRole("radio", { name: "2 of 5" });
    await userEvent.click(second);
    await expect(second).toBeChecked();
  },
};

export const CircleYellowSmallSevenPointDisabledShowValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "circle",
    color: "yellow",
    size: "small",
    count: 7,
    defaultValue: 5,
    disabled: true,
    showValue: true,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas }) => {
    const second = canvas.getByRole("radio", { name: "2 of 7" });
    await expect(second).toBeDisabled();
  },
};

export const CircleYellowSmallSevenPointDisabledHideValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "circle",
    color: "yellow",
    size: "small",
    count: 7,
    defaultValue: 5,
    disabled: true,
    showValue: false,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas }) => {
    const second = canvas.getByRole("radio", { name: "2 of 7" });
    await expect(second).toBeDisabled();
  },
};

export const CircleYellowMediumThreePointRequiredShowValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "circle",
    color: "yellow",
    size: "medium",
    count: 3,
    required: true,
    showValue: true,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas, userEvent }) => {
    const second = canvas.getByRole("radio", { name: "2 of 3" });
    await userEvent.click(second);
    await expect(second).toBeChecked();
  },
};

export const CircleYellowMediumThreePointRequiredHideValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "circle",
    color: "yellow",
    size: "medium",
    count: 3,
    required: true,
    showValue: false,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas, userEvent }) => {
    const second = canvas.getByRole("radio", { name: "2 of 3" });
    await userEvent.click(second);
    await expect(second).toBeChecked();
  },
};

export const CircleYellowMediumFivePointPresetShowValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "circle",
    color: "yellow",
    size: "medium",
    count: 5,
    defaultValue: 3,
    showValue: true,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas, userEvent }) => {
    const second = canvas.getByRole("radio", { name: "2 of 5" });
    await userEvent.click(second);
    await expect(second).toBeChecked();
  },
};

export const CircleYellowMediumFivePointPresetHideValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "circle",
    color: "yellow",
    size: "medium",
    count: 5,
    defaultValue: 3,
    showValue: false,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas, userEvent }) => {
    const second = canvas.getByRole("radio", { name: "2 of 5" });
    await userEvent.click(second);
    await expect(second).toBeChecked();
  },
};

export const CircleYellowMediumSevenPointDisabledShowValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "circle",
    color: "yellow",
    size: "medium",
    count: 7,
    defaultValue: 5,
    disabled: true,
    showValue: true,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas }) => {
    const second = canvas.getByRole("radio", { name: "2 of 7" });
    await expect(second).toBeDisabled();
  },
};

export const CircleYellowMediumSevenPointDisabledHideValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "circle",
    color: "yellow",
    size: "medium",
    count: 7,
    defaultValue: 5,
    disabled: true,
    showValue: false,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas }) => {
    const second = canvas.getByRole("radio", { name: "2 of 7" });
    await expect(second).toBeDisabled();
  },
};

export const CircleYellowLargeThreePointRequiredShowValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "circle",
    color: "yellow",
    size: "large",
    count: 3,
    required: true,
    showValue: true,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas, userEvent }) => {
    const second = canvas.getByRole("radio", { name: "2 of 3" });
    await userEvent.click(second);
    await expect(second).toBeChecked();
  },
};

export const CircleYellowLargeThreePointRequiredHideValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "circle",
    color: "yellow",
    size: "large",
    count: 3,
    required: true,
    showValue: false,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas, userEvent }) => {
    const second = canvas.getByRole("radio", { name: "2 of 3" });
    await userEvent.click(second);
    await expect(second).toBeChecked();
  },
};

export const CircleYellowLargeFivePointPresetShowValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "circle",
    color: "yellow",
    size: "large",
    count: 5,
    defaultValue: 3,
    showValue: true,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas, userEvent }) => {
    const second = canvas.getByRole("radio", { name: "2 of 5" });
    await userEvent.click(second);
    await expect(second).toBeChecked();
  },
};

export const CircleYellowLargeFivePointPresetHideValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "circle",
    color: "yellow",
    size: "large",
    count: 5,
    defaultValue: 3,
    showValue: false,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas, userEvent }) => {
    const second = canvas.getByRole("radio", { name: "2 of 5" });
    await userEvent.click(second);
    await expect(second).toBeChecked();
  },
};

export const CircleYellowLargeSevenPointDisabledShowValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "circle",
    color: "yellow",
    size: "large",
    count: 7,
    defaultValue: 5,
    disabled: true,
    showValue: true,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas }) => {
    const second = canvas.getByRole("radio", { name: "2 of 7" });
    await expect(second).toBeDisabled();
  },
};

export const CircleYellowLargeSevenPointDisabledHideValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "circle",
    color: "yellow",
    size: "large",
    count: 7,
    defaultValue: 5,
    disabled: true,
    showValue: false,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas }) => {
    const second = canvas.getByRole("radio", { name: "2 of 7" });
    await expect(second).toBeDisabled();
  },
};

export const CircleBlueSmallThreePointRequiredShowValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "circle",
    color: "blue",
    size: "small",
    count: 3,
    required: true,
    showValue: true,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas, userEvent }) => {
    const second = canvas.getByRole("radio", { name: "2 of 3" });
    await userEvent.click(second);
    await expect(second).toBeChecked();
  },
};

export const CircleBlueSmallThreePointRequiredHideValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "circle",
    color: "blue",
    size: "small",
    count: 3,
    required: true,
    showValue: false,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas, userEvent }) => {
    const second = canvas.getByRole("radio", { name: "2 of 3" });
    await userEvent.click(second);
    await expect(second).toBeChecked();
  },
};

export const CircleBlueSmallFivePointPresetShowValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "circle",
    color: "blue",
    size: "small",
    count: 5,
    defaultValue: 3,
    showValue: true,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas, userEvent }) => {
    const second = canvas.getByRole("radio", { name: "2 of 5" });
    await userEvent.click(second);
    await expect(second).toBeChecked();
  },
};

export const CircleBlueSmallFivePointPresetHideValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "circle",
    color: "blue",
    size: "small",
    count: 5,
    defaultValue: 3,
    showValue: false,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas, userEvent }) => {
    const second = canvas.getByRole("radio", { name: "2 of 5" });
    await userEvent.click(second);
    await expect(second).toBeChecked();
  },
};

export const CircleBlueSmallSevenPointDisabledShowValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "circle",
    color: "blue",
    size: "small",
    count: 7,
    defaultValue: 5,
    disabled: true,
    showValue: true,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas }) => {
    const second = canvas.getByRole("radio", { name: "2 of 7" });
    await expect(second).toBeDisabled();
  },
};

export const CircleBlueSmallSevenPointDisabledHideValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "circle",
    color: "blue",
    size: "small",
    count: 7,
    defaultValue: 5,
    disabled: true,
    showValue: false,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas }) => {
    const second = canvas.getByRole("radio", { name: "2 of 7" });
    await expect(second).toBeDisabled();
  },
};

export const CircleBlueMediumThreePointRequiredShowValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "circle",
    color: "blue",
    size: "medium",
    count: 3,
    required: true,
    showValue: true,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas, userEvent }) => {
    const second = canvas.getByRole("radio", { name: "2 of 3" });
    await userEvent.click(second);
    await expect(second).toBeChecked();
  },
};

export const CircleBlueMediumThreePointRequiredHideValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "circle",
    color: "blue",
    size: "medium",
    count: 3,
    required: true,
    showValue: false,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas, userEvent }) => {
    const second = canvas.getByRole("radio", { name: "2 of 3" });
    await userEvent.click(second);
    await expect(second).toBeChecked();
  },
};

export const CircleBlueMediumFivePointPresetShowValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "circle",
    color: "blue",
    size: "medium",
    count: 5,
    defaultValue: 3,
    showValue: true,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas, userEvent }) => {
    const second = canvas.getByRole("radio", { name: "2 of 5" });
    await userEvent.click(second);
    await expect(second).toBeChecked();
  },
};

export const CircleBlueMediumFivePointPresetHideValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "circle",
    color: "blue",
    size: "medium",
    count: 5,
    defaultValue: 3,
    showValue: false,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas, userEvent }) => {
    const second = canvas.getByRole("radio", { name: "2 of 5" });
    await userEvent.click(second);
    await expect(second).toBeChecked();
  },
};

export const CircleBlueMediumSevenPointDisabledShowValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "circle",
    color: "blue",
    size: "medium",
    count: 7,
    defaultValue: 5,
    disabled: true,
    showValue: true,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas }) => {
    const second = canvas.getByRole("radio", { name: "2 of 7" });
    await expect(second).toBeDisabled();
  },
};

export const CircleBlueMediumSevenPointDisabledHideValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "circle",
    color: "blue",
    size: "medium",
    count: 7,
    defaultValue: 5,
    disabled: true,
    showValue: false,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas }) => {
    const second = canvas.getByRole("radio", { name: "2 of 7" });
    await expect(second).toBeDisabled();
  },
};

export const CircleBlueLargeThreePointRequiredShowValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "circle",
    color: "blue",
    size: "large",
    count: 3,
    required: true,
    showValue: true,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas, userEvent }) => {
    const second = canvas.getByRole("radio", { name: "2 of 3" });
    await userEvent.click(second);
    await expect(second).toBeChecked();
  },
};

export const CircleBlueLargeThreePointRequiredHideValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "circle",
    color: "blue",
    size: "large",
    count: 3,
    required: true,
    showValue: false,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas, userEvent }) => {
    const second = canvas.getByRole("radio", { name: "2 of 3" });
    await userEvent.click(second);
    await expect(second).toBeChecked();
  },
};

export const CircleBlueLargeFivePointPresetShowValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "circle",
    color: "blue",
    size: "large",
    count: 5,
    defaultValue: 3,
    showValue: true,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas, userEvent }) => {
    const second = canvas.getByRole("radio", { name: "2 of 5" });
    await userEvent.click(second);
    await expect(second).toBeChecked();
  },
};

export const CircleBlueLargeFivePointPresetHideValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "circle",
    color: "blue",
    size: "large",
    count: 5,
    defaultValue: 3,
    showValue: false,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas, userEvent }) => {
    const second = canvas.getByRole("radio", { name: "2 of 5" });
    await userEvent.click(second);
    await expect(second).toBeChecked();
  },
};

export const CircleBlueLargeSevenPointDisabledShowValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "circle",
    color: "blue",
    size: "large",
    count: 7,
    defaultValue: 5,
    disabled: true,
    showValue: true,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas }) => {
    const second = canvas.getByRole("radio", { name: "2 of 7" });
    await expect(second).toBeDisabled();
  },
};

export const CircleBlueLargeSevenPointDisabledHideValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "circle",
    color: "blue",
    size: "large",
    count: 7,
    defaultValue: 5,
    disabled: true,
    showValue: false,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas }) => {
    const second = canvas.getByRole("radio", { name: "2 of 7" });
    await expect(second).toBeDisabled();
  },
};

export const CirclePinkSmallThreePointRequiredShowValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "circle",
    color: "pink",
    size: "small",
    count: 3,
    required: true,
    showValue: true,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas, userEvent }) => {
    const second = canvas.getByRole("radio", { name: "2 of 3" });
    await userEvent.click(second);
    await expect(second).toBeChecked();
  },
};

export const CirclePinkSmallThreePointRequiredHideValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "circle",
    color: "pink",
    size: "small",
    count: 3,
    required: true,
    showValue: false,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas, userEvent }) => {
    const second = canvas.getByRole("radio", { name: "2 of 3" });
    await userEvent.click(second);
    await expect(second).toBeChecked();
  },
};

export const CirclePinkSmallFivePointPresetShowValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "circle",
    color: "pink",
    size: "small",
    count: 5,
    defaultValue: 3,
    showValue: true,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas, userEvent }) => {
    const second = canvas.getByRole("radio", { name: "2 of 5" });
    await userEvent.click(second);
    await expect(second).toBeChecked();
  },
};

export const CirclePinkSmallFivePointPresetHideValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "circle",
    color: "pink",
    size: "small",
    count: 5,
    defaultValue: 3,
    showValue: false,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas, userEvent }) => {
    const second = canvas.getByRole("radio", { name: "2 of 5" });
    await userEvent.click(second);
    await expect(second).toBeChecked();
  },
};

export const CirclePinkSmallSevenPointDisabledShowValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "circle",
    color: "pink",
    size: "small",
    count: 7,
    defaultValue: 5,
    disabled: true,
    showValue: true,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas }) => {
    const second = canvas.getByRole("radio", { name: "2 of 7" });
    await expect(second).toBeDisabled();
  },
};

export const CirclePinkSmallSevenPointDisabledHideValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "circle",
    color: "pink",
    size: "small",
    count: 7,
    defaultValue: 5,
    disabled: true,
    showValue: false,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas }) => {
    const second = canvas.getByRole("radio", { name: "2 of 7" });
    await expect(second).toBeDisabled();
  },
};

export const CirclePinkMediumThreePointRequiredShowValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "circle",
    color: "pink",
    size: "medium",
    count: 3,
    required: true,
    showValue: true,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas, userEvent }) => {
    const second = canvas.getByRole("radio", { name: "2 of 3" });
    await userEvent.click(second);
    await expect(second).toBeChecked();
  },
};

export const CirclePinkMediumThreePointRequiredHideValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "circle",
    color: "pink",
    size: "medium",
    count: 3,
    required: true,
    showValue: false,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas, userEvent }) => {
    const second = canvas.getByRole("radio", { name: "2 of 3" });
    await userEvent.click(second);
    await expect(second).toBeChecked();
  },
};

export const CirclePinkMediumFivePointPresetShowValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "circle",
    color: "pink",
    size: "medium",
    count: 5,
    defaultValue: 3,
    showValue: true,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas, userEvent }) => {
    const second = canvas.getByRole("radio", { name: "2 of 5" });
    await userEvent.click(second);
    await expect(second).toBeChecked();
  },
};

export const CirclePinkMediumFivePointPresetHideValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "circle",
    color: "pink",
    size: "medium",
    count: 5,
    defaultValue: 3,
    showValue: false,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas, userEvent }) => {
    const second = canvas.getByRole("radio", { name: "2 of 5" });
    await userEvent.click(second);
    await expect(second).toBeChecked();
  },
};

export const CirclePinkMediumSevenPointDisabledShowValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "circle",
    color: "pink",
    size: "medium",
    count: 7,
    defaultValue: 5,
    disabled: true,
    showValue: true,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas }) => {
    const second = canvas.getByRole("radio", { name: "2 of 7" });
    await expect(second).toBeDisabled();
  },
};

export const CirclePinkMediumSevenPointDisabledHideValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "circle",
    color: "pink",
    size: "medium",
    count: 7,
    defaultValue: 5,
    disabled: true,
    showValue: false,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas }) => {
    const second = canvas.getByRole("radio", { name: "2 of 7" });
    await expect(second).toBeDisabled();
  },
};

export const CirclePinkLargeThreePointRequiredShowValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "circle",
    color: "pink",
    size: "large",
    count: 3,
    required: true,
    showValue: true,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas, userEvent }) => {
    const second = canvas.getByRole("radio", { name: "2 of 3" });
    await userEvent.click(second);
    await expect(second).toBeChecked();
  },
};

export const CirclePinkLargeThreePointRequiredHideValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "circle",
    color: "pink",
    size: "large",
    count: 3,
    required: true,
    showValue: false,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas, userEvent }) => {
    const second = canvas.getByRole("radio", { name: "2 of 3" });
    await userEvent.click(second);
    await expect(second).toBeChecked();
  },
};

export const CirclePinkLargeFivePointPresetShowValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "circle",
    color: "pink",
    size: "large",
    count: 5,
    defaultValue: 3,
    showValue: true,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas, userEvent }) => {
    const second = canvas.getByRole("radio", { name: "2 of 5" });
    await userEvent.click(second);
    await expect(second).toBeChecked();
  },
};

export const CirclePinkLargeFivePointPresetHideValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "circle",
    color: "pink",
    size: "large",
    count: 5,
    defaultValue: 3,
    showValue: false,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas, userEvent }) => {
    const second = canvas.getByRole("radio", { name: "2 of 5" });
    await userEvent.click(second);
    await expect(second).toBeChecked();
  },
};

export const CirclePinkLargeSevenPointDisabledShowValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "circle",
    color: "pink",
    size: "large",
    count: 7,
    defaultValue: 5,
    disabled: true,
    showValue: true,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas }) => {
    const second = canvas.getByRole("radio", { name: "2 of 7" });
    await expect(second).toBeDisabled();
  },
};

export const CirclePinkLargeSevenPointDisabledHideValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "circle",
    color: "pink",
    size: "large",
    count: 7,
    defaultValue: 5,
    disabled: true,
    showValue: false,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas }) => {
    const second = canvas.getByRole("radio", { name: "2 of 7" });
    await expect(second).toBeDisabled();
  },
};

export const CirclePurpleSmallThreePointRequiredShowValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "circle",
    color: "purple",
    size: "small",
    count: 3,
    required: true,
    showValue: true,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas, userEvent }) => {
    const second = canvas.getByRole("radio", { name: "2 of 3" });
    await userEvent.click(second);
    await expect(second).toBeChecked();
  },
};

export const CirclePurpleSmallThreePointRequiredHideValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "circle",
    color: "purple",
    size: "small",
    count: 3,
    required: true,
    showValue: false,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas, userEvent }) => {
    const second = canvas.getByRole("radio", { name: "2 of 3" });
    await userEvent.click(second);
    await expect(second).toBeChecked();
  },
};

export const CirclePurpleSmallFivePointPresetShowValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "circle",
    color: "purple",
    size: "small",
    count: 5,
    defaultValue: 3,
    showValue: true,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas, userEvent }) => {
    const second = canvas.getByRole("radio", { name: "2 of 5" });
    await userEvent.click(second);
    await expect(second).toBeChecked();
  },
};

export const CirclePurpleSmallFivePointPresetHideValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "circle",
    color: "purple",
    size: "small",
    count: 5,
    defaultValue: 3,
    showValue: false,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas, userEvent }) => {
    const second = canvas.getByRole("radio", { name: "2 of 5" });
    await userEvent.click(second);
    await expect(second).toBeChecked();
  },
};

export const CirclePurpleSmallSevenPointDisabledShowValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "circle",
    color: "purple",
    size: "small",
    count: 7,
    defaultValue: 5,
    disabled: true,
    showValue: true,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas }) => {
    const second = canvas.getByRole("radio", { name: "2 of 7" });
    await expect(second).toBeDisabled();
  },
};

export const CirclePurpleSmallSevenPointDisabledHideValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "circle",
    color: "purple",
    size: "small",
    count: 7,
    defaultValue: 5,
    disabled: true,
    showValue: false,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas }) => {
    const second = canvas.getByRole("radio", { name: "2 of 7" });
    await expect(second).toBeDisabled();
  },
};

export const CirclePurpleMediumThreePointRequiredShowValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "circle",
    color: "purple",
    size: "medium",
    count: 3,
    required: true,
    showValue: true,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas, userEvent }) => {
    const second = canvas.getByRole("radio", { name: "2 of 3" });
    await userEvent.click(second);
    await expect(second).toBeChecked();
  },
};

export const CirclePurpleMediumThreePointRequiredHideValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "circle",
    color: "purple",
    size: "medium",
    count: 3,
    required: true,
    showValue: false,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas, userEvent }) => {
    const second = canvas.getByRole("radio", { name: "2 of 3" });
    await userEvent.click(second);
    await expect(second).toBeChecked();
  },
};

export const CirclePurpleMediumFivePointPresetShowValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "circle",
    color: "purple",
    size: "medium",
    count: 5,
    defaultValue: 3,
    showValue: true,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas, userEvent }) => {
    const second = canvas.getByRole("radio", { name: "2 of 5" });
    await userEvent.click(second);
    await expect(second).toBeChecked();
  },
};

export const CirclePurpleMediumFivePointPresetHideValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "circle",
    color: "purple",
    size: "medium",
    count: 5,
    defaultValue: 3,
    showValue: false,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas, userEvent }) => {
    const second = canvas.getByRole("radio", { name: "2 of 5" });
    await userEvent.click(second);
    await expect(second).toBeChecked();
  },
};

export const CirclePurpleMediumSevenPointDisabledShowValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "circle",
    color: "purple",
    size: "medium",
    count: 7,
    defaultValue: 5,
    disabled: true,
    showValue: true,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas }) => {
    const second = canvas.getByRole("radio", { name: "2 of 7" });
    await expect(second).toBeDisabled();
  },
};

export const CirclePurpleMediumSevenPointDisabledHideValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "circle",
    color: "purple",
    size: "medium",
    count: 7,
    defaultValue: 5,
    disabled: true,
    showValue: false,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas }) => {
    const second = canvas.getByRole("radio", { name: "2 of 7" });
    await expect(second).toBeDisabled();
  },
};

export const CirclePurpleLargeThreePointRequiredShowValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "circle",
    color: "purple",
    size: "large",
    count: 3,
    required: true,
    showValue: true,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas, userEvent }) => {
    const second = canvas.getByRole("radio", { name: "2 of 3" });
    await userEvent.click(second);
    await expect(second).toBeChecked();
  },
};

export const CirclePurpleLargeThreePointRequiredHideValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "circle",
    color: "purple",
    size: "large",
    count: 3,
    required: true,
    showValue: false,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas, userEvent }) => {
    const second = canvas.getByRole("radio", { name: "2 of 3" });
    await userEvent.click(second);
    await expect(second).toBeChecked();
  },
};

export const CirclePurpleLargeFivePointPresetShowValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "circle",
    color: "purple",
    size: "large",
    count: 5,
    defaultValue: 3,
    showValue: true,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas, userEvent }) => {
    const second = canvas.getByRole("radio", { name: "2 of 5" });
    await userEvent.click(second);
    await expect(second).toBeChecked();
  },
};

export const CirclePurpleLargeFivePointPresetHideValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "circle",
    color: "purple",
    size: "large",
    count: 5,
    defaultValue: 3,
    showValue: false,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas, userEvent }) => {
    const second = canvas.getByRole("radio", { name: "2 of 5" });
    await userEvent.click(second);
    await expect(second).toBeChecked();
  },
};

export const CirclePurpleLargeSevenPointDisabledShowValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "circle",
    color: "purple",
    size: "large",
    count: 7,
    defaultValue: 5,
    disabled: true,
    showValue: true,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas }) => {
    const second = canvas.getByRole("radio", { name: "2 of 7" });
    await expect(second).toBeDisabled();
  },
};

export const CirclePurpleLargeSevenPointDisabledHideValue: Story = {
  args: {
    label: "Rate your visit",
    name: "visit-rating",
    shape: "circle",
    color: "purple",
    size: "large",
    count: 7,
    defaultValue: 5,
    disabled: true,
    showValue: false,
  },
  render: (args) => <RatingGroup {...args} />,
  play: async ({ canvas }) => {
    const second = canvas.getByRole("radio", { name: "2 of 7" });
    await expect(second).toBeDisabled();
  },
};
