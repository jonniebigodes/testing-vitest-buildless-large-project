import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";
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
