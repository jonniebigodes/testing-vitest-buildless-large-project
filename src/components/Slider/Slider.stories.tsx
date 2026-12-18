import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fireEvent, fn } from "storybook/test";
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

// Prop permutations
export const HorizontalSmallBlueSignedBoundsOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "horizontal",
    size: "small",
    color: "blue",
    min: -12,
    max: 12,
    step: 2,
    defaultValue: 0,
    unit: " dB",
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("0");
    await fireEvent.input(slider, { target: { value: "2" } });
    await expect(slider).toHaveValue("2");
    await expect(slider).toHaveAttribute("aria-valuetext", "2 dB");
  },
};

export const HorizontalSmallBlueSignedReadoutOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "horizontal",
    size: "small",
    color: "blue",
    min: -12,
    max: 12,
    step: 2,
    defaultValue: 0,
    unit: " dB",
    showValue: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("0");
    await fireEvent.input(slider, { target: { value: "2" } });
    await expect(slider).toHaveValue("2");
    await expect(slider).toHaveAttribute("aria-valuetext", "2 dB");
  },
};

export const HorizontalSmallBlueSignedDisabledWithLabels: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "horizontal",
    size: "small",
    color: "blue",
    min: -12,
    max: 12,
    step: 2,
    defaultValue: 0,
    unit: " dB",
    disabled: true,
    showValue: true,
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toBeDisabled();
  },
};

export const HorizontalSmallBlueFractionalBoundsOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "horizontal",
    size: "small",
    color: "blue",
    min: 0.5,
    max: 2,
    step: 0.25,
    defaultValue: 1,
    unit: "×",
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("1");
    await fireEvent.input(slider, { target: { value: "1.25" } });
    await expect(slider).toHaveValue("1.25");
    await expect(slider).toHaveAttribute("aria-valuetext", "1.25×");
  },
};

export const HorizontalSmallBlueFractionalReadoutOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "horizontal",
    size: "small",
    color: "blue",
    min: 0.5,
    max: 2,
    step: 0.25,
    defaultValue: 1,
    unit: "×",
    showValue: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("1");
    await fireEvent.input(slider, { target: { value: "1.25" } });
    await expect(slider).toHaveValue("1.25");
    await expect(slider).toHaveAttribute("aria-valuetext", "1.25×");
  },
};

export const HorizontalSmallBlueFractionalDisabledWithLabels: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "horizontal",
    size: "small",
    color: "blue",
    min: 0.5,
    max: 2,
    step: 0.25,
    defaultValue: 1,
    unit: "×",
    disabled: true,
    showValue: true,
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toBeDisabled();
  },
};

export const HorizontalSmallBlueNonZeroMinimumBoundsOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "horizontal",
    size: "small",
    color: "blue",
    min: 50,
    max: 200,
    step: 10,
    defaultValue: 100,
    unit: "%",
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("100");
    await fireEvent.input(slider, { target: { value: "110" } });
    await expect(slider).toHaveValue("110");
    await expect(slider).toHaveAttribute("aria-valuetext", "110%");
  },
};

export const HorizontalSmallBlueNonZeroMinimumReadoutOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "horizontal",
    size: "small",
    color: "blue",
    min: 50,
    max: 200,
    step: 10,
    defaultValue: 100,
    unit: "%",
    showValue: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("100");
    await fireEvent.input(slider, { target: { value: "110" } });
    await expect(slider).toHaveValue("110");
    await expect(slider).toHaveAttribute("aria-valuetext", "110%");
  },
};

export const HorizontalSmallBlueNonZeroMinimumDisabledWithLabels: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "horizontal",
    size: "small",
    color: "blue",
    min: 50,
    max: 200,
    step: 10,
    defaultValue: 100,
    unit: "%",
    disabled: true,
    showValue: true,
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toBeDisabled();
  },
};

export const HorizontalSmallBlueSteppedMaximumBoundsOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "horizontal",
    size: "small",
    color: "blue",
    min: 0,
    max: 11,
    step: 3,
    defaultValue: 6,
    unit: " s",
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("6");
    await fireEvent.input(slider, { target: { value: "9" } });
    await expect(slider).toHaveValue("9");
    await expect(slider).toHaveAttribute("aria-valuetext", "9 s");
  },
};

export const HorizontalSmallBlueSteppedMaximumReadoutOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "horizontal",
    size: "small",
    color: "blue",
    min: 0,
    max: 11,
    step: 3,
    defaultValue: 6,
    unit: " s",
    showValue: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("6");
    await fireEvent.input(slider, { target: { value: "9" } });
    await expect(slider).toHaveValue("9");
    await expect(slider).toHaveAttribute("aria-valuetext", "9 s");
  },
};

export const HorizontalSmallBlueSteppedMaximumDisabledWithLabels: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "horizontal",
    size: "small",
    color: "blue",
    min: 0,
    max: 11,
    step: 3,
    defaultValue: 6,
    unit: " s",
    disabled: true,
    showValue: true,
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toBeDisabled();
  },
};

export const HorizontalSmallGreenSignedBoundsOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "horizontal",
    size: "small",
    color: "green",
    min: -12,
    max: 12,
    step: 2,
    defaultValue: 0,
    unit: " dB",
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("0");
    await fireEvent.input(slider, { target: { value: "2" } });
    await expect(slider).toHaveValue("2");
    await expect(slider).toHaveAttribute("aria-valuetext", "2 dB");
  },
};

export const HorizontalSmallGreenSignedReadoutOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "horizontal",
    size: "small",
    color: "green",
    min: -12,
    max: 12,
    step: 2,
    defaultValue: 0,
    unit: " dB",
    showValue: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("0");
    await fireEvent.input(slider, { target: { value: "2" } });
    await expect(slider).toHaveValue("2");
    await expect(slider).toHaveAttribute("aria-valuetext", "2 dB");
  },
};

export const HorizontalSmallGreenSignedDisabledWithLabels: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "horizontal",
    size: "small",
    color: "green",
    min: -12,
    max: 12,
    step: 2,
    defaultValue: 0,
    unit: " dB",
    disabled: true,
    showValue: true,
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toBeDisabled();
  },
};

export const HorizontalSmallGreenFractionalBoundsOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "horizontal",
    size: "small",
    color: "green",
    min: 0.5,
    max: 2,
    step: 0.25,
    defaultValue: 1,
    unit: "×",
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("1");
    await fireEvent.input(slider, { target: { value: "1.25" } });
    await expect(slider).toHaveValue("1.25");
    await expect(slider).toHaveAttribute("aria-valuetext", "1.25×");
  },
};

export const HorizontalSmallGreenFractionalReadoutOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "horizontal",
    size: "small",
    color: "green",
    min: 0.5,
    max: 2,
    step: 0.25,
    defaultValue: 1,
    unit: "×",
    showValue: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("1");
    await fireEvent.input(slider, { target: { value: "1.25" } });
    await expect(slider).toHaveValue("1.25");
    await expect(slider).toHaveAttribute("aria-valuetext", "1.25×");
  },
};

export const HorizontalSmallGreenFractionalDisabledWithLabels: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "horizontal",
    size: "small",
    color: "green",
    min: 0.5,
    max: 2,
    step: 0.25,
    defaultValue: 1,
    unit: "×",
    disabled: true,
    showValue: true,
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toBeDisabled();
  },
};

export const HorizontalSmallGreenNonZeroMinimumBoundsOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "horizontal",
    size: "small",
    color: "green",
    min: 50,
    max: 200,
    step: 10,
    defaultValue: 100,
    unit: "%",
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("100");
    await fireEvent.input(slider, { target: { value: "110" } });
    await expect(slider).toHaveValue("110");
    await expect(slider).toHaveAttribute("aria-valuetext", "110%");
  },
};

export const HorizontalSmallGreenNonZeroMinimumReadoutOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "horizontal",
    size: "small",
    color: "green",
    min: 50,
    max: 200,
    step: 10,
    defaultValue: 100,
    unit: "%",
    showValue: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("100");
    await fireEvent.input(slider, { target: { value: "110" } });
    await expect(slider).toHaveValue("110");
    await expect(slider).toHaveAttribute("aria-valuetext", "110%");
  },
};

export const HorizontalSmallGreenNonZeroMinimumDisabledWithLabels: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "horizontal",
    size: "small",
    color: "green",
    min: 50,
    max: 200,
    step: 10,
    defaultValue: 100,
    unit: "%",
    disabled: true,
    showValue: true,
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toBeDisabled();
  },
};

export const HorizontalSmallGreenSteppedMaximumBoundsOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "horizontal",
    size: "small",
    color: "green",
    min: 0,
    max: 11,
    step: 3,
    defaultValue: 6,
    unit: " s",
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("6");
    await fireEvent.input(slider, { target: { value: "9" } });
    await expect(slider).toHaveValue("9");
    await expect(slider).toHaveAttribute("aria-valuetext", "9 s");
  },
};

export const HorizontalSmallGreenSteppedMaximumReadoutOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "horizontal",
    size: "small",
    color: "green",
    min: 0,
    max: 11,
    step: 3,
    defaultValue: 6,
    unit: " s",
    showValue: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("6");
    await fireEvent.input(slider, { target: { value: "9" } });
    await expect(slider).toHaveValue("9");
    await expect(slider).toHaveAttribute("aria-valuetext", "9 s");
  },
};

export const HorizontalSmallGreenSteppedMaximumDisabledWithLabels: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "horizontal",
    size: "small",
    color: "green",
    min: 0,
    max: 11,
    step: 3,
    defaultValue: 6,
    unit: " s",
    disabled: true,
    showValue: true,
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toBeDisabled();
  },
};

export const HorizontalSmallPinkSignedBoundsOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "horizontal",
    size: "small",
    color: "pink",
    min: -12,
    max: 12,
    step: 2,
    defaultValue: 0,
    unit: " dB",
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("0");
    await fireEvent.input(slider, { target: { value: "2" } });
    await expect(slider).toHaveValue("2");
    await expect(slider).toHaveAttribute("aria-valuetext", "2 dB");
  },
};

export const HorizontalSmallPinkSignedReadoutOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "horizontal",
    size: "small",
    color: "pink",
    min: -12,
    max: 12,
    step: 2,
    defaultValue: 0,
    unit: " dB",
    showValue: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("0");
    await fireEvent.input(slider, { target: { value: "2" } });
    await expect(slider).toHaveValue("2");
    await expect(slider).toHaveAttribute("aria-valuetext", "2 dB");
  },
};

export const HorizontalSmallPinkSignedDisabledWithLabels: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "horizontal",
    size: "small",
    color: "pink",
    min: -12,
    max: 12,
    step: 2,
    defaultValue: 0,
    unit: " dB",
    disabled: true,
    showValue: true,
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toBeDisabled();
  },
};

export const HorizontalSmallPinkFractionalBoundsOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "horizontal",
    size: "small",
    color: "pink",
    min: 0.5,
    max: 2,
    step: 0.25,
    defaultValue: 1,
    unit: "×",
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("1");
    await fireEvent.input(slider, { target: { value: "1.25" } });
    await expect(slider).toHaveValue("1.25");
    await expect(slider).toHaveAttribute("aria-valuetext", "1.25×");
  },
};

export const HorizontalSmallPinkFractionalReadoutOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "horizontal",
    size: "small",
    color: "pink",
    min: 0.5,
    max: 2,
    step: 0.25,
    defaultValue: 1,
    unit: "×",
    showValue: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("1");
    await fireEvent.input(slider, { target: { value: "1.25" } });
    await expect(slider).toHaveValue("1.25");
    await expect(slider).toHaveAttribute("aria-valuetext", "1.25×");
  },
};

export const HorizontalSmallPinkFractionalDisabledWithLabels: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "horizontal",
    size: "small",
    color: "pink",
    min: 0.5,
    max: 2,
    step: 0.25,
    defaultValue: 1,
    unit: "×",
    disabled: true,
    showValue: true,
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toBeDisabled();
  },
};

export const HorizontalSmallPinkNonZeroMinimumBoundsOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "horizontal",
    size: "small",
    color: "pink",
    min: 50,
    max: 200,
    step: 10,
    defaultValue: 100,
    unit: "%",
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("100");
    await fireEvent.input(slider, { target: { value: "110" } });
    await expect(slider).toHaveValue("110");
    await expect(slider).toHaveAttribute("aria-valuetext", "110%");
  },
};

export const HorizontalSmallPinkNonZeroMinimumReadoutOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "horizontal",
    size: "small",
    color: "pink",
    min: 50,
    max: 200,
    step: 10,
    defaultValue: 100,
    unit: "%",
    showValue: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("100");
    await fireEvent.input(slider, { target: { value: "110" } });
    await expect(slider).toHaveValue("110");
    await expect(slider).toHaveAttribute("aria-valuetext", "110%");
  },
};

export const HorizontalSmallPinkNonZeroMinimumDisabledWithLabels: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "horizontal",
    size: "small",
    color: "pink",
    min: 50,
    max: 200,
    step: 10,
    defaultValue: 100,
    unit: "%",
    disabled: true,
    showValue: true,
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toBeDisabled();
  },
};

export const HorizontalSmallPinkSteppedMaximumBoundsOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "horizontal",
    size: "small",
    color: "pink",
    min: 0,
    max: 11,
    step: 3,
    defaultValue: 6,
    unit: " s",
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("6");
    await fireEvent.input(slider, { target: { value: "9" } });
    await expect(slider).toHaveValue("9");
    await expect(slider).toHaveAttribute("aria-valuetext", "9 s");
  },
};

export const HorizontalSmallPinkSteppedMaximumReadoutOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "horizontal",
    size: "small",
    color: "pink",
    min: 0,
    max: 11,
    step: 3,
    defaultValue: 6,
    unit: " s",
    showValue: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("6");
    await fireEvent.input(slider, { target: { value: "9" } });
    await expect(slider).toHaveValue("9");
    await expect(slider).toHaveAttribute("aria-valuetext", "9 s");
  },
};

export const HorizontalSmallPinkSteppedMaximumDisabledWithLabels: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "horizontal",
    size: "small",
    color: "pink",
    min: 0,
    max: 11,
    step: 3,
    defaultValue: 6,
    unit: " s",
    disabled: true,
    showValue: true,
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toBeDisabled();
  },
};

export const HorizontalSmallPurpleSignedBoundsOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "horizontal",
    size: "small",
    color: "purple",
    min: -12,
    max: 12,
    step: 2,
    defaultValue: 0,
    unit: " dB",
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("0");
    await fireEvent.input(slider, { target: { value: "2" } });
    await expect(slider).toHaveValue("2");
    await expect(slider).toHaveAttribute("aria-valuetext", "2 dB");
  },
};

export const HorizontalSmallPurpleSignedReadoutOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "horizontal",
    size: "small",
    color: "purple",
    min: -12,
    max: 12,
    step: 2,
    defaultValue: 0,
    unit: " dB",
    showValue: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("0");
    await fireEvent.input(slider, { target: { value: "2" } });
    await expect(slider).toHaveValue("2");
    await expect(slider).toHaveAttribute("aria-valuetext", "2 dB");
  },
};

export const HorizontalSmallPurpleSignedDisabledWithLabels: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "horizontal",
    size: "small",
    color: "purple",
    min: -12,
    max: 12,
    step: 2,
    defaultValue: 0,
    unit: " dB",
    disabled: true,
    showValue: true,
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toBeDisabled();
  },
};

export const HorizontalSmallPurpleFractionalBoundsOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "horizontal",
    size: "small",
    color: "purple",
    min: 0.5,
    max: 2,
    step: 0.25,
    defaultValue: 1,
    unit: "×",
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("1");
    await fireEvent.input(slider, { target: { value: "1.25" } });
    await expect(slider).toHaveValue("1.25");
    await expect(slider).toHaveAttribute("aria-valuetext", "1.25×");
  },
};

export const HorizontalSmallPurpleFractionalReadoutOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "horizontal",
    size: "small",
    color: "purple",
    min: 0.5,
    max: 2,
    step: 0.25,
    defaultValue: 1,
    unit: "×",
    showValue: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("1");
    await fireEvent.input(slider, { target: { value: "1.25" } });
    await expect(slider).toHaveValue("1.25");
    await expect(slider).toHaveAttribute("aria-valuetext", "1.25×");
  },
};

export const HorizontalSmallPurpleFractionalDisabledWithLabels: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "horizontal",
    size: "small",
    color: "purple",
    min: 0.5,
    max: 2,
    step: 0.25,
    defaultValue: 1,
    unit: "×",
    disabled: true,
    showValue: true,
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toBeDisabled();
  },
};

export const HorizontalSmallPurpleNonZeroMinimumBoundsOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "horizontal",
    size: "small",
    color: "purple",
    min: 50,
    max: 200,
    step: 10,
    defaultValue: 100,
    unit: "%",
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("100");
    await fireEvent.input(slider, { target: { value: "110" } });
    await expect(slider).toHaveValue("110");
    await expect(slider).toHaveAttribute("aria-valuetext", "110%");
  },
};

export const HorizontalSmallPurpleNonZeroMinimumReadoutOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "horizontal",
    size: "small",
    color: "purple",
    min: 50,
    max: 200,
    step: 10,
    defaultValue: 100,
    unit: "%",
    showValue: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("100");
    await fireEvent.input(slider, { target: { value: "110" } });
    await expect(slider).toHaveValue("110");
    await expect(slider).toHaveAttribute("aria-valuetext", "110%");
  },
};

export const HorizontalSmallPurpleNonZeroMinimumDisabledWithLabels: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "horizontal",
    size: "small",
    color: "purple",
    min: 50,
    max: 200,
    step: 10,
    defaultValue: 100,
    unit: "%",
    disabled: true,
    showValue: true,
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toBeDisabled();
  },
};

export const HorizontalSmallPurpleSteppedMaximumBoundsOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "horizontal",
    size: "small",
    color: "purple",
    min: 0,
    max: 11,
    step: 3,
    defaultValue: 6,
    unit: " s",
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("6");
    await fireEvent.input(slider, { target: { value: "9" } });
    await expect(slider).toHaveValue("9");
    await expect(slider).toHaveAttribute("aria-valuetext", "9 s");
  },
};

export const HorizontalSmallPurpleSteppedMaximumReadoutOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "horizontal",
    size: "small",
    color: "purple",
    min: 0,
    max: 11,
    step: 3,
    defaultValue: 6,
    unit: " s",
    showValue: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("6");
    await fireEvent.input(slider, { target: { value: "9" } });
    await expect(slider).toHaveValue("9");
    await expect(slider).toHaveAttribute("aria-valuetext", "9 s");
  },
};

export const HorizontalSmallPurpleSteppedMaximumDisabledWithLabels: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "horizontal",
    size: "small",
    color: "purple",
    min: 0,
    max: 11,
    step: 3,
    defaultValue: 6,
    unit: " s",
    disabled: true,
    showValue: true,
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toBeDisabled();
  },
};

export const HorizontalMediumBlueSignedBoundsOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "horizontal",
    size: "medium",
    color: "blue",
    min: -12,
    max: 12,
    step: 2,
    defaultValue: 0,
    unit: " dB",
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("0");
    await fireEvent.input(slider, { target: { value: "2" } });
    await expect(slider).toHaveValue("2");
    await expect(slider).toHaveAttribute("aria-valuetext", "2 dB");
  },
};

export const HorizontalMediumBlueSignedReadoutOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "horizontal",
    size: "medium",
    color: "blue",
    min: -12,
    max: 12,
    step: 2,
    defaultValue: 0,
    unit: " dB",
    showValue: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("0");
    await fireEvent.input(slider, { target: { value: "2" } });
    await expect(slider).toHaveValue("2");
    await expect(slider).toHaveAttribute("aria-valuetext", "2 dB");
  },
};

export const HorizontalMediumBlueSignedDisabledWithLabels: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "horizontal",
    size: "medium",
    color: "blue",
    min: -12,
    max: 12,
    step: 2,
    defaultValue: 0,
    unit: " dB",
    disabled: true,
    showValue: true,
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toBeDisabled();
  },
};

export const HorizontalMediumBlueFractionalBoundsOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "horizontal",
    size: "medium",
    color: "blue",
    min: 0.5,
    max: 2,
    step: 0.25,
    defaultValue: 1,
    unit: "×",
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("1");
    await fireEvent.input(slider, { target: { value: "1.25" } });
    await expect(slider).toHaveValue("1.25");
    await expect(slider).toHaveAttribute("aria-valuetext", "1.25×");
  },
};

export const HorizontalMediumBlueFractionalReadoutOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "horizontal",
    size: "medium",
    color: "blue",
    min: 0.5,
    max: 2,
    step: 0.25,
    defaultValue: 1,
    unit: "×",
    showValue: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("1");
    await fireEvent.input(slider, { target: { value: "1.25" } });
    await expect(slider).toHaveValue("1.25");
    await expect(slider).toHaveAttribute("aria-valuetext", "1.25×");
  },
};

export const HorizontalMediumBlueFractionalDisabledWithLabels: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "horizontal",
    size: "medium",
    color: "blue",
    min: 0.5,
    max: 2,
    step: 0.25,
    defaultValue: 1,
    unit: "×",
    disabled: true,
    showValue: true,
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toBeDisabled();
  },
};

export const HorizontalMediumBlueNonZeroMinimumBoundsOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "horizontal",
    size: "medium",
    color: "blue",
    min: 50,
    max: 200,
    step: 10,
    defaultValue: 100,
    unit: "%",
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("100");
    await fireEvent.input(slider, { target: { value: "110" } });
    await expect(slider).toHaveValue("110");
    await expect(slider).toHaveAttribute("aria-valuetext", "110%");
  },
};

export const HorizontalMediumBlueNonZeroMinimumReadoutOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "horizontal",
    size: "medium",
    color: "blue",
    min: 50,
    max: 200,
    step: 10,
    defaultValue: 100,
    unit: "%",
    showValue: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("100");
    await fireEvent.input(slider, { target: { value: "110" } });
    await expect(slider).toHaveValue("110");
    await expect(slider).toHaveAttribute("aria-valuetext", "110%");
  },
};

export const HorizontalMediumBlueNonZeroMinimumDisabledWithLabels: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "horizontal",
    size: "medium",
    color: "blue",
    min: 50,
    max: 200,
    step: 10,
    defaultValue: 100,
    unit: "%",
    disabled: true,
    showValue: true,
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toBeDisabled();
  },
};

export const HorizontalMediumBlueSteppedMaximumBoundsOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "horizontal",
    size: "medium",
    color: "blue",
    min: 0,
    max: 11,
    step: 3,
    defaultValue: 6,
    unit: " s",
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("6");
    await fireEvent.input(slider, { target: { value: "9" } });
    await expect(slider).toHaveValue("9");
    await expect(slider).toHaveAttribute("aria-valuetext", "9 s");
  },
};

export const HorizontalMediumBlueSteppedMaximumReadoutOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "horizontal",
    size: "medium",
    color: "blue",
    min: 0,
    max: 11,
    step: 3,
    defaultValue: 6,
    unit: " s",
    showValue: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("6");
    await fireEvent.input(slider, { target: { value: "9" } });
    await expect(slider).toHaveValue("9");
    await expect(slider).toHaveAttribute("aria-valuetext", "9 s");
  },
};

export const HorizontalMediumBlueSteppedMaximumDisabledWithLabels: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "horizontal",
    size: "medium",
    color: "blue",
    min: 0,
    max: 11,
    step: 3,
    defaultValue: 6,
    unit: " s",
    disabled: true,
    showValue: true,
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toBeDisabled();
  },
};

export const HorizontalMediumGreenSignedBoundsOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "horizontal",
    size: "medium",
    color: "green",
    min: -12,
    max: 12,
    step: 2,
    defaultValue: 0,
    unit: " dB",
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("0");
    await fireEvent.input(slider, { target: { value: "2" } });
    await expect(slider).toHaveValue("2");
    await expect(slider).toHaveAttribute("aria-valuetext", "2 dB");
  },
};

export const HorizontalMediumGreenSignedReadoutOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "horizontal",
    size: "medium",
    color: "green",
    min: -12,
    max: 12,
    step: 2,
    defaultValue: 0,
    unit: " dB",
    showValue: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("0");
    await fireEvent.input(slider, { target: { value: "2" } });
    await expect(slider).toHaveValue("2");
    await expect(slider).toHaveAttribute("aria-valuetext", "2 dB");
  },
};

export const HorizontalMediumGreenSignedDisabledWithLabels: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "horizontal",
    size: "medium",
    color: "green",
    min: -12,
    max: 12,
    step: 2,
    defaultValue: 0,
    unit: " dB",
    disabled: true,
    showValue: true,
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toBeDisabled();
  },
};

export const HorizontalMediumGreenFractionalBoundsOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "horizontal",
    size: "medium",
    color: "green",
    min: 0.5,
    max: 2,
    step: 0.25,
    defaultValue: 1,
    unit: "×",
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("1");
    await fireEvent.input(slider, { target: { value: "1.25" } });
    await expect(slider).toHaveValue("1.25");
    await expect(slider).toHaveAttribute("aria-valuetext", "1.25×");
  },
};

export const HorizontalMediumGreenFractionalReadoutOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "horizontal",
    size: "medium",
    color: "green",
    min: 0.5,
    max: 2,
    step: 0.25,
    defaultValue: 1,
    unit: "×",
    showValue: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("1");
    await fireEvent.input(slider, { target: { value: "1.25" } });
    await expect(slider).toHaveValue("1.25");
    await expect(slider).toHaveAttribute("aria-valuetext", "1.25×");
  },
};

export const HorizontalMediumGreenFractionalDisabledWithLabels: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "horizontal",
    size: "medium",
    color: "green",
    min: 0.5,
    max: 2,
    step: 0.25,
    defaultValue: 1,
    unit: "×",
    disabled: true,
    showValue: true,
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toBeDisabled();
  },
};

export const HorizontalMediumGreenNonZeroMinimumBoundsOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "horizontal",
    size: "medium",
    color: "green",
    min: 50,
    max: 200,
    step: 10,
    defaultValue: 100,
    unit: "%",
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("100");
    await fireEvent.input(slider, { target: { value: "110" } });
    await expect(slider).toHaveValue("110");
    await expect(slider).toHaveAttribute("aria-valuetext", "110%");
  },
};

export const HorizontalMediumGreenNonZeroMinimumReadoutOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "horizontal",
    size: "medium",
    color: "green",
    min: 50,
    max: 200,
    step: 10,
    defaultValue: 100,
    unit: "%",
    showValue: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("100");
    await fireEvent.input(slider, { target: { value: "110" } });
    await expect(slider).toHaveValue("110");
    await expect(slider).toHaveAttribute("aria-valuetext", "110%");
  },
};

export const HorizontalMediumGreenNonZeroMinimumDisabledWithLabels: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "horizontal",
    size: "medium",
    color: "green",
    min: 50,
    max: 200,
    step: 10,
    defaultValue: 100,
    unit: "%",
    disabled: true,
    showValue: true,
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toBeDisabled();
  },
};

export const HorizontalMediumGreenSteppedMaximumBoundsOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "horizontal",
    size: "medium",
    color: "green",
    min: 0,
    max: 11,
    step: 3,
    defaultValue: 6,
    unit: " s",
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("6");
    await fireEvent.input(slider, { target: { value: "9" } });
    await expect(slider).toHaveValue("9");
    await expect(slider).toHaveAttribute("aria-valuetext", "9 s");
  },
};

export const HorizontalMediumGreenSteppedMaximumReadoutOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "horizontal",
    size: "medium",
    color: "green",
    min: 0,
    max: 11,
    step: 3,
    defaultValue: 6,
    unit: " s",
    showValue: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("6");
    await fireEvent.input(slider, { target: { value: "9" } });
    await expect(slider).toHaveValue("9");
    await expect(slider).toHaveAttribute("aria-valuetext", "9 s");
  },
};

export const HorizontalMediumGreenSteppedMaximumDisabledWithLabels: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "horizontal",
    size: "medium",
    color: "green",
    min: 0,
    max: 11,
    step: 3,
    defaultValue: 6,
    unit: " s",
    disabled: true,
    showValue: true,
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toBeDisabled();
  },
};

export const HorizontalMediumPinkSignedBoundsOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "horizontal",
    size: "medium",
    color: "pink",
    min: -12,
    max: 12,
    step: 2,
    defaultValue: 0,
    unit: " dB",
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("0");
    await fireEvent.input(slider, { target: { value: "2" } });
    await expect(slider).toHaveValue("2");
    await expect(slider).toHaveAttribute("aria-valuetext", "2 dB");
  },
};

export const HorizontalMediumPinkSignedReadoutOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "horizontal",
    size: "medium",
    color: "pink",
    min: -12,
    max: 12,
    step: 2,
    defaultValue: 0,
    unit: " dB",
    showValue: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("0");
    await fireEvent.input(slider, { target: { value: "2" } });
    await expect(slider).toHaveValue("2");
    await expect(slider).toHaveAttribute("aria-valuetext", "2 dB");
  },
};

export const HorizontalMediumPinkSignedDisabledWithLabels: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "horizontal",
    size: "medium",
    color: "pink",
    min: -12,
    max: 12,
    step: 2,
    defaultValue: 0,
    unit: " dB",
    disabled: true,
    showValue: true,
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toBeDisabled();
  },
};

export const HorizontalMediumPinkFractionalBoundsOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "horizontal",
    size: "medium",
    color: "pink",
    min: 0.5,
    max: 2,
    step: 0.25,
    defaultValue: 1,
    unit: "×",
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("1");
    await fireEvent.input(slider, { target: { value: "1.25" } });
    await expect(slider).toHaveValue("1.25");
    await expect(slider).toHaveAttribute("aria-valuetext", "1.25×");
  },
};

export const HorizontalMediumPinkFractionalReadoutOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "horizontal",
    size: "medium",
    color: "pink",
    min: 0.5,
    max: 2,
    step: 0.25,
    defaultValue: 1,
    unit: "×",
    showValue: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("1");
    await fireEvent.input(slider, { target: { value: "1.25" } });
    await expect(slider).toHaveValue("1.25");
    await expect(slider).toHaveAttribute("aria-valuetext", "1.25×");
  },
};

export const HorizontalMediumPinkFractionalDisabledWithLabels: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "horizontal",
    size: "medium",
    color: "pink",
    min: 0.5,
    max: 2,
    step: 0.25,
    defaultValue: 1,
    unit: "×",
    disabled: true,
    showValue: true,
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toBeDisabled();
  },
};

export const HorizontalMediumPinkNonZeroMinimumBoundsOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "horizontal",
    size: "medium",
    color: "pink",
    min: 50,
    max: 200,
    step: 10,
    defaultValue: 100,
    unit: "%",
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("100");
    await fireEvent.input(slider, { target: { value: "110" } });
    await expect(slider).toHaveValue("110");
    await expect(slider).toHaveAttribute("aria-valuetext", "110%");
  },
};

export const HorizontalMediumPinkNonZeroMinimumReadoutOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "horizontal",
    size: "medium",
    color: "pink",
    min: 50,
    max: 200,
    step: 10,
    defaultValue: 100,
    unit: "%",
    showValue: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("100");
    await fireEvent.input(slider, { target: { value: "110" } });
    await expect(slider).toHaveValue("110");
    await expect(slider).toHaveAttribute("aria-valuetext", "110%");
  },
};

export const HorizontalMediumPinkNonZeroMinimumDisabledWithLabels: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "horizontal",
    size: "medium",
    color: "pink",
    min: 50,
    max: 200,
    step: 10,
    defaultValue: 100,
    unit: "%",
    disabled: true,
    showValue: true,
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toBeDisabled();
  },
};

export const HorizontalMediumPinkSteppedMaximumBoundsOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "horizontal",
    size: "medium",
    color: "pink",
    min: 0,
    max: 11,
    step: 3,
    defaultValue: 6,
    unit: " s",
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("6");
    await fireEvent.input(slider, { target: { value: "9" } });
    await expect(slider).toHaveValue("9");
    await expect(slider).toHaveAttribute("aria-valuetext", "9 s");
  },
};

export const HorizontalMediumPinkSteppedMaximumReadoutOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "horizontal",
    size: "medium",
    color: "pink",
    min: 0,
    max: 11,
    step: 3,
    defaultValue: 6,
    unit: " s",
    showValue: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("6");
    await fireEvent.input(slider, { target: { value: "9" } });
    await expect(slider).toHaveValue("9");
    await expect(slider).toHaveAttribute("aria-valuetext", "9 s");
  },
};

export const HorizontalMediumPinkSteppedMaximumDisabledWithLabels: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "horizontal",
    size: "medium",
    color: "pink",
    min: 0,
    max: 11,
    step: 3,
    defaultValue: 6,
    unit: " s",
    disabled: true,
    showValue: true,
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toBeDisabled();
  },
};

export const HorizontalMediumPurpleSignedBoundsOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "horizontal",
    size: "medium",
    color: "purple",
    min: -12,
    max: 12,
    step: 2,
    defaultValue: 0,
    unit: " dB",
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("0");
    await fireEvent.input(slider, { target: { value: "2" } });
    await expect(slider).toHaveValue("2");
    await expect(slider).toHaveAttribute("aria-valuetext", "2 dB");
  },
};

export const HorizontalMediumPurpleSignedReadoutOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "horizontal",
    size: "medium",
    color: "purple",
    min: -12,
    max: 12,
    step: 2,
    defaultValue: 0,
    unit: " dB",
    showValue: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("0");
    await fireEvent.input(slider, { target: { value: "2" } });
    await expect(slider).toHaveValue("2");
    await expect(slider).toHaveAttribute("aria-valuetext", "2 dB");
  },
};

export const HorizontalMediumPurpleSignedDisabledWithLabels: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "horizontal",
    size: "medium",
    color: "purple",
    min: -12,
    max: 12,
    step: 2,
    defaultValue: 0,
    unit: " dB",
    disabled: true,
    showValue: true,
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toBeDisabled();
  },
};

export const HorizontalMediumPurpleFractionalBoundsOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "horizontal",
    size: "medium",
    color: "purple",
    min: 0.5,
    max: 2,
    step: 0.25,
    defaultValue: 1,
    unit: "×",
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("1");
    await fireEvent.input(slider, { target: { value: "1.25" } });
    await expect(slider).toHaveValue("1.25");
    await expect(slider).toHaveAttribute("aria-valuetext", "1.25×");
  },
};

export const HorizontalMediumPurpleFractionalReadoutOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "horizontal",
    size: "medium",
    color: "purple",
    min: 0.5,
    max: 2,
    step: 0.25,
    defaultValue: 1,
    unit: "×",
    showValue: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("1");
    await fireEvent.input(slider, { target: { value: "1.25" } });
    await expect(slider).toHaveValue("1.25");
    await expect(slider).toHaveAttribute("aria-valuetext", "1.25×");
  },
};

export const HorizontalMediumPurpleFractionalDisabledWithLabels: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "horizontal",
    size: "medium",
    color: "purple",
    min: 0.5,
    max: 2,
    step: 0.25,
    defaultValue: 1,
    unit: "×",
    disabled: true,
    showValue: true,
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toBeDisabled();
  },
};

export const HorizontalMediumPurpleNonZeroMinimumBoundsOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "horizontal",
    size: "medium",
    color: "purple",
    min: 50,
    max: 200,
    step: 10,
    defaultValue: 100,
    unit: "%",
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("100");
    await fireEvent.input(slider, { target: { value: "110" } });
    await expect(slider).toHaveValue("110");
    await expect(slider).toHaveAttribute("aria-valuetext", "110%");
  },
};

export const HorizontalMediumPurpleNonZeroMinimumReadoutOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "horizontal",
    size: "medium",
    color: "purple",
    min: 50,
    max: 200,
    step: 10,
    defaultValue: 100,
    unit: "%",
    showValue: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("100");
    await fireEvent.input(slider, { target: { value: "110" } });
    await expect(slider).toHaveValue("110");
    await expect(slider).toHaveAttribute("aria-valuetext", "110%");
  },
};

export const HorizontalMediumPurpleNonZeroMinimumDisabledWithLabels: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "horizontal",
    size: "medium",
    color: "purple",
    min: 50,
    max: 200,
    step: 10,
    defaultValue: 100,
    unit: "%",
    disabled: true,
    showValue: true,
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toBeDisabled();
  },
};

export const HorizontalMediumPurpleSteppedMaximumBoundsOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "horizontal",
    size: "medium",
    color: "purple",
    min: 0,
    max: 11,
    step: 3,
    defaultValue: 6,
    unit: " s",
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("6");
    await fireEvent.input(slider, { target: { value: "9" } });
    await expect(slider).toHaveValue("9");
    await expect(slider).toHaveAttribute("aria-valuetext", "9 s");
  },
};

export const HorizontalMediumPurpleSteppedMaximumReadoutOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "horizontal",
    size: "medium",
    color: "purple",
    min: 0,
    max: 11,
    step: 3,
    defaultValue: 6,
    unit: " s",
    showValue: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("6");
    await fireEvent.input(slider, { target: { value: "9" } });
    await expect(slider).toHaveValue("9");
    await expect(slider).toHaveAttribute("aria-valuetext", "9 s");
  },
};

export const HorizontalMediumPurpleSteppedMaximumDisabledWithLabels: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "horizontal",
    size: "medium",
    color: "purple",
    min: 0,
    max: 11,
    step: 3,
    defaultValue: 6,
    unit: " s",
    disabled: true,
    showValue: true,
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toBeDisabled();
  },
};

export const HorizontalLargeBlueSignedBoundsOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "horizontal",
    size: "large",
    color: "blue",
    min: -12,
    max: 12,
    step: 2,
    defaultValue: 0,
    unit: " dB",
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("0");
    await fireEvent.input(slider, { target: { value: "2" } });
    await expect(slider).toHaveValue("2");
    await expect(slider).toHaveAttribute("aria-valuetext", "2 dB");
  },
};

export const HorizontalLargeBlueSignedReadoutOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "horizontal",
    size: "large",
    color: "blue",
    min: -12,
    max: 12,
    step: 2,
    defaultValue: 0,
    unit: " dB",
    showValue: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("0");
    await fireEvent.input(slider, { target: { value: "2" } });
    await expect(slider).toHaveValue("2");
    await expect(slider).toHaveAttribute("aria-valuetext", "2 dB");
  },
};

export const HorizontalLargeBlueSignedDisabledWithLabels: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "horizontal",
    size: "large",
    color: "blue",
    min: -12,
    max: 12,
    step: 2,
    defaultValue: 0,
    unit: " dB",
    disabled: true,
    showValue: true,
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toBeDisabled();
  },
};

export const HorizontalLargeBlueFractionalBoundsOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "horizontal",
    size: "large",
    color: "blue",
    min: 0.5,
    max: 2,
    step: 0.25,
    defaultValue: 1,
    unit: "×",
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("1");
    await fireEvent.input(slider, { target: { value: "1.25" } });
    await expect(slider).toHaveValue("1.25");
    await expect(slider).toHaveAttribute("aria-valuetext", "1.25×");
  },
};

export const HorizontalLargeBlueFractionalReadoutOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "horizontal",
    size: "large",
    color: "blue",
    min: 0.5,
    max: 2,
    step: 0.25,
    defaultValue: 1,
    unit: "×",
    showValue: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("1");
    await fireEvent.input(slider, { target: { value: "1.25" } });
    await expect(slider).toHaveValue("1.25");
    await expect(slider).toHaveAttribute("aria-valuetext", "1.25×");
  },
};

export const HorizontalLargeBlueFractionalDisabledWithLabels: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "horizontal",
    size: "large",
    color: "blue",
    min: 0.5,
    max: 2,
    step: 0.25,
    defaultValue: 1,
    unit: "×",
    disabled: true,
    showValue: true,
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toBeDisabled();
  },
};

export const HorizontalLargeBlueNonZeroMinimumBoundsOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "horizontal",
    size: "large",
    color: "blue",
    min: 50,
    max: 200,
    step: 10,
    defaultValue: 100,
    unit: "%",
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("100");
    await fireEvent.input(slider, { target: { value: "110" } });
    await expect(slider).toHaveValue("110");
    await expect(slider).toHaveAttribute("aria-valuetext", "110%");
  },
};

export const HorizontalLargeBlueNonZeroMinimumReadoutOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "horizontal",
    size: "large",
    color: "blue",
    min: 50,
    max: 200,
    step: 10,
    defaultValue: 100,
    unit: "%",
    showValue: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("100");
    await fireEvent.input(slider, { target: { value: "110" } });
    await expect(slider).toHaveValue("110");
    await expect(slider).toHaveAttribute("aria-valuetext", "110%");
  },
};

export const HorizontalLargeBlueNonZeroMinimumDisabledWithLabels: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "horizontal",
    size: "large",
    color: "blue",
    min: 50,
    max: 200,
    step: 10,
    defaultValue: 100,
    unit: "%",
    disabled: true,
    showValue: true,
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toBeDisabled();
  },
};

export const HorizontalLargeBlueSteppedMaximumBoundsOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "horizontal",
    size: "large",
    color: "blue",
    min: 0,
    max: 11,
    step: 3,
    defaultValue: 6,
    unit: " s",
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("6");
    await fireEvent.input(slider, { target: { value: "9" } });
    await expect(slider).toHaveValue("9");
    await expect(slider).toHaveAttribute("aria-valuetext", "9 s");
  },
};

export const HorizontalLargeBlueSteppedMaximumReadoutOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "horizontal",
    size: "large",
    color: "blue",
    min: 0,
    max: 11,
    step: 3,
    defaultValue: 6,
    unit: " s",
    showValue: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("6");
    await fireEvent.input(slider, { target: { value: "9" } });
    await expect(slider).toHaveValue("9");
    await expect(slider).toHaveAttribute("aria-valuetext", "9 s");
  },
};

export const HorizontalLargeBlueSteppedMaximumDisabledWithLabels: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "horizontal",
    size: "large",
    color: "blue",
    min: 0,
    max: 11,
    step: 3,
    defaultValue: 6,
    unit: " s",
    disabled: true,
    showValue: true,
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toBeDisabled();
  },
};

export const HorizontalLargeGreenSignedBoundsOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "horizontal",
    size: "large",
    color: "green",
    min: -12,
    max: 12,
    step: 2,
    defaultValue: 0,
    unit: " dB",
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("0");
    await fireEvent.input(slider, { target: { value: "2" } });
    await expect(slider).toHaveValue("2");
    await expect(slider).toHaveAttribute("aria-valuetext", "2 dB");
  },
};

export const HorizontalLargeGreenSignedReadoutOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "horizontal",
    size: "large",
    color: "green",
    min: -12,
    max: 12,
    step: 2,
    defaultValue: 0,
    unit: " dB",
    showValue: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("0");
    await fireEvent.input(slider, { target: { value: "2" } });
    await expect(slider).toHaveValue("2");
    await expect(slider).toHaveAttribute("aria-valuetext", "2 dB");
  },
};

export const HorizontalLargeGreenSignedDisabledWithLabels: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "horizontal",
    size: "large",
    color: "green",
    min: -12,
    max: 12,
    step: 2,
    defaultValue: 0,
    unit: " dB",
    disabled: true,
    showValue: true,
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toBeDisabled();
  },
};

export const HorizontalLargeGreenFractionalBoundsOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "horizontal",
    size: "large",
    color: "green",
    min: 0.5,
    max: 2,
    step: 0.25,
    defaultValue: 1,
    unit: "×",
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("1");
    await fireEvent.input(slider, { target: { value: "1.25" } });
    await expect(slider).toHaveValue("1.25");
    await expect(slider).toHaveAttribute("aria-valuetext", "1.25×");
  },
};

export const HorizontalLargeGreenFractionalReadoutOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "horizontal",
    size: "large",
    color: "green",
    min: 0.5,
    max: 2,
    step: 0.25,
    defaultValue: 1,
    unit: "×",
    showValue: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("1");
    await fireEvent.input(slider, { target: { value: "1.25" } });
    await expect(slider).toHaveValue("1.25");
    await expect(slider).toHaveAttribute("aria-valuetext", "1.25×");
  },
};

export const HorizontalLargeGreenFractionalDisabledWithLabels: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "horizontal",
    size: "large",
    color: "green",
    min: 0.5,
    max: 2,
    step: 0.25,
    defaultValue: 1,
    unit: "×",
    disabled: true,
    showValue: true,
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toBeDisabled();
  },
};

export const HorizontalLargeGreenNonZeroMinimumBoundsOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "horizontal",
    size: "large",
    color: "green",
    min: 50,
    max: 200,
    step: 10,
    defaultValue: 100,
    unit: "%",
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("100");
    await fireEvent.input(slider, { target: { value: "110" } });
    await expect(slider).toHaveValue("110");
    await expect(slider).toHaveAttribute("aria-valuetext", "110%");
  },
};

export const HorizontalLargeGreenNonZeroMinimumReadoutOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "horizontal",
    size: "large",
    color: "green",
    min: 50,
    max: 200,
    step: 10,
    defaultValue: 100,
    unit: "%",
    showValue: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("100");
    await fireEvent.input(slider, { target: { value: "110" } });
    await expect(slider).toHaveValue("110");
    await expect(slider).toHaveAttribute("aria-valuetext", "110%");
  },
};

export const HorizontalLargeGreenNonZeroMinimumDisabledWithLabels: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "horizontal",
    size: "large",
    color: "green",
    min: 50,
    max: 200,
    step: 10,
    defaultValue: 100,
    unit: "%",
    disabled: true,
    showValue: true,
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toBeDisabled();
  },
};

export const HorizontalLargeGreenSteppedMaximumBoundsOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "horizontal",
    size: "large",
    color: "green",
    min: 0,
    max: 11,
    step: 3,
    defaultValue: 6,
    unit: " s",
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("6");
    await fireEvent.input(slider, { target: { value: "9" } });
    await expect(slider).toHaveValue("9");
    await expect(slider).toHaveAttribute("aria-valuetext", "9 s");
  },
};

export const HorizontalLargeGreenSteppedMaximumReadoutOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "horizontal",
    size: "large",
    color: "green",
    min: 0,
    max: 11,
    step: 3,
    defaultValue: 6,
    unit: " s",
    showValue: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("6");
    await fireEvent.input(slider, { target: { value: "9" } });
    await expect(slider).toHaveValue("9");
    await expect(slider).toHaveAttribute("aria-valuetext", "9 s");
  },
};

export const HorizontalLargeGreenSteppedMaximumDisabledWithLabels: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "horizontal",
    size: "large",
    color: "green",
    min: 0,
    max: 11,
    step: 3,
    defaultValue: 6,
    unit: " s",
    disabled: true,
    showValue: true,
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toBeDisabled();
  },
};

export const HorizontalLargePinkSignedBoundsOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "horizontal",
    size: "large",
    color: "pink",
    min: -12,
    max: 12,
    step: 2,
    defaultValue: 0,
    unit: " dB",
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("0");
    await fireEvent.input(slider, { target: { value: "2" } });
    await expect(slider).toHaveValue("2");
    await expect(slider).toHaveAttribute("aria-valuetext", "2 dB");
  },
};

export const HorizontalLargePinkSignedReadoutOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "horizontal",
    size: "large",
    color: "pink",
    min: -12,
    max: 12,
    step: 2,
    defaultValue: 0,
    unit: " dB",
    showValue: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("0");
    await fireEvent.input(slider, { target: { value: "2" } });
    await expect(slider).toHaveValue("2");
    await expect(slider).toHaveAttribute("aria-valuetext", "2 dB");
  },
};

export const HorizontalLargePinkSignedDisabledWithLabels: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "horizontal",
    size: "large",
    color: "pink",
    min: -12,
    max: 12,
    step: 2,
    defaultValue: 0,
    unit: " dB",
    disabled: true,
    showValue: true,
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toBeDisabled();
  },
};

export const HorizontalLargePinkFractionalBoundsOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "horizontal",
    size: "large",
    color: "pink",
    min: 0.5,
    max: 2,
    step: 0.25,
    defaultValue: 1,
    unit: "×",
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("1");
    await fireEvent.input(slider, { target: { value: "1.25" } });
    await expect(slider).toHaveValue("1.25");
    await expect(slider).toHaveAttribute("aria-valuetext", "1.25×");
  },
};

export const HorizontalLargePinkFractionalReadoutOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "horizontal",
    size: "large",
    color: "pink",
    min: 0.5,
    max: 2,
    step: 0.25,
    defaultValue: 1,
    unit: "×",
    showValue: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("1");
    await fireEvent.input(slider, { target: { value: "1.25" } });
    await expect(slider).toHaveValue("1.25");
    await expect(slider).toHaveAttribute("aria-valuetext", "1.25×");
  },
};

export const HorizontalLargePinkFractionalDisabledWithLabels: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "horizontal",
    size: "large",
    color: "pink",
    min: 0.5,
    max: 2,
    step: 0.25,
    defaultValue: 1,
    unit: "×",
    disabled: true,
    showValue: true,
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toBeDisabled();
  },
};

export const HorizontalLargePinkNonZeroMinimumBoundsOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "horizontal",
    size: "large",
    color: "pink",
    min: 50,
    max: 200,
    step: 10,
    defaultValue: 100,
    unit: "%",
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("100");
    await fireEvent.input(slider, { target: { value: "110" } });
    await expect(slider).toHaveValue("110");
    await expect(slider).toHaveAttribute("aria-valuetext", "110%");
  },
};

export const HorizontalLargePinkNonZeroMinimumReadoutOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "horizontal",
    size: "large",
    color: "pink",
    min: 50,
    max: 200,
    step: 10,
    defaultValue: 100,
    unit: "%",
    showValue: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("100");
    await fireEvent.input(slider, { target: { value: "110" } });
    await expect(slider).toHaveValue("110");
    await expect(slider).toHaveAttribute("aria-valuetext", "110%");
  },
};

export const HorizontalLargePinkNonZeroMinimumDisabledWithLabels: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "horizontal",
    size: "large",
    color: "pink",
    min: 50,
    max: 200,
    step: 10,
    defaultValue: 100,
    unit: "%",
    disabled: true,
    showValue: true,
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toBeDisabled();
  },
};

export const HorizontalLargePinkSteppedMaximumBoundsOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "horizontal",
    size: "large",
    color: "pink",
    min: 0,
    max: 11,
    step: 3,
    defaultValue: 6,
    unit: " s",
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("6");
    await fireEvent.input(slider, { target: { value: "9" } });
    await expect(slider).toHaveValue("9");
    await expect(slider).toHaveAttribute("aria-valuetext", "9 s");
  },
};

export const HorizontalLargePinkSteppedMaximumReadoutOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "horizontal",
    size: "large",
    color: "pink",
    min: 0,
    max: 11,
    step: 3,
    defaultValue: 6,
    unit: " s",
    showValue: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("6");
    await fireEvent.input(slider, { target: { value: "9" } });
    await expect(slider).toHaveValue("9");
    await expect(slider).toHaveAttribute("aria-valuetext", "9 s");
  },
};

export const HorizontalLargePinkSteppedMaximumDisabledWithLabels: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "horizontal",
    size: "large",
    color: "pink",
    min: 0,
    max: 11,
    step: 3,
    defaultValue: 6,
    unit: " s",
    disabled: true,
    showValue: true,
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toBeDisabled();
  },
};

export const HorizontalLargePurpleSignedBoundsOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "horizontal",
    size: "large",
    color: "purple",
    min: -12,
    max: 12,
    step: 2,
    defaultValue: 0,
    unit: " dB",
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("0");
    await fireEvent.input(slider, { target: { value: "2" } });
    await expect(slider).toHaveValue("2");
    await expect(slider).toHaveAttribute("aria-valuetext", "2 dB");
  },
};

export const HorizontalLargePurpleSignedReadoutOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "horizontal",
    size: "large",
    color: "purple",
    min: -12,
    max: 12,
    step: 2,
    defaultValue: 0,
    unit: " dB",
    showValue: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("0");
    await fireEvent.input(slider, { target: { value: "2" } });
    await expect(slider).toHaveValue("2");
    await expect(slider).toHaveAttribute("aria-valuetext", "2 dB");
  },
};

export const HorizontalLargePurpleSignedDisabledWithLabels: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "horizontal",
    size: "large",
    color: "purple",
    min: -12,
    max: 12,
    step: 2,
    defaultValue: 0,
    unit: " dB",
    disabled: true,
    showValue: true,
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toBeDisabled();
  },
};

export const HorizontalLargePurpleFractionalBoundsOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "horizontal",
    size: "large",
    color: "purple",
    min: 0.5,
    max: 2,
    step: 0.25,
    defaultValue: 1,
    unit: "×",
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("1");
    await fireEvent.input(slider, { target: { value: "1.25" } });
    await expect(slider).toHaveValue("1.25");
    await expect(slider).toHaveAttribute("aria-valuetext", "1.25×");
  },
};

export const HorizontalLargePurpleFractionalReadoutOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "horizontal",
    size: "large",
    color: "purple",
    min: 0.5,
    max: 2,
    step: 0.25,
    defaultValue: 1,
    unit: "×",
    showValue: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("1");
    await fireEvent.input(slider, { target: { value: "1.25" } });
    await expect(slider).toHaveValue("1.25");
    await expect(slider).toHaveAttribute("aria-valuetext", "1.25×");
  },
};

export const HorizontalLargePurpleFractionalDisabledWithLabels: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "horizontal",
    size: "large",
    color: "purple",
    min: 0.5,
    max: 2,
    step: 0.25,
    defaultValue: 1,
    unit: "×",
    disabled: true,
    showValue: true,
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toBeDisabled();
  },
};

export const HorizontalLargePurpleNonZeroMinimumBoundsOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "horizontal",
    size: "large",
    color: "purple",
    min: 50,
    max: 200,
    step: 10,
    defaultValue: 100,
    unit: "%",
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("100");
    await fireEvent.input(slider, { target: { value: "110" } });
    await expect(slider).toHaveValue("110");
    await expect(slider).toHaveAttribute("aria-valuetext", "110%");
  },
};

export const HorizontalLargePurpleNonZeroMinimumReadoutOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "horizontal",
    size: "large",
    color: "purple",
    min: 50,
    max: 200,
    step: 10,
    defaultValue: 100,
    unit: "%",
    showValue: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("100");
    await fireEvent.input(slider, { target: { value: "110" } });
    await expect(slider).toHaveValue("110");
    await expect(slider).toHaveAttribute("aria-valuetext", "110%");
  },
};

export const HorizontalLargePurpleNonZeroMinimumDisabledWithLabels: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "horizontal",
    size: "large",
    color: "purple",
    min: 50,
    max: 200,
    step: 10,
    defaultValue: 100,
    unit: "%",
    disabled: true,
    showValue: true,
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toBeDisabled();
  },
};

export const HorizontalLargePurpleSteppedMaximumBoundsOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "horizontal",
    size: "large",
    color: "purple",
    min: 0,
    max: 11,
    step: 3,
    defaultValue: 6,
    unit: " s",
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("6");
    await fireEvent.input(slider, { target: { value: "9" } });
    await expect(slider).toHaveValue("9");
    await expect(slider).toHaveAttribute("aria-valuetext", "9 s");
  },
};

export const HorizontalLargePurpleSteppedMaximumReadoutOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "horizontal",
    size: "large",
    color: "purple",
    min: 0,
    max: 11,
    step: 3,
    defaultValue: 6,
    unit: " s",
    showValue: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("6");
    await fireEvent.input(slider, { target: { value: "9" } });
    await expect(slider).toHaveValue("9");
    await expect(slider).toHaveAttribute("aria-valuetext", "9 s");
  },
};

export const HorizontalLargePurpleSteppedMaximumDisabledWithLabels: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "horizontal",
    size: "large",
    color: "purple",
    min: 0,
    max: 11,
    step: 3,
    defaultValue: 6,
    unit: " s",
    disabled: true,
    showValue: true,
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toBeDisabled();
  },
};

export const VerticalSmallBlueSignedBoundsOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "vertical",
    size: "small",
    color: "blue",
    min: -12,
    max: 12,
    step: 2,
    defaultValue: 0,
    unit: " dB",
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("0");
    await fireEvent.input(slider, { target: { value: "2" } });
    await expect(slider).toHaveValue("2");
    await expect(slider).toHaveAttribute("aria-valuetext", "2 dB");
  },
};

export const VerticalSmallBlueSignedReadoutOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "vertical",
    size: "small",
    color: "blue",
    min: -12,
    max: 12,
    step: 2,
    defaultValue: 0,
    unit: " dB",
    showValue: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("0");
    await fireEvent.input(slider, { target: { value: "2" } });
    await expect(slider).toHaveValue("2");
    await expect(slider).toHaveAttribute("aria-valuetext", "2 dB");
  },
};

export const VerticalSmallBlueSignedDisabledWithLabels: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "vertical",
    size: "small",
    color: "blue",
    min: -12,
    max: 12,
    step: 2,
    defaultValue: 0,
    unit: " dB",
    disabled: true,
    showValue: true,
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toBeDisabled();
  },
};

export const VerticalSmallBlueFractionalBoundsOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "vertical",
    size: "small",
    color: "blue",
    min: 0.5,
    max: 2,
    step: 0.25,
    defaultValue: 1,
    unit: "×",
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("1");
    await fireEvent.input(slider, { target: { value: "1.25" } });
    await expect(slider).toHaveValue("1.25");
    await expect(slider).toHaveAttribute("aria-valuetext", "1.25×");
  },
};

export const VerticalSmallBlueFractionalReadoutOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "vertical",
    size: "small",
    color: "blue",
    min: 0.5,
    max: 2,
    step: 0.25,
    defaultValue: 1,
    unit: "×",
    showValue: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("1");
    await fireEvent.input(slider, { target: { value: "1.25" } });
    await expect(slider).toHaveValue("1.25");
    await expect(slider).toHaveAttribute("aria-valuetext", "1.25×");
  },
};

export const VerticalSmallBlueFractionalDisabledWithLabels: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "vertical",
    size: "small",
    color: "blue",
    min: 0.5,
    max: 2,
    step: 0.25,
    defaultValue: 1,
    unit: "×",
    disabled: true,
    showValue: true,
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toBeDisabled();
  },
};

export const VerticalSmallBlueNonZeroMinimumBoundsOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "vertical",
    size: "small",
    color: "blue",
    min: 50,
    max: 200,
    step: 10,
    defaultValue: 100,
    unit: "%",
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("100");
    await fireEvent.input(slider, { target: { value: "110" } });
    await expect(slider).toHaveValue("110");
    await expect(slider).toHaveAttribute("aria-valuetext", "110%");
  },
};

export const VerticalSmallBlueNonZeroMinimumReadoutOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "vertical",
    size: "small",
    color: "blue",
    min: 50,
    max: 200,
    step: 10,
    defaultValue: 100,
    unit: "%",
    showValue: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("100");
    await fireEvent.input(slider, { target: { value: "110" } });
    await expect(slider).toHaveValue("110");
    await expect(slider).toHaveAttribute("aria-valuetext", "110%");
  },
};

export const VerticalSmallBlueNonZeroMinimumDisabledWithLabels: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "vertical",
    size: "small",
    color: "blue",
    min: 50,
    max: 200,
    step: 10,
    defaultValue: 100,
    unit: "%",
    disabled: true,
    showValue: true,
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toBeDisabled();
  },
};

export const VerticalSmallBlueSteppedMaximumBoundsOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "vertical",
    size: "small",
    color: "blue",
    min: 0,
    max: 11,
    step: 3,
    defaultValue: 6,
    unit: " s",
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("6");
    await fireEvent.input(slider, { target: { value: "9" } });
    await expect(slider).toHaveValue("9");
    await expect(slider).toHaveAttribute("aria-valuetext", "9 s");
  },
};

export const VerticalSmallBlueSteppedMaximumReadoutOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "vertical",
    size: "small",
    color: "blue",
    min: 0,
    max: 11,
    step: 3,
    defaultValue: 6,
    unit: " s",
    showValue: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("6");
    await fireEvent.input(slider, { target: { value: "9" } });
    await expect(slider).toHaveValue("9");
    await expect(slider).toHaveAttribute("aria-valuetext", "9 s");
  },
};

export const VerticalSmallBlueSteppedMaximumDisabledWithLabels: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "vertical",
    size: "small",
    color: "blue",
    min: 0,
    max: 11,
    step: 3,
    defaultValue: 6,
    unit: " s",
    disabled: true,
    showValue: true,
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toBeDisabled();
  },
};

export const VerticalSmallGreenSignedBoundsOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "vertical",
    size: "small",
    color: "green",
    min: -12,
    max: 12,
    step: 2,
    defaultValue: 0,
    unit: " dB",
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("0");
    await fireEvent.input(slider, { target: { value: "2" } });
    await expect(slider).toHaveValue("2");
    await expect(slider).toHaveAttribute("aria-valuetext", "2 dB");
  },
};

export const VerticalSmallGreenSignedReadoutOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "vertical",
    size: "small",
    color: "green",
    min: -12,
    max: 12,
    step: 2,
    defaultValue: 0,
    unit: " dB",
    showValue: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("0");
    await fireEvent.input(slider, { target: { value: "2" } });
    await expect(slider).toHaveValue("2");
    await expect(slider).toHaveAttribute("aria-valuetext", "2 dB");
  },
};

export const VerticalSmallGreenSignedDisabledWithLabels: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "vertical",
    size: "small",
    color: "green",
    min: -12,
    max: 12,
    step: 2,
    defaultValue: 0,
    unit: " dB",
    disabled: true,
    showValue: true,
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toBeDisabled();
  },
};

export const VerticalSmallGreenFractionalBoundsOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "vertical",
    size: "small",
    color: "green",
    min: 0.5,
    max: 2,
    step: 0.25,
    defaultValue: 1,
    unit: "×",
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("1");
    await fireEvent.input(slider, { target: { value: "1.25" } });
    await expect(slider).toHaveValue("1.25");
    await expect(slider).toHaveAttribute("aria-valuetext", "1.25×");
  },
};

export const VerticalSmallGreenFractionalReadoutOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "vertical",
    size: "small",
    color: "green",
    min: 0.5,
    max: 2,
    step: 0.25,
    defaultValue: 1,
    unit: "×",
    showValue: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("1");
    await fireEvent.input(slider, { target: { value: "1.25" } });
    await expect(slider).toHaveValue("1.25");
    await expect(slider).toHaveAttribute("aria-valuetext", "1.25×");
  },
};

export const VerticalSmallGreenFractionalDisabledWithLabels: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "vertical",
    size: "small",
    color: "green",
    min: 0.5,
    max: 2,
    step: 0.25,
    defaultValue: 1,
    unit: "×",
    disabled: true,
    showValue: true,
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toBeDisabled();
  },
};

export const VerticalSmallGreenNonZeroMinimumBoundsOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "vertical",
    size: "small",
    color: "green",
    min: 50,
    max: 200,
    step: 10,
    defaultValue: 100,
    unit: "%",
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("100");
    await fireEvent.input(slider, { target: { value: "110" } });
    await expect(slider).toHaveValue("110");
    await expect(slider).toHaveAttribute("aria-valuetext", "110%");
  },
};

export const VerticalSmallGreenNonZeroMinimumReadoutOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "vertical",
    size: "small",
    color: "green",
    min: 50,
    max: 200,
    step: 10,
    defaultValue: 100,
    unit: "%",
    showValue: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("100");
    await fireEvent.input(slider, { target: { value: "110" } });
    await expect(slider).toHaveValue("110");
    await expect(slider).toHaveAttribute("aria-valuetext", "110%");
  },
};

export const VerticalSmallGreenNonZeroMinimumDisabledWithLabels: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "vertical",
    size: "small",
    color: "green",
    min: 50,
    max: 200,
    step: 10,
    defaultValue: 100,
    unit: "%",
    disabled: true,
    showValue: true,
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toBeDisabled();
  },
};

export const VerticalSmallGreenSteppedMaximumBoundsOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "vertical",
    size: "small",
    color: "green",
    min: 0,
    max: 11,
    step: 3,
    defaultValue: 6,
    unit: " s",
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("6");
    await fireEvent.input(slider, { target: { value: "9" } });
    await expect(slider).toHaveValue("9");
    await expect(slider).toHaveAttribute("aria-valuetext", "9 s");
  },
};

export const VerticalSmallGreenSteppedMaximumReadoutOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "vertical",
    size: "small",
    color: "green",
    min: 0,
    max: 11,
    step: 3,
    defaultValue: 6,
    unit: " s",
    showValue: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("6");
    await fireEvent.input(slider, { target: { value: "9" } });
    await expect(slider).toHaveValue("9");
    await expect(slider).toHaveAttribute("aria-valuetext", "9 s");
  },
};

export const VerticalSmallGreenSteppedMaximumDisabledWithLabels: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "vertical",
    size: "small",
    color: "green",
    min: 0,
    max: 11,
    step: 3,
    defaultValue: 6,
    unit: " s",
    disabled: true,
    showValue: true,
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toBeDisabled();
  },
};

export const VerticalSmallPinkSignedBoundsOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "vertical",
    size: "small",
    color: "pink",
    min: -12,
    max: 12,
    step: 2,
    defaultValue: 0,
    unit: " dB",
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("0");
    await fireEvent.input(slider, { target: { value: "2" } });
    await expect(slider).toHaveValue("2");
    await expect(slider).toHaveAttribute("aria-valuetext", "2 dB");
  },
};

export const VerticalSmallPinkSignedReadoutOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "vertical",
    size: "small",
    color: "pink",
    min: -12,
    max: 12,
    step: 2,
    defaultValue: 0,
    unit: " dB",
    showValue: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("0");
    await fireEvent.input(slider, { target: { value: "2" } });
    await expect(slider).toHaveValue("2");
    await expect(slider).toHaveAttribute("aria-valuetext", "2 dB");
  },
};

export const VerticalSmallPinkSignedDisabledWithLabels: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "vertical",
    size: "small",
    color: "pink",
    min: -12,
    max: 12,
    step: 2,
    defaultValue: 0,
    unit: " dB",
    disabled: true,
    showValue: true,
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toBeDisabled();
  },
};

export const VerticalSmallPinkFractionalBoundsOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "vertical",
    size: "small",
    color: "pink",
    min: 0.5,
    max: 2,
    step: 0.25,
    defaultValue: 1,
    unit: "×",
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("1");
    await fireEvent.input(slider, { target: { value: "1.25" } });
    await expect(slider).toHaveValue("1.25");
    await expect(slider).toHaveAttribute("aria-valuetext", "1.25×");
  },
};

export const VerticalSmallPinkFractionalReadoutOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "vertical",
    size: "small",
    color: "pink",
    min: 0.5,
    max: 2,
    step: 0.25,
    defaultValue: 1,
    unit: "×",
    showValue: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("1");
    await fireEvent.input(slider, { target: { value: "1.25" } });
    await expect(slider).toHaveValue("1.25");
    await expect(slider).toHaveAttribute("aria-valuetext", "1.25×");
  },
};

export const VerticalSmallPinkFractionalDisabledWithLabels: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "vertical",
    size: "small",
    color: "pink",
    min: 0.5,
    max: 2,
    step: 0.25,
    defaultValue: 1,
    unit: "×",
    disabled: true,
    showValue: true,
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toBeDisabled();
  },
};

export const VerticalSmallPinkNonZeroMinimumBoundsOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "vertical",
    size: "small",
    color: "pink",
    min: 50,
    max: 200,
    step: 10,
    defaultValue: 100,
    unit: "%",
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("100");
    await fireEvent.input(slider, { target: { value: "110" } });
    await expect(slider).toHaveValue("110");
    await expect(slider).toHaveAttribute("aria-valuetext", "110%");
  },
};

export const VerticalSmallPinkNonZeroMinimumReadoutOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "vertical",
    size: "small",
    color: "pink",
    min: 50,
    max: 200,
    step: 10,
    defaultValue: 100,
    unit: "%",
    showValue: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("100");
    await fireEvent.input(slider, { target: { value: "110" } });
    await expect(slider).toHaveValue("110");
    await expect(slider).toHaveAttribute("aria-valuetext", "110%");
  },
};

export const VerticalSmallPinkNonZeroMinimumDisabledWithLabels: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "vertical",
    size: "small",
    color: "pink",
    min: 50,
    max: 200,
    step: 10,
    defaultValue: 100,
    unit: "%",
    disabled: true,
    showValue: true,
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toBeDisabled();
  },
};

export const VerticalSmallPinkSteppedMaximumBoundsOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "vertical",
    size: "small",
    color: "pink",
    min: 0,
    max: 11,
    step: 3,
    defaultValue: 6,
    unit: " s",
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("6");
    await fireEvent.input(slider, { target: { value: "9" } });
    await expect(slider).toHaveValue("9");
    await expect(slider).toHaveAttribute("aria-valuetext", "9 s");
  },
};

export const VerticalSmallPinkSteppedMaximumReadoutOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "vertical",
    size: "small",
    color: "pink",
    min: 0,
    max: 11,
    step: 3,
    defaultValue: 6,
    unit: " s",
    showValue: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("6");
    await fireEvent.input(slider, { target: { value: "9" } });
    await expect(slider).toHaveValue("9");
    await expect(slider).toHaveAttribute("aria-valuetext", "9 s");
  },
};

export const VerticalSmallPinkSteppedMaximumDisabledWithLabels: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "vertical",
    size: "small",
    color: "pink",
    min: 0,
    max: 11,
    step: 3,
    defaultValue: 6,
    unit: " s",
    disabled: true,
    showValue: true,
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toBeDisabled();
  },
};

export const VerticalSmallPurpleSignedBoundsOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "vertical",
    size: "small",
    color: "purple",
    min: -12,
    max: 12,
    step: 2,
    defaultValue: 0,
    unit: " dB",
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("0");
    await fireEvent.input(slider, { target: { value: "2" } });
    await expect(slider).toHaveValue("2");
    await expect(slider).toHaveAttribute("aria-valuetext", "2 dB");
  },
};

export const VerticalSmallPurpleSignedReadoutOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "vertical",
    size: "small",
    color: "purple",
    min: -12,
    max: 12,
    step: 2,
    defaultValue: 0,
    unit: " dB",
    showValue: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("0");
    await fireEvent.input(slider, { target: { value: "2" } });
    await expect(slider).toHaveValue("2");
    await expect(slider).toHaveAttribute("aria-valuetext", "2 dB");
  },
};

export const VerticalSmallPurpleSignedDisabledWithLabels: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "vertical",
    size: "small",
    color: "purple",
    min: -12,
    max: 12,
    step: 2,
    defaultValue: 0,
    unit: " dB",
    disabled: true,
    showValue: true,
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toBeDisabled();
  },
};

export const VerticalSmallPurpleFractionalBoundsOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "vertical",
    size: "small",
    color: "purple",
    min: 0.5,
    max: 2,
    step: 0.25,
    defaultValue: 1,
    unit: "×",
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("1");
    await fireEvent.input(slider, { target: { value: "1.25" } });
    await expect(slider).toHaveValue("1.25");
    await expect(slider).toHaveAttribute("aria-valuetext", "1.25×");
  },
};

export const VerticalSmallPurpleFractionalReadoutOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "vertical",
    size: "small",
    color: "purple",
    min: 0.5,
    max: 2,
    step: 0.25,
    defaultValue: 1,
    unit: "×",
    showValue: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("1");
    await fireEvent.input(slider, { target: { value: "1.25" } });
    await expect(slider).toHaveValue("1.25");
    await expect(slider).toHaveAttribute("aria-valuetext", "1.25×");
  },
};

export const VerticalSmallPurpleFractionalDisabledWithLabels: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "vertical",
    size: "small",
    color: "purple",
    min: 0.5,
    max: 2,
    step: 0.25,
    defaultValue: 1,
    unit: "×",
    disabled: true,
    showValue: true,
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toBeDisabled();
  },
};

export const VerticalSmallPurpleNonZeroMinimumBoundsOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "vertical",
    size: "small",
    color: "purple",
    min: 50,
    max: 200,
    step: 10,
    defaultValue: 100,
    unit: "%",
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("100");
    await fireEvent.input(slider, { target: { value: "110" } });
    await expect(slider).toHaveValue("110");
    await expect(slider).toHaveAttribute("aria-valuetext", "110%");
  },
};

export const VerticalSmallPurpleNonZeroMinimumReadoutOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "vertical",
    size: "small",
    color: "purple",
    min: 50,
    max: 200,
    step: 10,
    defaultValue: 100,
    unit: "%",
    showValue: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("100");
    await fireEvent.input(slider, { target: { value: "110" } });
    await expect(slider).toHaveValue("110");
    await expect(slider).toHaveAttribute("aria-valuetext", "110%");
  },
};

export const VerticalSmallPurpleNonZeroMinimumDisabledWithLabels: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "vertical",
    size: "small",
    color: "purple",
    min: 50,
    max: 200,
    step: 10,
    defaultValue: 100,
    unit: "%",
    disabled: true,
    showValue: true,
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toBeDisabled();
  },
};

export const VerticalSmallPurpleSteppedMaximumBoundsOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "vertical",
    size: "small",
    color: "purple",
    min: 0,
    max: 11,
    step: 3,
    defaultValue: 6,
    unit: " s",
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("6");
    await fireEvent.input(slider, { target: { value: "9" } });
    await expect(slider).toHaveValue("9");
    await expect(slider).toHaveAttribute("aria-valuetext", "9 s");
  },
};

export const VerticalSmallPurpleSteppedMaximumReadoutOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "vertical",
    size: "small",
    color: "purple",
    min: 0,
    max: 11,
    step: 3,
    defaultValue: 6,
    unit: " s",
    showValue: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("6");
    await fireEvent.input(slider, { target: { value: "9" } });
    await expect(slider).toHaveValue("9");
    await expect(slider).toHaveAttribute("aria-valuetext", "9 s");
  },
};

export const VerticalSmallPurpleSteppedMaximumDisabledWithLabels: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "vertical",
    size: "small",
    color: "purple",
    min: 0,
    max: 11,
    step: 3,
    defaultValue: 6,
    unit: " s",
    disabled: true,
    showValue: true,
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toBeDisabled();
  },
};

export const VerticalMediumBlueSignedBoundsOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "vertical",
    size: "medium",
    color: "blue",
    min: -12,
    max: 12,
    step: 2,
    defaultValue: 0,
    unit: " dB",
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("0");
    await fireEvent.input(slider, { target: { value: "2" } });
    await expect(slider).toHaveValue("2");
    await expect(slider).toHaveAttribute("aria-valuetext", "2 dB");
  },
};

export const VerticalMediumBlueSignedReadoutOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "vertical",
    size: "medium",
    color: "blue",
    min: -12,
    max: 12,
    step: 2,
    defaultValue: 0,
    unit: " dB",
    showValue: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("0");
    await fireEvent.input(slider, { target: { value: "2" } });
    await expect(slider).toHaveValue("2");
    await expect(slider).toHaveAttribute("aria-valuetext", "2 dB");
  },
};

export const VerticalMediumBlueSignedDisabledWithLabels: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "vertical",
    size: "medium",
    color: "blue",
    min: -12,
    max: 12,
    step: 2,
    defaultValue: 0,
    unit: " dB",
    disabled: true,
    showValue: true,
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toBeDisabled();
  },
};

export const VerticalMediumBlueFractionalBoundsOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "vertical",
    size: "medium",
    color: "blue",
    min: 0.5,
    max: 2,
    step: 0.25,
    defaultValue: 1,
    unit: "×",
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("1");
    await fireEvent.input(slider, { target: { value: "1.25" } });
    await expect(slider).toHaveValue("1.25");
    await expect(slider).toHaveAttribute("aria-valuetext", "1.25×");
  },
};

export const VerticalMediumBlueFractionalReadoutOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "vertical",
    size: "medium",
    color: "blue",
    min: 0.5,
    max: 2,
    step: 0.25,
    defaultValue: 1,
    unit: "×",
    showValue: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("1");
    await fireEvent.input(slider, { target: { value: "1.25" } });
    await expect(slider).toHaveValue("1.25");
    await expect(slider).toHaveAttribute("aria-valuetext", "1.25×");
  },
};

export const VerticalMediumBlueFractionalDisabledWithLabels: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "vertical",
    size: "medium",
    color: "blue",
    min: 0.5,
    max: 2,
    step: 0.25,
    defaultValue: 1,
    unit: "×",
    disabled: true,
    showValue: true,
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toBeDisabled();
  },
};

export const VerticalMediumBlueNonZeroMinimumBoundsOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "vertical",
    size: "medium",
    color: "blue",
    min: 50,
    max: 200,
    step: 10,
    defaultValue: 100,
    unit: "%",
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("100");
    await fireEvent.input(slider, { target: { value: "110" } });
    await expect(slider).toHaveValue("110");
    await expect(slider).toHaveAttribute("aria-valuetext", "110%");
  },
};

export const VerticalMediumBlueNonZeroMinimumReadoutOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "vertical",
    size: "medium",
    color: "blue",
    min: 50,
    max: 200,
    step: 10,
    defaultValue: 100,
    unit: "%",
    showValue: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("100");
    await fireEvent.input(slider, { target: { value: "110" } });
    await expect(slider).toHaveValue("110");
    await expect(slider).toHaveAttribute("aria-valuetext", "110%");
  },
};

export const VerticalMediumBlueNonZeroMinimumDisabledWithLabels: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "vertical",
    size: "medium",
    color: "blue",
    min: 50,
    max: 200,
    step: 10,
    defaultValue: 100,
    unit: "%",
    disabled: true,
    showValue: true,
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toBeDisabled();
  },
};

export const VerticalMediumBlueSteppedMaximumBoundsOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "vertical",
    size: "medium",
    color: "blue",
    min: 0,
    max: 11,
    step: 3,
    defaultValue: 6,
    unit: " s",
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("6");
    await fireEvent.input(slider, { target: { value: "9" } });
    await expect(slider).toHaveValue("9");
    await expect(slider).toHaveAttribute("aria-valuetext", "9 s");
  },
};

export const VerticalMediumBlueSteppedMaximumReadoutOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "vertical",
    size: "medium",
    color: "blue",
    min: 0,
    max: 11,
    step: 3,
    defaultValue: 6,
    unit: " s",
    showValue: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("6");
    await fireEvent.input(slider, { target: { value: "9" } });
    await expect(slider).toHaveValue("9");
    await expect(slider).toHaveAttribute("aria-valuetext", "9 s");
  },
};

export const VerticalMediumBlueSteppedMaximumDisabledWithLabels: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "vertical",
    size: "medium",
    color: "blue",
    min: 0,
    max: 11,
    step: 3,
    defaultValue: 6,
    unit: " s",
    disabled: true,
    showValue: true,
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toBeDisabled();
  },
};

export const VerticalMediumGreenSignedBoundsOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "vertical",
    size: "medium",
    color: "green",
    min: -12,
    max: 12,
    step: 2,
    defaultValue: 0,
    unit: " dB",
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("0");
    await fireEvent.input(slider, { target: { value: "2" } });
    await expect(slider).toHaveValue("2");
    await expect(slider).toHaveAttribute("aria-valuetext", "2 dB");
  },
};

export const VerticalMediumGreenSignedReadoutOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "vertical",
    size: "medium",
    color: "green",
    min: -12,
    max: 12,
    step: 2,
    defaultValue: 0,
    unit: " dB",
    showValue: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("0");
    await fireEvent.input(slider, { target: { value: "2" } });
    await expect(slider).toHaveValue("2");
    await expect(slider).toHaveAttribute("aria-valuetext", "2 dB");
  },
};

export const VerticalMediumGreenSignedDisabledWithLabels: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "vertical",
    size: "medium",
    color: "green",
    min: -12,
    max: 12,
    step: 2,
    defaultValue: 0,
    unit: " dB",
    disabled: true,
    showValue: true,
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toBeDisabled();
  },
};

export const VerticalMediumGreenFractionalBoundsOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "vertical",
    size: "medium",
    color: "green",
    min: 0.5,
    max: 2,
    step: 0.25,
    defaultValue: 1,
    unit: "×",
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("1");
    await fireEvent.input(slider, { target: { value: "1.25" } });
    await expect(slider).toHaveValue("1.25");
    await expect(slider).toHaveAttribute("aria-valuetext", "1.25×");
  },
};

export const VerticalMediumGreenFractionalReadoutOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "vertical",
    size: "medium",
    color: "green",
    min: 0.5,
    max: 2,
    step: 0.25,
    defaultValue: 1,
    unit: "×",
    showValue: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("1");
    await fireEvent.input(slider, { target: { value: "1.25" } });
    await expect(slider).toHaveValue("1.25");
    await expect(slider).toHaveAttribute("aria-valuetext", "1.25×");
  },
};

export const VerticalMediumGreenFractionalDisabledWithLabels: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "vertical",
    size: "medium",
    color: "green",
    min: 0.5,
    max: 2,
    step: 0.25,
    defaultValue: 1,
    unit: "×",
    disabled: true,
    showValue: true,
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toBeDisabled();
  },
};

export const VerticalMediumGreenNonZeroMinimumBoundsOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "vertical",
    size: "medium",
    color: "green",
    min: 50,
    max: 200,
    step: 10,
    defaultValue: 100,
    unit: "%",
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("100");
    await fireEvent.input(slider, { target: { value: "110" } });
    await expect(slider).toHaveValue("110");
    await expect(slider).toHaveAttribute("aria-valuetext", "110%");
  },
};

export const VerticalMediumGreenNonZeroMinimumReadoutOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "vertical",
    size: "medium",
    color: "green",
    min: 50,
    max: 200,
    step: 10,
    defaultValue: 100,
    unit: "%",
    showValue: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("100");
    await fireEvent.input(slider, { target: { value: "110" } });
    await expect(slider).toHaveValue("110");
    await expect(slider).toHaveAttribute("aria-valuetext", "110%");
  },
};

export const VerticalMediumGreenNonZeroMinimumDisabledWithLabels: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "vertical",
    size: "medium",
    color: "green",
    min: 50,
    max: 200,
    step: 10,
    defaultValue: 100,
    unit: "%",
    disabled: true,
    showValue: true,
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toBeDisabled();
  },
};

export const VerticalMediumGreenSteppedMaximumBoundsOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "vertical",
    size: "medium",
    color: "green",
    min: 0,
    max: 11,
    step: 3,
    defaultValue: 6,
    unit: " s",
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("6");
    await fireEvent.input(slider, { target: { value: "9" } });
    await expect(slider).toHaveValue("9");
    await expect(slider).toHaveAttribute("aria-valuetext", "9 s");
  },
};

export const VerticalMediumGreenSteppedMaximumReadoutOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "vertical",
    size: "medium",
    color: "green",
    min: 0,
    max: 11,
    step: 3,
    defaultValue: 6,
    unit: " s",
    showValue: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("6");
    await fireEvent.input(slider, { target: { value: "9" } });
    await expect(slider).toHaveValue("9");
    await expect(slider).toHaveAttribute("aria-valuetext", "9 s");
  },
};

export const VerticalMediumGreenSteppedMaximumDisabledWithLabels: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "vertical",
    size: "medium",
    color: "green",
    min: 0,
    max: 11,
    step: 3,
    defaultValue: 6,
    unit: " s",
    disabled: true,
    showValue: true,
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toBeDisabled();
  },
};

export const VerticalMediumPinkSignedBoundsOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "vertical",
    size: "medium",
    color: "pink",
    min: -12,
    max: 12,
    step: 2,
    defaultValue: 0,
    unit: " dB",
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("0");
    await fireEvent.input(slider, { target: { value: "2" } });
    await expect(slider).toHaveValue("2");
    await expect(slider).toHaveAttribute("aria-valuetext", "2 dB");
  },
};

export const VerticalMediumPinkSignedReadoutOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "vertical",
    size: "medium",
    color: "pink",
    min: -12,
    max: 12,
    step: 2,
    defaultValue: 0,
    unit: " dB",
    showValue: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("0");
    await fireEvent.input(slider, { target: { value: "2" } });
    await expect(slider).toHaveValue("2");
    await expect(slider).toHaveAttribute("aria-valuetext", "2 dB");
  },
};

export const VerticalMediumPinkSignedDisabledWithLabels: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "vertical",
    size: "medium",
    color: "pink",
    min: -12,
    max: 12,
    step: 2,
    defaultValue: 0,
    unit: " dB",
    disabled: true,
    showValue: true,
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toBeDisabled();
  },
};

export const VerticalMediumPinkFractionalBoundsOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "vertical",
    size: "medium",
    color: "pink",
    min: 0.5,
    max: 2,
    step: 0.25,
    defaultValue: 1,
    unit: "×",
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("1");
    await fireEvent.input(slider, { target: { value: "1.25" } });
    await expect(slider).toHaveValue("1.25");
    await expect(slider).toHaveAttribute("aria-valuetext", "1.25×");
  },
};

export const VerticalMediumPinkFractionalReadoutOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "vertical",
    size: "medium",
    color: "pink",
    min: 0.5,
    max: 2,
    step: 0.25,
    defaultValue: 1,
    unit: "×",
    showValue: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("1");
    await fireEvent.input(slider, { target: { value: "1.25" } });
    await expect(slider).toHaveValue("1.25");
    await expect(slider).toHaveAttribute("aria-valuetext", "1.25×");
  },
};

export const VerticalMediumPinkFractionalDisabledWithLabels: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "vertical",
    size: "medium",
    color: "pink",
    min: 0.5,
    max: 2,
    step: 0.25,
    defaultValue: 1,
    unit: "×",
    disabled: true,
    showValue: true,
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toBeDisabled();
  },
};

export const VerticalMediumPinkNonZeroMinimumBoundsOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "vertical",
    size: "medium",
    color: "pink",
    min: 50,
    max: 200,
    step: 10,
    defaultValue: 100,
    unit: "%",
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("100");
    await fireEvent.input(slider, { target: { value: "110" } });
    await expect(slider).toHaveValue("110");
    await expect(slider).toHaveAttribute("aria-valuetext", "110%");
  },
};

export const VerticalMediumPinkNonZeroMinimumReadoutOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "vertical",
    size: "medium",
    color: "pink",
    min: 50,
    max: 200,
    step: 10,
    defaultValue: 100,
    unit: "%",
    showValue: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("100");
    await fireEvent.input(slider, { target: { value: "110" } });
    await expect(slider).toHaveValue("110");
    await expect(slider).toHaveAttribute("aria-valuetext", "110%");
  },
};

export const VerticalMediumPinkNonZeroMinimumDisabledWithLabels: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "vertical",
    size: "medium",
    color: "pink",
    min: 50,
    max: 200,
    step: 10,
    defaultValue: 100,
    unit: "%",
    disabled: true,
    showValue: true,
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toBeDisabled();
  },
};

export const VerticalMediumPinkSteppedMaximumBoundsOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "vertical",
    size: "medium",
    color: "pink",
    min: 0,
    max: 11,
    step: 3,
    defaultValue: 6,
    unit: " s",
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("6");
    await fireEvent.input(slider, { target: { value: "9" } });
    await expect(slider).toHaveValue("9");
    await expect(slider).toHaveAttribute("aria-valuetext", "9 s");
  },
};

export const VerticalMediumPinkSteppedMaximumReadoutOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "vertical",
    size: "medium",
    color: "pink",
    min: 0,
    max: 11,
    step: 3,
    defaultValue: 6,
    unit: " s",
    showValue: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("6");
    await fireEvent.input(slider, { target: { value: "9" } });
    await expect(slider).toHaveValue("9");
    await expect(slider).toHaveAttribute("aria-valuetext", "9 s");
  },
};

export const VerticalMediumPinkSteppedMaximumDisabledWithLabels: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "vertical",
    size: "medium",
    color: "pink",
    min: 0,
    max: 11,
    step: 3,
    defaultValue: 6,
    unit: " s",
    disabled: true,
    showValue: true,
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toBeDisabled();
  },
};

export const VerticalMediumPurpleSignedBoundsOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "vertical",
    size: "medium",
    color: "purple",
    min: -12,
    max: 12,
    step: 2,
    defaultValue: 0,
    unit: " dB",
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("0");
    await fireEvent.input(slider, { target: { value: "2" } });
    await expect(slider).toHaveValue("2");
    await expect(slider).toHaveAttribute("aria-valuetext", "2 dB");
  },
};

export const VerticalMediumPurpleSignedReadoutOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "vertical",
    size: "medium",
    color: "purple",
    min: -12,
    max: 12,
    step: 2,
    defaultValue: 0,
    unit: " dB",
    showValue: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("0");
    await fireEvent.input(slider, { target: { value: "2" } });
    await expect(slider).toHaveValue("2");
    await expect(slider).toHaveAttribute("aria-valuetext", "2 dB");
  },
};

export const VerticalMediumPurpleSignedDisabledWithLabels: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "vertical",
    size: "medium",
    color: "purple",
    min: -12,
    max: 12,
    step: 2,
    defaultValue: 0,
    unit: " dB",
    disabled: true,
    showValue: true,
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toBeDisabled();
  },
};

export const VerticalMediumPurpleFractionalBoundsOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "vertical",
    size: "medium",
    color: "purple",
    min: 0.5,
    max: 2,
    step: 0.25,
    defaultValue: 1,
    unit: "×",
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("1");
    await fireEvent.input(slider, { target: { value: "1.25" } });
    await expect(slider).toHaveValue("1.25");
    await expect(slider).toHaveAttribute("aria-valuetext", "1.25×");
  },
};

export const VerticalMediumPurpleFractionalReadoutOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "vertical",
    size: "medium",
    color: "purple",
    min: 0.5,
    max: 2,
    step: 0.25,
    defaultValue: 1,
    unit: "×",
    showValue: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("1");
    await fireEvent.input(slider, { target: { value: "1.25" } });
    await expect(slider).toHaveValue("1.25");
    await expect(slider).toHaveAttribute("aria-valuetext", "1.25×");
  },
};

export const VerticalMediumPurpleFractionalDisabledWithLabels: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "vertical",
    size: "medium",
    color: "purple",
    min: 0.5,
    max: 2,
    step: 0.25,
    defaultValue: 1,
    unit: "×",
    disabled: true,
    showValue: true,
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toBeDisabled();
  },
};

export const VerticalMediumPurpleNonZeroMinimumBoundsOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "vertical",
    size: "medium",
    color: "purple",
    min: 50,
    max: 200,
    step: 10,
    defaultValue: 100,
    unit: "%",
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("100");
    await fireEvent.input(slider, { target: { value: "110" } });
    await expect(slider).toHaveValue("110");
    await expect(slider).toHaveAttribute("aria-valuetext", "110%");
  },
};

export const VerticalMediumPurpleNonZeroMinimumReadoutOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "vertical",
    size: "medium",
    color: "purple",
    min: 50,
    max: 200,
    step: 10,
    defaultValue: 100,
    unit: "%",
    showValue: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("100");
    await fireEvent.input(slider, { target: { value: "110" } });
    await expect(slider).toHaveValue("110");
    await expect(slider).toHaveAttribute("aria-valuetext", "110%");
  },
};

export const VerticalMediumPurpleNonZeroMinimumDisabledWithLabels: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "vertical",
    size: "medium",
    color: "purple",
    min: 50,
    max: 200,
    step: 10,
    defaultValue: 100,
    unit: "%",
    disabled: true,
    showValue: true,
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toBeDisabled();
  },
};

export const VerticalMediumPurpleSteppedMaximumBoundsOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "vertical",
    size: "medium",
    color: "purple",
    min: 0,
    max: 11,
    step: 3,
    defaultValue: 6,
    unit: " s",
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("6");
    await fireEvent.input(slider, { target: { value: "9" } });
    await expect(slider).toHaveValue("9");
    await expect(slider).toHaveAttribute("aria-valuetext", "9 s");
  },
};

export const VerticalMediumPurpleSteppedMaximumReadoutOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "vertical",
    size: "medium",
    color: "purple",
    min: 0,
    max: 11,
    step: 3,
    defaultValue: 6,
    unit: " s",
    showValue: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("6");
    await fireEvent.input(slider, { target: { value: "9" } });
    await expect(slider).toHaveValue("9");
    await expect(slider).toHaveAttribute("aria-valuetext", "9 s");
  },
};

export const VerticalMediumPurpleSteppedMaximumDisabledWithLabels: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "vertical",
    size: "medium",
    color: "purple",
    min: 0,
    max: 11,
    step: 3,
    defaultValue: 6,
    unit: " s",
    disabled: true,
    showValue: true,
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toBeDisabled();
  },
};

export const VerticalLargeBlueSignedBoundsOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "vertical",
    size: "large",
    color: "blue",
    min: -12,
    max: 12,
    step: 2,
    defaultValue: 0,
    unit: " dB",
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("0");
    await fireEvent.input(slider, { target: { value: "2" } });
    await expect(slider).toHaveValue("2");
    await expect(slider).toHaveAttribute("aria-valuetext", "2 dB");
  },
};

export const VerticalLargeBlueSignedReadoutOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "vertical",
    size: "large",
    color: "blue",
    min: -12,
    max: 12,
    step: 2,
    defaultValue: 0,
    unit: " dB",
    showValue: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("0");
    await fireEvent.input(slider, { target: { value: "2" } });
    await expect(slider).toHaveValue("2");
    await expect(slider).toHaveAttribute("aria-valuetext", "2 dB");
  },
};

export const VerticalLargeBlueSignedDisabledWithLabels: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "vertical",
    size: "large",
    color: "blue",
    min: -12,
    max: 12,
    step: 2,
    defaultValue: 0,
    unit: " dB",
    disabled: true,
    showValue: true,
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toBeDisabled();
  },
};

export const VerticalLargeBlueFractionalBoundsOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "vertical",
    size: "large",
    color: "blue",
    min: 0.5,
    max: 2,
    step: 0.25,
    defaultValue: 1,
    unit: "×",
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("1");
    await fireEvent.input(slider, { target: { value: "1.25" } });
    await expect(slider).toHaveValue("1.25");
    await expect(slider).toHaveAttribute("aria-valuetext", "1.25×");
  },
};

export const VerticalLargeBlueFractionalReadoutOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "vertical",
    size: "large",
    color: "blue",
    min: 0.5,
    max: 2,
    step: 0.25,
    defaultValue: 1,
    unit: "×",
    showValue: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("1");
    await fireEvent.input(slider, { target: { value: "1.25" } });
    await expect(slider).toHaveValue("1.25");
    await expect(slider).toHaveAttribute("aria-valuetext", "1.25×");
  },
};

export const VerticalLargeBlueFractionalDisabledWithLabels: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "vertical",
    size: "large",
    color: "blue",
    min: 0.5,
    max: 2,
    step: 0.25,
    defaultValue: 1,
    unit: "×",
    disabled: true,
    showValue: true,
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toBeDisabled();
  },
};

export const VerticalLargeBlueNonZeroMinimumBoundsOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "vertical",
    size: "large",
    color: "blue",
    min: 50,
    max: 200,
    step: 10,
    defaultValue: 100,
    unit: "%",
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("100");
    await fireEvent.input(slider, { target: { value: "110" } });
    await expect(slider).toHaveValue("110");
    await expect(slider).toHaveAttribute("aria-valuetext", "110%");
  },
};

export const VerticalLargeBlueNonZeroMinimumReadoutOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "vertical",
    size: "large",
    color: "blue",
    min: 50,
    max: 200,
    step: 10,
    defaultValue: 100,
    unit: "%",
    showValue: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("100");
    await fireEvent.input(slider, { target: { value: "110" } });
    await expect(slider).toHaveValue("110");
    await expect(slider).toHaveAttribute("aria-valuetext", "110%");
  },
};

export const VerticalLargeBlueNonZeroMinimumDisabledWithLabels: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "vertical",
    size: "large",
    color: "blue",
    min: 50,
    max: 200,
    step: 10,
    defaultValue: 100,
    unit: "%",
    disabled: true,
    showValue: true,
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toBeDisabled();
  },
};

export const VerticalLargeBlueSteppedMaximumBoundsOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "vertical",
    size: "large",
    color: "blue",
    min: 0,
    max: 11,
    step: 3,
    defaultValue: 6,
    unit: " s",
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("6");
    await fireEvent.input(slider, { target: { value: "9" } });
    await expect(slider).toHaveValue("9");
    await expect(slider).toHaveAttribute("aria-valuetext", "9 s");
  },
};

export const VerticalLargeBlueSteppedMaximumReadoutOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "vertical",
    size: "large",
    color: "blue",
    min: 0,
    max: 11,
    step: 3,
    defaultValue: 6,
    unit: " s",
    showValue: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("6");
    await fireEvent.input(slider, { target: { value: "9" } });
    await expect(slider).toHaveValue("9");
    await expect(slider).toHaveAttribute("aria-valuetext", "9 s");
  },
};

export const VerticalLargeBlueSteppedMaximumDisabledWithLabels: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "vertical",
    size: "large",
    color: "blue",
    min: 0,
    max: 11,
    step: 3,
    defaultValue: 6,
    unit: " s",
    disabled: true,
    showValue: true,
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toBeDisabled();
  },
};

export const VerticalLargeGreenSignedBoundsOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "vertical",
    size: "large",
    color: "green",
    min: -12,
    max: 12,
    step: 2,
    defaultValue: 0,
    unit: " dB",
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("0");
    await fireEvent.input(slider, { target: { value: "2" } });
    await expect(slider).toHaveValue("2");
    await expect(slider).toHaveAttribute("aria-valuetext", "2 dB");
  },
};

export const VerticalLargeGreenSignedReadoutOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "vertical",
    size: "large",
    color: "green",
    min: -12,
    max: 12,
    step: 2,
    defaultValue: 0,
    unit: " dB",
    showValue: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("0");
    await fireEvent.input(slider, { target: { value: "2" } });
    await expect(slider).toHaveValue("2");
    await expect(slider).toHaveAttribute("aria-valuetext", "2 dB");
  },
};

export const VerticalLargeGreenSignedDisabledWithLabels: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "vertical",
    size: "large",
    color: "green",
    min: -12,
    max: 12,
    step: 2,
    defaultValue: 0,
    unit: " dB",
    disabled: true,
    showValue: true,
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toBeDisabled();
  },
};

export const VerticalLargeGreenFractionalBoundsOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "vertical",
    size: "large",
    color: "green",
    min: 0.5,
    max: 2,
    step: 0.25,
    defaultValue: 1,
    unit: "×",
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("1");
    await fireEvent.input(slider, { target: { value: "1.25" } });
    await expect(slider).toHaveValue("1.25");
    await expect(slider).toHaveAttribute("aria-valuetext", "1.25×");
  },
};

export const VerticalLargeGreenFractionalReadoutOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "vertical",
    size: "large",
    color: "green",
    min: 0.5,
    max: 2,
    step: 0.25,
    defaultValue: 1,
    unit: "×",
    showValue: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("1");
    await fireEvent.input(slider, { target: { value: "1.25" } });
    await expect(slider).toHaveValue("1.25");
    await expect(slider).toHaveAttribute("aria-valuetext", "1.25×");
  },
};

export const VerticalLargeGreenFractionalDisabledWithLabels: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "vertical",
    size: "large",
    color: "green",
    min: 0.5,
    max: 2,
    step: 0.25,
    defaultValue: 1,
    unit: "×",
    disabled: true,
    showValue: true,
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toBeDisabled();
  },
};

export const VerticalLargeGreenNonZeroMinimumBoundsOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "vertical",
    size: "large",
    color: "green",
    min: 50,
    max: 200,
    step: 10,
    defaultValue: 100,
    unit: "%",
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("100");
    await fireEvent.input(slider, { target: { value: "110" } });
    await expect(slider).toHaveValue("110");
    await expect(slider).toHaveAttribute("aria-valuetext", "110%");
  },
};

export const VerticalLargeGreenNonZeroMinimumReadoutOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "vertical",
    size: "large",
    color: "green",
    min: 50,
    max: 200,
    step: 10,
    defaultValue: 100,
    unit: "%",
    showValue: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("100");
    await fireEvent.input(slider, { target: { value: "110" } });
    await expect(slider).toHaveValue("110");
    await expect(slider).toHaveAttribute("aria-valuetext", "110%");
  },
};

export const VerticalLargeGreenNonZeroMinimumDisabledWithLabels: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "vertical",
    size: "large",
    color: "green",
    min: 50,
    max: 200,
    step: 10,
    defaultValue: 100,
    unit: "%",
    disabled: true,
    showValue: true,
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toBeDisabled();
  },
};

export const VerticalLargeGreenSteppedMaximumBoundsOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "vertical",
    size: "large",
    color: "green",
    min: 0,
    max: 11,
    step: 3,
    defaultValue: 6,
    unit: " s",
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("6");
    await fireEvent.input(slider, { target: { value: "9" } });
    await expect(slider).toHaveValue("9");
    await expect(slider).toHaveAttribute("aria-valuetext", "9 s");
  },
};

export const VerticalLargeGreenSteppedMaximumReadoutOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "vertical",
    size: "large",
    color: "green",
    min: 0,
    max: 11,
    step: 3,
    defaultValue: 6,
    unit: " s",
    showValue: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("6");
    await fireEvent.input(slider, { target: { value: "9" } });
    await expect(slider).toHaveValue("9");
    await expect(slider).toHaveAttribute("aria-valuetext", "9 s");
  },
};

export const VerticalLargeGreenSteppedMaximumDisabledWithLabels: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "vertical",
    size: "large",
    color: "green",
    min: 0,
    max: 11,
    step: 3,
    defaultValue: 6,
    unit: " s",
    disabled: true,
    showValue: true,
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toBeDisabled();
  },
};

export const VerticalLargePinkSignedBoundsOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "vertical",
    size: "large",
    color: "pink",
    min: -12,
    max: 12,
    step: 2,
    defaultValue: 0,
    unit: " dB",
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("0");
    await fireEvent.input(slider, { target: { value: "2" } });
    await expect(slider).toHaveValue("2");
    await expect(slider).toHaveAttribute("aria-valuetext", "2 dB");
  },
};

export const VerticalLargePinkSignedReadoutOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "vertical",
    size: "large",
    color: "pink",
    min: -12,
    max: 12,
    step: 2,
    defaultValue: 0,
    unit: " dB",
    showValue: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("0");
    await fireEvent.input(slider, { target: { value: "2" } });
    await expect(slider).toHaveValue("2");
    await expect(slider).toHaveAttribute("aria-valuetext", "2 dB");
  },
};

export const VerticalLargePinkSignedDisabledWithLabels: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "vertical",
    size: "large",
    color: "pink",
    min: -12,
    max: 12,
    step: 2,
    defaultValue: 0,
    unit: " dB",
    disabled: true,
    showValue: true,
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toBeDisabled();
  },
};

export const VerticalLargePinkFractionalBoundsOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "vertical",
    size: "large",
    color: "pink",
    min: 0.5,
    max: 2,
    step: 0.25,
    defaultValue: 1,
    unit: "×",
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("1");
    await fireEvent.input(slider, { target: { value: "1.25" } });
    await expect(slider).toHaveValue("1.25");
    await expect(slider).toHaveAttribute("aria-valuetext", "1.25×");
  },
};

export const VerticalLargePinkFractionalReadoutOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "vertical",
    size: "large",
    color: "pink",
    min: 0.5,
    max: 2,
    step: 0.25,
    defaultValue: 1,
    unit: "×",
    showValue: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("1");
    await fireEvent.input(slider, { target: { value: "1.25" } });
    await expect(slider).toHaveValue("1.25");
    await expect(slider).toHaveAttribute("aria-valuetext", "1.25×");
  },
};

export const VerticalLargePinkFractionalDisabledWithLabels: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "vertical",
    size: "large",
    color: "pink",
    min: 0.5,
    max: 2,
    step: 0.25,
    defaultValue: 1,
    unit: "×",
    disabled: true,
    showValue: true,
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toBeDisabled();
  },
};

export const VerticalLargePinkNonZeroMinimumBoundsOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "vertical",
    size: "large",
    color: "pink",
    min: 50,
    max: 200,
    step: 10,
    defaultValue: 100,
    unit: "%",
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("100");
    await fireEvent.input(slider, { target: { value: "110" } });
    await expect(slider).toHaveValue("110");
    await expect(slider).toHaveAttribute("aria-valuetext", "110%");
  },
};

export const VerticalLargePinkNonZeroMinimumReadoutOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "vertical",
    size: "large",
    color: "pink",
    min: 50,
    max: 200,
    step: 10,
    defaultValue: 100,
    unit: "%",
    showValue: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("100");
    await fireEvent.input(slider, { target: { value: "110" } });
    await expect(slider).toHaveValue("110");
    await expect(slider).toHaveAttribute("aria-valuetext", "110%");
  },
};

export const VerticalLargePinkNonZeroMinimumDisabledWithLabels: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "vertical",
    size: "large",
    color: "pink",
    min: 50,
    max: 200,
    step: 10,
    defaultValue: 100,
    unit: "%",
    disabled: true,
    showValue: true,
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toBeDisabled();
  },
};

export const VerticalLargePinkSteppedMaximumBoundsOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "vertical",
    size: "large",
    color: "pink",
    min: 0,
    max: 11,
    step: 3,
    defaultValue: 6,
    unit: " s",
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("6");
    await fireEvent.input(slider, { target: { value: "9" } });
    await expect(slider).toHaveValue("9");
    await expect(slider).toHaveAttribute("aria-valuetext", "9 s");
  },
};

export const VerticalLargePinkSteppedMaximumReadoutOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "vertical",
    size: "large",
    color: "pink",
    min: 0,
    max: 11,
    step: 3,
    defaultValue: 6,
    unit: " s",
    showValue: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("6");
    await fireEvent.input(slider, { target: { value: "9" } });
    await expect(slider).toHaveValue("9");
    await expect(slider).toHaveAttribute("aria-valuetext", "9 s");
  },
};

export const VerticalLargePinkSteppedMaximumDisabledWithLabels: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "vertical",
    size: "large",
    color: "pink",
    min: 0,
    max: 11,
    step: 3,
    defaultValue: 6,
    unit: " s",
    disabled: true,
    showValue: true,
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toBeDisabled();
  },
};

export const VerticalLargePurpleSignedBoundsOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "vertical",
    size: "large",
    color: "purple",
    min: -12,
    max: 12,
    step: 2,
    defaultValue: 0,
    unit: " dB",
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("0");
    await fireEvent.input(slider, { target: { value: "2" } });
    await expect(slider).toHaveValue("2");
    await expect(slider).toHaveAttribute("aria-valuetext", "2 dB");
  },
};

export const VerticalLargePurpleSignedReadoutOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "vertical",
    size: "large",
    color: "purple",
    min: -12,
    max: 12,
    step: 2,
    defaultValue: 0,
    unit: " dB",
    showValue: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("0");
    await fireEvent.input(slider, { target: { value: "2" } });
    await expect(slider).toHaveValue("2");
    await expect(slider).toHaveAttribute("aria-valuetext", "2 dB");
  },
};

export const VerticalLargePurpleSignedDisabledWithLabels: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "vertical",
    size: "large",
    color: "purple",
    min: -12,
    max: 12,
    step: 2,
    defaultValue: 0,
    unit: " dB",
    disabled: true,
    showValue: true,
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toBeDisabled();
  },
};

export const VerticalLargePurpleFractionalBoundsOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "vertical",
    size: "large",
    color: "purple",
    min: 0.5,
    max: 2,
    step: 0.25,
    defaultValue: 1,
    unit: "×",
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("1");
    await fireEvent.input(slider, { target: { value: "1.25" } });
    await expect(slider).toHaveValue("1.25");
    await expect(slider).toHaveAttribute("aria-valuetext", "1.25×");
  },
};

export const VerticalLargePurpleFractionalReadoutOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "vertical",
    size: "large",
    color: "purple",
    min: 0.5,
    max: 2,
    step: 0.25,
    defaultValue: 1,
    unit: "×",
    showValue: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("1");
    await fireEvent.input(slider, { target: { value: "1.25" } });
    await expect(slider).toHaveValue("1.25");
    await expect(slider).toHaveAttribute("aria-valuetext", "1.25×");
  },
};

export const VerticalLargePurpleFractionalDisabledWithLabels: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "vertical",
    size: "large",
    color: "purple",
    min: 0.5,
    max: 2,
    step: 0.25,
    defaultValue: 1,
    unit: "×",
    disabled: true,
    showValue: true,
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toBeDisabled();
  },
};

export const VerticalLargePurpleNonZeroMinimumBoundsOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "vertical",
    size: "large",
    color: "purple",
    min: 50,
    max: 200,
    step: 10,
    defaultValue: 100,
    unit: "%",
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("100");
    await fireEvent.input(slider, { target: { value: "110" } });
    await expect(slider).toHaveValue("110");
    await expect(slider).toHaveAttribute("aria-valuetext", "110%");
  },
};

export const VerticalLargePurpleNonZeroMinimumReadoutOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "vertical",
    size: "large",
    color: "purple",
    min: 50,
    max: 200,
    step: 10,
    defaultValue: 100,
    unit: "%",
    showValue: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("100");
    await fireEvent.input(slider, { target: { value: "110" } });
    await expect(slider).toHaveValue("110");
    await expect(slider).toHaveAttribute("aria-valuetext", "110%");
  },
};

export const VerticalLargePurpleNonZeroMinimumDisabledWithLabels: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "vertical",
    size: "large",
    color: "purple",
    min: 50,
    max: 200,
    step: 10,
    defaultValue: 100,
    unit: "%",
    disabled: true,
    showValue: true,
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toBeDisabled();
  },
};

export const VerticalLargePurpleSteppedMaximumBoundsOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "vertical",
    size: "large",
    color: "purple",
    min: 0,
    max: 11,
    step: 3,
    defaultValue: 6,
    unit: " s",
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("6");
    await fireEvent.input(slider, { target: { value: "9" } });
    await expect(slider).toHaveValue("9");
    await expect(slider).toHaveAttribute("aria-valuetext", "9 s");
  },
};

export const VerticalLargePurpleSteppedMaximumReadoutOnly: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "vertical",
    size: "large",
    color: "purple",
    min: 0,
    max: 11,
    step: 3,
    defaultValue: 6,
    unit: " s",
    showValue: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toHaveValue("6");
    await fireEvent.input(slider, { target: { value: "9" } });
    await expect(slider).toHaveValue("9");
    await expect(slider).toHaveAttribute("aria-valuetext", "9 s");
  },
};

export const VerticalLargePurpleSteppedMaximumDisabledWithLabels: Story = {
  args: {
    label: "Playback setting",
    name: "playback-setting",
    orientation: "vertical",
    size: "large",
    color: "purple",
    min: 0,
    max: 11,
    step: 3,
    defaultValue: 6,
    unit: " s",
    disabled: true,
    showValue: true,
    showBounds: true,
  },
  render: (args) => <Slider {...args} />,
  play: async ({ args, canvas }) => {
    const slider = canvas.getByRole("slider", { name: args.label });
    await expect(slider).toBeDisabled();
  },
};
