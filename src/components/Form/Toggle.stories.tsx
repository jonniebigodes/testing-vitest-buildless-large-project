import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn } from "storybook/test";
import Toggle from "./Toggle";
import { scenarios } from "./Toggle.scenarios";

const meta = {
  title: "Components/Toggle",
  component: Toggle,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
  args: { onPressedChange: fn() },
  argTypes: {
    color: { control: "select", options: ["blue", "purple", "neutral"] },
  },
} satisfies Meta<typeof Toggle>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { args: scenarios.Default };
export const InitiallyPressed: Story = { args: scenarios.InitiallyPressed };
export const InitiallyUnpressed: Story = { args: scenarios.InitiallyUnpressed };
export const ControlledPressed: Story = { args: scenarios.ControlledPressed };
export const ControlledUnpressed: Story = {
  args: scenarios.ControlledUnpressed,
};
export const ControlledOverridesDefault: Story = {
  args: scenarios.ControlledOverridesDefault,
};
export const DisabledUnpressed: Story = { args: scenarios.DisabledUnpressed };
export const DisabledPressed: Story = { args: scenarios.DisabledPressed };
export const Small: Story = { args: scenarios.Small };
export const SmallPressed: Story = { args: scenarios.SmallPressed };
export const Medium: Story = { args: scenarios.Medium };
export const MediumPressed: Story = { args: scenarios.MediumPressed };
export const Large: Story = { args: scenarios.Large };
export const LargePressed: Story = { args: scenarios.LargePressed };
export const Outline: Story = { args: scenarios.Outline };
export const OutlinePressed: Story = { args: scenarios.OutlinePressed };
export const OutlineDisabled: Story = { args: scenarios.OutlineDisabled };
export const OutlineDisabledPressed: Story = {
  args: scenarios.OutlineDisabledPressed,
};
export const Ghost: Story = { args: scenarios.Ghost };
export const GhostPressed: Story = { args: scenarios.GhostPressed };
export const GhostDisabled: Story = { args: scenarios.GhostDisabled };
export const GhostDisabledPressed: Story = {
  args: scenarios.GhostDisabledPressed,
};
export const PurpleSolid: Story = { args: scenarios.PurpleSolid };
export const PurpleSolidPressed: Story = { args: scenarios.PurpleSolidPressed };
export const PurpleOutline: Story = { args: scenarios.PurpleOutline };
export const PurpleOutlinePressed: Story = {
  args: scenarios.PurpleOutlinePressed,
};
export const PurpleGhost: Story = { args: scenarios.PurpleGhost };
export const PurpleGhostPressed: Story = { args: scenarios.PurpleGhostPressed };
export const NeutralSolid: Story = { args: scenarios.NeutralSolid };
export const NeutralSolidPressed: Story = {
  args: scenarios.NeutralSolidPressed,
};
export const NeutralOutline: Story = { args: scenarios.NeutralOutline };
export const NeutralOutlinePressed: Story = {
  args: scenarios.NeutralOutlinePressed,
};
export const NeutralGhost: Story = { args: scenarios.NeutralGhost };
export const NeutralGhostPressed: Story = {
  args: scenarios.NeutralGhostPressed,
};
export const WithIcon: Story = { args: scenarios.WithIcon };
export const WithIconPressed: Story = { args: scenarios.WithIconPressed };
export const SmallWithIcon: Story = { args: scenarios.SmallWithIcon };
export const LargeWithIcon: Story = { args: scenarios.LargeWithIcon };
export const IconOnly: Story = { args: scenarios.IconOnly };
export const IconOnlyPressed: Story = { args: scenarios.IconOnlyPressed };
export const IconOnlyOutline: Story = { args: scenarios.IconOnlyOutline };
export const IconOnlyGhost: Story = { args: scenarios.IconOnlyGhost };
export const IconOnlyDisabled: Story = { args: scenarios.IconOnlyDisabled };
export const IconOnlyWithoutIcon: Story = {
  args: scenarios.IconOnlyWithoutIcon,
};
export const SmallIconOnly: Story = { args: scenarios.SmallIconOnly };
export const LargeIconOnly: Story = { args: scenarios.LargeIconOnly };
export const LongLabel: Story = { args: scenarios.LongLabel };
export const LocalizedLabel: Story = { args: scenarios.LocalizedLabel };
export const SpaceActivation: Story = { args: scenarios.SpaceActivation };
export const EnterActivation: Story = { args: scenarios.EnterActivation };

// Prop permutations
export const SolidSmallBlueIconAndLabelInitiallyOff: Story = {
  args: {
    label: "Pin this report",
    variant: "solid",
    size: "small",
    color: "blue",
    icon: "★",
    defaultPressed: false,
  },
  render: (args) => <Toggle {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await expect(button).toHaveAttribute("aria-pressed", "false");
    await userEvent.click(button);
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await userEvent.keyboard(" ");
    await expect(button).toHaveAttribute("aria-pressed", "false");
  },
};

export const SolidSmallBlueIconAndLabelInitiallyOn: Story = {
  args: {
    label: "Pin this report",
    variant: "solid",
    size: "small",
    color: "blue",
    icon: "★",
    defaultPressed: true,
  },
  render: (args) => <Toggle {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await userEvent.click(button);
    await expect(button).toHaveAttribute("aria-pressed", "false");
    await userEvent.keyboard(" ");
    await expect(button).toHaveAttribute("aria-pressed", "true");
  },
};

export const SolidSmallBlueIconAndLabelDisabledPressed: Story = {
  args: {
    label: "Pin this report",
    variant: "solid",
    size: "small",
    color: "blue",
    icon: "★",
    disabled: true,
    defaultPressed: true,
  },
  render: (args) => <Toggle {...args} />,
  play: async ({ args, canvas }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await expect(button).toBeDisabled();
  },
};

export const SolidSmallBlueIconOnlyInitiallyOff: Story = {
  args: {
    label: "Pin this report",
    variant: "solid",
    size: "small",
    color: "blue",
    icon: "★",
    iconOnly: true,
    defaultPressed: false,
  },
  render: (args) => <Toggle {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await expect(button).toHaveAttribute("aria-pressed", "false");
    await userEvent.click(button);
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await userEvent.keyboard(" ");
    await expect(button).toHaveAttribute("aria-pressed", "false");
  },
};

export const SolidSmallBlueIconOnlyInitiallyOn: Story = {
  args: {
    label: "Pin this report",
    variant: "solid",
    size: "small",
    color: "blue",
    icon: "★",
    iconOnly: true,
    defaultPressed: true,
  },
  render: (args) => <Toggle {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await userEvent.click(button);
    await expect(button).toHaveAttribute("aria-pressed", "false");
    await userEvent.keyboard(" ");
    await expect(button).toHaveAttribute("aria-pressed", "true");
  },
};

export const SolidSmallBlueIconOnlyDisabledPressed: Story = {
  args: {
    label: "Pin this report",
    variant: "solid",
    size: "small",
    color: "blue",
    icon: "★",
    iconOnly: true,
    disabled: true,
    defaultPressed: true,
  },
  render: (args) => <Toggle {...args} />,
  play: async ({ args, canvas }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await expect(button).toBeDisabled();
  },
};

export const SolidSmallPurpleIconAndLabelInitiallyOff: Story = {
  args: {
    label: "Pin this report",
    variant: "solid",
    size: "small",
    color: "purple",
    icon: "★",
    defaultPressed: false,
  },
  render: (args) => <Toggle {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await expect(button).toHaveAttribute("aria-pressed", "false");
    await userEvent.click(button);
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await userEvent.keyboard(" ");
    await expect(button).toHaveAttribute("aria-pressed", "false");
  },
};

export const SolidSmallPurpleIconAndLabelInitiallyOn: Story = {
  args: {
    label: "Pin this report",
    variant: "solid",
    size: "small",
    color: "purple",
    icon: "★",
    defaultPressed: true,
  },
  render: (args) => <Toggle {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await userEvent.click(button);
    await expect(button).toHaveAttribute("aria-pressed", "false");
    await userEvent.keyboard(" ");
    await expect(button).toHaveAttribute("aria-pressed", "true");
  },
};

export const SolidSmallPurpleIconAndLabelDisabledPressed: Story = {
  args: {
    label: "Pin this report",
    variant: "solid",
    size: "small",
    color: "purple",
    icon: "★",
    disabled: true,
    defaultPressed: true,
  },
  render: (args) => <Toggle {...args} />,
  play: async ({ args, canvas }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await expect(button).toBeDisabled();
  },
};

export const SolidSmallPurpleIconOnlyInitiallyOff: Story = {
  args: {
    label: "Pin this report",
    variant: "solid",
    size: "small",
    color: "purple",
    icon: "★",
    iconOnly: true,
    defaultPressed: false,
  },
  render: (args) => <Toggle {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await expect(button).toHaveAttribute("aria-pressed", "false");
    await userEvent.click(button);
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await userEvent.keyboard(" ");
    await expect(button).toHaveAttribute("aria-pressed", "false");
  },
};

export const SolidSmallPurpleIconOnlyInitiallyOn: Story = {
  args: {
    label: "Pin this report",
    variant: "solid",
    size: "small",
    color: "purple",
    icon: "★",
    iconOnly: true,
    defaultPressed: true,
  },
  render: (args) => <Toggle {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await userEvent.click(button);
    await expect(button).toHaveAttribute("aria-pressed", "false");
    await userEvent.keyboard(" ");
    await expect(button).toHaveAttribute("aria-pressed", "true");
  },
};

export const SolidSmallPurpleIconOnlyDisabledPressed: Story = {
  args: {
    label: "Pin this report",
    variant: "solid",
    size: "small",
    color: "purple",
    icon: "★",
    iconOnly: true,
    disabled: true,
    defaultPressed: true,
  },
  render: (args) => <Toggle {...args} />,
  play: async ({ args, canvas }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await expect(button).toBeDisabled();
  },
};

export const SolidSmallNeutralIconAndLabelInitiallyOff: Story = {
  args: {
    label: "Pin this report",
    variant: "solid",
    size: "small",
    color: "neutral",
    icon: "★",
    defaultPressed: false,
  },
  render: (args) => <Toggle {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await expect(button).toHaveAttribute("aria-pressed", "false");
    await userEvent.click(button);
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await userEvent.keyboard(" ");
    await expect(button).toHaveAttribute("aria-pressed", "false");
  },
};

export const SolidSmallNeutralIconAndLabelInitiallyOn: Story = {
  args: {
    label: "Pin this report",
    variant: "solid",
    size: "small",
    color: "neutral",
    icon: "★",
    defaultPressed: true,
  },
  render: (args) => <Toggle {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await userEvent.click(button);
    await expect(button).toHaveAttribute("aria-pressed", "false");
    await userEvent.keyboard(" ");
    await expect(button).toHaveAttribute("aria-pressed", "true");
  },
};

export const SolidSmallNeutralIconAndLabelDisabledPressed: Story = {
  args: {
    label: "Pin this report",
    variant: "solid",
    size: "small",
    color: "neutral",
    icon: "★",
    disabled: true,
    defaultPressed: true,
  },
  render: (args) => <Toggle {...args} />,
  play: async ({ args, canvas }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await expect(button).toBeDisabled();
  },
};

export const SolidSmallNeutralIconOnlyInitiallyOff: Story = {
  args: {
    label: "Pin this report",
    variant: "solid",
    size: "small",
    color: "neutral",
    icon: "★",
    iconOnly: true,
    defaultPressed: false,
  },
  render: (args) => <Toggle {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await expect(button).toHaveAttribute("aria-pressed", "false");
    await userEvent.click(button);
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await userEvent.keyboard(" ");
    await expect(button).toHaveAttribute("aria-pressed", "false");
  },
};

export const SolidSmallNeutralIconOnlyInitiallyOn: Story = {
  args: {
    label: "Pin this report",
    variant: "solid",
    size: "small",
    color: "neutral",
    icon: "★",
    iconOnly: true,
    defaultPressed: true,
  },
  render: (args) => <Toggle {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await userEvent.click(button);
    await expect(button).toHaveAttribute("aria-pressed", "false");
    await userEvent.keyboard(" ");
    await expect(button).toHaveAttribute("aria-pressed", "true");
  },
};

export const SolidSmallNeutralIconOnlyDisabledPressed: Story = {
  args: {
    label: "Pin this report",
    variant: "solid",
    size: "small",
    color: "neutral",
    icon: "★",
    iconOnly: true,
    disabled: true,
    defaultPressed: true,
  },
  render: (args) => <Toggle {...args} />,
  play: async ({ args, canvas }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await expect(button).toBeDisabled();
  },
};

export const SolidMediumBlueIconAndLabelInitiallyOff: Story = {
  args: {
    label: "Pin this report",
    variant: "solid",
    size: "medium",
    color: "blue",
    icon: "★",
    defaultPressed: false,
  },
  render: (args) => <Toggle {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await expect(button).toHaveAttribute("aria-pressed", "false");
    await userEvent.click(button);
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await userEvent.keyboard(" ");
    await expect(button).toHaveAttribute("aria-pressed", "false");
  },
};

export const SolidMediumBlueIconAndLabelInitiallyOn: Story = {
  args: {
    label: "Pin this report",
    variant: "solid",
    size: "medium",
    color: "blue",
    icon: "★",
    defaultPressed: true,
  },
  render: (args) => <Toggle {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await userEvent.click(button);
    await expect(button).toHaveAttribute("aria-pressed", "false");
    await userEvent.keyboard(" ");
    await expect(button).toHaveAttribute("aria-pressed", "true");
  },
};

export const SolidMediumBlueIconAndLabelDisabledPressed: Story = {
  args: {
    label: "Pin this report",
    variant: "solid",
    size: "medium",
    color: "blue",
    icon: "★",
    disabled: true,
    defaultPressed: true,
  },
  render: (args) => <Toggle {...args} />,
  play: async ({ args, canvas }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await expect(button).toBeDisabled();
  },
};

export const SolidMediumBlueIconOnlyInitiallyOff: Story = {
  args: {
    label: "Pin this report",
    variant: "solid",
    size: "medium",
    color: "blue",
    icon: "★",
    iconOnly: true,
    defaultPressed: false,
  },
  render: (args) => <Toggle {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await expect(button).toHaveAttribute("aria-pressed", "false");
    await userEvent.click(button);
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await userEvent.keyboard(" ");
    await expect(button).toHaveAttribute("aria-pressed", "false");
  },
};

export const SolidMediumBlueIconOnlyInitiallyOn: Story = {
  args: {
    label: "Pin this report",
    variant: "solid",
    size: "medium",
    color: "blue",
    icon: "★",
    iconOnly: true,
    defaultPressed: true,
  },
  render: (args) => <Toggle {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await userEvent.click(button);
    await expect(button).toHaveAttribute("aria-pressed", "false");
    await userEvent.keyboard(" ");
    await expect(button).toHaveAttribute("aria-pressed", "true");
  },
};

export const SolidMediumBlueIconOnlyDisabledPressed: Story = {
  args: {
    label: "Pin this report",
    variant: "solid",
    size: "medium",
    color: "blue",
    icon: "★",
    iconOnly: true,
    disabled: true,
    defaultPressed: true,
  },
  render: (args) => <Toggle {...args} />,
  play: async ({ args, canvas }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await expect(button).toBeDisabled();
  },
};

export const SolidMediumPurpleIconAndLabelInitiallyOff: Story = {
  args: {
    label: "Pin this report",
    variant: "solid",
    size: "medium",
    color: "purple",
    icon: "★",
    defaultPressed: false,
  },
  render: (args) => <Toggle {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await expect(button).toHaveAttribute("aria-pressed", "false");
    await userEvent.click(button);
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await userEvent.keyboard(" ");
    await expect(button).toHaveAttribute("aria-pressed", "false");
  },
};

export const SolidMediumPurpleIconAndLabelInitiallyOn: Story = {
  args: {
    label: "Pin this report",
    variant: "solid",
    size: "medium",
    color: "purple",
    icon: "★",
    defaultPressed: true,
  },
  render: (args) => <Toggle {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await userEvent.click(button);
    await expect(button).toHaveAttribute("aria-pressed", "false");
    await userEvent.keyboard(" ");
    await expect(button).toHaveAttribute("aria-pressed", "true");
  },
};

export const SolidMediumPurpleIconAndLabelDisabledPressed: Story = {
  args: {
    label: "Pin this report",
    variant: "solid",
    size: "medium",
    color: "purple",
    icon: "★",
    disabled: true,
    defaultPressed: true,
  },
  render: (args) => <Toggle {...args} />,
  play: async ({ args, canvas }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await expect(button).toBeDisabled();
  },
};

export const SolidMediumPurpleIconOnlyInitiallyOff: Story = {
  args: {
    label: "Pin this report",
    variant: "solid",
    size: "medium",
    color: "purple",
    icon: "★",
    iconOnly: true,
    defaultPressed: false,
  },
  render: (args) => <Toggle {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await expect(button).toHaveAttribute("aria-pressed", "false");
    await userEvent.click(button);
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await userEvent.keyboard(" ");
    await expect(button).toHaveAttribute("aria-pressed", "false");
  },
};

export const SolidMediumPurpleIconOnlyInitiallyOn: Story = {
  args: {
    label: "Pin this report",
    variant: "solid",
    size: "medium",
    color: "purple",
    icon: "★",
    iconOnly: true,
    defaultPressed: true,
  },
  render: (args) => <Toggle {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await userEvent.click(button);
    await expect(button).toHaveAttribute("aria-pressed", "false");
    await userEvent.keyboard(" ");
    await expect(button).toHaveAttribute("aria-pressed", "true");
  },
};

export const SolidMediumPurpleIconOnlyDisabledPressed: Story = {
  args: {
    label: "Pin this report",
    variant: "solid",
    size: "medium",
    color: "purple",
    icon: "★",
    iconOnly: true,
    disabled: true,
    defaultPressed: true,
  },
  render: (args) => <Toggle {...args} />,
  play: async ({ args, canvas }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await expect(button).toBeDisabled();
  },
};

export const SolidMediumNeutralIconAndLabelInitiallyOff: Story = {
  args: {
    label: "Pin this report",
    variant: "solid",
    size: "medium",
    color: "neutral",
    icon: "★",
    defaultPressed: false,
  },
  render: (args) => <Toggle {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await expect(button).toHaveAttribute("aria-pressed", "false");
    await userEvent.click(button);
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await userEvent.keyboard(" ");
    await expect(button).toHaveAttribute("aria-pressed", "false");
  },
};

export const SolidMediumNeutralIconAndLabelInitiallyOn: Story = {
  args: {
    label: "Pin this report",
    variant: "solid",
    size: "medium",
    color: "neutral",
    icon: "★",
    defaultPressed: true,
  },
  render: (args) => <Toggle {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await userEvent.click(button);
    await expect(button).toHaveAttribute("aria-pressed", "false");
    await userEvent.keyboard(" ");
    await expect(button).toHaveAttribute("aria-pressed", "true");
  },
};

export const SolidMediumNeutralIconAndLabelDisabledPressed: Story = {
  args: {
    label: "Pin this report",
    variant: "solid",
    size: "medium",
    color: "neutral",
    icon: "★",
    disabled: true,
    defaultPressed: true,
  },
  render: (args) => <Toggle {...args} />,
  play: async ({ args, canvas }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await expect(button).toBeDisabled();
  },
};

export const SolidMediumNeutralIconOnlyInitiallyOff: Story = {
  args: {
    label: "Pin this report",
    variant: "solid",
    size: "medium",
    color: "neutral",
    icon: "★",
    iconOnly: true,
    defaultPressed: false,
  },
  render: (args) => <Toggle {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await expect(button).toHaveAttribute("aria-pressed", "false");
    await userEvent.click(button);
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await userEvent.keyboard(" ");
    await expect(button).toHaveAttribute("aria-pressed", "false");
  },
};

export const SolidMediumNeutralIconOnlyInitiallyOn: Story = {
  args: {
    label: "Pin this report",
    variant: "solid",
    size: "medium",
    color: "neutral",
    icon: "★",
    iconOnly: true,
    defaultPressed: true,
  },
  render: (args) => <Toggle {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await userEvent.click(button);
    await expect(button).toHaveAttribute("aria-pressed", "false");
    await userEvent.keyboard(" ");
    await expect(button).toHaveAttribute("aria-pressed", "true");
  },
};

export const SolidMediumNeutralIconOnlyDisabledPressed: Story = {
  args: {
    label: "Pin this report",
    variant: "solid",
    size: "medium",
    color: "neutral",
    icon: "★",
    iconOnly: true,
    disabled: true,
    defaultPressed: true,
  },
  render: (args) => <Toggle {...args} />,
  play: async ({ args, canvas }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await expect(button).toBeDisabled();
  },
};

export const SolidLargeBlueIconAndLabelInitiallyOff: Story = {
  args: {
    label: "Pin this report",
    variant: "solid",
    size: "large",
    color: "blue",
    icon: "★",
    defaultPressed: false,
  },
  render: (args) => <Toggle {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await expect(button).toHaveAttribute("aria-pressed", "false");
    await userEvent.click(button);
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await userEvent.keyboard(" ");
    await expect(button).toHaveAttribute("aria-pressed", "false");
  },
};

export const SolidLargeBlueIconAndLabelInitiallyOn: Story = {
  args: {
    label: "Pin this report",
    variant: "solid",
    size: "large",
    color: "blue",
    icon: "★",
    defaultPressed: true,
  },
  render: (args) => <Toggle {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await userEvent.click(button);
    await expect(button).toHaveAttribute("aria-pressed", "false");
    await userEvent.keyboard(" ");
    await expect(button).toHaveAttribute("aria-pressed", "true");
  },
};

export const SolidLargeBlueIconAndLabelDisabledPressed: Story = {
  args: {
    label: "Pin this report",
    variant: "solid",
    size: "large",
    color: "blue",
    icon: "★",
    disabled: true,
    defaultPressed: true,
  },
  render: (args) => <Toggle {...args} />,
  play: async ({ args, canvas }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await expect(button).toBeDisabled();
  },
};

export const SolidLargeBlueIconOnlyInitiallyOff: Story = {
  args: {
    label: "Pin this report",
    variant: "solid",
    size: "large",
    color: "blue",
    icon: "★",
    iconOnly: true,
    defaultPressed: false,
  },
  render: (args) => <Toggle {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await expect(button).toHaveAttribute("aria-pressed", "false");
    await userEvent.click(button);
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await userEvent.keyboard(" ");
    await expect(button).toHaveAttribute("aria-pressed", "false");
  },
};

export const SolidLargeBlueIconOnlyInitiallyOn: Story = {
  args: {
    label: "Pin this report",
    variant: "solid",
    size: "large",
    color: "blue",
    icon: "★",
    iconOnly: true,
    defaultPressed: true,
  },
  render: (args) => <Toggle {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await userEvent.click(button);
    await expect(button).toHaveAttribute("aria-pressed", "false");
    await userEvent.keyboard(" ");
    await expect(button).toHaveAttribute("aria-pressed", "true");
  },
};

export const SolidLargeBlueIconOnlyDisabledPressed: Story = {
  args: {
    label: "Pin this report",
    variant: "solid",
    size: "large",
    color: "blue",
    icon: "★",
    iconOnly: true,
    disabled: true,
    defaultPressed: true,
  },
  render: (args) => <Toggle {...args} />,
  play: async ({ args, canvas }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await expect(button).toBeDisabled();
  },
};

export const SolidLargePurpleIconAndLabelInitiallyOff: Story = {
  args: {
    label: "Pin this report",
    variant: "solid",
    size: "large",
    color: "purple",
    icon: "★",
    defaultPressed: false,
  },
  render: (args) => <Toggle {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await expect(button).toHaveAttribute("aria-pressed", "false");
    await userEvent.click(button);
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await userEvent.keyboard(" ");
    await expect(button).toHaveAttribute("aria-pressed", "false");
  },
};

export const SolidLargePurpleIconAndLabelInitiallyOn: Story = {
  args: {
    label: "Pin this report",
    variant: "solid",
    size: "large",
    color: "purple",
    icon: "★",
    defaultPressed: true,
  },
  render: (args) => <Toggle {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await userEvent.click(button);
    await expect(button).toHaveAttribute("aria-pressed", "false");
    await userEvent.keyboard(" ");
    await expect(button).toHaveAttribute("aria-pressed", "true");
  },
};

export const SolidLargePurpleIconAndLabelDisabledPressed: Story = {
  args: {
    label: "Pin this report",
    variant: "solid",
    size: "large",
    color: "purple",
    icon: "★",
    disabled: true,
    defaultPressed: true,
  },
  render: (args) => <Toggle {...args} />,
  play: async ({ args, canvas }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await expect(button).toBeDisabled();
  },
};

export const SolidLargePurpleIconOnlyInitiallyOff: Story = {
  args: {
    label: "Pin this report",
    variant: "solid",
    size: "large",
    color: "purple",
    icon: "★",
    iconOnly: true,
    defaultPressed: false,
  },
  render: (args) => <Toggle {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await expect(button).toHaveAttribute("aria-pressed", "false");
    await userEvent.click(button);
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await userEvent.keyboard(" ");
    await expect(button).toHaveAttribute("aria-pressed", "false");
  },
};

export const SolidLargePurpleIconOnlyInitiallyOn: Story = {
  args: {
    label: "Pin this report",
    variant: "solid",
    size: "large",
    color: "purple",
    icon: "★",
    iconOnly: true,
    defaultPressed: true,
  },
  render: (args) => <Toggle {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await userEvent.click(button);
    await expect(button).toHaveAttribute("aria-pressed", "false");
    await userEvent.keyboard(" ");
    await expect(button).toHaveAttribute("aria-pressed", "true");
  },
};

export const SolidLargePurpleIconOnlyDisabledPressed: Story = {
  args: {
    label: "Pin this report",
    variant: "solid",
    size: "large",
    color: "purple",
    icon: "★",
    iconOnly: true,
    disabled: true,
    defaultPressed: true,
  },
  render: (args) => <Toggle {...args} />,
  play: async ({ args, canvas }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await expect(button).toBeDisabled();
  },
};

export const SolidLargeNeutralIconAndLabelInitiallyOff: Story = {
  args: {
    label: "Pin this report",
    variant: "solid",
    size: "large",
    color: "neutral",
    icon: "★",
    defaultPressed: false,
  },
  render: (args) => <Toggle {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await expect(button).toHaveAttribute("aria-pressed", "false");
    await userEvent.click(button);
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await userEvent.keyboard(" ");
    await expect(button).toHaveAttribute("aria-pressed", "false");
  },
};

export const SolidLargeNeutralIconAndLabelInitiallyOn: Story = {
  args: {
    label: "Pin this report",
    variant: "solid",
    size: "large",
    color: "neutral",
    icon: "★",
    defaultPressed: true,
  },
  render: (args) => <Toggle {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await userEvent.click(button);
    await expect(button).toHaveAttribute("aria-pressed", "false");
    await userEvent.keyboard(" ");
    await expect(button).toHaveAttribute("aria-pressed", "true");
  },
};

export const SolidLargeNeutralIconAndLabelDisabledPressed: Story = {
  args: {
    label: "Pin this report",
    variant: "solid",
    size: "large",
    color: "neutral",
    icon: "★",
    disabled: true,
    defaultPressed: true,
  },
  render: (args) => <Toggle {...args} />,
  play: async ({ args, canvas }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await expect(button).toBeDisabled();
  },
};

export const SolidLargeNeutralIconOnlyInitiallyOff: Story = {
  args: {
    label: "Pin this report",
    variant: "solid",
    size: "large",
    color: "neutral",
    icon: "★",
    iconOnly: true,
    defaultPressed: false,
  },
  render: (args) => <Toggle {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await expect(button).toHaveAttribute("aria-pressed", "false");
    await userEvent.click(button);
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await userEvent.keyboard(" ");
    await expect(button).toHaveAttribute("aria-pressed", "false");
  },
};

export const SolidLargeNeutralIconOnlyInitiallyOn: Story = {
  args: {
    label: "Pin this report",
    variant: "solid",
    size: "large",
    color: "neutral",
    icon: "★",
    iconOnly: true,
    defaultPressed: true,
  },
  render: (args) => <Toggle {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await userEvent.click(button);
    await expect(button).toHaveAttribute("aria-pressed", "false");
    await userEvent.keyboard(" ");
    await expect(button).toHaveAttribute("aria-pressed", "true");
  },
};

export const SolidLargeNeutralIconOnlyDisabledPressed: Story = {
  args: {
    label: "Pin this report",
    variant: "solid",
    size: "large",
    color: "neutral",
    icon: "★",
    iconOnly: true,
    disabled: true,
    defaultPressed: true,
  },
  render: (args) => <Toggle {...args} />,
  play: async ({ args, canvas }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await expect(button).toBeDisabled();
  },
};

export const OutlineSmallBlueIconAndLabelInitiallyOff: Story = {
  args: {
    label: "Pin this report",
    variant: "outline",
    size: "small",
    color: "blue",
    icon: "★",
    defaultPressed: false,
  },
  render: (args) => <Toggle {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await expect(button).toHaveAttribute("aria-pressed", "false");
    await userEvent.click(button);
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await userEvent.keyboard(" ");
    await expect(button).toHaveAttribute("aria-pressed", "false");
  },
};

export const OutlineSmallBlueIconAndLabelInitiallyOn: Story = {
  args: {
    label: "Pin this report",
    variant: "outline",
    size: "small",
    color: "blue",
    icon: "★",
    defaultPressed: true,
  },
  render: (args) => <Toggle {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await userEvent.click(button);
    await expect(button).toHaveAttribute("aria-pressed", "false");
    await userEvent.keyboard(" ");
    await expect(button).toHaveAttribute("aria-pressed", "true");
  },
};

export const OutlineSmallBlueIconAndLabelDisabledPressed: Story = {
  args: {
    label: "Pin this report",
    variant: "outline",
    size: "small",
    color: "blue",
    icon: "★",
    disabled: true,
    defaultPressed: true,
  },
  render: (args) => <Toggle {...args} />,
  play: async ({ args, canvas }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await expect(button).toBeDisabled();
  },
};

export const OutlineSmallBlueIconOnlyInitiallyOff: Story = {
  args: {
    label: "Pin this report",
    variant: "outline",
    size: "small",
    color: "blue",
    icon: "★",
    iconOnly: true,
    defaultPressed: false,
  },
  render: (args) => <Toggle {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await expect(button).toHaveAttribute("aria-pressed", "false");
    await userEvent.click(button);
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await userEvent.keyboard(" ");
    await expect(button).toHaveAttribute("aria-pressed", "false");
  },
};

export const OutlineSmallBlueIconOnlyInitiallyOn: Story = {
  args: {
    label: "Pin this report",
    variant: "outline",
    size: "small",
    color: "blue",
    icon: "★",
    iconOnly: true,
    defaultPressed: true,
  },
  render: (args) => <Toggle {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await userEvent.click(button);
    await expect(button).toHaveAttribute("aria-pressed", "false");
    await userEvent.keyboard(" ");
    await expect(button).toHaveAttribute("aria-pressed", "true");
  },
};

export const OutlineSmallBlueIconOnlyDisabledPressed: Story = {
  args: {
    label: "Pin this report",
    variant: "outline",
    size: "small",
    color: "blue",
    icon: "★",
    iconOnly: true,
    disabled: true,
    defaultPressed: true,
  },
  render: (args) => <Toggle {...args} />,
  play: async ({ args, canvas }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await expect(button).toBeDisabled();
  },
};

export const OutlineSmallPurpleIconAndLabelInitiallyOff: Story = {
  args: {
    label: "Pin this report",
    variant: "outline",
    size: "small",
    color: "purple",
    icon: "★",
    defaultPressed: false,
  },
  render: (args) => <Toggle {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await expect(button).toHaveAttribute("aria-pressed", "false");
    await userEvent.click(button);
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await userEvent.keyboard(" ");
    await expect(button).toHaveAttribute("aria-pressed", "false");
  },
};

export const OutlineSmallPurpleIconAndLabelInitiallyOn: Story = {
  args: {
    label: "Pin this report",
    variant: "outline",
    size: "small",
    color: "purple",
    icon: "★",
    defaultPressed: true,
  },
  render: (args) => <Toggle {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await userEvent.click(button);
    await expect(button).toHaveAttribute("aria-pressed", "false");
    await userEvent.keyboard(" ");
    await expect(button).toHaveAttribute("aria-pressed", "true");
  },
};

export const OutlineSmallPurpleIconAndLabelDisabledPressed: Story = {
  args: {
    label: "Pin this report",
    variant: "outline",
    size: "small",
    color: "purple",
    icon: "★",
    disabled: true,
    defaultPressed: true,
  },
  render: (args) => <Toggle {...args} />,
  play: async ({ args, canvas }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await expect(button).toBeDisabled();
  },
};

export const OutlineSmallPurpleIconOnlyInitiallyOff: Story = {
  args: {
    label: "Pin this report",
    variant: "outline",
    size: "small",
    color: "purple",
    icon: "★",
    iconOnly: true,
    defaultPressed: false,
  },
  render: (args) => <Toggle {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await expect(button).toHaveAttribute("aria-pressed", "false");
    await userEvent.click(button);
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await userEvent.keyboard(" ");
    await expect(button).toHaveAttribute("aria-pressed", "false");
  },
};

export const OutlineSmallPurpleIconOnlyInitiallyOn: Story = {
  args: {
    label: "Pin this report",
    variant: "outline",
    size: "small",
    color: "purple",
    icon: "★",
    iconOnly: true,
    defaultPressed: true,
  },
  render: (args) => <Toggle {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await userEvent.click(button);
    await expect(button).toHaveAttribute("aria-pressed", "false");
    await userEvent.keyboard(" ");
    await expect(button).toHaveAttribute("aria-pressed", "true");
  },
};

export const OutlineSmallPurpleIconOnlyDisabledPressed: Story = {
  args: {
    label: "Pin this report",
    variant: "outline",
    size: "small",
    color: "purple",
    icon: "★",
    iconOnly: true,
    disabled: true,
    defaultPressed: true,
  },
  render: (args) => <Toggle {...args} />,
  play: async ({ args, canvas }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await expect(button).toBeDisabled();
  },
};

export const OutlineSmallNeutralIconAndLabelInitiallyOff: Story = {
  args: {
    label: "Pin this report",
    variant: "outline",
    size: "small",
    color: "neutral",
    icon: "★",
    defaultPressed: false,
  },
  render: (args) => <Toggle {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await expect(button).toHaveAttribute("aria-pressed", "false");
    await userEvent.click(button);
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await userEvent.keyboard(" ");
    await expect(button).toHaveAttribute("aria-pressed", "false");
  },
};

export const OutlineSmallNeutralIconAndLabelInitiallyOn: Story = {
  args: {
    label: "Pin this report",
    variant: "outline",
    size: "small",
    color: "neutral",
    icon: "★",
    defaultPressed: true,
  },
  render: (args) => <Toggle {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await userEvent.click(button);
    await expect(button).toHaveAttribute("aria-pressed", "false");
    await userEvent.keyboard(" ");
    await expect(button).toHaveAttribute("aria-pressed", "true");
  },
};

export const OutlineSmallNeutralIconAndLabelDisabledPressed: Story = {
  args: {
    label: "Pin this report",
    variant: "outline",
    size: "small",
    color: "neutral",
    icon: "★",
    disabled: true,
    defaultPressed: true,
  },
  render: (args) => <Toggle {...args} />,
  play: async ({ args, canvas }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await expect(button).toBeDisabled();
  },
};

export const OutlineSmallNeutralIconOnlyInitiallyOff: Story = {
  args: {
    label: "Pin this report",
    variant: "outline",
    size: "small",
    color: "neutral",
    icon: "★",
    iconOnly: true,
    defaultPressed: false,
  },
  render: (args) => <Toggle {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await expect(button).toHaveAttribute("aria-pressed", "false");
    await userEvent.click(button);
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await userEvent.keyboard(" ");
    await expect(button).toHaveAttribute("aria-pressed", "false");
  },
};

export const OutlineSmallNeutralIconOnlyInitiallyOn: Story = {
  args: {
    label: "Pin this report",
    variant: "outline",
    size: "small",
    color: "neutral",
    icon: "★",
    iconOnly: true,
    defaultPressed: true,
  },
  render: (args) => <Toggle {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await userEvent.click(button);
    await expect(button).toHaveAttribute("aria-pressed", "false");
    await userEvent.keyboard(" ");
    await expect(button).toHaveAttribute("aria-pressed", "true");
  },
};

export const OutlineSmallNeutralIconOnlyDisabledPressed: Story = {
  args: {
    label: "Pin this report",
    variant: "outline",
    size: "small",
    color: "neutral",
    icon: "★",
    iconOnly: true,
    disabled: true,
    defaultPressed: true,
  },
  render: (args) => <Toggle {...args} />,
  play: async ({ args, canvas }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await expect(button).toBeDisabled();
  },
};

export const OutlineMediumBlueIconAndLabelInitiallyOff: Story = {
  args: {
    label: "Pin this report",
    variant: "outline",
    size: "medium",
    color: "blue",
    icon: "★",
    defaultPressed: false,
  },
  render: (args) => <Toggle {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await expect(button).toHaveAttribute("aria-pressed", "false");
    await userEvent.click(button);
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await userEvent.keyboard(" ");
    await expect(button).toHaveAttribute("aria-pressed", "false");
  },
};

export const OutlineMediumBlueIconAndLabelInitiallyOn: Story = {
  args: {
    label: "Pin this report",
    variant: "outline",
    size: "medium",
    color: "blue",
    icon: "★",
    defaultPressed: true,
  },
  render: (args) => <Toggle {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await userEvent.click(button);
    await expect(button).toHaveAttribute("aria-pressed", "false");
    await userEvent.keyboard(" ");
    await expect(button).toHaveAttribute("aria-pressed", "true");
  },
};

export const OutlineMediumBlueIconAndLabelDisabledPressed: Story = {
  args: {
    label: "Pin this report",
    variant: "outline",
    size: "medium",
    color: "blue",
    icon: "★",
    disabled: true,
    defaultPressed: true,
  },
  render: (args) => <Toggle {...args} />,
  play: async ({ args, canvas }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await expect(button).toBeDisabled();
  },
};

export const OutlineMediumBlueIconOnlyInitiallyOff: Story = {
  args: {
    label: "Pin this report",
    variant: "outline",
    size: "medium",
    color: "blue",
    icon: "★",
    iconOnly: true,
    defaultPressed: false,
  },
  render: (args) => <Toggle {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await expect(button).toHaveAttribute("aria-pressed", "false");
    await userEvent.click(button);
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await userEvent.keyboard(" ");
    await expect(button).toHaveAttribute("aria-pressed", "false");
  },
};

export const OutlineMediumBlueIconOnlyInitiallyOn: Story = {
  args: {
    label: "Pin this report",
    variant: "outline",
    size: "medium",
    color: "blue",
    icon: "★",
    iconOnly: true,
    defaultPressed: true,
  },
  render: (args) => <Toggle {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await userEvent.click(button);
    await expect(button).toHaveAttribute("aria-pressed", "false");
    await userEvent.keyboard(" ");
    await expect(button).toHaveAttribute("aria-pressed", "true");
  },
};

export const OutlineMediumBlueIconOnlyDisabledPressed: Story = {
  args: {
    label: "Pin this report",
    variant: "outline",
    size: "medium",
    color: "blue",
    icon: "★",
    iconOnly: true,
    disabled: true,
    defaultPressed: true,
  },
  render: (args) => <Toggle {...args} />,
  play: async ({ args, canvas }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await expect(button).toBeDisabled();
  },
};

export const OutlineMediumPurpleIconAndLabelInitiallyOff: Story = {
  args: {
    label: "Pin this report",
    variant: "outline",
    size: "medium",
    color: "purple",
    icon: "★",
    defaultPressed: false,
  },
  render: (args) => <Toggle {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await expect(button).toHaveAttribute("aria-pressed", "false");
    await userEvent.click(button);
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await userEvent.keyboard(" ");
    await expect(button).toHaveAttribute("aria-pressed", "false");
  },
};

export const OutlineMediumPurpleIconAndLabelInitiallyOn: Story = {
  args: {
    label: "Pin this report",
    variant: "outline",
    size: "medium",
    color: "purple",
    icon: "★",
    defaultPressed: true,
  },
  render: (args) => <Toggle {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await userEvent.click(button);
    await expect(button).toHaveAttribute("aria-pressed", "false");
    await userEvent.keyboard(" ");
    await expect(button).toHaveAttribute("aria-pressed", "true");
  },
};

export const OutlineMediumPurpleIconAndLabelDisabledPressed: Story = {
  args: {
    label: "Pin this report",
    variant: "outline",
    size: "medium",
    color: "purple",
    icon: "★",
    disabled: true,
    defaultPressed: true,
  },
  render: (args) => <Toggle {...args} />,
  play: async ({ args, canvas }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await expect(button).toBeDisabled();
  },
};

export const OutlineMediumPurpleIconOnlyInitiallyOff: Story = {
  args: {
    label: "Pin this report",
    variant: "outline",
    size: "medium",
    color: "purple",
    icon: "★",
    iconOnly: true,
    defaultPressed: false,
  },
  render: (args) => <Toggle {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await expect(button).toHaveAttribute("aria-pressed", "false");
    await userEvent.click(button);
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await userEvent.keyboard(" ");
    await expect(button).toHaveAttribute("aria-pressed", "false");
  },
};

export const OutlineMediumPurpleIconOnlyInitiallyOn: Story = {
  args: {
    label: "Pin this report",
    variant: "outline",
    size: "medium",
    color: "purple",
    icon: "★",
    iconOnly: true,
    defaultPressed: true,
  },
  render: (args) => <Toggle {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await userEvent.click(button);
    await expect(button).toHaveAttribute("aria-pressed", "false");
    await userEvent.keyboard(" ");
    await expect(button).toHaveAttribute("aria-pressed", "true");
  },
};

export const OutlineMediumPurpleIconOnlyDisabledPressed: Story = {
  args: {
    label: "Pin this report",
    variant: "outline",
    size: "medium",
    color: "purple",
    icon: "★",
    iconOnly: true,
    disabled: true,
    defaultPressed: true,
  },
  render: (args) => <Toggle {...args} />,
  play: async ({ args, canvas }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await expect(button).toBeDisabled();
  },
};

export const OutlineMediumNeutralIconAndLabelInitiallyOff: Story = {
  args: {
    label: "Pin this report",
    variant: "outline",
    size: "medium",
    color: "neutral",
    icon: "★",
    defaultPressed: false,
  },
  render: (args) => <Toggle {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await expect(button).toHaveAttribute("aria-pressed", "false");
    await userEvent.click(button);
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await userEvent.keyboard(" ");
    await expect(button).toHaveAttribute("aria-pressed", "false");
  },
};

export const OutlineMediumNeutralIconAndLabelInitiallyOn: Story = {
  args: {
    label: "Pin this report",
    variant: "outline",
    size: "medium",
    color: "neutral",
    icon: "★",
    defaultPressed: true,
  },
  render: (args) => <Toggle {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await userEvent.click(button);
    await expect(button).toHaveAttribute("aria-pressed", "false");
    await userEvent.keyboard(" ");
    await expect(button).toHaveAttribute("aria-pressed", "true");
  },
};

export const OutlineMediumNeutralIconAndLabelDisabledPressed: Story = {
  args: {
    label: "Pin this report",
    variant: "outline",
    size: "medium",
    color: "neutral",
    icon: "★",
    disabled: true,
    defaultPressed: true,
  },
  render: (args) => <Toggle {...args} />,
  play: async ({ args, canvas }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await expect(button).toBeDisabled();
  },
};

export const OutlineMediumNeutralIconOnlyInitiallyOff: Story = {
  args: {
    label: "Pin this report",
    variant: "outline",
    size: "medium",
    color: "neutral",
    icon: "★",
    iconOnly: true,
    defaultPressed: false,
  },
  render: (args) => <Toggle {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await expect(button).toHaveAttribute("aria-pressed", "false");
    await userEvent.click(button);
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await userEvent.keyboard(" ");
    await expect(button).toHaveAttribute("aria-pressed", "false");
  },
};

export const OutlineMediumNeutralIconOnlyInitiallyOn: Story = {
  args: {
    label: "Pin this report",
    variant: "outline",
    size: "medium",
    color: "neutral",
    icon: "★",
    iconOnly: true,
    defaultPressed: true,
  },
  render: (args) => <Toggle {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await userEvent.click(button);
    await expect(button).toHaveAttribute("aria-pressed", "false");
    await userEvent.keyboard(" ");
    await expect(button).toHaveAttribute("aria-pressed", "true");
  },
};

export const OutlineMediumNeutralIconOnlyDisabledPressed: Story = {
  args: {
    label: "Pin this report",
    variant: "outline",
    size: "medium",
    color: "neutral",
    icon: "★",
    iconOnly: true,
    disabled: true,
    defaultPressed: true,
  },
  render: (args) => <Toggle {...args} />,
  play: async ({ args, canvas }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await expect(button).toBeDisabled();
  },
};

export const OutlineLargeBlueIconAndLabelInitiallyOff: Story = {
  args: {
    label: "Pin this report",
    variant: "outline",
    size: "large",
    color: "blue",
    icon: "★",
    defaultPressed: false,
  },
  render: (args) => <Toggle {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await expect(button).toHaveAttribute("aria-pressed", "false");
    await userEvent.click(button);
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await userEvent.keyboard(" ");
    await expect(button).toHaveAttribute("aria-pressed", "false");
  },
};

export const OutlineLargeBlueIconAndLabelInitiallyOn: Story = {
  args: {
    label: "Pin this report",
    variant: "outline",
    size: "large",
    color: "blue",
    icon: "★",
    defaultPressed: true,
  },
  render: (args) => <Toggle {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await userEvent.click(button);
    await expect(button).toHaveAttribute("aria-pressed", "false");
    await userEvent.keyboard(" ");
    await expect(button).toHaveAttribute("aria-pressed", "true");
  },
};

export const OutlineLargeBlueIconAndLabelDisabledPressed: Story = {
  args: {
    label: "Pin this report",
    variant: "outline",
    size: "large",
    color: "blue",
    icon: "★",
    disabled: true,
    defaultPressed: true,
  },
  render: (args) => <Toggle {...args} />,
  play: async ({ args, canvas }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await expect(button).toBeDisabled();
  },
};

export const OutlineLargeBlueIconOnlyInitiallyOff: Story = {
  args: {
    label: "Pin this report",
    variant: "outline",
    size: "large",
    color: "blue",
    icon: "★",
    iconOnly: true,
    defaultPressed: false,
  },
  render: (args) => <Toggle {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await expect(button).toHaveAttribute("aria-pressed", "false");
    await userEvent.click(button);
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await userEvent.keyboard(" ");
    await expect(button).toHaveAttribute("aria-pressed", "false");
  },
};

export const OutlineLargeBlueIconOnlyInitiallyOn: Story = {
  args: {
    label: "Pin this report",
    variant: "outline",
    size: "large",
    color: "blue",
    icon: "★",
    iconOnly: true,
    defaultPressed: true,
  },
  render: (args) => <Toggle {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await userEvent.click(button);
    await expect(button).toHaveAttribute("aria-pressed", "false");
    await userEvent.keyboard(" ");
    await expect(button).toHaveAttribute("aria-pressed", "true");
  },
};

export const OutlineLargeBlueIconOnlyDisabledPressed: Story = {
  args: {
    label: "Pin this report",
    variant: "outline",
    size: "large",
    color: "blue",
    icon: "★",
    iconOnly: true,
    disabled: true,
    defaultPressed: true,
  },
  render: (args) => <Toggle {...args} />,
  play: async ({ args, canvas }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await expect(button).toBeDisabled();
  },
};

export const OutlineLargePurpleIconAndLabelInitiallyOff: Story = {
  args: {
    label: "Pin this report",
    variant: "outline",
    size: "large",
    color: "purple",
    icon: "★",
    defaultPressed: false,
  },
  render: (args) => <Toggle {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await expect(button).toHaveAttribute("aria-pressed", "false");
    await userEvent.click(button);
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await userEvent.keyboard(" ");
    await expect(button).toHaveAttribute("aria-pressed", "false");
  },
};

export const OutlineLargePurpleIconAndLabelInitiallyOn: Story = {
  args: {
    label: "Pin this report",
    variant: "outline",
    size: "large",
    color: "purple",
    icon: "★",
    defaultPressed: true,
  },
  render: (args) => <Toggle {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await userEvent.click(button);
    await expect(button).toHaveAttribute("aria-pressed", "false");
    await userEvent.keyboard(" ");
    await expect(button).toHaveAttribute("aria-pressed", "true");
  },
};

export const OutlineLargePurpleIconAndLabelDisabledPressed: Story = {
  args: {
    label: "Pin this report",
    variant: "outline",
    size: "large",
    color: "purple",
    icon: "★",
    disabled: true,
    defaultPressed: true,
  },
  render: (args) => <Toggle {...args} />,
  play: async ({ args, canvas }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await expect(button).toBeDisabled();
  },
};

export const OutlineLargePurpleIconOnlyInitiallyOff: Story = {
  args: {
    label: "Pin this report",
    variant: "outline",
    size: "large",
    color: "purple",
    icon: "★",
    iconOnly: true,
    defaultPressed: false,
  },
  render: (args) => <Toggle {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await expect(button).toHaveAttribute("aria-pressed", "false");
    await userEvent.click(button);
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await userEvent.keyboard(" ");
    await expect(button).toHaveAttribute("aria-pressed", "false");
  },
};

export const OutlineLargePurpleIconOnlyInitiallyOn: Story = {
  args: {
    label: "Pin this report",
    variant: "outline",
    size: "large",
    color: "purple",
    icon: "★",
    iconOnly: true,
    defaultPressed: true,
  },
  render: (args) => <Toggle {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await userEvent.click(button);
    await expect(button).toHaveAttribute("aria-pressed", "false");
    await userEvent.keyboard(" ");
    await expect(button).toHaveAttribute("aria-pressed", "true");
  },
};

export const OutlineLargePurpleIconOnlyDisabledPressed: Story = {
  args: {
    label: "Pin this report",
    variant: "outline",
    size: "large",
    color: "purple",
    icon: "★",
    iconOnly: true,
    disabled: true,
    defaultPressed: true,
  },
  render: (args) => <Toggle {...args} />,
  play: async ({ args, canvas }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await expect(button).toBeDisabled();
  },
};

export const OutlineLargeNeutralIconAndLabelInitiallyOff: Story = {
  args: {
    label: "Pin this report",
    variant: "outline",
    size: "large",
    color: "neutral",
    icon: "★",
    defaultPressed: false,
  },
  render: (args) => <Toggle {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await expect(button).toHaveAttribute("aria-pressed", "false");
    await userEvent.click(button);
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await userEvent.keyboard(" ");
    await expect(button).toHaveAttribute("aria-pressed", "false");
  },
};

export const OutlineLargeNeutralIconAndLabelInitiallyOn: Story = {
  args: {
    label: "Pin this report",
    variant: "outline",
    size: "large",
    color: "neutral",
    icon: "★",
    defaultPressed: true,
  },
  render: (args) => <Toggle {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await userEvent.click(button);
    await expect(button).toHaveAttribute("aria-pressed", "false");
    await userEvent.keyboard(" ");
    await expect(button).toHaveAttribute("aria-pressed", "true");
  },
};

export const OutlineLargeNeutralIconAndLabelDisabledPressed: Story = {
  args: {
    label: "Pin this report",
    variant: "outline",
    size: "large",
    color: "neutral",
    icon: "★",
    disabled: true,
    defaultPressed: true,
  },
  render: (args) => <Toggle {...args} />,
  play: async ({ args, canvas }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await expect(button).toBeDisabled();
  },
};

export const OutlineLargeNeutralIconOnlyInitiallyOff: Story = {
  args: {
    label: "Pin this report",
    variant: "outline",
    size: "large",
    color: "neutral",
    icon: "★",
    iconOnly: true,
    defaultPressed: false,
  },
  render: (args) => <Toggle {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await expect(button).toHaveAttribute("aria-pressed", "false");
    await userEvent.click(button);
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await userEvent.keyboard(" ");
    await expect(button).toHaveAttribute("aria-pressed", "false");
  },
};

export const OutlineLargeNeutralIconOnlyInitiallyOn: Story = {
  args: {
    label: "Pin this report",
    variant: "outline",
    size: "large",
    color: "neutral",
    icon: "★",
    iconOnly: true,
    defaultPressed: true,
  },
  render: (args) => <Toggle {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await userEvent.click(button);
    await expect(button).toHaveAttribute("aria-pressed", "false");
    await userEvent.keyboard(" ");
    await expect(button).toHaveAttribute("aria-pressed", "true");
  },
};

export const OutlineLargeNeutralIconOnlyDisabledPressed: Story = {
  args: {
    label: "Pin this report",
    variant: "outline",
    size: "large",
    color: "neutral",
    icon: "★",
    iconOnly: true,
    disabled: true,
    defaultPressed: true,
  },
  render: (args) => <Toggle {...args} />,
  play: async ({ args, canvas }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await expect(button).toBeDisabled();
  },
};

export const GhostSmallBlueIconAndLabelInitiallyOff: Story = {
  args: {
    label: "Pin this report",
    variant: "ghost",
    size: "small",
    color: "blue",
    icon: "★",
    defaultPressed: false,
  },
  render: (args) => <Toggle {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await expect(button).toHaveAttribute("aria-pressed", "false");
    await userEvent.click(button);
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await userEvent.keyboard(" ");
    await expect(button).toHaveAttribute("aria-pressed", "false");
  },
};

export const GhostSmallBlueIconAndLabelInitiallyOn: Story = {
  args: {
    label: "Pin this report",
    variant: "ghost",
    size: "small",
    color: "blue",
    icon: "★",
    defaultPressed: true,
  },
  render: (args) => <Toggle {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await userEvent.click(button);
    await expect(button).toHaveAttribute("aria-pressed", "false");
    await userEvent.keyboard(" ");
    await expect(button).toHaveAttribute("aria-pressed", "true");
  },
};

export const GhostSmallBlueIconAndLabelDisabledPressed: Story = {
  args: {
    label: "Pin this report",
    variant: "ghost",
    size: "small",
    color: "blue",
    icon: "★",
    disabled: true,
    defaultPressed: true,
  },
  render: (args) => <Toggle {...args} />,
  play: async ({ args, canvas }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await expect(button).toBeDisabled();
  },
};

export const GhostSmallBlueIconOnlyInitiallyOff: Story = {
  args: {
    label: "Pin this report",
    variant: "ghost",
    size: "small",
    color: "blue",
    icon: "★",
    iconOnly: true,
    defaultPressed: false,
  },
  render: (args) => <Toggle {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await expect(button).toHaveAttribute("aria-pressed", "false");
    await userEvent.click(button);
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await userEvent.keyboard(" ");
    await expect(button).toHaveAttribute("aria-pressed", "false");
  },
};

export const GhostSmallBlueIconOnlyInitiallyOn: Story = {
  args: {
    label: "Pin this report",
    variant: "ghost",
    size: "small",
    color: "blue",
    icon: "★",
    iconOnly: true,
    defaultPressed: true,
  },
  render: (args) => <Toggle {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await userEvent.click(button);
    await expect(button).toHaveAttribute("aria-pressed", "false");
    await userEvent.keyboard(" ");
    await expect(button).toHaveAttribute("aria-pressed", "true");
  },
};

export const GhostSmallBlueIconOnlyDisabledPressed: Story = {
  args: {
    label: "Pin this report",
    variant: "ghost",
    size: "small",
    color: "blue",
    icon: "★",
    iconOnly: true,
    disabled: true,
    defaultPressed: true,
  },
  render: (args) => <Toggle {...args} />,
  play: async ({ args, canvas }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await expect(button).toBeDisabled();
  },
};

export const GhostSmallPurpleIconAndLabelInitiallyOff: Story = {
  args: {
    label: "Pin this report",
    variant: "ghost",
    size: "small",
    color: "purple",
    icon: "★",
    defaultPressed: false,
  },
  render: (args) => <Toggle {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await expect(button).toHaveAttribute("aria-pressed", "false");
    await userEvent.click(button);
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await userEvent.keyboard(" ");
    await expect(button).toHaveAttribute("aria-pressed", "false");
  },
};

export const GhostSmallPurpleIconAndLabelInitiallyOn: Story = {
  args: {
    label: "Pin this report",
    variant: "ghost",
    size: "small",
    color: "purple",
    icon: "★",
    defaultPressed: true,
  },
  render: (args) => <Toggle {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await userEvent.click(button);
    await expect(button).toHaveAttribute("aria-pressed", "false");
    await userEvent.keyboard(" ");
    await expect(button).toHaveAttribute("aria-pressed", "true");
  },
};

export const GhostSmallPurpleIconAndLabelDisabledPressed: Story = {
  args: {
    label: "Pin this report",
    variant: "ghost",
    size: "small",
    color: "purple",
    icon: "★",
    disabled: true,
    defaultPressed: true,
  },
  render: (args) => <Toggle {...args} />,
  play: async ({ args, canvas }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await expect(button).toBeDisabled();
  },
};

export const GhostSmallPurpleIconOnlyInitiallyOff: Story = {
  args: {
    label: "Pin this report",
    variant: "ghost",
    size: "small",
    color: "purple",
    icon: "★",
    iconOnly: true,
    defaultPressed: false,
  },
  render: (args) => <Toggle {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await expect(button).toHaveAttribute("aria-pressed", "false");
    await userEvent.click(button);
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await userEvent.keyboard(" ");
    await expect(button).toHaveAttribute("aria-pressed", "false");
  },
};

export const GhostSmallPurpleIconOnlyInitiallyOn: Story = {
  args: {
    label: "Pin this report",
    variant: "ghost",
    size: "small",
    color: "purple",
    icon: "★",
    iconOnly: true,
    defaultPressed: true,
  },
  render: (args) => <Toggle {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await userEvent.click(button);
    await expect(button).toHaveAttribute("aria-pressed", "false");
    await userEvent.keyboard(" ");
    await expect(button).toHaveAttribute("aria-pressed", "true");
  },
};

export const GhostSmallPurpleIconOnlyDisabledPressed: Story = {
  args: {
    label: "Pin this report",
    variant: "ghost",
    size: "small",
    color: "purple",
    icon: "★",
    iconOnly: true,
    disabled: true,
    defaultPressed: true,
  },
  render: (args) => <Toggle {...args} />,
  play: async ({ args, canvas }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await expect(button).toBeDisabled();
  },
};

export const GhostSmallNeutralIconAndLabelInitiallyOff: Story = {
  args: {
    label: "Pin this report",
    variant: "ghost",
    size: "small",
    color: "neutral",
    icon: "★",
    defaultPressed: false,
  },
  render: (args) => <Toggle {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await expect(button).toHaveAttribute("aria-pressed", "false");
    await userEvent.click(button);
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await userEvent.keyboard(" ");
    await expect(button).toHaveAttribute("aria-pressed", "false");
  },
};

export const GhostSmallNeutralIconAndLabelInitiallyOn: Story = {
  args: {
    label: "Pin this report",
    variant: "ghost",
    size: "small",
    color: "neutral",
    icon: "★",
    defaultPressed: true,
  },
  render: (args) => <Toggle {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await userEvent.click(button);
    await expect(button).toHaveAttribute("aria-pressed", "false");
    await userEvent.keyboard(" ");
    await expect(button).toHaveAttribute("aria-pressed", "true");
  },
};

export const GhostSmallNeutralIconAndLabelDisabledPressed: Story = {
  args: {
    label: "Pin this report",
    variant: "ghost",
    size: "small",
    color: "neutral",
    icon: "★",
    disabled: true,
    defaultPressed: true,
  },
  render: (args) => <Toggle {...args} />,
  play: async ({ args, canvas }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await expect(button).toBeDisabled();
  },
};

export const GhostSmallNeutralIconOnlyInitiallyOff: Story = {
  args: {
    label: "Pin this report",
    variant: "ghost",
    size: "small",
    color: "neutral",
    icon: "★",
    iconOnly: true,
    defaultPressed: false,
  },
  render: (args) => <Toggle {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await expect(button).toHaveAttribute("aria-pressed", "false");
    await userEvent.click(button);
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await userEvent.keyboard(" ");
    await expect(button).toHaveAttribute("aria-pressed", "false");
  },
};

export const GhostSmallNeutralIconOnlyInitiallyOn: Story = {
  args: {
    label: "Pin this report",
    variant: "ghost",
    size: "small",
    color: "neutral",
    icon: "★",
    iconOnly: true,
    defaultPressed: true,
  },
  render: (args) => <Toggle {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await userEvent.click(button);
    await expect(button).toHaveAttribute("aria-pressed", "false");
    await userEvent.keyboard(" ");
    await expect(button).toHaveAttribute("aria-pressed", "true");
  },
};

export const GhostSmallNeutralIconOnlyDisabledPressed: Story = {
  args: {
    label: "Pin this report",
    variant: "ghost",
    size: "small",
    color: "neutral",
    icon: "★",
    iconOnly: true,
    disabled: true,
    defaultPressed: true,
  },
  render: (args) => <Toggle {...args} />,
  play: async ({ args, canvas }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await expect(button).toBeDisabled();
  },
};

export const GhostMediumBlueIconAndLabelInitiallyOff: Story = {
  args: {
    label: "Pin this report",
    variant: "ghost",
    size: "medium",
    color: "blue",
    icon: "★",
    defaultPressed: false,
  },
  render: (args) => <Toggle {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await expect(button).toHaveAttribute("aria-pressed", "false");
    await userEvent.click(button);
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await userEvent.keyboard(" ");
    await expect(button).toHaveAttribute("aria-pressed", "false");
  },
};

export const GhostMediumBlueIconAndLabelInitiallyOn: Story = {
  args: {
    label: "Pin this report",
    variant: "ghost",
    size: "medium",
    color: "blue",
    icon: "★",
    defaultPressed: true,
  },
  render: (args) => <Toggle {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await userEvent.click(button);
    await expect(button).toHaveAttribute("aria-pressed", "false");
    await userEvent.keyboard(" ");
    await expect(button).toHaveAttribute("aria-pressed", "true");
  },
};

export const GhostMediumBlueIconAndLabelDisabledPressed: Story = {
  args: {
    label: "Pin this report",
    variant: "ghost",
    size: "medium",
    color: "blue",
    icon: "★",
    disabled: true,
    defaultPressed: true,
  },
  render: (args) => <Toggle {...args} />,
  play: async ({ args, canvas }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await expect(button).toBeDisabled();
  },
};

export const GhostMediumBlueIconOnlyInitiallyOff: Story = {
  args: {
    label: "Pin this report",
    variant: "ghost",
    size: "medium",
    color: "blue",
    icon: "★",
    iconOnly: true,
    defaultPressed: false,
  },
  render: (args) => <Toggle {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await expect(button).toHaveAttribute("aria-pressed", "false");
    await userEvent.click(button);
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await userEvent.keyboard(" ");
    await expect(button).toHaveAttribute("aria-pressed", "false");
  },
};

export const GhostMediumBlueIconOnlyInitiallyOn: Story = {
  args: {
    label: "Pin this report",
    variant: "ghost",
    size: "medium",
    color: "blue",
    icon: "★",
    iconOnly: true,
    defaultPressed: true,
  },
  render: (args) => <Toggle {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await userEvent.click(button);
    await expect(button).toHaveAttribute("aria-pressed", "false");
    await userEvent.keyboard(" ");
    await expect(button).toHaveAttribute("aria-pressed", "true");
  },
};

export const GhostMediumBlueIconOnlyDisabledPressed: Story = {
  args: {
    label: "Pin this report",
    variant: "ghost",
    size: "medium",
    color: "blue",
    icon: "★",
    iconOnly: true,
    disabled: true,
    defaultPressed: true,
  },
  render: (args) => <Toggle {...args} />,
  play: async ({ args, canvas }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await expect(button).toBeDisabled();
  },
};

export const GhostMediumPurpleIconAndLabelInitiallyOff: Story = {
  args: {
    label: "Pin this report",
    variant: "ghost",
    size: "medium",
    color: "purple",
    icon: "★",
    defaultPressed: false,
  },
  render: (args) => <Toggle {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await expect(button).toHaveAttribute("aria-pressed", "false");
    await userEvent.click(button);
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await userEvent.keyboard(" ");
    await expect(button).toHaveAttribute("aria-pressed", "false");
  },
};

export const GhostMediumPurpleIconAndLabelInitiallyOn: Story = {
  args: {
    label: "Pin this report",
    variant: "ghost",
    size: "medium",
    color: "purple",
    icon: "★",
    defaultPressed: true,
  },
  render: (args) => <Toggle {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await userEvent.click(button);
    await expect(button).toHaveAttribute("aria-pressed", "false");
    await userEvent.keyboard(" ");
    await expect(button).toHaveAttribute("aria-pressed", "true");
  },
};

export const GhostMediumPurpleIconAndLabelDisabledPressed: Story = {
  args: {
    label: "Pin this report",
    variant: "ghost",
    size: "medium",
    color: "purple",
    icon: "★",
    disabled: true,
    defaultPressed: true,
  },
  render: (args) => <Toggle {...args} />,
  play: async ({ args, canvas }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await expect(button).toBeDisabled();
  },
};

export const GhostMediumPurpleIconOnlyInitiallyOff: Story = {
  args: {
    label: "Pin this report",
    variant: "ghost",
    size: "medium",
    color: "purple",
    icon: "★",
    iconOnly: true,
    defaultPressed: false,
  },
  render: (args) => <Toggle {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await expect(button).toHaveAttribute("aria-pressed", "false");
    await userEvent.click(button);
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await userEvent.keyboard(" ");
    await expect(button).toHaveAttribute("aria-pressed", "false");
  },
};

export const GhostMediumPurpleIconOnlyInitiallyOn: Story = {
  args: {
    label: "Pin this report",
    variant: "ghost",
    size: "medium",
    color: "purple",
    icon: "★",
    iconOnly: true,
    defaultPressed: true,
  },
  render: (args) => <Toggle {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await userEvent.click(button);
    await expect(button).toHaveAttribute("aria-pressed", "false");
    await userEvent.keyboard(" ");
    await expect(button).toHaveAttribute("aria-pressed", "true");
  },
};

export const GhostMediumPurpleIconOnlyDisabledPressed: Story = {
  args: {
    label: "Pin this report",
    variant: "ghost",
    size: "medium",
    color: "purple",
    icon: "★",
    iconOnly: true,
    disabled: true,
    defaultPressed: true,
  },
  render: (args) => <Toggle {...args} />,
  play: async ({ args, canvas }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await expect(button).toBeDisabled();
  },
};

export const GhostMediumNeutralIconAndLabelInitiallyOff: Story = {
  args: {
    label: "Pin this report",
    variant: "ghost",
    size: "medium",
    color: "neutral",
    icon: "★",
    defaultPressed: false,
  },
  render: (args) => <Toggle {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await expect(button).toHaveAttribute("aria-pressed", "false");
    await userEvent.click(button);
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await userEvent.keyboard(" ");
    await expect(button).toHaveAttribute("aria-pressed", "false");
  },
};

export const GhostMediumNeutralIconAndLabelInitiallyOn: Story = {
  args: {
    label: "Pin this report",
    variant: "ghost",
    size: "medium",
    color: "neutral",
    icon: "★",
    defaultPressed: true,
  },
  render: (args) => <Toggle {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await userEvent.click(button);
    await expect(button).toHaveAttribute("aria-pressed", "false");
    await userEvent.keyboard(" ");
    await expect(button).toHaveAttribute("aria-pressed", "true");
  },
};

export const GhostMediumNeutralIconAndLabelDisabledPressed: Story = {
  args: {
    label: "Pin this report",
    variant: "ghost",
    size: "medium",
    color: "neutral",
    icon: "★",
    disabled: true,
    defaultPressed: true,
  },
  render: (args) => <Toggle {...args} />,
  play: async ({ args, canvas }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await expect(button).toBeDisabled();
  },
};

export const GhostMediumNeutralIconOnlyInitiallyOff: Story = {
  args: {
    label: "Pin this report",
    variant: "ghost",
    size: "medium",
    color: "neutral",
    icon: "★",
    iconOnly: true,
    defaultPressed: false,
  },
  render: (args) => <Toggle {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await expect(button).toHaveAttribute("aria-pressed", "false");
    await userEvent.click(button);
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await userEvent.keyboard(" ");
    await expect(button).toHaveAttribute("aria-pressed", "false");
  },
};

export const GhostMediumNeutralIconOnlyInitiallyOn: Story = {
  args: {
    label: "Pin this report",
    variant: "ghost",
    size: "medium",
    color: "neutral",
    icon: "★",
    iconOnly: true,
    defaultPressed: true,
  },
  render: (args) => <Toggle {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await userEvent.click(button);
    await expect(button).toHaveAttribute("aria-pressed", "false");
    await userEvent.keyboard(" ");
    await expect(button).toHaveAttribute("aria-pressed", "true");
  },
};

export const GhostMediumNeutralIconOnlyDisabledPressed: Story = {
  args: {
    label: "Pin this report",
    variant: "ghost",
    size: "medium",
    color: "neutral",
    icon: "★",
    iconOnly: true,
    disabled: true,
    defaultPressed: true,
  },
  render: (args) => <Toggle {...args} />,
  play: async ({ args, canvas }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await expect(button).toBeDisabled();
  },
};

export const GhostLargeBlueIconAndLabelInitiallyOff: Story = {
  args: {
    label: "Pin this report",
    variant: "ghost",
    size: "large",
    color: "blue",
    icon: "★",
    defaultPressed: false,
  },
  render: (args) => <Toggle {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await expect(button).toHaveAttribute("aria-pressed", "false");
    await userEvent.click(button);
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await userEvent.keyboard(" ");
    await expect(button).toHaveAttribute("aria-pressed", "false");
  },
};

export const GhostLargeBlueIconAndLabelInitiallyOn: Story = {
  args: {
    label: "Pin this report",
    variant: "ghost",
    size: "large",
    color: "blue",
    icon: "★",
    defaultPressed: true,
  },
  render: (args) => <Toggle {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await userEvent.click(button);
    await expect(button).toHaveAttribute("aria-pressed", "false");
    await userEvent.keyboard(" ");
    await expect(button).toHaveAttribute("aria-pressed", "true");
  },
};

export const GhostLargeBlueIconAndLabelDisabledPressed: Story = {
  args: {
    label: "Pin this report",
    variant: "ghost",
    size: "large",
    color: "blue",
    icon: "★",
    disabled: true,
    defaultPressed: true,
  },
  render: (args) => <Toggle {...args} />,
  play: async ({ args, canvas }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await expect(button).toBeDisabled();
  },
};

export const GhostLargeBlueIconOnlyInitiallyOff: Story = {
  args: {
    label: "Pin this report",
    variant: "ghost",
    size: "large",
    color: "blue",
    icon: "★",
    iconOnly: true,
    defaultPressed: false,
  },
  render: (args) => <Toggle {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await expect(button).toHaveAttribute("aria-pressed", "false");
    await userEvent.click(button);
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await userEvent.keyboard(" ");
    await expect(button).toHaveAttribute("aria-pressed", "false");
  },
};

export const GhostLargeBlueIconOnlyInitiallyOn: Story = {
  args: {
    label: "Pin this report",
    variant: "ghost",
    size: "large",
    color: "blue",
    icon: "★",
    iconOnly: true,
    defaultPressed: true,
  },
  render: (args) => <Toggle {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await userEvent.click(button);
    await expect(button).toHaveAttribute("aria-pressed", "false");
    await userEvent.keyboard(" ");
    await expect(button).toHaveAttribute("aria-pressed", "true");
  },
};

export const GhostLargeBlueIconOnlyDisabledPressed: Story = {
  args: {
    label: "Pin this report",
    variant: "ghost",
    size: "large",
    color: "blue",
    icon: "★",
    iconOnly: true,
    disabled: true,
    defaultPressed: true,
  },
  render: (args) => <Toggle {...args} />,
  play: async ({ args, canvas }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await expect(button).toBeDisabled();
  },
};

export const GhostLargePurpleIconAndLabelInitiallyOff: Story = {
  args: {
    label: "Pin this report",
    variant: "ghost",
    size: "large",
    color: "purple",
    icon: "★",
    defaultPressed: false,
  },
  render: (args) => <Toggle {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await expect(button).toHaveAttribute("aria-pressed", "false");
    await userEvent.click(button);
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await userEvent.keyboard(" ");
    await expect(button).toHaveAttribute("aria-pressed", "false");
  },
};

export const GhostLargePurpleIconAndLabelInitiallyOn: Story = {
  args: {
    label: "Pin this report",
    variant: "ghost",
    size: "large",
    color: "purple",
    icon: "★",
    defaultPressed: true,
  },
  render: (args) => <Toggle {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await userEvent.click(button);
    await expect(button).toHaveAttribute("aria-pressed", "false");
    await userEvent.keyboard(" ");
    await expect(button).toHaveAttribute("aria-pressed", "true");
  },
};

export const GhostLargePurpleIconAndLabelDisabledPressed: Story = {
  args: {
    label: "Pin this report",
    variant: "ghost",
    size: "large",
    color: "purple",
    icon: "★",
    disabled: true,
    defaultPressed: true,
  },
  render: (args) => <Toggle {...args} />,
  play: async ({ args, canvas }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await expect(button).toBeDisabled();
  },
};

export const GhostLargePurpleIconOnlyInitiallyOff: Story = {
  args: {
    label: "Pin this report",
    variant: "ghost",
    size: "large",
    color: "purple",
    icon: "★",
    iconOnly: true,
    defaultPressed: false,
  },
  render: (args) => <Toggle {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await expect(button).toHaveAttribute("aria-pressed", "false");
    await userEvent.click(button);
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await userEvent.keyboard(" ");
    await expect(button).toHaveAttribute("aria-pressed", "false");
  },
};

export const GhostLargePurpleIconOnlyInitiallyOn: Story = {
  args: {
    label: "Pin this report",
    variant: "ghost",
    size: "large",
    color: "purple",
    icon: "★",
    iconOnly: true,
    defaultPressed: true,
  },
  render: (args) => <Toggle {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await userEvent.click(button);
    await expect(button).toHaveAttribute("aria-pressed", "false");
    await userEvent.keyboard(" ");
    await expect(button).toHaveAttribute("aria-pressed", "true");
  },
};

export const GhostLargePurpleIconOnlyDisabledPressed: Story = {
  args: {
    label: "Pin this report",
    variant: "ghost",
    size: "large",
    color: "purple",
    icon: "★",
    iconOnly: true,
    disabled: true,
    defaultPressed: true,
  },
  render: (args) => <Toggle {...args} />,
  play: async ({ args, canvas }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await expect(button).toBeDisabled();
  },
};

export const GhostLargeNeutralIconAndLabelInitiallyOff: Story = {
  args: {
    label: "Pin this report",
    variant: "ghost",
    size: "large",
    color: "neutral",
    icon: "★",
    defaultPressed: false,
  },
  render: (args) => <Toggle {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await expect(button).toHaveAttribute("aria-pressed", "false");
    await userEvent.click(button);
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await userEvent.keyboard(" ");
    await expect(button).toHaveAttribute("aria-pressed", "false");
  },
};

export const GhostLargeNeutralIconAndLabelInitiallyOn: Story = {
  args: {
    label: "Pin this report",
    variant: "ghost",
    size: "large",
    color: "neutral",
    icon: "★",
    defaultPressed: true,
  },
  render: (args) => <Toggle {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await userEvent.click(button);
    await expect(button).toHaveAttribute("aria-pressed", "false");
    await userEvent.keyboard(" ");
    await expect(button).toHaveAttribute("aria-pressed", "true");
  },
};

export const GhostLargeNeutralIconAndLabelDisabledPressed: Story = {
  args: {
    label: "Pin this report",
    variant: "ghost",
    size: "large",
    color: "neutral",
    icon: "★",
    disabled: true,
    defaultPressed: true,
  },
  render: (args) => <Toggle {...args} />,
  play: async ({ args, canvas }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await expect(button).toBeDisabled();
  },
};

export const GhostLargeNeutralIconOnlyInitiallyOff: Story = {
  args: {
    label: "Pin this report",
    variant: "ghost",
    size: "large",
    color: "neutral",
    icon: "★",
    iconOnly: true,
    defaultPressed: false,
  },
  render: (args) => <Toggle {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await expect(button).toHaveAttribute("aria-pressed", "false");
    await userEvent.click(button);
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await userEvent.keyboard(" ");
    await expect(button).toHaveAttribute("aria-pressed", "false");
  },
};

export const GhostLargeNeutralIconOnlyInitiallyOn: Story = {
  args: {
    label: "Pin this report",
    variant: "ghost",
    size: "large",
    color: "neutral",
    icon: "★",
    iconOnly: true,
    defaultPressed: true,
  },
  render: (args) => <Toggle {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await userEvent.click(button);
    await expect(button).toHaveAttribute("aria-pressed", "false");
    await userEvent.keyboard(" ");
    await expect(button).toHaveAttribute("aria-pressed", "true");
  },
};

export const GhostLargeNeutralIconOnlyDisabledPressed: Story = {
  args: {
    label: "Pin this report",
    variant: "ghost",
    size: "large",
    color: "neutral",
    icon: "★",
    iconOnly: true,
    disabled: true,
    defaultPressed: true,
  },
  render: (args) => <Toggle {...args} />,
  play: async ({ args, canvas }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await expect(button).toBeDisabled();
  },
};
