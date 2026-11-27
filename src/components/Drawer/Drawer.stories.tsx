import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";
import Drawer from "./Drawer";
import { scenarios } from "./scenarios";

const meta = {
  title: "Components/Drawer",
  component: Drawer,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
  args: { onOpenChange: fn() },
} satisfies Meta<typeof Drawer>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { args: scenarios.Default };
export const Open: Story = { args: scenarios.Open };
export const LeftClosed: Story = { args: scenarios.LeftClosed };
export const LeftOpen: Story = { args: scenarios.LeftOpen };
export const RightClosed: Story = { args: scenarios.RightClosed };
export const RightOpen: Story = { args: scenarios.RightOpen };
export const BottomClosed: Story = { args: scenarios.BottomClosed };
export const BottomOpen: Story = { args: scenarios.BottomOpen };
export const SmallLeft: Story = { args: scenarios.SmallLeft };
export const SmallRight: Story = { args: scenarios.SmallRight };
export const SmallBottom: Story = { args: scenarios.SmallBottom };
export const MediumLeft: Story = { args: scenarios.MediumLeft };
export const MediumRight: Story = { args: scenarios.MediumRight };
export const MediumBottom: Story = { args: scenarios.MediumBottom };
export const LargeLeft: Story = { args: scenarios.LargeLeft };
export const LargeRight: Story = { args: scenarios.LargeRight };
export const LargeBottom: Story = { args: scenarios.LargeBottom };
export const WithDescription: Story = { args: scenarios.WithDescription };
export const LongDescription: Story = { args: scenarios.LongDescription };
export const DescriptionLeft: Story = { args: scenarios.DescriptionLeft };
export const DescriptionBottom: Story = { args: scenarios.DescriptionBottom };
export const CustomCloseLabel: Story = { args: scenarios.CustomCloseLabel };
export const CustomCloseLeft: Story = { args: scenarios.CustomCloseLeft };
export const CustomCloseBottom: Story = { args: scenarios.CustomCloseBottom };
export const DisabledTrigger: Story = { args: scenarios.DisabledTrigger };
export const DisabledLeftTrigger: Story = {
  args: scenarios.DisabledLeftTrigger,
};
export const DisabledBottomTrigger: Story = {
  args: scenarios.DisabledBottomTrigger,
};
export const OpenDisabledTrigger: Story = {
  args: scenarios.OpenDisabledTrigger,
};
export const ControlledClosed: Story = { args: scenarios.ControlledClosed };
export const ControlledOpen: Story = { args: scenarios.ControlledOpen };
export const ControlledOverridesDefault: Story = {
  args: scenarios.ControlledOverridesDefault,
};
export const ControlledOpenLeft: Story = { args: scenarios.ControlledOpenLeft };
export const ControlledOpenBottom: Story = {
  args: scenarios.ControlledOpenBottom,
};
export const ProtectedBackdropLeft: Story = {
  args: scenarios.ProtectedBackdropLeft,
};
export const ProtectedBackdropRight: Story = {
  args: scenarios.ProtectedBackdropRight,
};
export const ProtectedBackdropBottom: Story = {
  args: scenarios.ProtectedBackdropBottom,
};
export const BackdropDismiss: Story = { args: scenarios.BackdropDismiss };
export const BackdropDismissLeft: Story = {
  args: scenarios.BackdropDismissLeft,
};
export const BackdropDismissBottom: Story = {
  args: scenarios.BackdropDismissBottom,
};
export const EscapeDismiss: Story = { args: scenarios.EscapeDismiss };
export const EscapeDismissLeft: Story = { args: scenarios.EscapeDismissLeft };
export const EscapeDismissBottom: Story = {
  args: scenarios.EscapeDismissBottom,
};
export const LongHeading: Story = { args: scenarios.LongHeading };
export const LongTrigger: Story = { args: scenarios.LongTrigger };
export const EmptyBody: Story = { args: scenarios.EmptyBody };
export const EmptyDescription: Story = { args: scenarios.EmptyDescription };
export const LocalizedLabels: Story = { args: scenarios.LocalizedLabels };
export const DenseInstructions: Story = { args: scenarios.DenseInstructions };
export const NarrowInstructions: Story = { args: scenarios.NarrowInstructions };
export const WideInstructions: Story = { args: scenarios.WideInstructions };
