import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn } from "storybook/test";
import Pill from "./Pill";
import { scenarios } from "./Pill.scenarios";

const meta = {
  title: "Components/Pill",
  component: Pill,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
} satisfies Meta<typeof Pill>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { args: scenarios.Default };
export const NeutralSoft: Story = { args: scenarios.NeutralSoft };
export const NeutralSolid: Story = { args: scenarios.NeutralSolid };
export const NeutralOutline: Story = { args: scenarios.NeutralOutline };
export const InfoSoft: Story = { args: scenarios.InfoSoft };
export const InfoSolid: Story = { args: scenarios.InfoSolid };
export const InfoOutline: Story = { args: scenarios.InfoOutline };
export const SuccessSoft: Story = { args: scenarios.SuccessSoft };
export const SuccessSolid: Story = { args: scenarios.SuccessSolid };
export const SuccessOutline: Story = { args: scenarios.SuccessOutline };
export const WarningSoft: Story = { args: scenarios.WarningSoft };
export const WarningSolid: Story = { args: scenarios.WarningSolid };
export const WarningOutline: Story = { args: scenarios.WarningOutline };
export const DangerSoft: Story = { args: scenarios.DangerSoft };
export const DangerSolid: Story = { args: scenarios.DangerSolid };
export const DangerOutline: Story = { args: scenarios.DangerOutline };
export const AccentSoft: Story = { args: scenarios.AccentSoft };
export const AccentSolid: Story = { args: scenarios.AccentSolid };
export const AccentOutline: Story = { args: scenarios.AccentOutline };
export const Small: Story = { args: scenarios.Small };
export const Large: Story = { args: scenarios.Large };
export const SmallSolid: Story = { args: scenarios.SmallSolid };
export const LargeOutline: Story = { args: scenarios.LargeOutline };
export const SmallOutline: Story = { args: scenarios.SmallOutline };
export const LargeSolid: Story = { args: scenarios.LargeSolid };
export const NeutralDot: Story = { args: scenarios.NeutralDot };
export const InfoDot: Story = { args: scenarios.InfoDot };
export const SuccessDot: Story = { args: scenarios.SuccessDot };
export const WarningDot: Story = { args: scenarios.WarningDot };
export const DangerDot: Story = { args: scenarios.DangerDot };
export const AccentDot: Story = { args: scenarios.AccentDot };
export const DotOnSolid: Story = { args: scenarios.DotOnSolid };
export const DotOnOutline: Story = { args: scenarios.DotOnOutline };
export const SmallDot: Story = { args: scenarios.SmallDot };
export const LargeDot: Story = { args: scenarios.LargeDot };
export const Dismissible: Story = { args: scenarios.Dismissible };
export const DismissibleInfo: Story = { args: scenarios.DismissibleInfo };
export const DismissibleSolid: Story = { args: scenarios.DismissibleSolid };
export const DismissibleOutline: Story = { args: scenarios.DismissibleOutline };
export const DismissibleWithDot: Story = { args: scenarios.DismissibleWithDot };
export const DismissibleSmall: Story = { args: scenarios.DismissibleSmall };
export const DismissibleLarge: Story = { args: scenarios.DismissibleLarge };
export const CustomDismissLabel: Story = { args: scenarios.CustomDismissLabel };
export const DisabledDismissal: Story = { args: scenarios.DisabledDismissal };
export const DisabledSolidDismissal: Story = { args: scenarios.DisabledSolidDismissal };
export const DisabledDismissalWithDot: Story = { args: scenarios.DisabledDismissalWithDot };
export const LongLabel: Story = { args: scenarios.LongLabel };
export const NonLatinLabel: Story = { args: scenarios.NonLatinLabel };
export const RightToLeftLabel: Story = { args: scenarios.RightToLeftLabel };
export const SymbolsInLabel: Story = { args: scenarios.SymbolsInLabel };

// Prop permutations
export const NeutralSoftSmallDotDismissible: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "neutral",
    variant: "soft",
    size: "small",
    dot: true,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(1);
  },
};

export const NeutralSoftSmallDotDismissDisabled: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "neutral",
    variant: "soft",
    size: "small",
    dot: true,
    disabled: true,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await expect(dismiss).toBeDisabled();
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(0);
  },
};

export const NeutralSoftSmallNoDotDismissible: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "neutral",
    variant: "soft",
    size: "small",
    dot: false,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(1);
  },
};

export const NeutralSoftSmallNoDotDismissDisabled: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "neutral",
    variant: "soft",
    size: "small",
    dot: false,
    disabled: true,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await expect(dismiss).toBeDisabled();
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(0);
  },
};

export const NeutralSoftMediumDotDismissible: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "neutral",
    variant: "soft",
    size: "medium",
    dot: true,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(1);
  },
};

export const NeutralSoftMediumDotDismissDisabled: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "neutral",
    variant: "soft",
    size: "medium",
    dot: true,
    disabled: true,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await expect(dismiss).toBeDisabled();
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(0);
  },
};

export const NeutralSoftMediumNoDotDismissible: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "neutral",
    variant: "soft",
    size: "medium",
    dot: false,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(1);
  },
};

export const NeutralSoftMediumNoDotDismissDisabled: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "neutral",
    variant: "soft",
    size: "medium",
    dot: false,
    disabled: true,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await expect(dismiss).toBeDisabled();
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(0);
  },
};

export const NeutralSoftLargeDotDismissible: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "neutral",
    variant: "soft",
    size: "large",
    dot: true,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(1);
  },
};

export const NeutralSoftLargeDotDismissDisabled: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "neutral",
    variant: "soft",
    size: "large",
    dot: true,
    disabled: true,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await expect(dismiss).toBeDisabled();
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(0);
  },
};

export const NeutralSoftLargeNoDotDismissible: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "neutral",
    variant: "soft",
    size: "large",
    dot: false,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(1);
  },
};

export const NeutralSoftLargeNoDotDismissDisabled: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "neutral",
    variant: "soft",
    size: "large",
    dot: false,
    disabled: true,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await expect(dismiss).toBeDisabled();
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(0);
  },
};

export const NeutralSolidSmallDotDismissible: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "neutral",
    variant: "solid",
    size: "small",
    dot: true,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(1);
  },
};

export const NeutralSolidSmallDotDismissDisabled: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "neutral",
    variant: "solid",
    size: "small",
    dot: true,
    disabled: true,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await expect(dismiss).toBeDisabled();
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(0);
  },
};

export const NeutralSolidSmallNoDotDismissible: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "neutral",
    variant: "solid",
    size: "small",
    dot: false,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(1);
  },
};

export const NeutralSolidSmallNoDotDismissDisabled: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "neutral",
    variant: "solid",
    size: "small",
    dot: false,
    disabled: true,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await expect(dismiss).toBeDisabled();
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(0);
  },
};

export const NeutralSolidMediumDotDismissible: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "neutral",
    variant: "solid",
    size: "medium",
    dot: true,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(1);
  },
};

export const NeutralSolidMediumDotDismissDisabled: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "neutral",
    variant: "solid",
    size: "medium",
    dot: true,
    disabled: true,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await expect(dismiss).toBeDisabled();
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(0);
  },
};

export const NeutralSolidMediumNoDotDismissible: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "neutral",
    variant: "solid",
    size: "medium",
    dot: false,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(1);
  },
};

export const NeutralSolidMediumNoDotDismissDisabled: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "neutral",
    variant: "solid",
    size: "medium",
    dot: false,
    disabled: true,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await expect(dismiss).toBeDisabled();
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(0);
  },
};

export const NeutralSolidLargeDotDismissible: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "neutral",
    variant: "solid",
    size: "large",
    dot: true,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(1);
  },
};

export const NeutralSolidLargeDotDismissDisabled: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "neutral",
    variant: "solid",
    size: "large",
    dot: true,
    disabled: true,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await expect(dismiss).toBeDisabled();
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(0);
  },
};

export const NeutralSolidLargeNoDotDismissible: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "neutral",
    variant: "solid",
    size: "large",
    dot: false,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(1);
  },
};

export const NeutralSolidLargeNoDotDismissDisabled: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "neutral",
    variant: "solid",
    size: "large",
    dot: false,
    disabled: true,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await expect(dismiss).toBeDisabled();
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(0);
  },
};

export const NeutralOutlineSmallDotDismissible: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "neutral",
    variant: "outline",
    size: "small",
    dot: true,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(1);
  },
};

export const NeutralOutlineSmallDotDismissDisabled: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "neutral",
    variant: "outline",
    size: "small",
    dot: true,
    disabled: true,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await expect(dismiss).toBeDisabled();
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(0);
  },
};

export const NeutralOutlineSmallNoDotDismissible: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "neutral",
    variant: "outline",
    size: "small",
    dot: false,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(1);
  },
};

export const NeutralOutlineSmallNoDotDismissDisabled: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "neutral",
    variant: "outline",
    size: "small",
    dot: false,
    disabled: true,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await expect(dismiss).toBeDisabled();
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(0);
  },
};

export const NeutralOutlineMediumDotDismissible: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "neutral",
    variant: "outline",
    size: "medium",
    dot: true,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(1);
  },
};

export const NeutralOutlineMediumDotDismissDisabled: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "neutral",
    variant: "outline",
    size: "medium",
    dot: true,
    disabled: true,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await expect(dismiss).toBeDisabled();
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(0);
  },
};

export const NeutralOutlineMediumNoDotDismissible: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "neutral",
    variant: "outline",
    size: "medium",
    dot: false,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(1);
  },
};

export const NeutralOutlineMediumNoDotDismissDisabled: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "neutral",
    variant: "outline",
    size: "medium",
    dot: false,
    disabled: true,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await expect(dismiss).toBeDisabled();
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(0);
  },
};

export const NeutralOutlineLargeDotDismissible: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "neutral",
    variant: "outline",
    size: "large",
    dot: true,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(1);
  },
};

export const NeutralOutlineLargeDotDismissDisabled: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "neutral",
    variant: "outline",
    size: "large",
    dot: true,
    disabled: true,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await expect(dismiss).toBeDisabled();
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(0);
  },
};

export const NeutralOutlineLargeNoDotDismissible: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "neutral",
    variant: "outline",
    size: "large",
    dot: false,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(1);
  },
};

export const NeutralOutlineLargeNoDotDismissDisabled: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "neutral",
    variant: "outline",
    size: "large",
    dot: false,
    disabled: true,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await expect(dismiss).toBeDisabled();
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(0);
  },
};

export const InfoSoftSmallDotDismissible: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "info",
    variant: "soft",
    size: "small",
    dot: true,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(1);
  },
};

export const InfoSoftSmallDotDismissDisabled: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "info",
    variant: "soft",
    size: "small",
    dot: true,
    disabled: true,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await expect(dismiss).toBeDisabled();
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(0);
  },
};

export const InfoSoftSmallNoDotDismissible: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "info",
    variant: "soft",
    size: "small",
    dot: false,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(1);
  },
};

export const InfoSoftSmallNoDotDismissDisabled: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "info",
    variant: "soft",
    size: "small",
    dot: false,
    disabled: true,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await expect(dismiss).toBeDisabled();
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(0);
  },
};

export const InfoSoftMediumDotDismissible: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "info",
    variant: "soft",
    size: "medium",
    dot: true,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(1);
  },
};

export const InfoSoftMediumDotDismissDisabled: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "info",
    variant: "soft",
    size: "medium",
    dot: true,
    disabled: true,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await expect(dismiss).toBeDisabled();
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(0);
  },
};

export const InfoSoftMediumNoDotDismissible: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "info",
    variant: "soft",
    size: "medium",
    dot: false,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(1);
  },
};

export const InfoSoftMediumNoDotDismissDisabled: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "info",
    variant: "soft",
    size: "medium",
    dot: false,
    disabled: true,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await expect(dismiss).toBeDisabled();
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(0);
  },
};

export const InfoSoftLargeDotDismissible: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "info",
    variant: "soft",
    size: "large",
    dot: true,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(1);
  },
};

export const InfoSoftLargeDotDismissDisabled: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "info",
    variant: "soft",
    size: "large",
    dot: true,
    disabled: true,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await expect(dismiss).toBeDisabled();
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(0);
  },
};

export const InfoSoftLargeNoDotDismissible: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "info",
    variant: "soft",
    size: "large",
    dot: false,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(1);
  },
};

export const InfoSoftLargeNoDotDismissDisabled: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "info",
    variant: "soft",
    size: "large",
    dot: false,
    disabled: true,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await expect(dismiss).toBeDisabled();
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(0);
  },
};

export const InfoSolidSmallDotDismissible: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "info",
    variant: "solid",
    size: "small",
    dot: true,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(1);
  },
};

export const InfoSolidSmallDotDismissDisabled: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "info",
    variant: "solid",
    size: "small",
    dot: true,
    disabled: true,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await expect(dismiss).toBeDisabled();
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(0);
  },
};

export const InfoSolidSmallNoDotDismissible: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "info",
    variant: "solid",
    size: "small",
    dot: false,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(1);
  },
};

export const InfoSolidSmallNoDotDismissDisabled: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "info",
    variant: "solid",
    size: "small",
    dot: false,
    disabled: true,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await expect(dismiss).toBeDisabled();
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(0);
  },
};

export const InfoSolidMediumDotDismissible: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "info",
    variant: "solid",
    size: "medium",
    dot: true,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(1);
  },
};

export const InfoSolidMediumDotDismissDisabled: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "info",
    variant: "solid",
    size: "medium",
    dot: true,
    disabled: true,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await expect(dismiss).toBeDisabled();
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(0);
  },
};

export const InfoSolidMediumNoDotDismissible: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "info",
    variant: "solid",
    size: "medium",
    dot: false,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(1);
  },
};

export const InfoSolidMediumNoDotDismissDisabled: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "info",
    variant: "solid",
    size: "medium",
    dot: false,
    disabled: true,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await expect(dismiss).toBeDisabled();
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(0);
  },
};

export const InfoSolidLargeDotDismissible: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "info",
    variant: "solid",
    size: "large",
    dot: true,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(1);
  },
};

export const InfoSolidLargeDotDismissDisabled: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "info",
    variant: "solid",
    size: "large",
    dot: true,
    disabled: true,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await expect(dismiss).toBeDisabled();
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(0);
  },
};

export const InfoSolidLargeNoDotDismissible: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "info",
    variant: "solid",
    size: "large",
    dot: false,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(1);
  },
};

export const InfoSolidLargeNoDotDismissDisabled: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "info",
    variant: "solid",
    size: "large",
    dot: false,
    disabled: true,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await expect(dismiss).toBeDisabled();
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(0);
  },
};

export const InfoOutlineSmallDotDismissible: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "info",
    variant: "outline",
    size: "small",
    dot: true,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(1);
  },
};

export const InfoOutlineSmallDotDismissDisabled: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "info",
    variant: "outline",
    size: "small",
    dot: true,
    disabled: true,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await expect(dismiss).toBeDisabled();
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(0);
  },
};

export const InfoOutlineSmallNoDotDismissible: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "info",
    variant: "outline",
    size: "small",
    dot: false,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(1);
  },
};

export const InfoOutlineSmallNoDotDismissDisabled: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "info",
    variant: "outline",
    size: "small",
    dot: false,
    disabled: true,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await expect(dismiss).toBeDisabled();
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(0);
  },
};

export const InfoOutlineMediumDotDismissible: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "info",
    variant: "outline",
    size: "medium",
    dot: true,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(1);
  },
};

export const InfoOutlineMediumDotDismissDisabled: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "info",
    variant: "outline",
    size: "medium",
    dot: true,
    disabled: true,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await expect(dismiss).toBeDisabled();
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(0);
  },
};

export const InfoOutlineMediumNoDotDismissible: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "info",
    variant: "outline",
    size: "medium",
    dot: false,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(1);
  },
};

export const InfoOutlineMediumNoDotDismissDisabled: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "info",
    variant: "outline",
    size: "medium",
    dot: false,
    disabled: true,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await expect(dismiss).toBeDisabled();
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(0);
  },
};

export const InfoOutlineLargeDotDismissible: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "info",
    variant: "outline",
    size: "large",
    dot: true,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(1);
  },
};

export const InfoOutlineLargeDotDismissDisabled: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "info",
    variant: "outline",
    size: "large",
    dot: true,
    disabled: true,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await expect(dismiss).toBeDisabled();
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(0);
  },
};

export const InfoOutlineLargeNoDotDismissible: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "info",
    variant: "outline",
    size: "large",
    dot: false,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(1);
  },
};

export const InfoOutlineLargeNoDotDismissDisabled: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "info",
    variant: "outline",
    size: "large",
    dot: false,
    disabled: true,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await expect(dismiss).toBeDisabled();
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(0);
  },
};

export const SuccessSoftSmallDotDismissible: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "success",
    variant: "soft",
    size: "small",
    dot: true,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(1);
  },
};

export const SuccessSoftSmallDotDismissDisabled: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "success",
    variant: "soft",
    size: "small",
    dot: true,
    disabled: true,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await expect(dismiss).toBeDisabled();
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(0);
  },
};

export const SuccessSoftSmallNoDotDismissible: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "success",
    variant: "soft",
    size: "small",
    dot: false,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(1);
  },
};

export const SuccessSoftSmallNoDotDismissDisabled: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "success",
    variant: "soft",
    size: "small",
    dot: false,
    disabled: true,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await expect(dismiss).toBeDisabled();
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(0);
  },
};

export const SuccessSoftMediumDotDismissible: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "success",
    variant: "soft",
    size: "medium",
    dot: true,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(1);
  },
};

export const SuccessSoftMediumDotDismissDisabled: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "success",
    variant: "soft",
    size: "medium",
    dot: true,
    disabled: true,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await expect(dismiss).toBeDisabled();
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(0);
  },
};

export const SuccessSoftMediumNoDotDismissible: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "success",
    variant: "soft",
    size: "medium",
    dot: false,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(1);
  },
};

export const SuccessSoftMediumNoDotDismissDisabled: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "success",
    variant: "soft",
    size: "medium",
    dot: false,
    disabled: true,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await expect(dismiss).toBeDisabled();
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(0);
  },
};

export const SuccessSoftLargeDotDismissible: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "success",
    variant: "soft",
    size: "large",
    dot: true,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(1);
  },
};

export const SuccessSoftLargeDotDismissDisabled: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "success",
    variant: "soft",
    size: "large",
    dot: true,
    disabled: true,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await expect(dismiss).toBeDisabled();
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(0);
  },
};

export const SuccessSoftLargeNoDotDismissible: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "success",
    variant: "soft",
    size: "large",
    dot: false,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(1);
  },
};

export const SuccessSoftLargeNoDotDismissDisabled: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "success",
    variant: "soft",
    size: "large",
    dot: false,
    disabled: true,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await expect(dismiss).toBeDisabled();
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(0);
  },
};

export const SuccessSolidSmallDotDismissible: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "success",
    variant: "solid",
    size: "small",
    dot: true,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(1);
  },
};

export const SuccessSolidSmallDotDismissDisabled: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "success",
    variant: "solid",
    size: "small",
    dot: true,
    disabled: true,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await expect(dismiss).toBeDisabled();
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(0);
  },
};

export const SuccessSolidSmallNoDotDismissible: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "success",
    variant: "solid",
    size: "small",
    dot: false,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(1);
  },
};

export const SuccessSolidSmallNoDotDismissDisabled: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "success",
    variant: "solid",
    size: "small",
    dot: false,
    disabled: true,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await expect(dismiss).toBeDisabled();
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(0);
  },
};

export const SuccessSolidMediumDotDismissible: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "success",
    variant: "solid",
    size: "medium",
    dot: true,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(1);
  },
};

export const SuccessSolidMediumDotDismissDisabled: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "success",
    variant: "solid",
    size: "medium",
    dot: true,
    disabled: true,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await expect(dismiss).toBeDisabled();
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(0);
  },
};

export const SuccessSolidMediumNoDotDismissible: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "success",
    variant: "solid",
    size: "medium",
    dot: false,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(1);
  },
};

export const SuccessSolidMediumNoDotDismissDisabled: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "success",
    variant: "solid",
    size: "medium",
    dot: false,
    disabled: true,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await expect(dismiss).toBeDisabled();
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(0);
  },
};

export const SuccessSolidLargeDotDismissible: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "success",
    variant: "solid",
    size: "large",
    dot: true,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(1);
  },
};

export const SuccessSolidLargeDotDismissDisabled: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "success",
    variant: "solid",
    size: "large",
    dot: true,
    disabled: true,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await expect(dismiss).toBeDisabled();
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(0);
  },
};

export const SuccessSolidLargeNoDotDismissible: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "success",
    variant: "solid",
    size: "large",
    dot: false,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(1);
  },
};

export const SuccessSolidLargeNoDotDismissDisabled: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "success",
    variant: "solid",
    size: "large",
    dot: false,
    disabled: true,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await expect(dismiss).toBeDisabled();
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(0);
  },
};

export const SuccessOutlineSmallDotDismissible: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "success",
    variant: "outline",
    size: "small",
    dot: true,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(1);
  },
};

export const SuccessOutlineSmallDotDismissDisabled: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "success",
    variant: "outline",
    size: "small",
    dot: true,
    disabled: true,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await expect(dismiss).toBeDisabled();
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(0);
  },
};

export const SuccessOutlineSmallNoDotDismissible: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "success",
    variant: "outline",
    size: "small",
    dot: false,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(1);
  },
};

export const SuccessOutlineSmallNoDotDismissDisabled: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "success",
    variant: "outline",
    size: "small",
    dot: false,
    disabled: true,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await expect(dismiss).toBeDisabled();
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(0);
  },
};

export const SuccessOutlineMediumDotDismissible: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "success",
    variant: "outline",
    size: "medium",
    dot: true,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(1);
  },
};

export const SuccessOutlineMediumDotDismissDisabled: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "success",
    variant: "outline",
    size: "medium",
    dot: true,
    disabled: true,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await expect(dismiss).toBeDisabled();
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(0);
  },
};

export const SuccessOutlineMediumNoDotDismissible: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "success",
    variant: "outline",
    size: "medium",
    dot: false,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(1);
  },
};

export const SuccessOutlineMediumNoDotDismissDisabled: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "success",
    variant: "outline",
    size: "medium",
    dot: false,
    disabled: true,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await expect(dismiss).toBeDisabled();
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(0);
  },
};

export const SuccessOutlineLargeDotDismissible: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "success",
    variant: "outline",
    size: "large",
    dot: true,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(1);
  },
};

export const SuccessOutlineLargeDotDismissDisabled: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "success",
    variant: "outline",
    size: "large",
    dot: true,
    disabled: true,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await expect(dismiss).toBeDisabled();
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(0);
  },
};

export const SuccessOutlineLargeNoDotDismissible: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "success",
    variant: "outline",
    size: "large",
    dot: false,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(1);
  },
};

export const SuccessOutlineLargeNoDotDismissDisabled: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "success",
    variant: "outline",
    size: "large",
    dot: false,
    disabled: true,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await expect(dismiss).toBeDisabled();
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(0);
  },
};

export const WarningSoftSmallDotDismissible: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "warning",
    variant: "soft",
    size: "small",
    dot: true,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(1);
  },
};

export const WarningSoftSmallDotDismissDisabled: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "warning",
    variant: "soft",
    size: "small",
    dot: true,
    disabled: true,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await expect(dismiss).toBeDisabled();
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(0);
  },
};

export const WarningSoftSmallNoDotDismissible: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "warning",
    variant: "soft",
    size: "small",
    dot: false,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(1);
  },
};

export const WarningSoftSmallNoDotDismissDisabled: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "warning",
    variant: "soft",
    size: "small",
    dot: false,
    disabled: true,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await expect(dismiss).toBeDisabled();
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(0);
  },
};

export const WarningSoftMediumDotDismissible: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "warning",
    variant: "soft",
    size: "medium",
    dot: true,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(1);
  },
};

export const WarningSoftMediumDotDismissDisabled: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "warning",
    variant: "soft",
    size: "medium",
    dot: true,
    disabled: true,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await expect(dismiss).toBeDisabled();
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(0);
  },
};

export const WarningSoftMediumNoDotDismissible: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "warning",
    variant: "soft",
    size: "medium",
    dot: false,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(1);
  },
};

export const WarningSoftMediumNoDotDismissDisabled: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "warning",
    variant: "soft",
    size: "medium",
    dot: false,
    disabled: true,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await expect(dismiss).toBeDisabled();
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(0);
  },
};

export const WarningSoftLargeDotDismissible: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "warning",
    variant: "soft",
    size: "large",
    dot: true,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(1);
  },
};

export const WarningSoftLargeDotDismissDisabled: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "warning",
    variant: "soft",
    size: "large",
    dot: true,
    disabled: true,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await expect(dismiss).toBeDisabled();
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(0);
  },
};

export const WarningSoftLargeNoDotDismissible: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "warning",
    variant: "soft",
    size: "large",
    dot: false,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(1);
  },
};

export const WarningSoftLargeNoDotDismissDisabled: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "warning",
    variant: "soft",
    size: "large",
    dot: false,
    disabled: true,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await expect(dismiss).toBeDisabled();
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(0);
  },
};

export const WarningSolidSmallDotDismissible: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "warning",
    variant: "solid",
    size: "small",
    dot: true,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(1);
  },
};

export const WarningSolidSmallDotDismissDisabled: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "warning",
    variant: "solid",
    size: "small",
    dot: true,
    disabled: true,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await expect(dismiss).toBeDisabled();
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(0);
  },
};

export const WarningSolidSmallNoDotDismissible: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "warning",
    variant: "solid",
    size: "small",
    dot: false,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(1);
  },
};

export const WarningSolidSmallNoDotDismissDisabled: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "warning",
    variant: "solid",
    size: "small",
    dot: false,
    disabled: true,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await expect(dismiss).toBeDisabled();
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(0);
  },
};

export const WarningSolidMediumDotDismissible: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "warning",
    variant: "solid",
    size: "medium",
    dot: true,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(1);
  },
};

export const WarningSolidMediumDotDismissDisabled: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "warning",
    variant: "solid",
    size: "medium",
    dot: true,
    disabled: true,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await expect(dismiss).toBeDisabled();
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(0);
  },
};

export const WarningSolidMediumNoDotDismissible: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "warning",
    variant: "solid",
    size: "medium",
    dot: false,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(1);
  },
};

export const WarningSolidMediumNoDotDismissDisabled: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "warning",
    variant: "solid",
    size: "medium",
    dot: false,
    disabled: true,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await expect(dismiss).toBeDisabled();
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(0);
  },
};

export const WarningSolidLargeDotDismissible: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "warning",
    variant: "solid",
    size: "large",
    dot: true,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(1);
  },
};

export const WarningSolidLargeDotDismissDisabled: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "warning",
    variant: "solid",
    size: "large",
    dot: true,
    disabled: true,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await expect(dismiss).toBeDisabled();
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(0);
  },
};

export const WarningSolidLargeNoDotDismissible: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "warning",
    variant: "solid",
    size: "large",
    dot: false,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(1);
  },
};

export const WarningSolidLargeNoDotDismissDisabled: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "warning",
    variant: "solid",
    size: "large",
    dot: false,
    disabled: true,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await expect(dismiss).toBeDisabled();
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(0);
  },
};

export const WarningOutlineSmallDotDismissible: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "warning",
    variant: "outline",
    size: "small",
    dot: true,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(1);
  },
};

export const WarningOutlineSmallDotDismissDisabled: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "warning",
    variant: "outline",
    size: "small",
    dot: true,
    disabled: true,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await expect(dismiss).toBeDisabled();
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(0);
  },
};

export const WarningOutlineSmallNoDotDismissible: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "warning",
    variant: "outline",
    size: "small",
    dot: false,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(1);
  },
};

export const WarningOutlineSmallNoDotDismissDisabled: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "warning",
    variant: "outline",
    size: "small",
    dot: false,
    disabled: true,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await expect(dismiss).toBeDisabled();
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(0);
  },
};

export const WarningOutlineMediumDotDismissible: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "warning",
    variant: "outline",
    size: "medium",
    dot: true,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(1);
  },
};

export const WarningOutlineMediumDotDismissDisabled: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "warning",
    variant: "outline",
    size: "medium",
    dot: true,
    disabled: true,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await expect(dismiss).toBeDisabled();
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(0);
  },
};

export const WarningOutlineMediumNoDotDismissible: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "warning",
    variant: "outline",
    size: "medium",
    dot: false,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(1);
  },
};

export const WarningOutlineMediumNoDotDismissDisabled: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "warning",
    variant: "outline",
    size: "medium",
    dot: false,
    disabled: true,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await expect(dismiss).toBeDisabled();
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(0);
  },
};

export const WarningOutlineLargeDotDismissible: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "warning",
    variant: "outline",
    size: "large",
    dot: true,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(1);
  },
};

export const WarningOutlineLargeDotDismissDisabled: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "warning",
    variant: "outline",
    size: "large",
    dot: true,
    disabled: true,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await expect(dismiss).toBeDisabled();
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(0);
  },
};

export const WarningOutlineLargeNoDotDismissible: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "warning",
    variant: "outline",
    size: "large",
    dot: false,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(1);
  },
};

export const WarningOutlineLargeNoDotDismissDisabled: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "warning",
    variant: "outline",
    size: "large",
    dot: false,
    disabled: true,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await expect(dismiss).toBeDisabled();
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(0);
  },
};

export const DangerSoftSmallDotDismissible: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "danger",
    variant: "soft",
    size: "small",
    dot: true,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(1);
  },
};

export const DangerSoftSmallDotDismissDisabled: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "danger",
    variant: "soft",
    size: "small",
    dot: true,
    disabled: true,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await expect(dismiss).toBeDisabled();
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(0);
  },
};

export const DangerSoftSmallNoDotDismissible: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "danger",
    variant: "soft",
    size: "small",
    dot: false,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(1);
  },
};

export const DangerSoftSmallNoDotDismissDisabled: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "danger",
    variant: "soft",
    size: "small",
    dot: false,
    disabled: true,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await expect(dismiss).toBeDisabled();
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(0);
  },
};

export const DangerSoftMediumDotDismissible: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "danger",
    variant: "soft",
    size: "medium",
    dot: true,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(1);
  },
};

export const DangerSoftMediumDotDismissDisabled: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "danger",
    variant: "soft",
    size: "medium",
    dot: true,
    disabled: true,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await expect(dismiss).toBeDisabled();
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(0);
  },
};

export const DangerSoftMediumNoDotDismissible: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "danger",
    variant: "soft",
    size: "medium",
    dot: false,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(1);
  },
};

export const DangerSoftMediumNoDotDismissDisabled: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "danger",
    variant: "soft",
    size: "medium",
    dot: false,
    disabled: true,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await expect(dismiss).toBeDisabled();
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(0);
  },
};

export const DangerSoftLargeDotDismissible: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "danger",
    variant: "soft",
    size: "large",
    dot: true,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(1);
  },
};

export const DangerSoftLargeDotDismissDisabled: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "danger",
    variant: "soft",
    size: "large",
    dot: true,
    disabled: true,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await expect(dismiss).toBeDisabled();
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(0);
  },
};

export const DangerSoftLargeNoDotDismissible: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "danger",
    variant: "soft",
    size: "large",
    dot: false,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(1);
  },
};

export const DangerSoftLargeNoDotDismissDisabled: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "danger",
    variant: "soft",
    size: "large",
    dot: false,
    disabled: true,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await expect(dismiss).toBeDisabled();
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(0);
  },
};

export const DangerSolidSmallDotDismissible: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "danger",
    variant: "solid",
    size: "small",
    dot: true,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(1);
  },
};

export const DangerSolidSmallDotDismissDisabled: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "danger",
    variant: "solid",
    size: "small",
    dot: true,
    disabled: true,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await expect(dismiss).toBeDisabled();
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(0);
  },
};

export const DangerSolidSmallNoDotDismissible: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "danger",
    variant: "solid",
    size: "small",
    dot: false,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(1);
  },
};

export const DangerSolidSmallNoDotDismissDisabled: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "danger",
    variant: "solid",
    size: "small",
    dot: false,
    disabled: true,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await expect(dismiss).toBeDisabled();
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(0);
  },
};

export const DangerSolidMediumDotDismissible: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "danger",
    variant: "solid",
    size: "medium",
    dot: true,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(1);
  },
};

export const DangerSolidMediumDotDismissDisabled: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "danger",
    variant: "solid",
    size: "medium",
    dot: true,
    disabled: true,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await expect(dismiss).toBeDisabled();
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(0);
  },
};

export const DangerSolidMediumNoDotDismissible: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "danger",
    variant: "solid",
    size: "medium",
    dot: false,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(1);
  },
};

export const DangerSolidMediumNoDotDismissDisabled: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "danger",
    variant: "solid",
    size: "medium",
    dot: false,
    disabled: true,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await expect(dismiss).toBeDisabled();
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(0);
  },
};

export const DangerSolidLargeDotDismissible: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "danger",
    variant: "solid",
    size: "large",
    dot: true,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(1);
  },
};

export const DangerSolidLargeDotDismissDisabled: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "danger",
    variant: "solid",
    size: "large",
    dot: true,
    disabled: true,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await expect(dismiss).toBeDisabled();
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(0);
  },
};

export const DangerSolidLargeNoDotDismissible: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "danger",
    variant: "solid",
    size: "large",
    dot: false,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(1);
  },
};

export const DangerSolidLargeNoDotDismissDisabled: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "danger",
    variant: "solid",
    size: "large",
    dot: false,
    disabled: true,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await expect(dismiss).toBeDisabled();
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(0);
  },
};

export const DangerOutlineSmallDotDismissible: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "danger",
    variant: "outline",
    size: "small",
    dot: true,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(1);
  },
};

export const DangerOutlineSmallDotDismissDisabled: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "danger",
    variant: "outline",
    size: "small",
    dot: true,
    disabled: true,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await expect(dismiss).toBeDisabled();
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(0);
  },
};

export const DangerOutlineSmallNoDotDismissible: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "danger",
    variant: "outline",
    size: "small",
    dot: false,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(1);
  },
};

export const DangerOutlineSmallNoDotDismissDisabled: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "danger",
    variant: "outline",
    size: "small",
    dot: false,
    disabled: true,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await expect(dismiss).toBeDisabled();
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(0);
  },
};

export const DangerOutlineMediumDotDismissible: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "danger",
    variant: "outline",
    size: "medium",
    dot: true,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(1);
  },
};

export const DangerOutlineMediumDotDismissDisabled: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "danger",
    variant: "outline",
    size: "medium",
    dot: true,
    disabled: true,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await expect(dismiss).toBeDisabled();
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(0);
  },
};

export const DangerOutlineMediumNoDotDismissible: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "danger",
    variant: "outline",
    size: "medium",
    dot: false,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(1);
  },
};

export const DangerOutlineMediumNoDotDismissDisabled: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "danger",
    variant: "outline",
    size: "medium",
    dot: false,
    disabled: true,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await expect(dismiss).toBeDisabled();
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(0);
  },
};

export const DangerOutlineLargeDotDismissible: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "danger",
    variant: "outline",
    size: "large",
    dot: true,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(1);
  },
};

export const DangerOutlineLargeDotDismissDisabled: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "danger",
    variant: "outline",
    size: "large",
    dot: true,
    disabled: true,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await expect(dismiss).toBeDisabled();
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(0);
  },
};

export const DangerOutlineLargeNoDotDismissible: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "danger",
    variant: "outline",
    size: "large",
    dot: false,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(1);
  },
};

export const DangerOutlineLargeNoDotDismissDisabled: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "danger",
    variant: "outline",
    size: "large",
    dot: false,
    disabled: true,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await expect(dismiss).toBeDisabled();
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(0);
  },
};

export const AccentSoftSmallDotDismissible: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "accent",
    variant: "soft",
    size: "small",
    dot: true,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(1);
  },
};

export const AccentSoftSmallDotDismissDisabled: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "accent",
    variant: "soft",
    size: "small",
    dot: true,
    disabled: true,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await expect(dismiss).toBeDisabled();
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(0);
  },
};

export const AccentSoftSmallNoDotDismissible: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "accent",
    variant: "soft",
    size: "small",
    dot: false,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(1);
  },
};

export const AccentSoftSmallNoDotDismissDisabled: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "accent",
    variant: "soft",
    size: "small",
    dot: false,
    disabled: true,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await expect(dismiss).toBeDisabled();
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(0);
  },
};

export const AccentSoftMediumDotDismissible: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "accent",
    variant: "soft",
    size: "medium",
    dot: true,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(1);
  },
};

export const AccentSoftMediumDotDismissDisabled: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "accent",
    variant: "soft",
    size: "medium",
    dot: true,
    disabled: true,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await expect(dismiss).toBeDisabled();
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(0);
  },
};

export const AccentSoftMediumNoDotDismissible: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "accent",
    variant: "soft",
    size: "medium",
    dot: false,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(1);
  },
};

export const AccentSoftMediumNoDotDismissDisabled: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "accent",
    variant: "soft",
    size: "medium",
    dot: false,
    disabled: true,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await expect(dismiss).toBeDisabled();
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(0);
  },
};

export const AccentSoftLargeDotDismissible: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "accent",
    variant: "soft",
    size: "large",
    dot: true,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(1);
  },
};

export const AccentSoftLargeDotDismissDisabled: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "accent",
    variant: "soft",
    size: "large",
    dot: true,
    disabled: true,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await expect(dismiss).toBeDisabled();
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(0);
  },
};

export const AccentSoftLargeNoDotDismissible: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "accent",
    variant: "soft",
    size: "large",
    dot: false,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(1);
  },
};

export const AccentSoftLargeNoDotDismissDisabled: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "accent",
    variant: "soft",
    size: "large",
    dot: false,
    disabled: true,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await expect(dismiss).toBeDisabled();
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(0);
  },
};

export const AccentSolidSmallDotDismissible: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "accent",
    variant: "solid",
    size: "small",
    dot: true,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(1);
  },
};

export const AccentSolidSmallDotDismissDisabled: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "accent",
    variant: "solid",
    size: "small",
    dot: true,
    disabled: true,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await expect(dismiss).toBeDisabled();
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(0);
  },
};

export const AccentSolidSmallNoDotDismissible: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "accent",
    variant: "solid",
    size: "small",
    dot: false,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(1);
  },
};

export const AccentSolidSmallNoDotDismissDisabled: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "accent",
    variant: "solid",
    size: "small",
    dot: false,
    disabled: true,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await expect(dismiss).toBeDisabled();
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(0);
  },
};

export const AccentSolidMediumDotDismissible: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "accent",
    variant: "solid",
    size: "medium",
    dot: true,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(1);
  },
};

export const AccentSolidMediumDotDismissDisabled: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "accent",
    variant: "solid",
    size: "medium",
    dot: true,
    disabled: true,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await expect(dismiss).toBeDisabled();
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(0);
  },
};

export const AccentSolidMediumNoDotDismissible: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "accent",
    variant: "solid",
    size: "medium",
    dot: false,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(1);
  },
};

export const AccentSolidMediumNoDotDismissDisabled: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "accent",
    variant: "solid",
    size: "medium",
    dot: false,
    disabled: true,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await expect(dismiss).toBeDisabled();
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(0);
  },
};

export const AccentSolidLargeDotDismissible: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "accent",
    variant: "solid",
    size: "large",
    dot: true,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(1);
  },
};

export const AccentSolidLargeDotDismissDisabled: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "accent",
    variant: "solid",
    size: "large",
    dot: true,
    disabled: true,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await expect(dismiss).toBeDisabled();
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(0);
  },
};

export const AccentSolidLargeNoDotDismissible: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "accent",
    variant: "solid",
    size: "large",
    dot: false,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(1);
  },
};

export const AccentSolidLargeNoDotDismissDisabled: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "accent",
    variant: "solid",
    size: "large",
    dot: false,
    disabled: true,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await expect(dismiss).toBeDisabled();
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(0);
  },
};

export const AccentOutlineSmallDotDismissible: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "accent",
    variant: "outline",
    size: "small",
    dot: true,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(1);
  },
};

export const AccentOutlineSmallDotDismissDisabled: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "accent",
    variant: "outline",
    size: "small",
    dot: true,
    disabled: true,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await expect(dismiss).toBeDisabled();
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(0);
  },
};

export const AccentOutlineSmallNoDotDismissible: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "accent",
    variant: "outline",
    size: "small",
    dot: false,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(1);
  },
};

export const AccentOutlineSmallNoDotDismissDisabled: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "accent",
    variant: "outline",
    size: "small",
    dot: false,
    disabled: true,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await expect(dismiss).toBeDisabled();
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(0);
  },
};

export const AccentOutlineMediumDotDismissible: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "accent",
    variant: "outline",
    size: "medium",
    dot: true,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(1);
  },
};

export const AccentOutlineMediumDotDismissDisabled: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "accent",
    variant: "outline",
    size: "medium",
    dot: true,
    disabled: true,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await expect(dismiss).toBeDisabled();
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(0);
  },
};

export const AccentOutlineMediumNoDotDismissible: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "accent",
    variant: "outline",
    size: "medium",
    dot: false,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(1);
  },
};

export const AccentOutlineMediumNoDotDismissDisabled: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "accent",
    variant: "outline",
    size: "medium",
    dot: false,
    disabled: true,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await expect(dismiss).toBeDisabled();
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(0);
  },
};

export const AccentOutlineLargeDotDismissible: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "accent",
    variant: "outline",
    size: "large",
    dot: true,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(1);
  },
};

export const AccentOutlineLargeDotDismissDisabled: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "accent",
    variant: "outline",
    size: "large",
    dot: true,
    disabled: true,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await expect(dismiss).toBeDisabled();
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(0);
  },
};

export const AccentOutlineLargeNoDotDismissible: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "accent",
    variant: "outline",
    size: "large",
    dot: false,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(1);
  },
};

export const AccentOutlineLargeNoDotDismissDisabled: Story = {
  args: {
    label: "Workspace access",
    dismissLabel: "Remove workspace access",
    tone: "accent",
    variant: "outline",
    size: "large",
    dot: false,
    disabled: true,
    onDismiss: fn(),
  },
  render: (args) => <Pill {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dismiss = canvas.getByRole("button", { name: args.dismissLabel });
    await expect(dismiss).toBeDisabled();
    await userEvent.click(dismiss);
    await expect(args.onDismiss).toHaveBeenCalledTimes(0);
  },
};
