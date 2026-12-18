import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fireEvent, fn } from "storybook/test";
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

// Prop permutations
export const LeftSmallStandardCloseClosedNoDescription: Story = {
  args: {
    triggerLabel: "Open filters",
    label: "Report filters",
    children: "Choose which reports appear in this workspace.",
    placement: "left",
    size: "small",
  },
  render: (args) => <Drawer {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: args.triggerLabel });
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
    const dialog = canvas.getByRole("dialog", { name: args.label });
    await expect(dialog).toBeVisible();
    const bounds = dialog.getBoundingClientRect();
    await fireEvent.click(dialog, { clientX: bounds.right + 1, clientY: bounds.top });
    await expect(dialog).not.toBeVisible();
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
    await userEvent.click(canvas.getByRole("button", { name: args.closeLabel ?? "Close drawer" }));
    await expect(dialog).not.toBeVisible();
  },
};

export const LeftSmallStandardCloseClosedWithDescription: Story = {
  args: {
    triggerLabel: "Open filters",
    label: "Report filters",
    children: "Choose which reports appear in this workspace.",
    placement: "left",
    size: "small",
    description: "Filter reports by team, date, and status.",
  },
  render: (args) => <Drawer {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: args.triggerLabel });
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
    const dialog = canvas.getByRole("dialog", { name: args.label });
    await expect(dialog).toBeVisible();
    await expect(dialog).toHaveAccessibleDescription(args.description);
    const bounds = dialog.getBoundingClientRect();
    await fireEvent.click(dialog, { clientX: bounds.right + 1, clientY: bounds.top });
    await expect(dialog).not.toBeVisible();
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
    await userEvent.click(canvas.getByRole("button", { name: args.closeLabel ?? "Close drawer" }));
    await expect(dialog).not.toBeVisible();
  },
};

export const LeftSmallStandardCloseInitiallyOpenNoDescription: Story = {
  args: {
    triggerLabel: "Open filters",
    label: "Report filters",
    children: "Choose which reports appear in this workspace.",
    placement: "left",
    size: "small",
    defaultOpen: true,
  },
  render: (args) => <Drawer {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dialog = canvas.getByRole("dialog", { name: args.label });
    await expect(dialog).toBeVisible();
    const bounds = dialog.getBoundingClientRect();
    await fireEvent.click(dialog, { clientX: bounds.right + 1, clientY: bounds.top });
    await expect(dialog).not.toBeVisible();
    const trigger = canvas.getByRole("button", { name: args.triggerLabel });
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
    await userEvent.click(canvas.getByRole("button", { name: args.closeLabel ?? "Close drawer" }));
    await expect(dialog).not.toBeVisible();
    await userEvent.click(trigger);
  },
};

export const LeftSmallStandardCloseInitiallyOpenWithDescription: Story = {
  args: {
    triggerLabel: "Open filters",
    label: "Report filters",
    children: "Choose which reports appear in this workspace.",
    placement: "left",
    size: "small",
    defaultOpen: true,
    description: "Filter reports by team, date, and status.",
  },
  render: (args) => <Drawer {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dialog = canvas.getByRole("dialog", { name: args.label });
    await expect(dialog).toBeVisible();
    await expect(dialog).toHaveAccessibleDescription(args.description);
    const bounds = dialog.getBoundingClientRect();
    await fireEvent.click(dialog, { clientX: bounds.right + 1, clientY: bounds.top });
    await expect(dialog).not.toBeVisible();
    const trigger = canvas.getByRole("button", { name: args.triggerLabel });
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
    await userEvent.click(canvas.getByRole("button", { name: args.closeLabel ?? "Close drawer" }));
    await expect(dialog).not.toBeVisible();
    await userEvent.click(trigger);
  },
};

export const LeftSmallStandardCloseProtectedNoDescription: Story = {
  args: {
    triggerLabel: "Open filters",
    label: "Report filters",
    children: "Choose which reports appear in this workspace.",
    placement: "left",
    size: "small",
    closeOnBackdrop: false,
  },
  render: (args) => <Drawer {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: args.triggerLabel });
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
    const dialog = canvas.getByRole("dialog", { name: args.label });
    await expect(dialog).toBeVisible();
    const bounds = dialog.getBoundingClientRect();
    await fireEvent.click(dialog, { clientX: bounds.right + 1, clientY: bounds.top });
    await expect(dialog).toBeVisible();
    await userEvent.click(canvas.getByRole("button", { name: args.closeLabel ?? "Close drawer" }));
    await expect(dialog).not.toBeVisible();
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
  },
};

export const LeftSmallStandardCloseProtectedWithDescription: Story = {
  args: {
    triggerLabel: "Open filters",
    label: "Report filters",
    children: "Choose which reports appear in this workspace.",
    placement: "left",
    size: "small",
    closeOnBackdrop: false,
    description: "Filter reports by team, date, and status.",
  },
  render: (args) => <Drawer {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: args.triggerLabel });
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
    const dialog = canvas.getByRole("dialog", { name: args.label });
    await expect(dialog).toBeVisible();
    await expect(dialog).toHaveAccessibleDescription(args.description);
    const bounds = dialog.getBoundingClientRect();
    await fireEvent.click(dialog, { clientX: bounds.right + 1, clientY: bounds.top });
    await expect(dialog).toBeVisible();
    await userEvent.click(canvas.getByRole("button", { name: args.closeLabel ?? "Close drawer" }));
    await expect(dialog).not.toBeVisible();
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
  },
};

export const LeftSmallStandardCloseInitiallyOpenProtectedNoDescription: Story = {
  args: {
    triggerLabel: "Open filters",
    label: "Report filters",
    children: "Choose which reports appear in this workspace.",
    placement: "left",
    size: "small",
    defaultOpen: true,
    closeOnBackdrop: false,
  },
  render: (args) => <Drawer {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dialog = canvas.getByRole("dialog", { name: args.label });
    await expect(dialog).toBeVisible();
    const bounds = dialog.getBoundingClientRect();
    await fireEvent.click(dialog, { clientX: bounds.right + 1, clientY: bounds.top });
    await expect(dialog).toBeVisible();
    await userEvent.click(canvas.getByRole("button", { name: args.closeLabel ?? "Close drawer" }));
    await expect(dialog).not.toBeVisible();
    const trigger = canvas.getByRole("button", { name: args.triggerLabel });
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
  },
};

export const LeftSmallStandardCloseInitiallyOpenProtectedWithDescription: Story = {
  args: {
    triggerLabel: "Open filters",
    label: "Report filters",
    children: "Choose which reports appear in this workspace.",
    placement: "left",
    size: "small",
    defaultOpen: true,
    closeOnBackdrop: false,
    description: "Filter reports by team, date, and status.",
  },
  render: (args) => <Drawer {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dialog = canvas.getByRole("dialog", { name: args.label });
    await expect(dialog).toBeVisible();
    await expect(dialog).toHaveAccessibleDescription(args.description);
    const bounds = dialog.getBoundingClientRect();
    await fireEvent.click(dialog, { clientX: bounds.right + 1, clientY: bounds.top });
    await expect(dialog).toBeVisible();
    await userEvent.click(canvas.getByRole("button", { name: args.closeLabel ?? "Close drawer" }));
    await expect(dialog).not.toBeVisible();
    const trigger = canvas.getByRole("button", { name: args.triggerLabel });
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
  },
};

export const LeftSmallCustomCloseClosedNoDescription: Story = {
  args: {
    triggerLabel: "Open filters",
    label: "Report filters",
    children: "Choose which reports appear in this workspace.",
    placement: "left",
    size: "small",
    closeLabel: "Back to reports",
  },
  render: (args) => <Drawer {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: args.triggerLabel });
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
    const dialog = canvas.getByRole("dialog", { name: args.label });
    await expect(dialog).toBeVisible();
    const bounds = dialog.getBoundingClientRect();
    await fireEvent.click(dialog, { clientX: bounds.right + 1, clientY: bounds.top });
    await expect(dialog).not.toBeVisible();
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
    await userEvent.click(canvas.getByRole("button", { name: args.closeLabel ?? "Close drawer" }));
    await expect(dialog).not.toBeVisible();
  },
};

export const LeftSmallCustomCloseClosedWithDescription: Story = {
  args: {
    triggerLabel: "Open filters",
    label: "Report filters",
    children: "Choose which reports appear in this workspace.",
    placement: "left",
    size: "small",
    closeLabel: "Back to reports",
    description: "Filter reports by team, date, and status.",
  },
  render: (args) => <Drawer {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: args.triggerLabel });
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
    const dialog = canvas.getByRole("dialog", { name: args.label });
    await expect(dialog).toBeVisible();
    await expect(dialog).toHaveAccessibleDescription(args.description);
    const bounds = dialog.getBoundingClientRect();
    await fireEvent.click(dialog, { clientX: bounds.right + 1, clientY: bounds.top });
    await expect(dialog).not.toBeVisible();
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
    await userEvent.click(canvas.getByRole("button", { name: args.closeLabel ?? "Close drawer" }));
    await expect(dialog).not.toBeVisible();
  },
};

export const LeftSmallCustomCloseInitiallyOpenNoDescription: Story = {
  args: {
    triggerLabel: "Open filters",
    label: "Report filters",
    children: "Choose which reports appear in this workspace.",
    placement: "left",
    size: "small",
    closeLabel: "Back to reports",
    defaultOpen: true,
  },
  render: (args) => <Drawer {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dialog = canvas.getByRole("dialog", { name: args.label });
    await expect(dialog).toBeVisible();
    const bounds = dialog.getBoundingClientRect();
    await fireEvent.click(dialog, { clientX: bounds.right + 1, clientY: bounds.top });
    await expect(dialog).not.toBeVisible();
    const trigger = canvas.getByRole("button", { name: args.triggerLabel });
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
    await userEvent.click(canvas.getByRole("button", { name: args.closeLabel ?? "Close drawer" }));
    await expect(dialog).not.toBeVisible();
    await userEvent.click(trigger);
  },
};

export const LeftSmallCustomCloseInitiallyOpenWithDescription: Story = {
  args: {
    triggerLabel: "Open filters",
    label: "Report filters",
    children: "Choose which reports appear in this workspace.",
    placement: "left",
    size: "small",
    closeLabel: "Back to reports",
    defaultOpen: true,
    description: "Filter reports by team, date, and status.",
  },
  render: (args) => <Drawer {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dialog = canvas.getByRole("dialog", { name: args.label });
    await expect(dialog).toBeVisible();
    await expect(dialog).toHaveAccessibleDescription(args.description);
    const bounds = dialog.getBoundingClientRect();
    await fireEvent.click(dialog, { clientX: bounds.right + 1, clientY: bounds.top });
    await expect(dialog).not.toBeVisible();
    const trigger = canvas.getByRole("button", { name: args.triggerLabel });
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
    await userEvent.click(canvas.getByRole("button", { name: args.closeLabel ?? "Close drawer" }));
    await expect(dialog).not.toBeVisible();
    await userEvent.click(trigger);
  },
};

export const LeftSmallCustomCloseProtectedNoDescription: Story = {
  args: {
    triggerLabel: "Open filters",
    label: "Report filters",
    children: "Choose which reports appear in this workspace.",
    placement: "left",
    size: "small",
    closeLabel: "Back to reports",
    closeOnBackdrop: false,
  },
  render: (args) => <Drawer {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: args.triggerLabel });
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
    const dialog = canvas.getByRole("dialog", { name: args.label });
    await expect(dialog).toBeVisible();
    const bounds = dialog.getBoundingClientRect();
    await fireEvent.click(dialog, { clientX: bounds.right + 1, clientY: bounds.top });
    await expect(dialog).toBeVisible();
    await userEvent.click(canvas.getByRole("button", { name: args.closeLabel ?? "Close drawer" }));
    await expect(dialog).not.toBeVisible();
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
  },
};

export const LeftSmallCustomCloseProtectedWithDescription: Story = {
  args: {
    triggerLabel: "Open filters",
    label: "Report filters",
    children: "Choose which reports appear in this workspace.",
    placement: "left",
    size: "small",
    closeLabel: "Back to reports",
    closeOnBackdrop: false,
    description: "Filter reports by team, date, and status.",
  },
  render: (args) => <Drawer {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: args.triggerLabel });
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
    const dialog = canvas.getByRole("dialog", { name: args.label });
    await expect(dialog).toBeVisible();
    await expect(dialog).toHaveAccessibleDescription(args.description);
    const bounds = dialog.getBoundingClientRect();
    await fireEvent.click(dialog, { clientX: bounds.right + 1, clientY: bounds.top });
    await expect(dialog).toBeVisible();
    await userEvent.click(canvas.getByRole("button", { name: args.closeLabel ?? "Close drawer" }));
    await expect(dialog).not.toBeVisible();
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
  },
};

export const LeftSmallCustomCloseInitiallyOpenProtectedNoDescription: Story = {
  args: {
    triggerLabel: "Open filters",
    label: "Report filters",
    children: "Choose which reports appear in this workspace.",
    placement: "left",
    size: "small",
    closeLabel: "Back to reports",
    defaultOpen: true,
    closeOnBackdrop: false,
  },
  render: (args) => <Drawer {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dialog = canvas.getByRole("dialog", { name: args.label });
    await expect(dialog).toBeVisible();
    const bounds = dialog.getBoundingClientRect();
    await fireEvent.click(dialog, { clientX: bounds.right + 1, clientY: bounds.top });
    await expect(dialog).toBeVisible();
    await userEvent.click(canvas.getByRole("button", { name: args.closeLabel ?? "Close drawer" }));
    await expect(dialog).not.toBeVisible();
    const trigger = canvas.getByRole("button", { name: args.triggerLabel });
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
  },
};

export const LeftSmallCustomCloseInitiallyOpenProtectedWithDescription: Story = {
  args: {
    triggerLabel: "Open filters",
    label: "Report filters",
    children: "Choose which reports appear in this workspace.",
    placement: "left",
    size: "small",
    closeLabel: "Back to reports",
    defaultOpen: true,
    closeOnBackdrop: false,
    description: "Filter reports by team, date, and status.",
  },
  render: (args) => <Drawer {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dialog = canvas.getByRole("dialog", { name: args.label });
    await expect(dialog).toBeVisible();
    await expect(dialog).toHaveAccessibleDescription(args.description);
    const bounds = dialog.getBoundingClientRect();
    await fireEvent.click(dialog, { clientX: bounds.right + 1, clientY: bounds.top });
    await expect(dialog).toBeVisible();
    await userEvent.click(canvas.getByRole("button", { name: args.closeLabel ?? "Close drawer" }));
    await expect(dialog).not.toBeVisible();
    const trigger = canvas.getByRole("button", { name: args.triggerLabel });
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
  },
};

export const LeftMediumStandardCloseClosedNoDescription: Story = {
  args: {
    triggerLabel: "Open filters",
    label: "Report filters",
    children: "Choose which reports appear in this workspace.",
    placement: "left",
    size: "medium",
  },
  render: (args) => <Drawer {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: args.triggerLabel });
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
    const dialog = canvas.getByRole("dialog", { name: args.label });
    await expect(dialog).toBeVisible();
    const bounds = dialog.getBoundingClientRect();
    await fireEvent.click(dialog, { clientX: bounds.right + 1, clientY: bounds.top });
    await expect(dialog).not.toBeVisible();
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
    await userEvent.click(canvas.getByRole("button", { name: args.closeLabel ?? "Close drawer" }));
    await expect(dialog).not.toBeVisible();
  },
};

export const LeftMediumStandardCloseClosedWithDescription: Story = {
  args: {
    triggerLabel: "Open filters",
    label: "Report filters",
    children: "Choose which reports appear in this workspace.",
    placement: "left",
    size: "medium",
    description: "Filter reports by team, date, and status.",
  },
  render: (args) => <Drawer {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: args.triggerLabel });
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
    const dialog = canvas.getByRole("dialog", { name: args.label });
    await expect(dialog).toBeVisible();
    await expect(dialog).toHaveAccessibleDescription(args.description);
    const bounds = dialog.getBoundingClientRect();
    await fireEvent.click(dialog, { clientX: bounds.right + 1, clientY: bounds.top });
    await expect(dialog).not.toBeVisible();
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
    await userEvent.click(canvas.getByRole("button", { name: args.closeLabel ?? "Close drawer" }));
    await expect(dialog).not.toBeVisible();
  },
};

export const LeftMediumStandardCloseInitiallyOpenNoDescription: Story = {
  args: {
    triggerLabel: "Open filters",
    label: "Report filters",
    children: "Choose which reports appear in this workspace.",
    placement: "left",
    size: "medium",
    defaultOpen: true,
  },
  render: (args) => <Drawer {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dialog = canvas.getByRole("dialog", { name: args.label });
    await expect(dialog).toBeVisible();
    const bounds = dialog.getBoundingClientRect();
    await fireEvent.click(dialog, { clientX: bounds.right + 1, clientY: bounds.top });
    await expect(dialog).not.toBeVisible();
    const trigger = canvas.getByRole("button", { name: args.triggerLabel });
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
    await userEvent.click(canvas.getByRole("button", { name: args.closeLabel ?? "Close drawer" }));
    await expect(dialog).not.toBeVisible();
    await userEvent.click(trigger);
  },
};

export const LeftMediumStandardCloseInitiallyOpenWithDescription: Story = {
  args: {
    triggerLabel: "Open filters",
    label: "Report filters",
    children: "Choose which reports appear in this workspace.",
    placement: "left",
    size: "medium",
    defaultOpen: true,
    description: "Filter reports by team, date, and status.",
  },
  render: (args) => <Drawer {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dialog = canvas.getByRole("dialog", { name: args.label });
    await expect(dialog).toBeVisible();
    await expect(dialog).toHaveAccessibleDescription(args.description);
    const bounds = dialog.getBoundingClientRect();
    await fireEvent.click(dialog, { clientX: bounds.right + 1, clientY: bounds.top });
    await expect(dialog).not.toBeVisible();
    const trigger = canvas.getByRole("button", { name: args.triggerLabel });
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
    await userEvent.click(canvas.getByRole("button", { name: args.closeLabel ?? "Close drawer" }));
    await expect(dialog).not.toBeVisible();
    await userEvent.click(trigger);
  },
};

export const LeftMediumStandardCloseProtectedNoDescription: Story = {
  args: {
    triggerLabel: "Open filters",
    label: "Report filters",
    children: "Choose which reports appear in this workspace.",
    placement: "left",
    size: "medium",
    closeOnBackdrop: false,
  },
  render: (args) => <Drawer {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: args.triggerLabel });
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
    const dialog = canvas.getByRole("dialog", { name: args.label });
    await expect(dialog).toBeVisible();
    const bounds = dialog.getBoundingClientRect();
    await fireEvent.click(dialog, { clientX: bounds.right + 1, clientY: bounds.top });
    await expect(dialog).toBeVisible();
    await userEvent.click(canvas.getByRole("button", { name: args.closeLabel ?? "Close drawer" }));
    await expect(dialog).not.toBeVisible();
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
  },
};

export const LeftMediumStandardCloseProtectedWithDescription: Story = {
  args: {
    triggerLabel: "Open filters",
    label: "Report filters",
    children: "Choose which reports appear in this workspace.",
    placement: "left",
    size: "medium",
    closeOnBackdrop: false,
    description: "Filter reports by team, date, and status.",
  },
  render: (args) => <Drawer {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: args.triggerLabel });
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
    const dialog = canvas.getByRole("dialog", { name: args.label });
    await expect(dialog).toBeVisible();
    await expect(dialog).toHaveAccessibleDescription(args.description);
    const bounds = dialog.getBoundingClientRect();
    await fireEvent.click(dialog, { clientX: bounds.right + 1, clientY: bounds.top });
    await expect(dialog).toBeVisible();
    await userEvent.click(canvas.getByRole("button", { name: args.closeLabel ?? "Close drawer" }));
    await expect(dialog).not.toBeVisible();
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
  },
};

export const LeftMediumStandardCloseInitiallyOpenProtectedNoDescription: Story = {
  args: {
    triggerLabel: "Open filters",
    label: "Report filters",
    children: "Choose which reports appear in this workspace.",
    placement: "left",
    size: "medium",
    defaultOpen: true,
    closeOnBackdrop: false,
  },
  render: (args) => <Drawer {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dialog = canvas.getByRole("dialog", { name: args.label });
    await expect(dialog).toBeVisible();
    const bounds = dialog.getBoundingClientRect();
    await fireEvent.click(dialog, { clientX: bounds.right + 1, clientY: bounds.top });
    await expect(dialog).toBeVisible();
    await userEvent.click(canvas.getByRole("button", { name: args.closeLabel ?? "Close drawer" }));
    await expect(dialog).not.toBeVisible();
    const trigger = canvas.getByRole("button", { name: args.triggerLabel });
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
  },
};

export const LeftMediumStandardCloseInitiallyOpenProtectedWithDescription: Story = {
  args: {
    triggerLabel: "Open filters",
    label: "Report filters",
    children: "Choose which reports appear in this workspace.",
    placement: "left",
    size: "medium",
    defaultOpen: true,
    closeOnBackdrop: false,
    description: "Filter reports by team, date, and status.",
  },
  render: (args) => <Drawer {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dialog = canvas.getByRole("dialog", { name: args.label });
    await expect(dialog).toBeVisible();
    await expect(dialog).toHaveAccessibleDescription(args.description);
    const bounds = dialog.getBoundingClientRect();
    await fireEvent.click(dialog, { clientX: bounds.right + 1, clientY: bounds.top });
    await expect(dialog).toBeVisible();
    await userEvent.click(canvas.getByRole("button", { name: args.closeLabel ?? "Close drawer" }));
    await expect(dialog).not.toBeVisible();
    const trigger = canvas.getByRole("button", { name: args.triggerLabel });
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
  },
};

export const LeftMediumCustomCloseClosedNoDescription: Story = {
  args: {
    triggerLabel: "Open filters",
    label: "Report filters",
    children: "Choose which reports appear in this workspace.",
    placement: "left",
    size: "medium",
    closeLabel: "Back to reports",
  },
  render: (args) => <Drawer {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: args.triggerLabel });
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
    const dialog = canvas.getByRole("dialog", { name: args.label });
    await expect(dialog).toBeVisible();
    const bounds = dialog.getBoundingClientRect();
    await fireEvent.click(dialog, { clientX: bounds.right + 1, clientY: bounds.top });
    await expect(dialog).not.toBeVisible();
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
    await userEvent.click(canvas.getByRole("button", { name: args.closeLabel ?? "Close drawer" }));
    await expect(dialog).not.toBeVisible();
  },
};

export const LeftMediumCustomCloseClosedWithDescription: Story = {
  args: {
    triggerLabel: "Open filters",
    label: "Report filters",
    children: "Choose which reports appear in this workspace.",
    placement: "left",
    size: "medium",
    closeLabel: "Back to reports",
    description: "Filter reports by team, date, and status.",
  },
  render: (args) => <Drawer {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: args.triggerLabel });
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
    const dialog = canvas.getByRole("dialog", { name: args.label });
    await expect(dialog).toBeVisible();
    await expect(dialog).toHaveAccessibleDescription(args.description);
    const bounds = dialog.getBoundingClientRect();
    await fireEvent.click(dialog, { clientX: bounds.right + 1, clientY: bounds.top });
    await expect(dialog).not.toBeVisible();
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
    await userEvent.click(canvas.getByRole("button", { name: args.closeLabel ?? "Close drawer" }));
    await expect(dialog).not.toBeVisible();
  },
};

export const LeftMediumCustomCloseInitiallyOpenNoDescription: Story = {
  args: {
    triggerLabel: "Open filters",
    label: "Report filters",
    children: "Choose which reports appear in this workspace.",
    placement: "left",
    size: "medium",
    closeLabel: "Back to reports",
    defaultOpen: true,
  },
  render: (args) => <Drawer {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dialog = canvas.getByRole("dialog", { name: args.label });
    await expect(dialog).toBeVisible();
    const bounds = dialog.getBoundingClientRect();
    await fireEvent.click(dialog, { clientX: bounds.right + 1, clientY: bounds.top });
    await expect(dialog).not.toBeVisible();
    const trigger = canvas.getByRole("button", { name: args.triggerLabel });
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
    await userEvent.click(canvas.getByRole("button", { name: args.closeLabel ?? "Close drawer" }));
    await expect(dialog).not.toBeVisible();
    await userEvent.click(trigger);
  },
};

export const LeftMediumCustomCloseInitiallyOpenWithDescription: Story = {
  args: {
    triggerLabel: "Open filters",
    label: "Report filters",
    children: "Choose which reports appear in this workspace.",
    placement: "left",
    size: "medium",
    closeLabel: "Back to reports",
    defaultOpen: true,
    description: "Filter reports by team, date, and status.",
  },
  render: (args) => <Drawer {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dialog = canvas.getByRole("dialog", { name: args.label });
    await expect(dialog).toBeVisible();
    await expect(dialog).toHaveAccessibleDescription(args.description);
    const bounds = dialog.getBoundingClientRect();
    await fireEvent.click(dialog, { clientX: bounds.right + 1, clientY: bounds.top });
    await expect(dialog).not.toBeVisible();
    const trigger = canvas.getByRole("button", { name: args.triggerLabel });
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
    await userEvent.click(canvas.getByRole("button", { name: args.closeLabel ?? "Close drawer" }));
    await expect(dialog).not.toBeVisible();
    await userEvent.click(trigger);
  },
};

export const LeftMediumCustomCloseProtectedNoDescription: Story = {
  args: {
    triggerLabel: "Open filters",
    label: "Report filters",
    children: "Choose which reports appear in this workspace.",
    placement: "left",
    size: "medium",
    closeLabel: "Back to reports",
    closeOnBackdrop: false,
  },
  render: (args) => <Drawer {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: args.triggerLabel });
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
    const dialog = canvas.getByRole("dialog", { name: args.label });
    await expect(dialog).toBeVisible();
    const bounds = dialog.getBoundingClientRect();
    await fireEvent.click(dialog, { clientX: bounds.right + 1, clientY: bounds.top });
    await expect(dialog).toBeVisible();
    await userEvent.click(canvas.getByRole("button", { name: args.closeLabel ?? "Close drawer" }));
    await expect(dialog).not.toBeVisible();
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
  },
};

export const LeftMediumCustomCloseProtectedWithDescription: Story = {
  args: {
    triggerLabel: "Open filters",
    label: "Report filters",
    children: "Choose which reports appear in this workspace.",
    placement: "left",
    size: "medium",
    closeLabel: "Back to reports",
    closeOnBackdrop: false,
    description: "Filter reports by team, date, and status.",
  },
  render: (args) => <Drawer {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: args.triggerLabel });
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
    const dialog = canvas.getByRole("dialog", { name: args.label });
    await expect(dialog).toBeVisible();
    await expect(dialog).toHaveAccessibleDescription(args.description);
    const bounds = dialog.getBoundingClientRect();
    await fireEvent.click(dialog, { clientX: bounds.right + 1, clientY: bounds.top });
    await expect(dialog).toBeVisible();
    await userEvent.click(canvas.getByRole("button", { name: args.closeLabel ?? "Close drawer" }));
    await expect(dialog).not.toBeVisible();
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
  },
};

export const LeftMediumCustomCloseInitiallyOpenProtectedNoDescription: Story = {
  args: {
    triggerLabel: "Open filters",
    label: "Report filters",
    children: "Choose which reports appear in this workspace.",
    placement: "left",
    size: "medium",
    closeLabel: "Back to reports",
    defaultOpen: true,
    closeOnBackdrop: false,
  },
  render: (args) => <Drawer {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dialog = canvas.getByRole("dialog", { name: args.label });
    await expect(dialog).toBeVisible();
    const bounds = dialog.getBoundingClientRect();
    await fireEvent.click(dialog, { clientX: bounds.right + 1, clientY: bounds.top });
    await expect(dialog).toBeVisible();
    await userEvent.click(canvas.getByRole("button", { name: args.closeLabel ?? "Close drawer" }));
    await expect(dialog).not.toBeVisible();
    const trigger = canvas.getByRole("button", { name: args.triggerLabel });
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
  },
};

export const LeftMediumCustomCloseInitiallyOpenProtectedWithDescription: Story = {
  args: {
    triggerLabel: "Open filters",
    label: "Report filters",
    children: "Choose which reports appear in this workspace.",
    placement: "left",
    size: "medium",
    closeLabel: "Back to reports",
    defaultOpen: true,
    closeOnBackdrop: false,
    description: "Filter reports by team, date, and status.",
  },
  render: (args) => <Drawer {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dialog = canvas.getByRole("dialog", { name: args.label });
    await expect(dialog).toBeVisible();
    await expect(dialog).toHaveAccessibleDescription(args.description);
    const bounds = dialog.getBoundingClientRect();
    await fireEvent.click(dialog, { clientX: bounds.right + 1, clientY: bounds.top });
    await expect(dialog).toBeVisible();
    await userEvent.click(canvas.getByRole("button", { name: args.closeLabel ?? "Close drawer" }));
    await expect(dialog).not.toBeVisible();
    const trigger = canvas.getByRole("button", { name: args.triggerLabel });
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
  },
};

export const LeftLargeStandardCloseClosedNoDescription: Story = {
  args: {
    triggerLabel: "Open filters",
    label: "Report filters",
    children: "Choose which reports appear in this workspace.",
    placement: "left",
    size: "large",
  },
  render: (args) => <Drawer {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: args.triggerLabel });
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
    const dialog = canvas.getByRole("dialog", { name: args.label });
    await expect(dialog).toBeVisible();
    const bounds = dialog.getBoundingClientRect();
    await fireEvent.click(dialog, { clientX: bounds.right + 1, clientY: bounds.top });
    await expect(dialog).not.toBeVisible();
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
    await userEvent.click(canvas.getByRole("button", { name: args.closeLabel ?? "Close drawer" }));
    await expect(dialog).not.toBeVisible();
  },
};

export const LeftLargeStandardCloseClosedWithDescription: Story = {
  args: {
    triggerLabel: "Open filters",
    label: "Report filters",
    children: "Choose which reports appear in this workspace.",
    placement: "left",
    size: "large",
    description: "Filter reports by team, date, and status.",
  },
  render: (args) => <Drawer {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: args.triggerLabel });
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
    const dialog = canvas.getByRole("dialog", { name: args.label });
    await expect(dialog).toBeVisible();
    await expect(dialog).toHaveAccessibleDescription(args.description);
    const bounds = dialog.getBoundingClientRect();
    await fireEvent.click(dialog, { clientX: bounds.right + 1, clientY: bounds.top });
    await expect(dialog).not.toBeVisible();
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
    await userEvent.click(canvas.getByRole("button", { name: args.closeLabel ?? "Close drawer" }));
    await expect(dialog).not.toBeVisible();
  },
};

export const LeftLargeStandardCloseInitiallyOpenNoDescription: Story = {
  args: {
    triggerLabel: "Open filters",
    label: "Report filters",
    children: "Choose which reports appear in this workspace.",
    placement: "left",
    size: "large",
    defaultOpen: true,
  },
  render: (args) => <Drawer {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dialog = canvas.getByRole("dialog", { name: args.label });
    await expect(dialog).toBeVisible();
    const bounds = dialog.getBoundingClientRect();
    await fireEvent.click(dialog, { clientX: bounds.right + 1, clientY: bounds.top });
    await expect(dialog).not.toBeVisible();
    const trigger = canvas.getByRole("button", { name: args.triggerLabel });
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
    await userEvent.click(canvas.getByRole("button", { name: args.closeLabel ?? "Close drawer" }));
    await expect(dialog).not.toBeVisible();
    await userEvent.click(trigger);
  },
};

export const LeftLargeStandardCloseInitiallyOpenWithDescription: Story = {
  args: {
    triggerLabel: "Open filters",
    label: "Report filters",
    children: "Choose which reports appear in this workspace.",
    placement: "left",
    size: "large",
    defaultOpen: true,
    description: "Filter reports by team, date, and status.",
  },
  render: (args) => <Drawer {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dialog = canvas.getByRole("dialog", { name: args.label });
    await expect(dialog).toBeVisible();
    await expect(dialog).toHaveAccessibleDescription(args.description);
    const bounds = dialog.getBoundingClientRect();
    await fireEvent.click(dialog, { clientX: bounds.right + 1, clientY: bounds.top });
    await expect(dialog).not.toBeVisible();
    const trigger = canvas.getByRole("button", { name: args.triggerLabel });
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
    await userEvent.click(canvas.getByRole("button", { name: args.closeLabel ?? "Close drawer" }));
    await expect(dialog).not.toBeVisible();
    await userEvent.click(trigger);
  },
};

export const LeftLargeStandardCloseProtectedNoDescription: Story = {
  args: {
    triggerLabel: "Open filters",
    label: "Report filters",
    children: "Choose which reports appear in this workspace.",
    placement: "left",
    size: "large",
    closeOnBackdrop: false,
  },
  render: (args) => <Drawer {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: args.triggerLabel });
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
    const dialog = canvas.getByRole("dialog", { name: args.label });
    await expect(dialog).toBeVisible();
    const bounds = dialog.getBoundingClientRect();
    await fireEvent.click(dialog, { clientX: bounds.right + 1, clientY: bounds.top });
    await expect(dialog).toBeVisible();
    await userEvent.click(canvas.getByRole("button", { name: args.closeLabel ?? "Close drawer" }));
    await expect(dialog).not.toBeVisible();
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
  },
};

export const LeftLargeStandardCloseProtectedWithDescription: Story = {
  args: {
    triggerLabel: "Open filters",
    label: "Report filters",
    children: "Choose which reports appear in this workspace.",
    placement: "left",
    size: "large",
    closeOnBackdrop: false,
    description: "Filter reports by team, date, and status.",
  },
  render: (args) => <Drawer {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: args.triggerLabel });
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
    const dialog = canvas.getByRole("dialog", { name: args.label });
    await expect(dialog).toBeVisible();
    await expect(dialog).toHaveAccessibleDescription(args.description);
    const bounds = dialog.getBoundingClientRect();
    await fireEvent.click(dialog, { clientX: bounds.right + 1, clientY: bounds.top });
    await expect(dialog).toBeVisible();
    await userEvent.click(canvas.getByRole("button", { name: args.closeLabel ?? "Close drawer" }));
    await expect(dialog).not.toBeVisible();
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
  },
};

export const LeftLargeStandardCloseInitiallyOpenProtectedNoDescription: Story = {
  args: {
    triggerLabel: "Open filters",
    label: "Report filters",
    children: "Choose which reports appear in this workspace.",
    placement: "left",
    size: "large",
    defaultOpen: true,
    closeOnBackdrop: false,
  },
  render: (args) => <Drawer {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dialog = canvas.getByRole("dialog", { name: args.label });
    await expect(dialog).toBeVisible();
    const bounds = dialog.getBoundingClientRect();
    await fireEvent.click(dialog, { clientX: bounds.right + 1, clientY: bounds.top });
    await expect(dialog).toBeVisible();
    await userEvent.click(canvas.getByRole("button", { name: args.closeLabel ?? "Close drawer" }));
    await expect(dialog).not.toBeVisible();
    const trigger = canvas.getByRole("button", { name: args.triggerLabel });
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
  },
};

export const LeftLargeStandardCloseInitiallyOpenProtectedWithDescription: Story = {
  args: {
    triggerLabel: "Open filters",
    label: "Report filters",
    children: "Choose which reports appear in this workspace.",
    placement: "left",
    size: "large",
    defaultOpen: true,
    closeOnBackdrop: false,
    description: "Filter reports by team, date, and status.",
  },
  render: (args) => <Drawer {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dialog = canvas.getByRole("dialog", { name: args.label });
    await expect(dialog).toBeVisible();
    await expect(dialog).toHaveAccessibleDescription(args.description);
    const bounds = dialog.getBoundingClientRect();
    await fireEvent.click(dialog, { clientX: bounds.right + 1, clientY: bounds.top });
    await expect(dialog).toBeVisible();
    await userEvent.click(canvas.getByRole("button", { name: args.closeLabel ?? "Close drawer" }));
    await expect(dialog).not.toBeVisible();
    const trigger = canvas.getByRole("button", { name: args.triggerLabel });
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
  },
};

export const LeftLargeCustomCloseClosedNoDescription: Story = {
  args: {
    triggerLabel: "Open filters",
    label: "Report filters",
    children: "Choose which reports appear in this workspace.",
    placement: "left",
    size: "large",
    closeLabel: "Back to reports",
  },
  render: (args) => <Drawer {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: args.triggerLabel });
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
    const dialog = canvas.getByRole("dialog", { name: args.label });
    await expect(dialog).toBeVisible();
    const bounds = dialog.getBoundingClientRect();
    await fireEvent.click(dialog, { clientX: bounds.right + 1, clientY: bounds.top });
    await expect(dialog).not.toBeVisible();
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
    await userEvent.click(canvas.getByRole("button", { name: args.closeLabel ?? "Close drawer" }));
    await expect(dialog).not.toBeVisible();
  },
};

export const LeftLargeCustomCloseClosedWithDescription: Story = {
  args: {
    triggerLabel: "Open filters",
    label: "Report filters",
    children: "Choose which reports appear in this workspace.",
    placement: "left",
    size: "large",
    closeLabel: "Back to reports",
    description: "Filter reports by team, date, and status.",
  },
  render: (args) => <Drawer {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: args.triggerLabel });
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
    const dialog = canvas.getByRole("dialog", { name: args.label });
    await expect(dialog).toBeVisible();
    await expect(dialog).toHaveAccessibleDescription(args.description);
    const bounds = dialog.getBoundingClientRect();
    await fireEvent.click(dialog, { clientX: bounds.right + 1, clientY: bounds.top });
    await expect(dialog).not.toBeVisible();
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
    await userEvent.click(canvas.getByRole("button", { name: args.closeLabel ?? "Close drawer" }));
    await expect(dialog).not.toBeVisible();
  },
};

export const LeftLargeCustomCloseInitiallyOpenNoDescription: Story = {
  args: {
    triggerLabel: "Open filters",
    label: "Report filters",
    children: "Choose which reports appear in this workspace.",
    placement: "left",
    size: "large",
    closeLabel: "Back to reports",
    defaultOpen: true,
  },
  render: (args) => <Drawer {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dialog = canvas.getByRole("dialog", { name: args.label });
    await expect(dialog).toBeVisible();
    const bounds = dialog.getBoundingClientRect();
    await fireEvent.click(dialog, { clientX: bounds.right + 1, clientY: bounds.top });
    await expect(dialog).not.toBeVisible();
    const trigger = canvas.getByRole("button", { name: args.triggerLabel });
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
    await userEvent.click(canvas.getByRole("button", { name: args.closeLabel ?? "Close drawer" }));
    await expect(dialog).not.toBeVisible();
    await userEvent.click(trigger);
  },
};

export const LeftLargeCustomCloseInitiallyOpenWithDescription: Story = {
  args: {
    triggerLabel: "Open filters",
    label: "Report filters",
    children: "Choose which reports appear in this workspace.",
    placement: "left",
    size: "large",
    closeLabel: "Back to reports",
    defaultOpen: true,
    description: "Filter reports by team, date, and status.",
  },
  render: (args) => <Drawer {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dialog = canvas.getByRole("dialog", { name: args.label });
    await expect(dialog).toBeVisible();
    await expect(dialog).toHaveAccessibleDescription(args.description);
    const bounds = dialog.getBoundingClientRect();
    await fireEvent.click(dialog, { clientX: bounds.right + 1, clientY: bounds.top });
    await expect(dialog).not.toBeVisible();
    const trigger = canvas.getByRole("button", { name: args.triggerLabel });
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
    await userEvent.click(canvas.getByRole("button", { name: args.closeLabel ?? "Close drawer" }));
    await expect(dialog).not.toBeVisible();
    await userEvent.click(trigger);
  },
};

export const LeftLargeCustomCloseProtectedNoDescription: Story = {
  args: {
    triggerLabel: "Open filters",
    label: "Report filters",
    children: "Choose which reports appear in this workspace.",
    placement: "left",
    size: "large",
    closeLabel: "Back to reports",
    closeOnBackdrop: false,
  },
  render: (args) => <Drawer {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: args.triggerLabel });
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
    const dialog = canvas.getByRole("dialog", { name: args.label });
    await expect(dialog).toBeVisible();
    const bounds = dialog.getBoundingClientRect();
    await fireEvent.click(dialog, { clientX: bounds.right + 1, clientY: bounds.top });
    await expect(dialog).toBeVisible();
    await userEvent.click(canvas.getByRole("button", { name: args.closeLabel ?? "Close drawer" }));
    await expect(dialog).not.toBeVisible();
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
  },
};

export const LeftLargeCustomCloseProtectedWithDescription: Story = {
  args: {
    triggerLabel: "Open filters",
    label: "Report filters",
    children: "Choose which reports appear in this workspace.",
    placement: "left",
    size: "large",
    closeLabel: "Back to reports",
    closeOnBackdrop: false,
    description: "Filter reports by team, date, and status.",
  },
  render: (args) => <Drawer {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: args.triggerLabel });
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
    const dialog = canvas.getByRole("dialog", { name: args.label });
    await expect(dialog).toBeVisible();
    await expect(dialog).toHaveAccessibleDescription(args.description);
    const bounds = dialog.getBoundingClientRect();
    await fireEvent.click(dialog, { clientX: bounds.right + 1, clientY: bounds.top });
    await expect(dialog).toBeVisible();
    await userEvent.click(canvas.getByRole("button", { name: args.closeLabel ?? "Close drawer" }));
    await expect(dialog).not.toBeVisible();
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
  },
};

export const LeftLargeCustomCloseInitiallyOpenProtectedNoDescription: Story = {
  args: {
    triggerLabel: "Open filters",
    label: "Report filters",
    children: "Choose which reports appear in this workspace.",
    placement: "left",
    size: "large",
    closeLabel: "Back to reports",
    defaultOpen: true,
    closeOnBackdrop: false,
  },
  render: (args) => <Drawer {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dialog = canvas.getByRole("dialog", { name: args.label });
    await expect(dialog).toBeVisible();
    const bounds = dialog.getBoundingClientRect();
    await fireEvent.click(dialog, { clientX: bounds.right + 1, clientY: bounds.top });
    await expect(dialog).toBeVisible();
    await userEvent.click(canvas.getByRole("button", { name: args.closeLabel ?? "Close drawer" }));
    await expect(dialog).not.toBeVisible();
    const trigger = canvas.getByRole("button", { name: args.triggerLabel });
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
  },
};

export const LeftLargeCustomCloseInitiallyOpenProtectedWithDescription: Story = {
  args: {
    triggerLabel: "Open filters",
    label: "Report filters",
    children: "Choose which reports appear in this workspace.",
    placement: "left",
    size: "large",
    closeLabel: "Back to reports",
    defaultOpen: true,
    closeOnBackdrop: false,
    description: "Filter reports by team, date, and status.",
  },
  render: (args) => <Drawer {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dialog = canvas.getByRole("dialog", { name: args.label });
    await expect(dialog).toBeVisible();
    await expect(dialog).toHaveAccessibleDescription(args.description);
    const bounds = dialog.getBoundingClientRect();
    await fireEvent.click(dialog, { clientX: bounds.right + 1, clientY: bounds.top });
    await expect(dialog).toBeVisible();
    await userEvent.click(canvas.getByRole("button", { name: args.closeLabel ?? "Close drawer" }));
    await expect(dialog).not.toBeVisible();
    const trigger = canvas.getByRole("button", { name: args.triggerLabel });
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
  },
};

export const RightSmallStandardCloseClosedNoDescription: Story = {
  args: {
    triggerLabel: "Open filters",
    label: "Report filters",
    children: "Choose which reports appear in this workspace.",
    placement: "right",
    size: "small",
  },
  render: (args) => <Drawer {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: args.triggerLabel });
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
    const dialog = canvas.getByRole("dialog", { name: args.label });
    await expect(dialog).toBeVisible();
    const bounds = dialog.getBoundingClientRect();
    await fireEvent.click(dialog, { clientX: bounds.left - 1, clientY: bounds.top });
    await expect(dialog).not.toBeVisible();
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
    await userEvent.click(canvas.getByRole("button", { name: args.closeLabel ?? "Close drawer" }));
    await expect(dialog).not.toBeVisible();
  },
};

export const RightSmallStandardCloseClosedWithDescription: Story = {
  args: {
    triggerLabel: "Open filters",
    label: "Report filters",
    children: "Choose which reports appear in this workspace.",
    placement: "right",
    size: "small",
    description: "Filter reports by team, date, and status.",
  },
  render: (args) => <Drawer {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: args.triggerLabel });
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
    const dialog = canvas.getByRole("dialog", { name: args.label });
    await expect(dialog).toBeVisible();
    await expect(dialog).toHaveAccessibleDescription(args.description);
    const bounds = dialog.getBoundingClientRect();
    await fireEvent.click(dialog, { clientX: bounds.left - 1, clientY: bounds.top });
    await expect(dialog).not.toBeVisible();
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
    await userEvent.click(canvas.getByRole("button", { name: args.closeLabel ?? "Close drawer" }));
    await expect(dialog).not.toBeVisible();
  },
};

export const RightSmallStandardCloseInitiallyOpenNoDescription: Story = {
  args: {
    triggerLabel: "Open filters",
    label: "Report filters",
    children: "Choose which reports appear in this workspace.",
    placement: "right",
    size: "small",
    defaultOpen: true,
  },
  render: (args) => <Drawer {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dialog = canvas.getByRole("dialog", { name: args.label });
    await expect(dialog).toBeVisible();
    const bounds = dialog.getBoundingClientRect();
    await fireEvent.click(dialog, { clientX: bounds.left - 1, clientY: bounds.top });
    await expect(dialog).not.toBeVisible();
    const trigger = canvas.getByRole("button", { name: args.triggerLabel });
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
    await userEvent.click(canvas.getByRole("button", { name: args.closeLabel ?? "Close drawer" }));
    await expect(dialog).not.toBeVisible();
    await userEvent.click(trigger);
  },
};

export const RightSmallStandardCloseInitiallyOpenWithDescription: Story = {
  args: {
    triggerLabel: "Open filters",
    label: "Report filters",
    children: "Choose which reports appear in this workspace.",
    placement: "right",
    size: "small",
    defaultOpen: true,
    description: "Filter reports by team, date, and status.",
  },
  render: (args) => <Drawer {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dialog = canvas.getByRole("dialog", { name: args.label });
    await expect(dialog).toBeVisible();
    await expect(dialog).toHaveAccessibleDescription(args.description);
    const bounds = dialog.getBoundingClientRect();
    await fireEvent.click(dialog, { clientX: bounds.left - 1, clientY: bounds.top });
    await expect(dialog).not.toBeVisible();
    const trigger = canvas.getByRole("button", { name: args.triggerLabel });
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
    await userEvent.click(canvas.getByRole("button", { name: args.closeLabel ?? "Close drawer" }));
    await expect(dialog).not.toBeVisible();
    await userEvent.click(trigger);
  },
};

export const RightSmallStandardCloseProtectedNoDescription: Story = {
  args: {
    triggerLabel: "Open filters",
    label: "Report filters",
    children: "Choose which reports appear in this workspace.",
    placement: "right",
    size: "small",
    closeOnBackdrop: false,
  },
  render: (args) => <Drawer {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: args.triggerLabel });
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
    const dialog = canvas.getByRole("dialog", { name: args.label });
    await expect(dialog).toBeVisible();
    const bounds = dialog.getBoundingClientRect();
    await fireEvent.click(dialog, { clientX: bounds.left - 1, clientY: bounds.top });
    await expect(dialog).toBeVisible();
    await userEvent.click(canvas.getByRole("button", { name: args.closeLabel ?? "Close drawer" }));
    await expect(dialog).not.toBeVisible();
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
  },
};

export const RightSmallStandardCloseProtectedWithDescription: Story = {
  args: {
    triggerLabel: "Open filters",
    label: "Report filters",
    children: "Choose which reports appear in this workspace.",
    placement: "right",
    size: "small",
    closeOnBackdrop: false,
    description: "Filter reports by team, date, and status.",
  },
  render: (args) => <Drawer {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: args.triggerLabel });
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
    const dialog = canvas.getByRole("dialog", { name: args.label });
    await expect(dialog).toBeVisible();
    await expect(dialog).toHaveAccessibleDescription(args.description);
    const bounds = dialog.getBoundingClientRect();
    await fireEvent.click(dialog, { clientX: bounds.left - 1, clientY: bounds.top });
    await expect(dialog).toBeVisible();
    await userEvent.click(canvas.getByRole("button", { name: args.closeLabel ?? "Close drawer" }));
    await expect(dialog).not.toBeVisible();
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
  },
};

export const RightSmallStandardCloseInitiallyOpenProtectedNoDescription: Story = {
  args: {
    triggerLabel: "Open filters",
    label: "Report filters",
    children: "Choose which reports appear in this workspace.",
    placement: "right",
    size: "small",
    defaultOpen: true,
    closeOnBackdrop: false,
  },
  render: (args) => <Drawer {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dialog = canvas.getByRole("dialog", { name: args.label });
    await expect(dialog).toBeVisible();
    const bounds = dialog.getBoundingClientRect();
    await fireEvent.click(dialog, { clientX: bounds.left - 1, clientY: bounds.top });
    await expect(dialog).toBeVisible();
    await userEvent.click(canvas.getByRole("button", { name: args.closeLabel ?? "Close drawer" }));
    await expect(dialog).not.toBeVisible();
    const trigger = canvas.getByRole("button", { name: args.triggerLabel });
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
  },
};

export const RightSmallStandardCloseInitiallyOpenProtectedWithDescription: Story = {
  args: {
    triggerLabel: "Open filters",
    label: "Report filters",
    children: "Choose which reports appear in this workspace.",
    placement: "right",
    size: "small",
    defaultOpen: true,
    closeOnBackdrop: false,
    description: "Filter reports by team, date, and status.",
  },
  render: (args) => <Drawer {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dialog = canvas.getByRole("dialog", { name: args.label });
    await expect(dialog).toBeVisible();
    await expect(dialog).toHaveAccessibleDescription(args.description);
    const bounds = dialog.getBoundingClientRect();
    await fireEvent.click(dialog, { clientX: bounds.left - 1, clientY: bounds.top });
    await expect(dialog).toBeVisible();
    await userEvent.click(canvas.getByRole("button", { name: args.closeLabel ?? "Close drawer" }));
    await expect(dialog).not.toBeVisible();
    const trigger = canvas.getByRole("button", { name: args.triggerLabel });
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
  },
};

export const RightSmallCustomCloseClosedNoDescription: Story = {
  args: {
    triggerLabel: "Open filters",
    label: "Report filters",
    children: "Choose which reports appear in this workspace.",
    placement: "right",
    size: "small",
    closeLabel: "Back to reports",
  },
  render: (args) => <Drawer {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: args.triggerLabel });
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
    const dialog = canvas.getByRole("dialog", { name: args.label });
    await expect(dialog).toBeVisible();
    const bounds = dialog.getBoundingClientRect();
    await fireEvent.click(dialog, { clientX: bounds.left - 1, clientY: bounds.top });
    await expect(dialog).not.toBeVisible();
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
    await userEvent.click(canvas.getByRole("button", { name: args.closeLabel ?? "Close drawer" }));
    await expect(dialog).not.toBeVisible();
  },
};

export const RightSmallCustomCloseClosedWithDescription: Story = {
  args: {
    triggerLabel: "Open filters",
    label: "Report filters",
    children: "Choose which reports appear in this workspace.",
    placement: "right",
    size: "small",
    closeLabel: "Back to reports",
    description: "Filter reports by team, date, and status.",
  },
  render: (args) => <Drawer {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: args.triggerLabel });
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
    const dialog = canvas.getByRole("dialog", { name: args.label });
    await expect(dialog).toBeVisible();
    await expect(dialog).toHaveAccessibleDescription(args.description);
    const bounds = dialog.getBoundingClientRect();
    await fireEvent.click(dialog, { clientX: bounds.left - 1, clientY: bounds.top });
    await expect(dialog).not.toBeVisible();
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
    await userEvent.click(canvas.getByRole("button", { name: args.closeLabel ?? "Close drawer" }));
    await expect(dialog).not.toBeVisible();
  },
};

export const RightSmallCustomCloseInitiallyOpenNoDescription: Story = {
  args: {
    triggerLabel: "Open filters",
    label: "Report filters",
    children: "Choose which reports appear in this workspace.",
    placement: "right",
    size: "small",
    closeLabel: "Back to reports",
    defaultOpen: true,
  },
  render: (args) => <Drawer {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dialog = canvas.getByRole("dialog", { name: args.label });
    await expect(dialog).toBeVisible();
    const bounds = dialog.getBoundingClientRect();
    await fireEvent.click(dialog, { clientX: bounds.left - 1, clientY: bounds.top });
    await expect(dialog).not.toBeVisible();
    const trigger = canvas.getByRole("button", { name: args.triggerLabel });
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
    await userEvent.click(canvas.getByRole("button", { name: args.closeLabel ?? "Close drawer" }));
    await expect(dialog).not.toBeVisible();
    await userEvent.click(trigger);
  },
};

export const RightSmallCustomCloseInitiallyOpenWithDescription: Story = {
  args: {
    triggerLabel: "Open filters",
    label: "Report filters",
    children: "Choose which reports appear in this workspace.",
    placement: "right",
    size: "small",
    closeLabel: "Back to reports",
    defaultOpen: true,
    description: "Filter reports by team, date, and status.",
  },
  render: (args) => <Drawer {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dialog = canvas.getByRole("dialog", { name: args.label });
    await expect(dialog).toBeVisible();
    await expect(dialog).toHaveAccessibleDescription(args.description);
    const bounds = dialog.getBoundingClientRect();
    await fireEvent.click(dialog, { clientX: bounds.left - 1, clientY: bounds.top });
    await expect(dialog).not.toBeVisible();
    const trigger = canvas.getByRole("button", { name: args.triggerLabel });
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
    await userEvent.click(canvas.getByRole("button", { name: args.closeLabel ?? "Close drawer" }));
    await expect(dialog).not.toBeVisible();
    await userEvent.click(trigger);
  },
};

export const RightSmallCustomCloseProtectedNoDescription: Story = {
  args: {
    triggerLabel: "Open filters",
    label: "Report filters",
    children: "Choose which reports appear in this workspace.",
    placement: "right",
    size: "small",
    closeLabel: "Back to reports",
    closeOnBackdrop: false,
  },
  render: (args) => <Drawer {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: args.triggerLabel });
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
    const dialog = canvas.getByRole("dialog", { name: args.label });
    await expect(dialog).toBeVisible();
    const bounds = dialog.getBoundingClientRect();
    await fireEvent.click(dialog, { clientX: bounds.left - 1, clientY: bounds.top });
    await expect(dialog).toBeVisible();
    await userEvent.click(canvas.getByRole("button", { name: args.closeLabel ?? "Close drawer" }));
    await expect(dialog).not.toBeVisible();
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
  },
};

export const RightSmallCustomCloseProtectedWithDescription: Story = {
  args: {
    triggerLabel: "Open filters",
    label: "Report filters",
    children: "Choose which reports appear in this workspace.",
    placement: "right",
    size: "small",
    closeLabel: "Back to reports",
    closeOnBackdrop: false,
    description: "Filter reports by team, date, and status.",
  },
  render: (args) => <Drawer {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: args.triggerLabel });
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
    const dialog = canvas.getByRole("dialog", { name: args.label });
    await expect(dialog).toBeVisible();
    await expect(dialog).toHaveAccessibleDescription(args.description);
    const bounds = dialog.getBoundingClientRect();
    await fireEvent.click(dialog, { clientX: bounds.left - 1, clientY: bounds.top });
    await expect(dialog).toBeVisible();
    await userEvent.click(canvas.getByRole("button", { name: args.closeLabel ?? "Close drawer" }));
    await expect(dialog).not.toBeVisible();
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
  },
};

export const RightSmallCustomCloseInitiallyOpenProtectedNoDescription: Story = {
  args: {
    triggerLabel: "Open filters",
    label: "Report filters",
    children: "Choose which reports appear in this workspace.",
    placement: "right",
    size: "small",
    closeLabel: "Back to reports",
    defaultOpen: true,
    closeOnBackdrop: false,
  },
  render: (args) => <Drawer {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dialog = canvas.getByRole("dialog", { name: args.label });
    await expect(dialog).toBeVisible();
    const bounds = dialog.getBoundingClientRect();
    await fireEvent.click(dialog, { clientX: bounds.left - 1, clientY: bounds.top });
    await expect(dialog).toBeVisible();
    await userEvent.click(canvas.getByRole("button", { name: args.closeLabel ?? "Close drawer" }));
    await expect(dialog).not.toBeVisible();
    const trigger = canvas.getByRole("button", { name: args.triggerLabel });
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
  },
};

export const RightSmallCustomCloseInitiallyOpenProtectedWithDescription: Story = {
  args: {
    triggerLabel: "Open filters",
    label: "Report filters",
    children: "Choose which reports appear in this workspace.",
    placement: "right",
    size: "small",
    closeLabel: "Back to reports",
    defaultOpen: true,
    closeOnBackdrop: false,
    description: "Filter reports by team, date, and status.",
  },
  render: (args) => <Drawer {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dialog = canvas.getByRole("dialog", { name: args.label });
    await expect(dialog).toBeVisible();
    await expect(dialog).toHaveAccessibleDescription(args.description);
    const bounds = dialog.getBoundingClientRect();
    await fireEvent.click(dialog, { clientX: bounds.left - 1, clientY: bounds.top });
    await expect(dialog).toBeVisible();
    await userEvent.click(canvas.getByRole("button", { name: args.closeLabel ?? "Close drawer" }));
    await expect(dialog).not.toBeVisible();
    const trigger = canvas.getByRole("button", { name: args.triggerLabel });
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
  },
};

export const RightMediumStandardCloseClosedNoDescription: Story = {
  args: {
    triggerLabel: "Open filters",
    label: "Report filters",
    children: "Choose which reports appear in this workspace.",
    placement: "right",
    size: "medium",
  },
  render: (args) => <Drawer {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: args.triggerLabel });
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
    const dialog = canvas.getByRole("dialog", { name: args.label });
    await expect(dialog).toBeVisible();
    const bounds = dialog.getBoundingClientRect();
    await fireEvent.click(dialog, { clientX: bounds.left - 1, clientY: bounds.top });
    await expect(dialog).not.toBeVisible();
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
    await userEvent.click(canvas.getByRole("button", { name: args.closeLabel ?? "Close drawer" }));
    await expect(dialog).not.toBeVisible();
  },
};

export const RightMediumStandardCloseClosedWithDescription: Story = {
  args: {
    triggerLabel: "Open filters",
    label: "Report filters",
    children: "Choose which reports appear in this workspace.",
    placement: "right",
    size: "medium",
    description: "Filter reports by team, date, and status.",
  },
  render: (args) => <Drawer {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: args.triggerLabel });
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
    const dialog = canvas.getByRole("dialog", { name: args.label });
    await expect(dialog).toBeVisible();
    await expect(dialog).toHaveAccessibleDescription(args.description);
    const bounds = dialog.getBoundingClientRect();
    await fireEvent.click(dialog, { clientX: bounds.left - 1, clientY: bounds.top });
    await expect(dialog).not.toBeVisible();
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
    await userEvent.click(canvas.getByRole("button", { name: args.closeLabel ?? "Close drawer" }));
    await expect(dialog).not.toBeVisible();
  },
};

export const RightMediumStandardCloseInitiallyOpenNoDescription: Story = {
  args: {
    triggerLabel: "Open filters",
    label: "Report filters",
    children: "Choose which reports appear in this workspace.",
    placement: "right",
    size: "medium",
    defaultOpen: true,
  },
  render: (args) => <Drawer {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dialog = canvas.getByRole("dialog", { name: args.label });
    await expect(dialog).toBeVisible();
    const bounds = dialog.getBoundingClientRect();
    await fireEvent.click(dialog, { clientX: bounds.left - 1, clientY: bounds.top });
    await expect(dialog).not.toBeVisible();
    const trigger = canvas.getByRole("button", { name: args.triggerLabel });
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
    await userEvent.click(canvas.getByRole("button", { name: args.closeLabel ?? "Close drawer" }));
    await expect(dialog).not.toBeVisible();
    await userEvent.click(trigger);
  },
};

export const RightMediumStandardCloseInitiallyOpenWithDescription: Story = {
  args: {
    triggerLabel: "Open filters",
    label: "Report filters",
    children: "Choose which reports appear in this workspace.",
    placement: "right",
    size: "medium",
    defaultOpen: true,
    description: "Filter reports by team, date, and status.",
  },
  render: (args) => <Drawer {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dialog = canvas.getByRole("dialog", { name: args.label });
    await expect(dialog).toBeVisible();
    await expect(dialog).toHaveAccessibleDescription(args.description);
    const bounds = dialog.getBoundingClientRect();
    await fireEvent.click(dialog, { clientX: bounds.left - 1, clientY: bounds.top });
    await expect(dialog).not.toBeVisible();
    const trigger = canvas.getByRole("button", { name: args.triggerLabel });
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
    await userEvent.click(canvas.getByRole("button", { name: args.closeLabel ?? "Close drawer" }));
    await expect(dialog).not.toBeVisible();
    await userEvent.click(trigger);
  },
};

export const RightMediumStandardCloseProtectedNoDescription: Story = {
  args: {
    triggerLabel: "Open filters",
    label: "Report filters",
    children: "Choose which reports appear in this workspace.",
    placement: "right",
    size: "medium",
    closeOnBackdrop: false,
  },
  render: (args) => <Drawer {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: args.triggerLabel });
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
    const dialog = canvas.getByRole("dialog", { name: args.label });
    await expect(dialog).toBeVisible();
    const bounds = dialog.getBoundingClientRect();
    await fireEvent.click(dialog, { clientX: bounds.left - 1, clientY: bounds.top });
    await expect(dialog).toBeVisible();
    await userEvent.click(canvas.getByRole("button", { name: args.closeLabel ?? "Close drawer" }));
    await expect(dialog).not.toBeVisible();
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
  },
};

export const RightMediumStandardCloseProtectedWithDescription: Story = {
  args: {
    triggerLabel: "Open filters",
    label: "Report filters",
    children: "Choose which reports appear in this workspace.",
    placement: "right",
    size: "medium",
    closeOnBackdrop: false,
    description: "Filter reports by team, date, and status.",
  },
  render: (args) => <Drawer {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: args.triggerLabel });
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
    const dialog = canvas.getByRole("dialog", { name: args.label });
    await expect(dialog).toBeVisible();
    await expect(dialog).toHaveAccessibleDescription(args.description);
    const bounds = dialog.getBoundingClientRect();
    await fireEvent.click(dialog, { clientX: bounds.left - 1, clientY: bounds.top });
    await expect(dialog).toBeVisible();
    await userEvent.click(canvas.getByRole("button", { name: args.closeLabel ?? "Close drawer" }));
    await expect(dialog).not.toBeVisible();
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
  },
};

export const RightMediumStandardCloseInitiallyOpenProtectedNoDescription: Story = {
  args: {
    triggerLabel: "Open filters",
    label: "Report filters",
    children: "Choose which reports appear in this workspace.",
    placement: "right",
    size: "medium",
    defaultOpen: true,
    closeOnBackdrop: false,
  },
  render: (args) => <Drawer {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dialog = canvas.getByRole("dialog", { name: args.label });
    await expect(dialog).toBeVisible();
    const bounds = dialog.getBoundingClientRect();
    await fireEvent.click(dialog, { clientX: bounds.left - 1, clientY: bounds.top });
    await expect(dialog).toBeVisible();
    await userEvent.click(canvas.getByRole("button", { name: args.closeLabel ?? "Close drawer" }));
    await expect(dialog).not.toBeVisible();
    const trigger = canvas.getByRole("button", { name: args.triggerLabel });
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
  },
};

export const RightMediumStandardCloseInitiallyOpenProtectedWithDescription: Story = {
  args: {
    triggerLabel: "Open filters",
    label: "Report filters",
    children: "Choose which reports appear in this workspace.",
    placement: "right",
    size: "medium",
    defaultOpen: true,
    closeOnBackdrop: false,
    description: "Filter reports by team, date, and status.",
  },
  render: (args) => <Drawer {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dialog = canvas.getByRole("dialog", { name: args.label });
    await expect(dialog).toBeVisible();
    await expect(dialog).toHaveAccessibleDescription(args.description);
    const bounds = dialog.getBoundingClientRect();
    await fireEvent.click(dialog, { clientX: bounds.left - 1, clientY: bounds.top });
    await expect(dialog).toBeVisible();
    await userEvent.click(canvas.getByRole("button", { name: args.closeLabel ?? "Close drawer" }));
    await expect(dialog).not.toBeVisible();
    const trigger = canvas.getByRole("button", { name: args.triggerLabel });
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
  },
};

export const RightMediumCustomCloseClosedNoDescription: Story = {
  args: {
    triggerLabel: "Open filters",
    label: "Report filters",
    children: "Choose which reports appear in this workspace.",
    placement: "right",
    size: "medium",
    closeLabel: "Back to reports",
  },
  render: (args) => <Drawer {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: args.triggerLabel });
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
    const dialog = canvas.getByRole("dialog", { name: args.label });
    await expect(dialog).toBeVisible();
    const bounds = dialog.getBoundingClientRect();
    await fireEvent.click(dialog, { clientX: bounds.left - 1, clientY: bounds.top });
    await expect(dialog).not.toBeVisible();
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
    await userEvent.click(canvas.getByRole("button", { name: args.closeLabel ?? "Close drawer" }));
    await expect(dialog).not.toBeVisible();
  },
};

export const RightMediumCustomCloseClosedWithDescription: Story = {
  args: {
    triggerLabel: "Open filters",
    label: "Report filters",
    children: "Choose which reports appear in this workspace.",
    placement: "right",
    size: "medium",
    closeLabel: "Back to reports",
    description: "Filter reports by team, date, and status.",
  },
  render: (args) => <Drawer {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: args.triggerLabel });
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
    const dialog = canvas.getByRole("dialog", { name: args.label });
    await expect(dialog).toBeVisible();
    await expect(dialog).toHaveAccessibleDescription(args.description);
    const bounds = dialog.getBoundingClientRect();
    await fireEvent.click(dialog, { clientX: bounds.left - 1, clientY: bounds.top });
    await expect(dialog).not.toBeVisible();
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
    await userEvent.click(canvas.getByRole("button", { name: args.closeLabel ?? "Close drawer" }));
    await expect(dialog).not.toBeVisible();
  },
};

export const RightMediumCustomCloseInitiallyOpenNoDescription: Story = {
  args: {
    triggerLabel: "Open filters",
    label: "Report filters",
    children: "Choose which reports appear in this workspace.",
    placement: "right",
    size: "medium",
    closeLabel: "Back to reports",
    defaultOpen: true,
  },
  render: (args) => <Drawer {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dialog = canvas.getByRole("dialog", { name: args.label });
    await expect(dialog).toBeVisible();
    const bounds = dialog.getBoundingClientRect();
    await fireEvent.click(dialog, { clientX: bounds.left - 1, clientY: bounds.top });
    await expect(dialog).not.toBeVisible();
    const trigger = canvas.getByRole("button", { name: args.triggerLabel });
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
    await userEvent.click(canvas.getByRole("button", { name: args.closeLabel ?? "Close drawer" }));
    await expect(dialog).not.toBeVisible();
    await userEvent.click(trigger);
  },
};

export const RightMediumCustomCloseInitiallyOpenWithDescription: Story = {
  args: {
    triggerLabel: "Open filters",
    label: "Report filters",
    children: "Choose which reports appear in this workspace.",
    placement: "right",
    size: "medium",
    closeLabel: "Back to reports",
    defaultOpen: true,
    description: "Filter reports by team, date, and status.",
  },
  render: (args) => <Drawer {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dialog = canvas.getByRole("dialog", { name: args.label });
    await expect(dialog).toBeVisible();
    await expect(dialog).toHaveAccessibleDescription(args.description);
    const bounds = dialog.getBoundingClientRect();
    await fireEvent.click(dialog, { clientX: bounds.left - 1, clientY: bounds.top });
    await expect(dialog).not.toBeVisible();
    const trigger = canvas.getByRole("button", { name: args.triggerLabel });
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
    await userEvent.click(canvas.getByRole("button", { name: args.closeLabel ?? "Close drawer" }));
    await expect(dialog).not.toBeVisible();
    await userEvent.click(trigger);
  },
};

export const RightMediumCustomCloseProtectedNoDescription: Story = {
  args: {
    triggerLabel: "Open filters",
    label: "Report filters",
    children: "Choose which reports appear in this workspace.",
    placement: "right",
    size: "medium",
    closeLabel: "Back to reports",
    closeOnBackdrop: false,
  },
  render: (args) => <Drawer {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: args.triggerLabel });
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
    const dialog = canvas.getByRole("dialog", { name: args.label });
    await expect(dialog).toBeVisible();
    const bounds = dialog.getBoundingClientRect();
    await fireEvent.click(dialog, { clientX: bounds.left - 1, clientY: bounds.top });
    await expect(dialog).toBeVisible();
    await userEvent.click(canvas.getByRole("button", { name: args.closeLabel ?? "Close drawer" }));
    await expect(dialog).not.toBeVisible();
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
  },
};

export const RightMediumCustomCloseProtectedWithDescription: Story = {
  args: {
    triggerLabel: "Open filters",
    label: "Report filters",
    children: "Choose which reports appear in this workspace.",
    placement: "right",
    size: "medium",
    closeLabel: "Back to reports",
    closeOnBackdrop: false,
    description: "Filter reports by team, date, and status.",
  },
  render: (args) => <Drawer {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: args.triggerLabel });
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
    const dialog = canvas.getByRole("dialog", { name: args.label });
    await expect(dialog).toBeVisible();
    await expect(dialog).toHaveAccessibleDescription(args.description);
    const bounds = dialog.getBoundingClientRect();
    await fireEvent.click(dialog, { clientX: bounds.left - 1, clientY: bounds.top });
    await expect(dialog).toBeVisible();
    await userEvent.click(canvas.getByRole("button", { name: args.closeLabel ?? "Close drawer" }));
    await expect(dialog).not.toBeVisible();
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
  },
};

export const RightMediumCustomCloseInitiallyOpenProtectedNoDescription: Story = {
  args: {
    triggerLabel: "Open filters",
    label: "Report filters",
    children: "Choose which reports appear in this workspace.",
    placement: "right",
    size: "medium",
    closeLabel: "Back to reports",
    defaultOpen: true,
    closeOnBackdrop: false,
  },
  render: (args) => <Drawer {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dialog = canvas.getByRole("dialog", { name: args.label });
    await expect(dialog).toBeVisible();
    const bounds = dialog.getBoundingClientRect();
    await fireEvent.click(dialog, { clientX: bounds.left - 1, clientY: bounds.top });
    await expect(dialog).toBeVisible();
    await userEvent.click(canvas.getByRole("button", { name: args.closeLabel ?? "Close drawer" }));
    await expect(dialog).not.toBeVisible();
    const trigger = canvas.getByRole("button", { name: args.triggerLabel });
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
  },
};

export const RightMediumCustomCloseInitiallyOpenProtectedWithDescription: Story = {
  args: {
    triggerLabel: "Open filters",
    label: "Report filters",
    children: "Choose which reports appear in this workspace.",
    placement: "right",
    size: "medium",
    closeLabel: "Back to reports",
    defaultOpen: true,
    closeOnBackdrop: false,
    description: "Filter reports by team, date, and status.",
  },
  render: (args) => <Drawer {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dialog = canvas.getByRole("dialog", { name: args.label });
    await expect(dialog).toBeVisible();
    await expect(dialog).toHaveAccessibleDescription(args.description);
    const bounds = dialog.getBoundingClientRect();
    await fireEvent.click(dialog, { clientX: bounds.left - 1, clientY: bounds.top });
    await expect(dialog).toBeVisible();
    await userEvent.click(canvas.getByRole("button", { name: args.closeLabel ?? "Close drawer" }));
    await expect(dialog).not.toBeVisible();
    const trigger = canvas.getByRole("button", { name: args.triggerLabel });
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
  },
};

export const RightLargeStandardCloseClosedNoDescription: Story = {
  args: {
    triggerLabel: "Open filters",
    label: "Report filters",
    children: "Choose which reports appear in this workspace.",
    placement: "right",
    size: "large",
  },
  render: (args) => <Drawer {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: args.triggerLabel });
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
    const dialog = canvas.getByRole("dialog", { name: args.label });
    await expect(dialog).toBeVisible();
    const bounds = dialog.getBoundingClientRect();
    await fireEvent.click(dialog, { clientX: bounds.left - 1, clientY: bounds.top });
    await expect(dialog).not.toBeVisible();
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
    await userEvent.click(canvas.getByRole("button", { name: args.closeLabel ?? "Close drawer" }));
    await expect(dialog).not.toBeVisible();
  },
};

export const RightLargeStandardCloseClosedWithDescription: Story = {
  args: {
    triggerLabel: "Open filters",
    label: "Report filters",
    children: "Choose which reports appear in this workspace.",
    placement: "right",
    size: "large",
    description: "Filter reports by team, date, and status.",
  },
  render: (args) => <Drawer {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: args.triggerLabel });
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
    const dialog = canvas.getByRole("dialog", { name: args.label });
    await expect(dialog).toBeVisible();
    await expect(dialog).toHaveAccessibleDescription(args.description);
    const bounds = dialog.getBoundingClientRect();
    await fireEvent.click(dialog, { clientX: bounds.left - 1, clientY: bounds.top });
    await expect(dialog).not.toBeVisible();
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
    await userEvent.click(canvas.getByRole("button", { name: args.closeLabel ?? "Close drawer" }));
    await expect(dialog).not.toBeVisible();
  },
};

export const RightLargeStandardCloseInitiallyOpenNoDescription: Story = {
  args: {
    triggerLabel: "Open filters",
    label: "Report filters",
    children: "Choose which reports appear in this workspace.",
    placement: "right",
    size: "large",
    defaultOpen: true,
  },
  render: (args) => <Drawer {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dialog = canvas.getByRole("dialog", { name: args.label });
    await expect(dialog).toBeVisible();
    const bounds = dialog.getBoundingClientRect();
    await fireEvent.click(dialog, { clientX: bounds.left - 1, clientY: bounds.top });
    await expect(dialog).not.toBeVisible();
    const trigger = canvas.getByRole("button", { name: args.triggerLabel });
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
    await userEvent.click(canvas.getByRole("button", { name: args.closeLabel ?? "Close drawer" }));
    await expect(dialog).not.toBeVisible();
    await userEvent.click(trigger);
  },
};

export const RightLargeStandardCloseInitiallyOpenWithDescription: Story = {
  args: {
    triggerLabel: "Open filters",
    label: "Report filters",
    children: "Choose which reports appear in this workspace.",
    placement: "right",
    size: "large",
    defaultOpen: true,
    description: "Filter reports by team, date, and status.",
  },
  render: (args) => <Drawer {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dialog = canvas.getByRole("dialog", { name: args.label });
    await expect(dialog).toBeVisible();
    await expect(dialog).toHaveAccessibleDescription(args.description);
    const bounds = dialog.getBoundingClientRect();
    await fireEvent.click(dialog, { clientX: bounds.left - 1, clientY: bounds.top });
    await expect(dialog).not.toBeVisible();
    const trigger = canvas.getByRole("button", { name: args.triggerLabel });
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
    await userEvent.click(canvas.getByRole("button", { name: args.closeLabel ?? "Close drawer" }));
    await expect(dialog).not.toBeVisible();
    await userEvent.click(trigger);
  },
};

export const RightLargeStandardCloseProtectedNoDescription: Story = {
  args: {
    triggerLabel: "Open filters",
    label: "Report filters",
    children: "Choose which reports appear in this workspace.",
    placement: "right",
    size: "large",
    closeOnBackdrop: false,
  },
  render: (args) => <Drawer {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: args.triggerLabel });
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
    const dialog = canvas.getByRole("dialog", { name: args.label });
    await expect(dialog).toBeVisible();
    const bounds = dialog.getBoundingClientRect();
    await fireEvent.click(dialog, { clientX: bounds.left - 1, clientY: bounds.top });
    await expect(dialog).toBeVisible();
    await userEvent.click(canvas.getByRole("button", { name: args.closeLabel ?? "Close drawer" }));
    await expect(dialog).not.toBeVisible();
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
  },
};

export const RightLargeStandardCloseProtectedWithDescription: Story = {
  args: {
    triggerLabel: "Open filters",
    label: "Report filters",
    children: "Choose which reports appear in this workspace.",
    placement: "right",
    size: "large",
    closeOnBackdrop: false,
    description: "Filter reports by team, date, and status.",
  },
  render: (args) => <Drawer {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: args.triggerLabel });
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
    const dialog = canvas.getByRole("dialog", { name: args.label });
    await expect(dialog).toBeVisible();
    await expect(dialog).toHaveAccessibleDescription(args.description);
    const bounds = dialog.getBoundingClientRect();
    await fireEvent.click(dialog, { clientX: bounds.left - 1, clientY: bounds.top });
    await expect(dialog).toBeVisible();
    await userEvent.click(canvas.getByRole("button", { name: args.closeLabel ?? "Close drawer" }));
    await expect(dialog).not.toBeVisible();
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
  },
};

export const RightLargeStandardCloseInitiallyOpenProtectedNoDescription: Story = {
  args: {
    triggerLabel: "Open filters",
    label: "Report filters",
    children: "Choose which reports appear in this workspace.",
    placement: "right",
    size: "large",
    defaultOpen: true,
    closeOnBackdrop: false,
  },
  render: (args) => <Drawer {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dialog = canvas.getByRole("dialog", { name: args.label });
    await expect(dialog).toBeVisible();
    const bounds = dialog.getBoundingClientRect();
    await fireEvent.click(dialog, { clientX: bounds.left - 1, clientY: bounds.top });
    await expect(dialog).toBeVisible();
    await userEvent.click(canvas.getByRole("button", { name: args.closeLabel ?? "Close drawer" }));
    await expect(dialog).not.toBeVisible();
    const trigger = canvas.getByRole("button", { name: args.triggerLabel });
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
  },
};

export const RightLargeStandardCloseInitiallyOpenProtectedWithDescription: Story = {
  args: {
    triggerLabel: "Open filters",
    label: "Report filters",
    children: "Choose which reports appear in this workspace.",
    placement: "right",
    size: "large",
    defaultOpen: true,
    closeOnBackdrop: false,
    description: "Filter reports by team, date, and status.",
  },
  render: (args) => <Drawer {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dialog = canvas.getByRole("dialog", { name: args.label });
    await expect(dialog).toBeVisible();
    await expect(dialog).toHaveAccessibleDescription(args.description);
    const bounds = dialog.getBoundingClientRect();
    await fireEvent.click(dialog, { clientX: bounds.left - 1, clientY: bounds.top });
    await expect(dialog).toBeVisible();
    await userEvent.click(canvas.getByRole("button", { name: args.closeLabel ?? "Close drawer" }));
    await expect(dialog).not.toBeVisible();
    const trigger = canvas.getByRole("button", { name: args.triggerLabel });
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
  },
};

export const RightLargeCustomCloseClosedNoDescription: Story = {
  args: {
    triggerLabel: "Open filters",
    label: "Report filters",
    children: "Choose which reports appear in this workspace.",
    placement: "right",
    size: "large",
    closeLabel: "Back to reports",
  },
  render: (args) => <Drawer {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: args.triggerLabel });
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
    const dialog = canvas.getByRole("dialog", { name: args.label });
    await expect(dialog).toBeVisible();
    const bounds = dialog.getBoundingClientRect();
    await fireEvent.click(dialog, { clientX: bounds.left - 1, clientY: bounds.top });
    await expect(dialog).not.toBeVisible();
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
    await userEvent.click(canvas.getByRole("button", { name: args.closeLabel ?? "Close drawer" }));
    await expect(dialog).not.toBeVisible();
  },
};

export const RightLargeCustomCloseClosedWithDescription: Story = {
  args: {
    triggerLabel: "Open filters",
    label: "Report filters",
    children: "Choose which reports appear in this workspace.",
    placement: "right",
    size: "large",
    closeLabel: "Back to reports",
    description: "Filter reports by team, date, and status.",
  },
  render: (args) => <Drawer {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: args.triggerLabel });
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
    const dialog = canvas.getByRole("dialog", { name: args.label });
    await expect(dialog).toBeVisible();
    await expect(dialog).toHaveAccessibleDescription(args.description);
    const bounds = dialog.getBoundingClientRect();
    await fireEvent.click(dialog, { clientX: bounds.left - 1, clientY: bounds.top });
    await expect(dialog).not.toBeVisible();
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
    await userEvent.click(canvas.getByRole("button", { name: args.closeLabel ?? "Close drawer" }));
    await expect(dialog).not.toBeVisible();
  },
};

export const RightLargeCustomCloseInitiallyOpenNoDescription: Story = {
  args: {
    triggerLabel: "Open filters",
    label: "Report filters",
    children: "Choose which reports appear in this workspace.",
    placement: "right",
    size: "large",
    closeLabel: "Back to reports",
    defaultOpen: true,
  },
  render: (args) => <Drawer {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dialog = canvas.getByRole("dialog", { name: args.label });
    await expect(dialog).toBeVisible();
    const bounds = dialog.getBoundingClientRect();
    await fireEvent.click(dialog, { clientX: bounds.left - 1, clientY: bounds.top });
    await expect(dialog).not.toBeVisible();
    const trigger = canvas.getByRole("button", { name: args.triggerLabel });
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
    await userEvent.click(canvas.getByRole("button", { name: args.closeLabel ?? "Close drawer" }));
    await expect(dialog).not.toBeVisible();
    await userEvent.click(trigger);
  },
};

export const RightLargeCustomCloseInitiallyOpenWithDescription: Story = {
  args: {
    triggerLabel: "Open filters",
    label: "Report filters",
    children: "Choose which reports appear in this workspace.",
    placement: "right",
    size: "large",
    closeLabel: "Back to reports",
    defaultOpen: true,
    description: "Filter reports by team, date, and status.",
  },
  render: (args) => <Drawer {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dialog = canvas.getByRole("dialog", { name: args.label });
    await expect(dialog).toBeVisible();
    await expect(dialog).toHaveAccessibleDescription(args.description);
    const bounds = dialog.getBoundingClientRect();
    await fireEvent.click(dialog, { clientX: bounds.left - 1, clientY: bounds.top });
    await expect(dialog).not.toBeVisible();
    const trigger = canvas.getByRole("button", { name: args.triggerLabel });
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
    await userEvent.click(canvas.getByRole("button", { name: args.closeLabel ?? "Close drawer" }));
    await expect(dialog).not.toBeVisible();
    await userEvent.click(trigger);
  },
};

export const RightLargeCustomCloseProtectedNoDescription: Story = {
  args: {
    triggerLabel: "Open filters",
    label: "Report filters",
    children: "Choose which reports appear in this workspace.",
    placement: "right",
    size: "large",
    closeLabel: "Back to reports",
    closeOnBackdrop: false,
  },
  render: (args) => <Drawer {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: args.triggerLabel });
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
    const dialog = canvas.getByRole("dialog", { name: args.label });
    await expect(dialog).toBeVisible();
    const bounds = dialog.getBoundingClientRect();
    await fireEvent.click(dialog, { clientX: bounds.left - 1, clientY: bounds.top });
    await expect(dialog).toBeVisible();
    await userEvent.click(canvas.getByRole("button", { name: args.closeLabel ?? "Close drawer" }));
    await expect(dialog).not.toBeVisible();
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
  },
};

export const RightLargeCustomCloseProtectedWithDescription: Story = {
  args: {
    triggerLabel: "Open filters",
    label: "Report filters",
    children: "Choose which reports appear in this workspace.",
    placement: "right",
    size: "large",
    closeLabel: "Back to reports",
    closeOnBackdrop: false,
    description: "Filter reports by team, date, and status.",
  },
  render: (args) => <Drawer {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: args.triggerLabel });
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
    const dialog = canvas.getByRole("dialog", { name: args.label });
    await expect(dialog).toBeVisible();
    await expect(dialog).toHaveAccessibleDescription(args.description);
    const bounds = dialog.getBoundingClientRect();
    await fireEvent.click(dialog, { clientX: bounds.left - 1, clientY: bounds.top });
    await expect(dialog).toBeVisible();
    await userEvent.click(canvas.getByRole("button", { name: args.closeLabel ?? "Close drawer" }));
    await expect(dialog).not.toBeVisible();
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
  },
};

export const RightLargeCustomCloseInitiallyOpenProtectedNoDescription: Story = {
  args: {
    triggerLabel: "Open filters",
    label: "Report filters",
    children: "Choose which reports appear in this workspace.",
    placement: "right",
    size: "large",
    closeLabel: "Back to reports",
    defaultOpen: true,
    closeOnBackdrop: false,
  },
  render: (args) => <Drawer {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dialog = canvas.getByRole("dialog", { name: args.label });
    await expect(dialog).toBeVisible();
    const bounds = dialog.getBoundingClientRect();
    await fireEvent.click(dialog, { clientX: bounds.left - 1, clientY: bounds.top });
    await expect(dialog).toBeVisible();
    await userEvent.click(canvas.getByRole("button", { name: args.closeLabel ?? "Close drawer" }));
    await expect(dialog).not.toBeVisible();
    const trigger = canvas.getByRole("button", { name: args.triggerLabel });
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
  },
};

export const RightLargeCustomCloseInitiallyOpenProtectedWithDescription: Story = {
  args: {
    triggerLabel: "Open filters",
    label: "Report filters",
    children: "Choose which reports appear in this workspace.",
    placement: "right",
    size: "large",
    closeLabel: "Back to reports",
    defaultOpen: true,
    closeOnBackdrop: false,
    description: "Filter reports by team, date, and status.",
  },
  render: (args) => <Drawer {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dialog = canvas.getByRole("dialog", { name: args.label });
    await expect(dialog).toBeVisible();
    await expect(dialog).toHaveAccessibleDescription(args.description);
    const bounds = dialog.getBoundingClientRect();
    await fireEvent.click(dialog, { clientX: bounds.left - 1, clientY: bounds.top });
    await expect(dialog).toBeVisible();
    await userEvent.click(canvas.getByRole("button", { name: args.closeLabel ?? "Close drawer" }));
    await expect(dialog).not.toBeVisible();
    const trigger = canvas.getByRole("button", { name: args.triggerLabel });
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
  },
};

export const BottomSmallStandardCloseClosedNoDescription: Story = {
  args: {
    triggerLabel: "Open filters",
    label: "Report filters",
    children: "Choose which reports appear in this workspace.",
    placement: "bottom",
    size: "small",
  },
  render: (args) => <Drawer {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: args.triggerLabel });
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
    const dialog = canvas.getByRole("dialog", { name: args.label });
    await expect(dialog).toBeVisible();
    const bounds = dialog.getBoundingClientRect();
    await fireEvent.click(dialog, { clientX: bounds.left, clientY: bounds.top - 1 });
    await expect(dialog).not.toBeVisible();
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
    await userEvent.click(canvas.getByRole("button", { name: args.closeLabel ?? "Close drawer" }));
    await expect(dialog).not.toBeVisible();
  },
};

export const BottomSmallStandardCloseClosedWithDescription: Story = {
  args: {
    triggerLabel: "Open filters",
    label: "Report filters",
    children: "Choose which reports appear in this workspace.",
    placement: "bottom",
    size: "small",
    description: "Filter reports by team, date, and status.",
  },
  render: (args) => <Drawer {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: args.triggerLabel });
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
    const dialog = canvas.getByRole("dialog", { name: args.label });
    await expect(dialog).toBeVisible();
    await expect(dialog).toHaveAccessibleDescription(args.description);
    const bounds = dialog.getBoundingClientRect();
    await fireEvent.click(dialog, { clientX: bounds.left, clientY: bounds.top - 1 });
    await expect(dialog).not.toBeVisible();
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
    await userEvent.click(canvas.getByRole("button", { name: args.closeLabel ?? "Close drawer" }));
    await expect(dialog).not.toBeVisible();
  },
};

export const BottomSmallStandardCloseInitiallyOpenNoDescription: Story = {
  args: {
    triggerLabel: "Open filters",
    label: "Report filters",
    children: "Choose which reports appear in this workspace.",
    placement: "bottom",
    size: "small",
    defaultOpen: true,
  },
  render: (args) => <Drawer {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dialog = canvas.getByRole("dialog", { name: args.label });
    await expect(dialog).toBeVisible();
    const bounds = dialog.getBoundingClientRect();
    await fireEvent.click(dialog, { clientX: bounds.left, clientY: bounds.top - 1 });
    await expect(dialog).not.toBeVisible();
    const trigger = canvas.getByRole("button", { name: args.triggerLabel });
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
    await userEvent.click(canvas.getByRole("button", { name: args.closeLabel ?? "Close drawer" }));
    await expect(dialog).not.toBeVisible();
    await userEvent.click(trigger);
  },
};

export const BottomSmallStandardCloseInitiallyOpenWithDescription: Story = {
  args: {
    triggerLabel: "Open filters",
    label: "Report filters",
    children: "Choose which reports appear in this workspace.",
    placement: "bottom",
    size: "small",
    defaultOpen: true,
    description: "Filter reports by team, date, and status.",
  },
  render: (args) => <Drawer {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dialog = canvas.getByRole("dialog", { name: args.label });
    await expect(dialog).toBeVisible();
    await expect(dialog).toHaveAccessibleDescription(args.description);
    const bounds = dialog.getBoundingClientRect();
    await fireEvent.click(dialog, { clientX: bounds.left, clientY: bounds.top - 1 });
    await expect(dialog).not.toBeVisible();
    const trigger = canvas.getByRole("button", { name: args.triggerLabel });
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
    await userEvent.click(canvas.getByRole("button", { name: args.closeLabel ?? "Close drawer" }));
    await expect(dialog).not.toBeVisible();
    await userEvent.click(trigger);
  },
};

export const BottomSmallStandardCloseProtectedNoDescription: Story = {
  args: {
    triggerLabel: "Open filters",
    label: "Report filters",
    children: "Choose which reports appear in this workspace.",
    placement: "bottom",
    size: "small",
    closeOnBackdrop: false,
  },
  render: (args) => <Drawer {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: args.triggerLabel });
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
    const dialog = canvas.getByRole("dialog", { name: args.label });
    await expect(dialog).toBeVisible();
    const bounds = dialog.getBoundingClientRect();
    await fireEvent.click(dialog, { clientX: bounds.left, clientY: bounds.top - 1 });
    await expect(dialog).toBeVisible();
    await userEvent.click(canvas.getByRole("button", { name: args.closeLabel ?? "Close drawer" }));
    await expect(dialog).not.toBeVisible();
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
  },
};

export const BottomSmallStandardCloseProtectedWithDescription: Story = {
  args: {
    triggerLabel: "Open filters",
    label: "Report filters",
    children: "Choose which reports appear in this workspace.",
    placement: "bottom",
    size: "small",
    closeOnBackdrop: false,
    description: "Filter reports by team, date, and status.",
  },
  render: (args) => <Drawer {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: args.triggerLabel });
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
    const dialog = canvas.getByRole("dialog", { name: args.label });
    await expect(dialog).toBeVisible();
    await expect(dialog).toHaveAccessibleDescription(args.description);
    const bounds = dialog.getBoundingClientRect();
    await fireEvent.click(dialog, { clientX: bounds.left, clientY: bounds.top - 1 });
    await expect(dialog).toBeVisible();
    await userEvent.click(canvas.getByRole("button", { name: args.closeLabel ?? "Close drawer" }));
    await expect(dialog).not.toBeVisible();
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
  },
};

export const BottomSmallStandardCloseInitiallyOpenProtectedNoDescription: Story = {
  args: {
    triggerLabel: "Open filters",
    label: "Report filters",
    children: "Choose which reports appear in this workspace.",
    placement: "bottom",
    size: "small",
    defaultOpen: true,
    closeOnBackdrop: false,
  },
  render: (args) => <Drawer {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dialog = canvas.getByRole("dialog", { name: args.label });
    await expect(dialog).toBeVisible();
    const bounds = dialog.getBoundingClientRect();
    await fireEvent.click(dialog, { clientX: bounds.left, clientY: bounds.top - 1 });
    await expect(dialog).toBeVisible();
    await userEvent.click(canvas.getByRole("button", { name: args.closeLabel ?? "Close drawer" }));
    await expect(dialog).not.toBeVisible();
    const trigger = canvas.getByRole("button", { name: args.triggerLabel });
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
  },
};

export const BottomSmallStandardCloseInitiallyOpenProtectedWithDescription: Story = {
  args: {
    triggerLabel: "Open filters",
    label: "Report filters",
    children: "Choose which reports appear in this workspace.",
    placement: "bottom",
    size: "small",
    defaultOpen: true,
    closeOnBackdrop: false,
    description: "Filter reports by team, date, and status.",
  },
  render: (args) => <Drawer {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dialog = canvas.getByRole("dialog", { name: args.label });
    await expect(dialog).toBeVisible();
    await expect(dialog).toHaveAccessibleDescription(args.description);
    const bounds = dialog.getBoundingClientRect();
    await fireEvent.click(dialog, { clientX: bounds.left, clientY: bounds.top - 1 });
    await expect(dialog).toBeVisible();
    await userEvent.click(canvas.getByRole("button", { name: args.closeLabel ?? "Close drawer" }));
    await expect(dialog).not.toBeVisible();
    const trigger = canvas.getByRole("button", { name: args.triggerLabel });
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
  },
};

export const BottomSmallCustomCloseClosedNoDescription: Story = {
  args: {
    triggerLabel: "Open filters",
    label: "Report filters",
    children: "Choose which reports appear in this workspace.",
    placement: "bottom",
    size: "small",
    closeLabel: "Back to reports",
  },
  render: (args) => <Drawer {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: args.triggerLabel });
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
    const dialog = canvas.getByRole("dialog", { name: args.label });
    await expect(dialog).toBeVisible();
    const bounds = dialog.getBoundingClientRect();
    await fireEvent.click(dialog, { clientX: bounds.left, clientY: bounds.top - 1 });
    await expect(dialog).not.toBeVisible();
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
    await userEvent.click(canvas.getByRole("button", { name: args.closeLabel ?? "Close drawer" }));
    await expect(dialog).not.toBeVisible();
  },
};

export const BottomSmallCustomCloseClosedWithDescription: Story = {
  args: {
    triggerLabel: "Open filters",
    label: "Report filters",
    children: "Choose which reports appear in this workspace.",
    placement: "bottom",
    size: "small",
    closeLabel: "Back to reports",
    description: "Filter reports by team, date, and status.",
  },
  render: (args) => <Drawer {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: args.triggerLabel });
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
    const dialog = canvas.getByRole("dialog", { name: args.label });
    await expect(dialog).toBeVisible();
    await expect(dialog).toHaveAccessibleDescription(args.description);
    const bounds = dialog.getBoundingClientRect();
    await fireEvent.click(dialog, { clientX: bounds.left, clientY: bounds.top - 1 });
    await expect(dialog).not.toBeVisible();
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
    await userEvent.click(canvas.getByRole("button", { name: args.closeLabel ?? "Close drawer" }));
    await expect(dialog).not.toBeVisible();
  },
};

export const BottomSmallCustomCloseInitiallyOpenNoDescription: Story = {
  args: {
    triggerLabel: "Open filters",
    label: "Report filters",
    children: "Choose which reports appear in this workspace.",
    placement: "bottom",
    size: "small",
    closeLabel: "Back to reports",
    defaultOpen: true,
  },
  render: (args) => <Drawer {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dialog = canvas.getByRole("dialog", { name: args.label });
    await expect(dialog).toBeVisible();
    const bounds = dialog.getBoundingClientRect();
    await fireEvent.click(dialog, { clientX: bounds.left, clientY: bounds.top - 1 });
    await expect(dialog).not.toBeVisible();
    const trigger = canvas.getByRole("button", { name: args.triggerLabel });
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
    await userEvent.click(canvas.getByRole("button", { name: args.closeLabel ?? "Close drawer" }));
    await expect(dialog).not.toBeVisible();
    await userEvent.click(trigger);
  },
};

export const BottomSmallCustomCloseInitiallyOpenWithDescription: Story = {
  args: {
    triggerLabel: "Open filters",
    label: "Report filters",
    children: "Choose which reports appear in this workspace.",
    placement: "bottom",
    size: "small",
    closeLabel: "Back to reports",
    defaultOpen: true,
    description: "Filter reports by team, date, and status.",
  },
  render: (args) => <Drawer {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dialog = canvas.getByRole("dialog", { name: args.label });
    await expect(dialog).toBeVisible();
    await expect(dialog).toHaveAccessibleDescription(args.description);
    const bounds = dialog.getBoundingClientRect();
    await fireEvent.click(dialog, { clientX: bounds.left, clientY: bounds.top - 1 });
    await expect(dialog).not.toBeVisible();
    const trigger = canvas.getByRole("button", { name: args.triggerLabel });
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
    await userEvent.click(canvas.getByRole("button", { name: args.closeLabel ?? "Close drawer" }));
    await expect(dialog).not.toBeVisible();
    await userEvent.click(trigger);
  },
};

export const BottomSmallCustomCloseProtectedNoDescription: Story = {
  args: {
    triggerLabel: "Open filters",
    label: "Report filters",
    children: "Choose which reports appear in this workspace.",
    placement: "bottom",
    size: "small",
    closeLabel: "Back to reports",
    closeOnBackdrop: false,
  },
  render: (args) => <Drawer {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: args.triggerLabel });
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
    const dialog = canvas.getByRole("dialog", { name: args.label });
    await expect(dialog).toBeVisible();
    const bounds = dialog.getBoundingClientRect();
    await fireEvent.click(dialog, { clientX: bounds.left, clientY: bounds.top - 1 });
    await expect(dialog).toBeVisible();
    await userEvent.click(canvas.getByRole("button", { name: args.closeLabel ?? "Close drawer" }));
    await expect(dialog).not.toBeVisible();
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
  },
};

export const BottomSmallCustomCloseProtectedWithDescription: Story = {
  args: {
    triggerLabel: "Open filters",
    label: "Report filters",
    children: "Choose which reports appear in this workspace.",
    placement: "bottom",
    size: "small",
    closeLabel: "Back to reports",
    closeOnBackdrop: false,
    description: "Filter reports by team, date, and status.",
  },
  render: (args) => <Drawer {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: args.triggerLabel });
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
    const dialog = canvas.getByRole("dialog", { name: args.label });
    await expect(dialog).toBeVisible();
    await expect(dialog).toHaveAccessibleDescription(args.description);
    const bounds = dialog.getBoundingClientRect();
    await fireEvent.click(dialog, { clientX: bounds.left, clientY: bounds.top - 1 });
    await expect(dialog).toBeVisible();
    await userEvent.click(canvas.getByRole("button", { name: args.closeLabel ?? "Close drawer" }));
    await expect(dialog).not.toBeVisible();
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
  },
};

export const BottomSmallCustomCloseInitiallyOpenProtectedNoDescription: Story = {
  args: {
    triggerLabel: "Open filters",
    label: "Report filters",
    children: "Choose which reports appear in this workspace.",
    placement: "bottom",
    size: "small",
    closeLabel: "Back to reports",
    defaultOpen: true,
    closeOnBackdrop: false,
  },
  render: (args) => <Drawer {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dialog = canvas.getByRole("dialog", { name: args.label });
    await expect(dialog).toBeVisible();
    const bounds = dialog.getBoundingClientRect();
    await fireEvent.click(dialog, { clientX: bounds.left, clientY: bounds.top - 1 });
    await expect(dialog).toBeVisible();
    await userEvent.click(canvas.getByRole("button", { name: args.closeLabel ?? "Close drawer" }));
    await expect(dialog).not.toBeVisible();
    const trigger = canvas.getByRole("button", { name: args.triggerLabel });
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
  },
};

export const BottomSmallCustomCloseInitiallyOpenProtectedWithDescription: Story = {
  args: {
    triggerLabel: "Open filters",
    label: "Report filters",
    children: "Choose which reports appear in this workspace.",
    placement: "bottom",
    size: "small",
    closeLabel: "Back to reports",
    defaultOpen: true,
    closeOnBackdrop: false,
    description: "Filter reports by team, date, and status.",
  },
  render: (args) => <Drawer {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dialog = canvas.getByRole("dialog", { name: args.label });
    await expect(dialog).toBeVisible();
    await expect(dialog).toHaveAccessibleDescription(args.description);
    const bounds = dialog.getBoundingClientRect();
    await fireEvent.click(dialog, { clientX: bounds.left, clientY: bounds.top - 1 });
    await expect(dialog).toBeVisible();
    await userEvent.click(canvas.getByRole("button", { name: args.closeLabel ?? "Close drawer" }));
    await expect(dialog).not.toBeVisible();
    const trigger = canvas.getByRole("button", { name: args.triggerLabel });
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
  },
};

export const BottomMediumStandardCloseClosedNoDescription: Story = {
  args: {
    triggerLabel: "Open filters",
    label: "Report filters",
    children: "Choose which reports appear in this workspace.",
    placement: "bottom",
    size: "medium",
  },
  render: (args) => <Drawer {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: args.triggerLabel });
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
    const dialog = canvas.getByRole("dialog", { name: args.label });
    await expect(dialog).toBeVisible();
    const bounds = dialog.getBoundingClientRect();
    await fireEvent.click(dialog, { clientX: bounds.left, clientY: bounds.top - 1 });
    await expect(dialog).not.toBeVisible();
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
    await userEvent.click(canvas.getByRole("button", { name: args.closeLabel ?? "Close drawer" }));
    await expect(dialog).not.toBeVisible();
  },
};

export const BottomMediumStandardCloseClosedWithDescription: Story = {
  args: {
    triggerLabel: "Open filters",
    label: "Report filters",
    children: "Choose which reports appear in this workspace.",
    placement: "bottom",
    size: "medium",
    description: "Filter reports by team, date, and status.",
  },
  render: (args) => <Drawer {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: args.triggerLabel });
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
    const dialog = canvas.getByRole("dialog", { name: args.label });
    await expect(dialog).toBeVisible();
    await expect(dialog).toHaveAccessibleDescription(args.description);
    const bounds = dialog.getBoundingClientRect();
    await fireEvent.click(dialog, { clientX: bounds.left, clientY: bounds.top - 1 });
    await expect(dialog).not.toBeVisible();
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
    await userEvent.click(canvas.getByRole("button", { name: args.closeLabel ?? "Close drawer" }));
    await expect(dialog).not.toBeVisible();
  },
};

export const BottomMediumStandardCloseInitiallyOpenNoDescription: Story = {
  args: {
    triggerLabel: "Open filters",
    label: "Report filters",
    children: "Choose which reports appear in this workspace.",
    placement: "bottom",
    size: "medium",
    defaultOpen: true,
  },
  render: (args) => <Drawer {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dialog = canvas.getByRole("dialog", { name: args.label });
    await expect(dialog).toBeVisible();
    const bounds = dialog.getBoundingClientRect();
    await fireEvent.click(dialog, { clientX: bounds.left, clientY: bounds.top - 1 });
    await expect(dialog).not.toBeVisible();
    const trigger = canvas.getByRole("button", { name: args.triggerLabel });
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
    await userEvent.click(canvas.getByRole("button", { name: args.closeLabel ?? "Close drawer" }));
    await expect(dialog).not.toBeVisible();
    await userEvent.click(trigger);
  },
};

export const BottomMediumStandardCloseInitiallyOpenWithDescription: Story = {
  args: {
    triggerLabel: "Open filters",
    label: "Report filters",
    children: "Choose which reports appear in this workspace.",
    placement: "bottom",
    size: "medium",
    defaultOpen: true,
    description: "Filter reports by team, date, and status.",
  },
  render: (args) => <Drawer {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dialog = canvas.getByRole("dialog", { name: args.label });
    await expect(dialog).toBeVisible();
    await expect(dialog).toHaveAccessibleDescription(args.description);
    const bounds = dialog.getBoundingClientRect();
    await fireEvent.click(dialog, { clientX: bounds.left, clientY: bounds.top - 1 });
    await expect(dialog).not.toBeVisible();
    const trigger = canvas.getByRole("button", { name: args.triggerLabel });
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
    await userEvent.click(canvas.getByRole("button", { name: args.closeLabel ?? "Close drawer" }));
    await expect(dialog).not.toBeVisible();
    await userEvent.click(trigger);
  },
};

export const BottomMediumStandardCloseProtectedNoDescription: Story = {
  args: {
    triggerLabel: "Open filters",
    label: "Report filters",
    children: "Choose which reports appear in this workspace.",
    placement: "bottom",
    size: "medium",
    closeOnBackdrop: false,
  },
  render: (args) => <Drawer {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: args.triggerLabel });
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
    const dialog = canvas.getByRole("dialog", { name: args.label });
    await expect(dialog).toBeVisible();
    const bounds = dialog.getBoundingClientRect();
    await fireEvent.click(dialog, { clientX: bounds.left, clientY: bounds.top - 1 });
    await expect(dialog).toBeVisible();
    await userEvent.click(canvas.getByRole("button", { name: args.closeLabel ?? "Close drawer" }));
    await expect(dialog).not.toBeVisible();
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
  },
};

export const BottomMediumStandardCloseProtectedWithDescription: Story = {
  args: {
    triggerLabel: "Open filters",
    label: "Report filters",
    children: "Choose which reports appear in this workspace.",
    placement: "bottom",
    size: "medium",
    closeOnBackdrop: false,
    description: "Filter reports by team, date, and status.",
  },
  render: (args) => <Drawer {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: args.triggerLabel });
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
    const dialog = canvas.getByRole("dialog", { name: args.label });
    await expect(dialog).toBeVisible();
    await expect(dialog).toHaveAccessibleDescription(args.description);
    const bounds = dialog.getBoundingClientRect();
    await fireEvent.click(dialog, { clientX: bounds.left, clientY: bounds.top - 1 });
    await expect(dialog).toBeVisible();
    await userEvent.click(canvas.getByRole("button", { name: args.closeLabel ?? "Close drawer" }));
    await expect(dialog).not.toBeVisible();
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
  },
};

export const BottomMediumStandardCloseInitiallyOpenProtectedNoDescription: Story = {
  args: {
    triggerLabel: "Open filters",
    label: "Report filters",
    children: "Choose which reports appear in this workspace.",
    placement: "bottom",
    size: "medium",
    defaultOpen: true,
    closeOnBackdrop: false,
  },
  render: (args) => <Drawer {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dialog = canvas.getByRole("dialog", { name: args.label });
    await expect(dialog).toBeVisible();
    const bounds = dialog.getBoundingClientRect();
    await fireEvent.click(dialog, { clientX: bounds.left, clientY: bounds.top - 1 });
    await expect(dialog).toBeVisible();
    await userEvent.click(canvas.getByRole("button", { name: args.closeLabel ?? "Close drawer" }));
    await expect(dialog).not.toBeVisible();
    const trigger = canvas.getByRole("button", { name: args.triggerLabel });
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
  },
};

export const BottomMediumStandardCloseInitiallyOpenProtectedWithDescription: Story = {
  args: {
    triggerLabel: "Open filters",
    label: "Report filters",
    children: "Choose which reports appear in this workspace.",
    placement: "bottom",
    size: "medium",
    defaultOpen: true,
    closeOnBackdrop: false,
    description: "Filter reports by team, date, and status.",
  },
  render: (args) => <Drawer {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dialog = canvas.getByRole("dialog", { name: args.label });
    await expect(dialog).toBeVisible();
    await expect(dialog).toHaveAccessibleDescription(args.description);
    const bounds = dialog.getBoundingClientRect();
    await fireEvent.click(dialog, { clientX: bounds.left, clientY: bounds.top - 1 });
    await expect(dialog).toBeVisible();
    await userEvent.click(canvas.getByRole("button", { name: args.closeLabel ?? "Close drawer" }));
    await expect(dialog).not.toBeVisible();
    const trigger = canvas.getByRole("button", { name: args.triggerLabel });
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
  },
};

export const BottomMediumCustomCloseClosedNoDescription: Story = {
  args: {
    triggerLabel: "Open filters",
    label: "Report filters",
    children: "Choose which reports appear in this workspace.",
    placement: "bottom",
    size: "medium",
    closeLabel: "Back to reports",
  },
  render: (args) => <Drawer {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: args.triggerLabel });
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
    const dialog = canvas.getByRole("dialog", { name: args.label });
    await expect(dialog).toBeVisible();
    const bounds = dialog.getBoundingClientRect();
    await fireEvent.click(dialog, { clientX: bounds.left, clientY: bounds.top - 1 });
    await expect(dialog).not.toBeVisible();
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
    await userEvent.click(canvas.getByRole("button", { name: args.closeLabel ?? "Close drawer" }));
    await expect(dialog).not.toBeVisible();
  },
};

export const BottomMediumCustomCloseClosedWithDescription: Story = {
  args: {
    triggerLabel: "Open filters",
    label: "Report filters",
    children: "Choose which reports appear in this workspace.",
    placement: "bottom",
    size: "medium",
    closeLabel: "Back to reports",
    description: "Filter reports by team, date, and status.",
  },
  render: (args) => <Drawer {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: args.triggerLabel });
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
    const dialog = canvas.getByRole("dialog", { name: args.label });
    await expect(dialog).toBeVisible();
    await expect(dialog).toHaveAccessibleDescription(args.description);
    const bounds = dialog.getBoundingClientRect();
    await fireEvent.click(dialog, { clientX: bounds.left, clientY: bounds.top - 1 });
    await expect(dialog).not.toBeVisible();
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
    await userEvent.click(canvas.getByRole("button", { name: args.closeLabel ?? "Close drawer" }));
    await expect(dialog).not.toBeVisible();
  },
};

export const BottomMediumCustomCloseInitiallyOpenNoDescription: Story = {
  args: {
    triggerLabel: "Open filters",
    label: "Report filters",
    children: "Choose which reports appear in this workspace.",
    placement: "bottom",
    size: "medium",
    closeLabel: "Back to reports",
    defaultOpen: true,
  },
  render: (args) => <Drawer {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dialog = canvas.getByRole("dialog", { name: args.label });
    await expect(dialog).toBeVisible();
    const bounds = dialog.getBoundingClientRect();
    await fireEvent.click(dialog, { clientX: bounds.left, clientY: bounds.top - 1 });
    await expect(dialog).not.toBeVisible();
    const trigger = canvas.getByRole("button", { name: args.triggerLabel });
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
    await userEvent.click(canvas.getByRole("button", { name: args.closeLabel ?? "Close drawer" }));
    await expect(dialog).not.toBeVisible();
    await userEvent.click(trigger);
  },
};

export const BottomMediumCustomCloseInitiallyOpenWithDescription: Story = {
  args: {
    triggerLabel: "Open filters",
    label: "Report filters",
    children: "Choose which reports appear in this workspace.",
    placement: "bottom",
    size: "medium",
    closeLabel: "Back to reports",
    defaultOpen: true,
    description: "Filter reports by team, date, and status.",
  },
  render: (args) => <Drawer {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dialog = canvas.getByRole("dialog", { name: args.label });
    await expect(dialog).toBeVisible();
    await expect(dialog).toHaveAccessibleDescription(args.description);
    const bounds = dialog.getBoundingClientRect();
    await fireEvent.click(dialog, { clientX: bounds.left, clientY: bounds.top - 1 });
    await expect(dialog).not.toBeVisible();
    const trigger = canvas.getByRole("button", { name: args.triggerLabel });
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
    await userEvent.click(canvas.getByRole("button", { name: args.closeLabel ?? "Close drawer" }));
    await expect(dialog).not.toBeVisible();
    await userEvent.click(trigger);
  },
};

export const BottomMediumCustomCloseProtectedNoDescription: Story = {
  args: {
    triggerLabel: "Open filters",
    label: "Report filters",
    children: "Choose which reports appear in this workspace.",
    placement: "bottom",
    size: "medium",
    closeLabel: "Back to reports",
    closeOnBackdrop: false,
  },
  render: (args) => <Drawer {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: args.triggerLabel });
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
    const dialog = canvas.getByRole("dialog", { name: args.label });
    await expect(dialog).toBeVisible();
    const bounds = dialog.getBoundingClientRect();
    await fireEvent.click(dialog, { clientX: bounds.left, clientY: bounds.top - 1 });
    await expect(dialog).toBeVisible();
    await userEvent.click(canvas.getByRole("button", { name: args.closeLabel ?? "Close drawer" }));
    await expect(dialog).not.toBeVisible();
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
  },
};

export const BottomMediumCustomCloseProtectedWithDescription: Story = {
  args: {
    triggerLabel: "Open filters",
    label: "Report filters",
    children: "Choose which reports appear in this workspace.",
    placement: "bottom",
    size: "medium",
    closeLabel: "Back to reports",
    closeOnBackdrop: false,
    description: "Filter reports by team, date, and status.",
  },
  render: (args) => <Drawer {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: args.triggerLabel });
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
    const dialog = canvas.getByRole("dialog", { name: args.label });
    await expect(dialog).toBeVisible();
    await expect(dialog).toHaveAccessibleDescription(args.description);
    const bounds = dialog.getBoundingClientRect();
    await fireEvent.click(dialog, { clientX: bounds.left, clientY: bounds.top - 1 });
    await expect(dialog).toBeVisible();
    await userEvent.click(canvas.getByRole("button", { name: args.closeLabel ?? "Close drawer" }));
    await expect(dialog).not.toBeVisible();
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
  },
};

export const BottomMediumCustomCloseInitiallyOpenProtectedNoDescription: Story = {
  args: {
    triggerLabel: "Open filters",
    label: "Report filters",
    children: "Choose which reports appear in this workspace.",
    placement: "bottom",
    size: "medium",
    closeLabel: "Back to reports",
    defaultOpen: true,
    closeOnBackdrop: false,
  },
  render: (args) => <Drawer {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dialog = canvas.getByRole("dialog", { name: args.label });
    await expect(dialog).toBeVisible();
    const bounds = dialog.getBoundingClientRect();
    await fireEvent.click(dialog, { clientX: bounds.left, clientY: bounds.top - 1 });
    await expect(dialog).toBeVisible();
    await userEvent.click(canvas.getByRole("button", { name: args.closeLabel ?? "Close drawer" }));
    await expect(dialog).not.toBeVisible();
    const trigger = canvas.getByRole("button", { name: args.triggerLabel });
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
  },
};

export const BottomMediumCustomCloseInitiallyOpenProtectedWithDescription: Story = {
  args: {
    triggerLabel: "Open filters",
    label: "Report filters",
    children: "Choose which reports appear in this workspace.",
    placement: "bottom",
    size: "medium",
    closeLabel: "Back to reports",
    defaultOpen: true,
    closeOnBackdrop: false,
    description: "Filter reports by team, date, and status.",
  },
  render: (args) => <Drawer {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dialog = canvas.getByRole("dialog", { name: args.label });
    await expect(dialog).toBeVisible();
    await expect(dialog).toHaveAccessibleDescription(args.description);
    const bounds = dialog.getBoundingClientRect();
    await fireEvent.click(dialog, { clientX: bounds.left, clientY: bounds.top - 1 });
    await expect(dialog).toBeVisible();
    await userEvent.click(canvas.getByRole("button", { name: args.closeLabel ?? "Close drawer" }));
    await expect(dialog).not.toBeVisible();
    const trigger = canvas.getByRole("button", { name: args.triggerLabel });
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
  },
};

export const BottomLargeStandardCloseClosedNoDescription: Story = {
  args: {
    triggerLabel: "Open filters",
    label: "Report filters",
    children: "Choose which reports appear in this workspace.",
    placement: "bottom",
    size: "large",
  },
  render: (args) => <Drawer {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: args.triggerLabel });
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
    const dialog = canvas.getByRole("dialog", { name: args.label });
    await expect(dialog).toBeVisible();
    const bounds = dialog.getBoundingClientRect();
    await fireEvent.click(dialog, { clientX: bounds.left, clientY: bounds.top - 1 });
    await expect(dialog).not.toBeVisible();
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
    await userEvent.click(canvas.getByRole("button", { name: args.closeLabel ?? "Close drawer" }));
    await expect(dialog).not.toBeVisible();
  },
};

export const BottomLargeStandardCloseClosedWithDescription: Story = {
  args: {
    triggerLabel: "Open filters",
    label: "Report filters",
    children: "Choose which reports appear in this workspace.",
    placement: "bottom",
    size: "large",
    description: "Filter reports by team, date, and status.",
  },
  render: (args) => <Drawer {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: args.triggerLabel });
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
    const dialog = canvas.getByRole("dialog", { name: args.label });
    await expect(dialog).toBeVisible();
    await expect(dialog).toHaveAccessibleDescription(args.description);
    const bounds = dialog.getBoundingClientRect();
    await fireEvent.click(dialog, { clientX: bounds.left, clientY: bounds.top - 1 });
    await expect(dialog).not.toBeVisible();
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
    await userEvent.click(canvas.getByRole("button", { name: args.closeLabel ?? "Close drawer" }));
    await expect(dialog).not.toBeVisible();
  },
};

export const BottomLargeStandardCloseInitiallyOpenNoDescription: Story = {
  args: {
    triggerLabel: "Open filters",
    label: "Report filters",
    children: "Choose which reports appear in this workspace.",
    placement: "bottom",
    size: "large",
    defaultOpen: true,
  },
  render: (args) => <Drawer {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dialog = canvas.getByRole("dialog", { name: args.label });
    await expect(dialog).toBeVisible();
    const bounds = dialog.getBoundingClientRect();
    await fireEvent.click(dialog, { clientX: bounds.left, clientY: bounds.top - 1 });
    await expect(dialog).not.toBeVisible();
    const trigger = canvas.getByRole("button", { name: args.triggerLabel });
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
    await userEvent.click(canvas.getByRole("button", { name: args.closeLabel ?? "Close drawer" }));
    await expect(dialog).not.toBeVisible();
    await userEvent.click(trigger);
  },
};

export const BottomLargeStandardCloseInitiallyOpenWithDescription: Story = {
  args: {
    triggerLabel: "Open filters",
    label: "Report filters",
    children: "Choose which reports appear in this workspace.",
    placement: "bottom",
    size: "large",
    defaultOpen: true,
    description: "Filter reports by team, date, and status.",
  },
  render: (args) => <Drawer {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dialog = canvas.getByRole("dialog", { name: args.label });
    await expect(dialog).toBeVisible();
    await expect(dialog).toHaveAccessibleDescription(args.description);
    const bounds = dialog.getBoundingClientRect();
    await fireEvent.click(dialog, { clientX: bounds.left, clientY: bounds.top - 1 });
    await expect(dialog).not.toBeVisible();
    const trigger = canvas.getByRole("button", { name: args.triggerLabel });
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
    await userEvent.click(canvas.getByRole("button", { name: args.closeLabel ?? "Close drawer" }));
    await expect(dialog).not.toBeVisible();
    await userEvent.click(trigger);
  },
};

export const BottomLargeStandardCloseProtectedNoDescription: Story = {
  args: {
    triggerLabel: "Open filters",
    label: "Report filters",
    children: "Choose which reports appear in this workspace.",
    placement: "bottom",
    size: "large",
    closeOnBackdrop: false,
  },
  render: (args) => <Drawer {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: args.triggerLabel });
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
    const dialog = canvas.getByRole("dialog", { name: args.label });
    await expect(dialog).toBeVisible();
    const bounds = dialog.getBoundingClientRect();
    await fireEvent.click(dialog, { clientX: bounds.left, clientY: bounds.top - 1 });
    await expect(dialog).toBeVisible();
    await userEvent.click(canvas.getByRole("button", { name: args.closeLabel ?? "Close drawer" }));
    await expect(dialog).not.toBeVisible();
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
  },
};

export const BottomLargeStandardCloseProtectedWithDescription: Story = {
  args: {
    triggerLabel: "Open filters",
    label: "Report filters",
    children: "Choose which reports appear in this workspace.",
    placement: "bottom",
    size: "large",
    closeOnBackdrop: false,
    description: "Filter reports by team, date, and status.",
  },
  render: (args) => <Drawer {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: args.triggerLabel });
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
    const dialog = canvas.getByRole("dialog", { name: args.label });
    await expect(dialog).toBeVisible();
    await expect(dialog).toHaveAccessibleDescription(args.description);
    const bounds = dialog.getBoundingClientRect();
    await fireEvent.click(dialog, { clientX: bounds.left, clientY: bounds.top - 1 });
    await expect(dialog).toBeVisible();
    await userEvent.click(canvas.getByRole("button", { name: args.closeLabel ?? "Close drawer" }));
    await expect(dialog).not.toBeVisible();
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
  },
};

export const BottomLargeStandardCloseInitiallyOpenProtectedNoDescription: Story = {
  args: {
    triggerLabel: "Open filters",
    label: "Report filters",
    children: "Choose which reports appear in this workspace.",
    placement: "bottom",
    size: "large",
    defaultOpen: true,
    closeOnBackdrop: false,
  },
  render: (args) => <Drawer {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dialog = canvas.getByRole("dialog", { name: args.label });
    await expect(dialog).toBeVisible();
    const bounds = dialog.getBoundingClientRect();
    await fireEvent.click(dialog, { clientX: bounds.left, clientY: bounds.top - 1 });
    await expect(dialog).toBeVisible();
    await userEvent.click(canvas.getByRole("button", { name: args.closeLabel ?? "Close drawer" }));
    await expect(dialog).not.toBeVisible();
    const trigger = canvas.getByRole("button", { name: args.triggerLabel });
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
  },
};

export const BottomLargeStandardCloseInitiallyOpenProtectedWithDescription: Story = {
  args: {
    triggerLabel: "Open filters",
    label: "Report filters",
    children: "Choose which reports appear in this workspace.",
    placement: "bottom",
    size: "large",
    defaultOpen: true,
    closeOnBackdrop: false,
    description: "Filter reports by team, date, and status.",
  },
  render: (args) => <Drawer {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dialog = canvas.getByRole("dialog", { name: args.label });
    await expect(dialog).toBeVisible();
    await expect(dialog).toHaveAccessibleDescription(args.description);
    const bounds = dialog.getBoundingClientRect();
    await fireEvent.click(dialog, { clientX: bounds.left, clientY: bounds.top - 1 });
    await expect(dialog).toBeVisible();
    await userEvent.click(canvas.getByRole("button", { name: args.closeLabel ?? "Close drawer" }));
    await expect(dialog).not.toBeVisible();
    const trigger = canvas.getByRole("button", { name: args.triggerLabel });
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
  },
};

export const BottomLargeCustomCloseClosedNoDescription: Story = {
  args: {
    triggerLabel: "Open filters",
    label: "Report filters",
    children: "Choose which reports appear in this workspace.",
    placement: "bottom",
    size: "large",
    closeLabel: "Back to reports",
  },
  render: (args) => <Drawer {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: args.triggerLabel });
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
    const dialog = canvas.getByRole("dialog", { name: args.label });
    await expect(dialog).toBeVisible();
    const bounds = dialog.getBoundingClientRect();
    await fireEvent.click(dialog, { clientX: bounds.left, clientY: bounds.top - 1 });
    await expect(dialog).not.toBeVisible();
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
    await userEvent.click(canvas.getByRole("button", { name: args.closeLabel ?? "Close drawer" }));
    await expect(dialog).not.toBeVisible();
  },
};

export const BottomLargeCustomCloseClosedWithDescription: Story = {
  args: {
    triggerLabel: "Open filters",
    label: "Report filters",
    children: "Choose which reports appear in this workspace.",
    placement: "bottom",
    size: "large",
    closeLabel: "Back to reports",
    description: "Filter reports by team, date, and status.",
  },
  render: (args) => <Drawer {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: args.triggerLabel });
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
    const dialog = canvas.getByRole("dialog", { name: args.label });
    await expect(dialog).toBeVisible();
    await expect(dialog).toHaveAccessibleDescription(args.description);
    const bounds = dialog.getBoundingClientRect();
    await fireEvent.click(dialog, { clientX: bounds.left, clientY: bounds.top - 1 });
    await expect(dialog).not.toBeVisible();
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
    await userEvent.click(canvas.getByRole("button", { name: args.closeLabel ?? "Close drawer" }));
    await expect(dialog).not.toBeVisible();
  },
};

export const BottomLargeCustomCloseInitiallyOpenNoDescription: Story = {
  args: {
    triggerLabel: "Open filters",
    label: "Report filters",
    children: "Choose which reports appear in this workspace.",
    placement: "bottom",
    size: "large",
    closeLabel: "Back to reports",
    defaultOpen: true,
  },
  render: (args) => <Drawer {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dialog = canvas.getByRole("dialog", { name: args.label });
    await expect(dialog).toBeVisible();
    const bounds = dialog.getBoundingClientRect();
    await fireEvent.click(dialog, { clientX: bounds.left, clientY: bounds.top - 1 });
    await expect(dialog).not.toBeVisible();
    const trigger = canvas.getByRole("button", { name: args.triggerLabel });
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
    await userEvent.click(canvas.getByRole("button", { name: args.closeLabel ?? "Close drawer" }));
    await expect(dialog).not.toBeVisible();
    await userEvent.click(trigger);
  },
};

export const BottomLargeCustomCloseInitiallyOpenWithDescription: Story = {
  args: {
    triggerLabel: "Open filters",
    label: "Report filters",
    children: "Choose which reports appear in this workspace.",
    placement: "bottom",
    size: "large",
    closeLabel: "Back to reports",
    defaultOpen: true,
    description: "Filter reports by team, date, and status.",
  },
  render: (args) => <Drawer {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dialog = canvas.getByRole("dialog", { name: args.label });
    await expect(dialog).toBeVisible();
    await expect(dialog).toHaveAccessibleDescription(args.description);
    const bounds = dialog.getBoundingClientRect();
    await fireEvent.click(dialog, { clientX: bounds.left, clientY: bounds.top - 1 });
    await expect(dialog).not.toBeVisible();
    const trigger = canvas.getByRole("button", { name: args.triggerLabel });
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
    await userEvent.click(canvas.getByRole("button", { name: args.closeLabel ?? "Close drawer" }));
    await expect(dialog).not.toBeVisible();
    await userEvent.click(trigger);
  },
};

export const BottomLargeCustomCloseProtectedNoDescription: Story = {
  args: {
    triggerLabel: "Open filters",
    label: "Report filters",
    children: "Choose which reports appear in this workspace.",
    placement: "bottom",
    size: "large",
    closeLabel: "Back to reports",
    closeOnBackdrop: false,
  },
  render: (args) => <Drawer {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: args.triggerLabel });
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
    const dialog = canvas.getByRole("dialog", { name: args.label });
    await expect(dialog).toBeVisible();
    const bounds = dialog.getBoundingClientRect();
    await fireEvent.click(dialog, { clientX: bounds.left, clientY: bounds.top - 1 });
    await expect(dialog).toBeVisible();
    await userEvent.click(canvas.getByRole("button", { name: args.closeLabel ?? "Close drawer" }));
    await expect(dialog).not.toBeVisible();
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
  },
};

export const BottomLargeCustomCloseProtectedWithDescription: Story = {
  args: {
    triggerLabel: "Open filters",
    label: "Report filters",
    children: "Choose which reports appear in this workspace.",
    placement: "bottom",
    size: "large",
    closeLabel: "Back to reports",
    closeOnBackdrop: false,
    description: "Filter reports by team, date, and status.",
  },
  render: (args) => <Drawer {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: args.triggerLabel });
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
    const dialog = canvas.getByRole("dialog", { name: args.label });
    await expect(dialog).toBeVisible();
    await expect(dialog).toHaveAccessibleDescription(args.description);
    const bounds = dialog.getBoundingClientRect();
    await fireEvent.click(dialog, { clientX: bounds.left, clientY: bounds.top - 1 });
    await expect(dialog).toBeVisible();
    await userEvent.click(canvas.getByRole("button", { name: args.closeLabel ?? "Close drawer" }));
    await expect(dialog).not.toBeVisible();
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
  },
};

export const BottomLargeCustomCloseInitiallyOpenProtectedNoDescription: Story = {
  args: {
    triggerLabel: "Open filters",
    label: "Report filters",
    children: "Choose which reports appear in this workspace.",
    placement: "bottom",
    size: "large",
    closeLabel: "Back to reports",
    defaultOpen: true,
    closeOnBackdrop: false,
  },
  render: (args) => <Drawer {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dialog = canvas.getByRole("dialog", { name: args.label });
    await expect(dialog).toBeVisible();
    const bounds = dialog.getBoundingClientRect();
    await fireEvent.click(dialog, { clientX: bounds.left, clientY: bounds.top - 1 });
    await expect(dialog).toBeVisible();
    await userEvent.click(canvas.getByRole("button", { name: args.closeLabel ?? "Close drawer" }));
    await expect(dialog).not.toBeVisible();
    const trigger = canvas.getByRole("button", { name: args.triggerLabel });
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
  },
};

export const BottomLargeCustomCloseInitiallyOpenProtectedWithDescription: Story = {
  args: {
    triggerLabel: "Open filters",
    label: "Report filters",
    children: "Choose which reports appear in this workspace.",
    placement: "bottom",
    size: "large",
    closeLabel: "Back to reports",
    defaultOpen: true,
    closeOnBackdrop: false,
    description: "Filter reports by team, date, and status.",
  },
  render: (args) => <Drawer {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const dialog = canvas.getByRole("dialog", { name: args.label });
    await expect(dialog).toBeVisible();
    await expect(dialog).toHaveAccessibleDescription(args.description);
    const bounds = dialog.getBoundingClientRect();
    await fireEvent.click(dialog, { clientX: bounds.left, clientY: bounds.top - 1 });
    await expect(dialog).toBeVisible();
    await userEvent.click(canvas.getByRole("button", { name: args.closeLabel ?? "Close drawer" }));
    await expect(dialog).not.toBeVisible();
    const trigger = canvas.getByRole("button", { name: args.triggerLabel });
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
  },
};
