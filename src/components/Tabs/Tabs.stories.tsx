import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn } from "storybook/test";
import Tabs from "./Tabs";
import { scenarios } from "./scenarios";

const meta = {
  title: "Components/Tabs",
  component: Tabs,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
  args: { onValueChange: fn() },
} satisfies Meta<typeof Tabs>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { args: scenarios.Default };
export const Empty: Story = { args: scenarios.Empty };
export const SingleTab: Story = { args: scenarios.SingleTab };
export const TwoTabs: Story = { args: scenarios.TwoTabs };
export const SelectedMiddle: Story = { args: scenarios.SelectedMiddle };
export const SelectedLast: Story = { args: scenarios.SelectedLast };
export const ManyTabs: Story = { args: scenarios.ManyTabs };
export const ManyTabsMiddle: Story = { args: scenarios.ManyTabsMiddle };
export const ManyTabsLast: Story = { args: scenarios.ManyTabsLast };
export const UnknownDefault: Story = { args: scenarios.UnknownDefault };
export const WithDisabledTab: Story = { args: scenarios.WithDisabledTab };
export const DisabledFirst: Story = { args: scenarios.DisabledFirst };
export const DisabledDefault: Story = { args: scenarios.DisabledDefault };
export const AllDisabled: Story = { args: scenarios.AllDisabled };
export const SingleDisabled: Story = { args: scenarios.SingleDisabled };
export const SelectedAfterDisabled: Story = {
  args: scenarios.SelectedAfterDisabled,
};
export const ControlledFirst: Story = { args: scenarios.ControlledFirst };
export const ControlledMiddle: Story = { args: scenarios.ControlledMiddle };
export const ControlledLast: Story = { args: scenarios.ControlledLast };
export const ControlledOverridesDefault: Story = {
  args: scenarios.ControlledOverridesDefault,
};
export const UnknownControlled: Story = { args: scenarios.UnknownControlled };
export const DisabledControlled: Story = { args: scenarios.DisabledControlled };
export const Vertical: Story = { args: scenarios.Vertical };
export const VerticalSelected: Story = { args: scenarios.VerticalSelected };
export const VerticalWithDisabled: Story = {
  args: scenarios.VerticalWithDisabled,
};
export const VerticalMany: Story = { args: scenarios.VerticalMany };
export const VerticalControlled: Story = { args: scenarios.VerticalControlled };
export const VerticalSingle: Story = { args: scenarios.VerticalSingle };
export const Pill: Story = { args: scenarios.Pill };
export const PillMiddle: Story = { args: scenarios.PillMiddle };
export const PillLast: Story = { args: scenarios.PillLast };
export const PillVertical: Story = { args: scenarios.PillVertical };
export const PillDisabledTab: Story = { args: scenarios.PillDisabledTab };
export const Manual: Story = { args: scenarios.Manual };
export const ManualSelected: Story = { args: scenarios.ManualSelected };
export const ManualVertical: Story = { args: scenarios.ManualVertical };
export const ManualWithDisabled: Story = { args: scenarios.ManualWithDisabled };
export const ManualControlled: Story = { args: scenarios.ManualControlled };
export const KeyboardNext: Story = { args: scenarios.KeyboardNext };
export const KeyboardPrevious: Story = { args: scenarios.KeyboardPrevious };
export const KeyboardHome: Story = { args: scenarios.KeyboardHome };
export const KeyboardEnd: Story = { args: scenarios.KeyboardEnd };
export const KeyboardWrap: Story = { args: scenarios.KeyboardWrap };
export const KeyboardSkipDisabled: Story = {
  args: scenarios.KeyboardSkipDisabled,
};
export const KeyboardVertical: Story = { args: scenarios.KeyboardVertical };
export const ManualSpace: Story = { args: scenarios.ManualSpace };
export const CurrentNoChange: Story = { args: scenarios.CurrentNoChange };
export const LongLabels: Story = { args: scenarios.LongLabels };
export const LongVerticalLabels: Story = { args: scenarios.LongVerticalLabels };
export const Localized: Story = { args: scenarios.Localized };

// Prop permutations
export const HorizontalAutomaticLineStart: Story = {
  args: {
    label: "Report setup",
    tabs: [
      {
        id: "summary",
        label: "Summary",
        panel: "Report overview",
      },
      {
        id: "schedule",
        label: "Schedule",
        panel: "Set a publishing schedule",
        disabled: true,
      },
      {
        id: "delivery",
        label: "Delivery",
        panel: "Manage recipients",
      },
    ],
    orientation: "horizontal",
    activationMode: "automatic",
    variant: "line",
    defaultValue: "summary",
  },
  render: (args) => <Tabs {...args} />,
  play: async ({ canvas, userEvent }) => {
    const selected = canvas.getByRole("tab", { selected: true });
    const next = canvas.getByRole("tab", { name: "Delivery" });
    await expect(canvas.getByRole("tab", { name: "Schedule" })).toBeDisabled();
    await userEvent.click(selected);
    await userEvent.keyboard("{ArrowRight}");
    await expect(next).toHaveFocus();
    await expect(next).toHaveAttribute("aria-selected", "true");
    await expect(canvas.getByRole("tabpanel", { name: "Delivery" })).toBeVisible();
  },
};

export const HorizontalAutomaticLineEnd: Story = {
  args: {
    label: "Report setup",
    tabs: [
      {
        id: "summary",
        label: "Summary",
        panel: "Report overview",
      },
      {
        id: "schedule",
        label: "Schedule",
        panel: "Set a publishing schedule",
        disabled: true,
      },
      {
        id: "delivery",
        label: "Delivery",
        panel: "Manage recipients",
      },
    ],
    orientation: "horizontal",
    activationMode: "automatic",
    variant: "line",
    defaultValue: "delivery",
  },
  render: (args) => <Tabs {...args} />,
  play: async ({ canvas, userEvent }) => {
    const selected = canvas.getByRole("tab", { selected: true });
    const next = canvas.getByRole("tab", { name: "Summary" });
    await expect(canvas.getByRole("tab", { name: "Schedule" })).toBeDisabled();
    await userEvent.click(selected);
    await userEvent.keyboard("{ArrowRight}");
    await expect(next).toHaveFocus();
    await expect(next).toHaveAttribute("aria-selected", "true");
    await expect(canvas.getByRole("tabpanel", { name: "Summary" })).toBeVisible();
  },
};

export const HorizontalAutomaticLineDisabledDefault: Story = {
  args: {
    label: "Report setup",
    tabs: [
      {
        id: "summary",
        label: "Summary",
        panel: "Report overview",
      },
      {
        id: "schedule",
        label: "Schedule",
        panel: "Set a publishing schedule",
        disabled: true,
      },
      {
        id: "delivery",
        label: "Delivery",
        panel: "Manage recipients",
      },
    ],
    orientation: "horizontal",
    activationMode: "automatic",
    variant: "line",
    defaultValue: "schedule",
  },
  render: (args) => <Tabs {...args} />,
  play: async ({ canvas, userEvent }) => {
    const selected = canvas.getByRole("tab", { selected: true });
    const next = canvas.getByRole("tab", { name: "Delivery" });
    await expect(canvas.getByRole("tab", { name: "Schedule" })).toBeDisabled();
    await userEvent.click(selected);
    await userEvent.keyboard("{ArrowRight}");
    await expect(next).toHaveFocus();
    await expect(next).toHaveAttribute("aria-selected", "true");
    await expect(canvas.getByRole("tabpanel", { name: "Delivery" })).toBeVisible();
  },
};

export const HorizontalAutomaticLineUnknownDefault: Story = {
  args: {
    label: "Report setup",
    tabs: [
      {
        id: "summary",
        label: "Summary",
        panel: "Report overview",
      },
      {
        id: "schedule",
        label: "Schedule",
        panel: "Set a publishing schedule",
        disabled: true,
      },
      {
        id: "delivery",
        label: "Delivery",
        panel: "Manage recipients",
      },
    ],
    orientation: "horizontal",
    activationMode: "automatic",
    variant: "line",
    defaultValue: "archive",
  },
  render: (args) => <Tabs {...args} />,
  play: async ({ canvas, userEvent }) => {
    const selected = canvas.getByRole("tab", { selected: true });
    const next = canvas.getByRole("tab", { name: "Delivery" });
    await expect(canvas.getByRole("tab", { name: "Schedule" })).toBeDisabled();
    await userEvent.click(selected);
    await userEvent.keyboard("{ArrowRight}");
    await expect(next).toHaveFocus();
    await expect(next).toHaveAttribute("aria-selected", "true");
    await expect(canvas.getByRole("tabpanel", { name: "Delivery" })).toBeVisible();
  },
};

export const HorizontalAutomaticPillStart: Story = {
  args: {
    label: "Report setup",
    tabs: [
      {
        id: "summary",
        label: "Summary",
        panel: "Report overview",
      },
      {
        id: "schedule",
        label: "Schedule",
        panel: "Set a publishing schedule",
        disabled: true,
      },
      {
        id: "delivery",
        label: "Delivery",
        panel: "Manage recipients",
      },
    ],
    orientation: "horizontal",
    activationMode: "automatic",
    variant: "pill",
    defaultValue: "summary",
  },
  render: (args) => <Tabs {...args} />,
  play: async ({ canvas, userEvent }) => {
    const selected = canvas.getByRole("tab", { selected: true });
    const next = canvas.getByRole("tab", { name: "Delivery" });
    await expect(canvas.getByRole("tab", { name: "Schedule" })).toBeDisabled();
    await userEvent.click(selected);
    await userEvent.keyboard("{ArrowRight}");
    await expect(next).toHaveFocus();
    await expect(next).toHaveAttribute("aria-selected", "true");
    await expect(canvas.getByRole("tabpanel", { name: "Delivery" })).toBeVisible();
  },
};

export const HorizontalAutomaticPillEnd: Story = {
  args: {
    label: "Report setup",
    tabs: [
      {
        id: "summary",
        label: "Summary",
        panel: "Report overview",
      },
      {
        id: "schedule",
        label: "Schedule",
        panel: "Set a publishing schedule",
        disabled: true,
      },
      {
        id: "delivery",
        label: "Delivery",
        panel: "Manage recipients",
      },
    ],
    orientation: "horizontal",
    activationMode: "automatic",
    variant: "pill",
    defaultValue: "delivery",
  },
  render: (args) => <Tabs {...args} />,
  play: async ({ canvas, userEvent }) => {
    const selected = canvas.getByRole("tab", { selected: true });
    const next = canvas.getByRole("tab", { name: "Summary" });
    await expect(canvas.getByRole("tab", { name: "Schedule" })).toBeDisabled();
    await userEvent.click(selected);
    await userEvent.keyboard("{ArrowRight}");
    await expect(next).toHaveFocus();
    await expect(next).toHaveAttribute("aria-selected", "true");
    await expect(canvas.getByRole("tabpanel", { name: "Summary" })).toBeVisible();
  },
};

export const HorizontalAutomaticPillDisabledDefault: Story = {
  args: {
    label: "Report setup",
    tabs: [
      {
        id: "summary",
        label: "Summary",
        panel: "Report overview",
      },
      {
        id: "schedule",
        label: "Schedule",
        panel: "Set a publishing schedule",
        disabled: true,
      },
      {
        id: "delivery",
        label: "Delivery",
        panel: "Manage recipients",
      },
    ],
    orientation: "horizontal",
    activationMode: "automatic",
    variant: "pill",
    defaultValue: "schedule",
  },
  render: (args) => <Tabs {...args} />,
  play: async ({ canvas, userEvent }) => {
    const selected = canvas.getByRole("tab", { selected: true });
    const next = canvas.getByRole("tab", { name: "Delivery" });
    await expect(canvas.getByRole("tab", { name: "Schedule" })).toBeDisabled();
    await userEvent.click(selected);
    await userEvent.keyboard("{ArrowRight}");
    await expect(next).toHaveFocus();
    await expect(next).toHaveAttribute("aria-selected", "true");
    await expect(canvas.getByRole("tabpanel", { name: "Delivery" })).toBeVisible();
  },
};

export const HorizontalAutomaticPillUnknownDefault: Story = {
  args: {
    label: "Report setup",
    tabs: [
      {
        id: "summary",
        label: "Summary",
        panel: "Report overview",
      },
      {
        id: "schedule",
        label: "Schedule",
        panel: "Set a publishing schedule",
        disabled: true,
      },
      {
        id: "delivery",
        label: "Delivery",
        panel: "Manage recipients",
      },
    ],
    orientation: "horizontal",
    activationMode: "automatic",
    variant: "pill",
    defaultValue: "archive",
  },
  render: (args) => <Tabs {...args} />,
  play: async ({ canvas, userEvent }) => {
    const selected = canvas.getByRole("tab", { selected: true });
    const next = canvas.getByRole("tab", { name: "Delivery" });
    await expect(canvas.getByRole("tab", { name: "Schedule" })).toBeDisabled();
    await userEvent.click(selected);
    await userEvent.keyboard("{ArrowRight}");
    await expect(next).toHaveFocus();
    await expect(next).toHaveAttribute("aria-selected", "true");
    await expect(canvas.getByRole("tabpanel", { name: "Delivery" })).toBeVisible();
  },
};

export const HorizontalManualLineStart: Story = {
  args: {
    label: "Report setup",
    tabs: [
      {
        id: "summary",
        label: "Summary",
        panel: "Report overview",
      },
      {
        id: "schedule",
        label: "Schedule",
        panel: "Set a publishing schedule",
        disabled: true,
      },
      {
        id: "delivery",
        label: "Delivery",
        panel: "Manage recipients",
      },
    ],
    orientation: "horizontal",
    activationMode: "manual",
    variant: "line",
    defaultValue: "summary",
  },
  render: (args) => <Tabs {...args} />,
  play: async ({ canvas, userEvent }) => {
    const selected = canvas.getByRole("tab", { selected: true });
    const next = canvas.getByRole("tab", { name: "Delivery" });
    await expect(canvas.getByRole("tab", { name: "Schedule" })).toBeDisabled();
    await userEvent.click(selected);
    await userEvent.keyboard("{ArrowRight}");
    await expect(next).toHaveFocus();
    await expect(selected).toHaveAttribute("aria-selected", "true");
    await userEvent.keyboard("{Enter}");
    await expect(next).toHaveAttribute("aria-selected", "true");
    await expect(canvas.getByRole("tabpanel", { name: "Delivery" })).toBeVisible();
  },
};

export const HorizontalManualLineEnd: Story = {
  args: {
    label: "Report setup",
    tabs: [
      {
        id: "summary",
        label: "Summary",
        panel: "Report overview",
      },
      {
        id: "schedule",
        label: "Schedule",
        panel: "Set a publishing schedule",
        disabled: true,
      },
      {
        id: "delivery",
        label: "Delivery",
        panel: "Manage recipients",
      },
    ],
    orientation: "horizontal",
    activationMode: "manual",
    variant: "line",
    defaultValue: "delivery",
  },
  render: (args) => <Tabs {...args} />,
  play: async ({ canvas, userEvent }) => {
    const selected = canvas.getByRole("tab", { selected: true });
    const next = canvas.getByRole("tab", { name: "Summary" });
    await expect(canvas.getByRole("tab", { name: "Schedule" })).toBeDisabled();
    await userEvent.click(selected);
    await userEvent.keyboard("{ArrowRight}");
    await expect(next).toHaveFocus();
    await expect(selected).toHaveAttribute("aria-selected", "true");
    await userEvent.keyboard("{Enter}");
    await expect(next).toHaveAttribute("aria-selected", "true");
    await expect(canvas.getByRole("tabpanel", { name: "Summary" })).toBeVisible();
  },
};

export const HorizontalManualLineDisabledDefault: Story = {
  args: {
    label: "Report setup",
    tabs: [
      {
        id: "summary",
        label: "Summary",
        panel: "Report overview",
      },
      {
        id: "schedule",
        label: "Schedule",
        panel: "Set a publishing schedule",
        disabled: true,
      },
      {
        id: "delivery",
        label: "Delivery",
        panel: "Manage recipients",
      },
    ],
    orientation: "horizontal",
    activationMode: "manual",
    variant: "line",
    defaultValue: "schedule",
  },
  render: (args) => <Tabs {...args} />,
  play: async ({ canvas, userEvent }) => {
    const selected = canvas.getByRole("tab", { selected: true });
    const next = canvas.getByRole("tab", { name: "Delivery" });
    await expect(canvas.getByRole("tab", { name: "Schedule" })).toBeDisabled();
    await userEvent.click(selected);
    await userEvent.keyboard("{ArrowRight}");
    await expect(next).toHaveFocus();
    await expect(selected).toHaveAttribute("aria-selected", "true");
    await userEvent.keyboard("{Enter}");
    await expect(next).toHaveAttribute("aria-selected", "true");
    await expect(canvas.getByRole("tabpanel", { name: "Delivery" })).toBeVisible();
  },
};

export const HorizontalManualLineUnknownDefault: Story = {
  args: {
    label: "Report setup",
    tabs: [
      {
        id: "summary",
        label: "Summary",
        panel: "Report overview",
      },
      {
        id: "schedule",
        label: "Schedule",
        panel: "Set a publishing schedule",
        disabled: true,
      },
      {
        id: "delivery",
        label: "Delivery",
        panel: "Manage recipients",
      },
    ],
    orientation: "horizontal",
    activationMode: "manual",
    variant: "line",
    defaultValue: "archive",
  },
  render: (args) => <Tabs {...args} />,
  play: async ({ canvas, userEvent }) => {
    const selected = canvas.getByRole("tab", { selected: true });
    const next = canvas.getByRole("tab", { name: "Delivery" });
    await expect(canvas.getByRole("tab", { name: "Schedule" })).toBeDisabled();
    await userEvent.click(selected);
    await userEvent.keyboard("{ArrowRight}");
    await expect(next).toHaveFocus();
    await expect(selected).toHaveAttribute("aria-selected", "true");
    await userEvent.keyboard("{Enter}");
    await expect(next).toHaveAttribute("aria-selected", "true");
    await expect(canvas.getByRole("tabpanel", { name: "Delivery" })).toBeVisible();
  },
};

export const HorizontalManualPillStart: Story = {
  args: {
    label: "Report setup",
    tabs: [
      {
        id: "summary",
        label: "Summary",
        panel: "Report overview",
      },
      {
        id: "schedule",
        label: "Schedule",
        panel: "Set a publishing schedule",
        disabled: true,
      },
      {
        id: "delivery",
        label: "Delivery",
        panel: "Manage recipients",
      },
    ],
    orientation: "horizontal",
    activationMode: "manual",
    variant: "pill",
    defaultValue: "summary",
  },
  render: (args) => <Tabs {...args} />,
  play: async ({ canvas, userEvent }) => {
    const selected = canvas.getByRole("tab", { selected: true });
    const next = canvas.getByRole("tab", { name: "Delivery" });
    await expect(canvas.getByRole("tab", { name: "Schedule" })).toBeDisabled();
    await userEvent.click(selected);
    await userEvent.keyboard("{ArrowRight}");
    await expect(next).toHaveFocus();
    await expect(selected).toHaveAttribute("aria-selected", "true");
    await userEvent.keyboard("{Enter}");
    await expect(next).toHaveAttribute("aria-selected", "true");
    await expect(canvas.getByRole("tabpanel", { name: "Delivery" })).toBeVisible();
  },
};

export const HorizontalManualPillEnd: Story = {
  args: {
    label: "Report setup",
    tabs: [
      {
        id: "summary",
        label: "Summary",
        panel: "Report overview",
      },
      {
        id: "schedule",
        label: "Schedule",
        panel: "Set a publishing schedule",
        disabled: true,
      },
      {
        id: "delivery",
        label: "Delivery",
        panel: "Manage recipients",
      },
    ],
    orientation: "horizontal",
    activationMode: "manual",
    variant: "pill",
    defaultValue: "delivery",
  },
  render: (args) => <Tabs {...args} />,
  play: async ({ canvas, userEvent }) => {
    const selected = canvas.getByRole("tab", { selected: true });
    const next = canvas.getByRole("tab", { name: "Summary" });
    await expect(canvas.getByRole("tab", { name: "Schedule" })).toBeDisabled();
    await userEvent.click(selected);
    await userEvent.keyboard("{ArrowRight}");
    await expect(next).toHaveFocus();
    await expect(selected).toHaveAttribute("aria-selected", "true");
    await userEvent.keyboard("{Enter}");
    await expect(next).toHaveAttribute("aria-selected", "true");
    await expect(canvas.getByRole("tabpanel", { name: "Summary" })).toBeVisible();
  },
};

export const HorizontalManualPillDisabledDefault: Story = {
  args: {
    label: "Report setup",
    tabs: [
      {
        id: "summary",
        label: "Summary",
        panel: "Report overview",
      },
      {
        id: "schedule",
        label: "Schedule",
        panel: "Set a publishing schedule",
        disabled: true,
      },
      {
        id: "delivery",
        label: "Delivery",
        panel: "Manage recipients",
      },
    ],
    orientation: "horizontal",
    activationMode: "manual",
    variant: "pill",
    defaultValue: "schedule",
  },
  render: (args) => <Tabs {...args} />,
  play: async ({ canvas, userEvent }) => {
    const selected = canvas.getByRole("tab", { selected: true });
    const next = canvas.getByRole("tab", { name: "Delivery" });
    await expect(canvas.getByRole("tab", { name: "Schedule" })).toBeDisabled();
    await userEvent.click(selected);
    await userEvent.keyboard("{ArrowRight}");
    await expect(next).toHaveFocus();
    await expect(selected).toHaveAttribute("aria-selected", "true");
    await userEvent.keyboard("{Enter}");
    await expect(next).toHaveAttribute("aria-selected", "true");
    await expect(canvas.getByRole("tabpanel", { name: "Delivery" })).toBeVisible();
  },
};

export const HorizontalManualPillUnknownDefault: Story = {
  args: {
    label: "Report setup",
    tabs: [
      {
        id: "summary",
        label: "Summary",
        panel: "Report overview",
      },
      {
        id: "schedule",
        label: "Schedule",
        panel: "Set a publishing schedule",
        disabled: true,
      },
      {
        id: "delivery",
        label: "Delivery",
        panel: "Manage recipients",
      },
    ],
    orientation: "horizontal",
    activationMode: "manual",
    variant: "pill",
    defaultValue: "archive",
  },
  render: (args) => <Tabs {...args} />,
  play: async ({ canvas, userEvent }) => {
    const selected = canvas.getByRole("tab", { selected: true });
    const next = canvas.getByRole("tab", { name: "Delivery" });
    await expect(canvas.getByRole("tab", { name: "Schedule" })).toBeDisabled();
    await userEvent.click(selected);
    await userEvent.keyboard("{ArrowRight}");
    await expect(next).toHaveFocus();
    await expect(selected).toHaveAttribute("aria-selected", "true");
    await userEvent.keyboard("{Enter}");
    await expect(next).toHaveAttribute("aria-selected", "true");
    await expect(canvas.getByRole("tabpanel", { name: "Delivery" })).toBeVisible();
  },
};

export const VerticalAutomaticLineStart: Story = {
  args: {
    label: "Report setup",
    tabs: [
      {
        id: "summary",
        label: "Summary",
        panel: "Report overview",
      },
      {
        id: "schedule",
        label: "Schedule",
        panel: "Set a publishing schedule",
        disabled: true,
      },
      {
        id: "delivery",
        label: "Delivery",
        panel: "Manage recipients",
      },
    ],
    orientation: "vertical",
    activationMode: "automatic",
    variant: "line",
    defaultValue: "summary",
  },
  render: (args) => <Tabs {...args} />,
  play: async ({ canvas, userEvent }) => {
    const selected = canvas.getByRole("tab", { selected: true });
    const next = canvas.getByRole("tab", { name: "Delivery" });
    await expect(canvas.getByRole("tab", { name: "Schedule" })).toBeDisabled();
    await userEvent.click(selected);
    await userEvent.keyboard("{ArrowDown}");
    await expect(next).toHaveFocus();
    await expect(next).toHaveAttribute("aria-selected", "true");
    await expect(canvas.getByRole("tabpanel", { name: "Delivery" })).toBeVisible();
  },
};

export const VerticalAutomaticLineEnd: Story = {
  args: {
    label: "Report setup",
    tabs: [
      {
        id: "summary",
        label: "Summary",
        panel: "Report overview",
      },
      {
        id: "schedule",
        label: "Schedule",
        panel: "Set a publishing schedule",
        disabled: true,
      },
      {
        id: "delivery",
        label: "Delivery",
        panel: "Manage recipients",
      },
    ],
    orientation: "vertical",
    activationMode: "automatic",
    variant: "line",
    defaultValue: "delivery",
  },
  render: (args) => <Tabs {...args} />,
  play: async ({ canvas, userEvent }) => {
    const selected = canvas.getByRole("tab", { selected: true });
    const next = canvas.getByRole("tab", { name: "Summary" });
    await expect(canvas.getByRole("tab", { name: "Schedule" })).toBeDisabled();
    await userEvent.click(selected);
    await userEvent.keyboard("{ArrowDown}");
    await expect(next).toHaveFocus();
    await expect(next).toHaveAttribute("aria-selected", "true");
    await expect(canvas.getByRole("tabpanel", { name: "Summary" })).toBeVisible();
  },
};

export const VerticalAutomaticLineDisabledDefault: Story = {
  args: {
    label: "Report setup",
    tabs: [
      {
        id: "summary",
        label: "Summary",
        panel: "Report overview",
      },
      {
        id: "schedule",
        label: "Schedule",
        panel: "Set a publishing schedule",
        disabled: true,
      },
      {
        id: "delivery",
        label: "Delivery",
        panel: "Manage recipients",
      },
    ],
    orientation: "vertical",
    activationMode: "automatic",
    variant: "line",
    defaultValue: "schedule",
  },
  render: (args) => <Tabs {...args} />,
  play: async ({ canvas, userEvent }) => {
    const selected = canvas.getByRole("tab", { selected: true });
    const next = canvas.getByRole("tab", { name: "Delivery" });
    await expect(canvas.getByRole("tab", { name: "Schedule" })).toBeDisabled();
    await userEvent.click(selected);
    await userEvent.keyboard("{ArrowDown}");
    await expect(next).toHaveFocus();
    await expect(next).toHaveAttribute("aria-selected", "true");
    await expect(canvas.getByRole("tabpanel", { name: "Delivery" })).toBeVisible();
  },
};

export const VerticalAutomaticLineUnknownDefault: Story = {
  args: {
    label: "Report setup",
    tabs: [
      {
        id: "summary",
        label: "Summary",
        panel: "Report overview",
      },
      {
        id: "schedule",
        label: "Schedule",
        panel: "Set a publishing schedule",
        disabled: true,
      },
      {
        id: "delivery",
        label: "Delivery",
        panel: "Manage recipients",
      },
    ],
    orientation: "vertical",
    activationMode: "automatic",
    variant: "line",
    defaultValue: "archive",
  },
  render: (args) => <Tabs {...args} />,
  play: async ({ canvas, userEvent }) => {
    const selected = canvas.getByRole("tab", { selected: true });
    const next = canvas.getByRole("tab", { name: "Delivery" });
    await expect(canvas.getByRole("tab", { name: "Schedule" })).toBeDisabled();
    await userEvent.click(selected);
    await userEvent.keyboard("{ArrowDown}");
    await expect(next).toHaveFocus();
    await expect(next).toHaveAttribute("aria-selected", "true");
    await expect(canvas.getByRole("tabpanel", { name: "Delivery" })).toBeVisible();
  },
};

export const VerticalAutomaticPillStart: Story = {
  args: {
    label: "Report setup",
    tabs: [
      {
        id: "summary",
        label: "Summary",
        panel: "Report overview",
      },
      {
        id: "schedule",
        label: "Schedule",
        panel: "Set a publishing schedule",
        disabled: true,
      },
      {
        id: "delivery",
        label: "Delivery",
        panel: "Manage recipients",
      },
    ],
    orientation: "vertical",
    activationMode: "automatic",
    variant: "pill",
    defaultValue: "summary",
  },
  render: (args) => <Tabs {...args} />,
  play: async ({ canvas, userEvent }) => {
    const selected = canvas.getByRole("tab", { selected: true });
    const next = canvas.getByRole("tab", { name: "Delivery" });
    await expect(canvas.getByRole("tab", { name: "Schedule" })).toBeDisabled();
    await userEvent.click(selected);
    await userEvent.keyboard("{ArrowDown}");
    await expect(next).toHaveFocus();
    await expect(next).toHaveAttribute("aria-selected", "true");
    await expect(canvas.getByRole("tabpanel", { name: "Delivery" })).toBeVisible();
  },
};

export const VerticalAutomaticPillEnd: Story = {
  args: {
    label: "Report setup",
    tabs: [
      {
        id: "summary",
        label: "Summary",
        panel: "Report overview",
      },
      {
        id: "schedule",
        label: "Schedule",
        panel: "Set a publishing schedule",
        disabled: true,
      },
      {
        id: "delivery",
        label: "Delivery",
        panel: "Manage recipients",
      },
    ],
    orientation: "vertical",
    activationMode: "automatic",
    variant: "pill",
    defaultValue: "delivery",
  },
  render: (args) => <Tabs {...args} />,
  play: async ({ canvas, userEvent }) => {
    const selected = canvas.getByRole("tab", { selected: true });
    const next = canvas.getByRole("tab", { name: "Summary" });
    await expect(canvas.getByRole("tab", { name: "Schedule" })).toBeDisabled();
    await userEvent.click(selected);
    await userEvent.keyboard("{ArrowDown}");
    await expect(next).toHaveFocus();
    await expect(next).toHaveAttribute("aria-selected", "true");
    await expect(canvas.getByRole("tabpanel", { name: "Summary" })).toBeVisible();
  },
};

export const VerticalAutomaticPillDisabledDefault: Story = {
  args: {
    label: "Report setup",
    tabs: [
      {
        id: "summary",
        label: "Summary",
        panel: "Report overview",
      },
      {
        id: "schedule",
        label: "Schedule",
        panel: "Set a publishing schedule",
        disabled: true,
      },
      {
        id: "delivery",
        label: "Delivery",
        panel: "Manage recipients",
      },
    ],
    orientation: "vertical",
    activationMode: "automatic",
    variant: "pill",
    defaultValue: "schedule",
  },
  render: (args) => <Tabs {...args} />,
  play: async ({ canvas, userEvent }) => {
    const selected = canvas.getByRole("tab", { selected: true });
    const next = canvas.getByRole("tab", { name: "Delivery" });
    await expect(canvas.getByRole("tab", { name: "Schedule" })).toBeDisabled();
    await userEvent.click(selected);
    await userEvent.keyboard("{ArrowDown}");
    await expect(next).toHaveFocus();
    await expect(next).toHaveAttribute("aria-selected", "true");
    await expect(canvas.getByRole("tabpanel", { name: "Delivery" })).toBeVisible();
  },
};

export const VerticalAutomaticPillUnknownDefault: Story = {
  args: {
    label: "Report setup",
    tabs: [
      {
        id: "summary",
        label: "Summary",
        panel: "Report overview",
      },
      {
        id: "schedule",
        label: "Schedule",
        panel: "Set a publishing schedule",
        disabled: true,
      },
      {
        id: "delivery",
        label: "Delivery",
        panel: "Manage recipients",
      },
    ],
    orientation: "vertical",
    activationMode: "automatic",
    variant: "pill",
    defaultValue: "archive",
  },
  render: (args) => <Tabs {...args} />,
  play: async ({ canvas, userEvent }) => {
    const selected = canvas.getByRole("tab", { selected: true });
    const next = canvas.getByRole("tab", { name: "Delivery" });
    await expect(canvas.getByRole("tab", { name: "Schedule" })).toBeDisabled();
    await userEvent.click(selected);
    await userEvent.keyboard("{ArrowDown}");
    await expect(next).toHaveFocus();
    await expect(next).toHaveAttribute("aria-selected", "true");
    await expect(canvas.getByRole("tabpanel", { name: "Delivery" })).toBeVisible();
  },
};

export const VerticalManualLineStart: Story = {
  args: {
    label: "Report setup",
    tabs: [
      {
        id: "summary",
        label: "Summary",
        panel: "Report overview",
      },
      {
        id: "schedule",
        label: "Schedule",
        panel: "Set a publishing schedule",
        disabled: true,
      },
      {
        id: "delivery",
        label: "Delivery",
        panel: "Manage recipients",
      },
    ],
    orientation: "vertical",
    activationMode: "manual",
    variant: "line",
    defaultValue: "summary",
  },
  render: (args) => <Tabs {...args} />,
  play: async ({ canvas, userEvent }) => {
    const selected = canvas.getByRole("tab", { selected: true });
    const next = canvas.getByRole("tab", { name: "Delivery" });
    await expect(canvas.getByRole("tab", { name: "Schedule" })).toBeDisabled();
    await userEvent.click(selected);
    await userEvent.keyboard("{ArrowDown}");
    await expect(next).toHaveFocus();
    await expect(selected).toHaveAttribute("aria-selected", "true");
    await userEvent.keyboard("{Enter}");
    await expect(next).toHaveAttribute("aria-selected", "true");
    await expect(canvas.getByRole("tabpanel", { name: "Delivery" })).toBeVisible();
  },
};

export const VerticalManualLineEnd: Story = {
  args: {
    label: "Report setup",
    tabs: [
      {
        id: "summary",
        label: "Summary",
        panel: "Report overview",
      },
      {
        id: "schedule",
        label: "Schedule",
        panel: "Set a publishing schedule",
        disabled: true,
      },
      {
        id: "delivery",
        label: "Delivery",
        panel: "Manage recipients",
      },
    ],
    orientation: "vertical",
    activationMode: "manual",
    variant: "line",
    defaultValue: "delivery",
  },
  render: (args) => <Tabs {...args} />,
  play: async ({ canvas, userEvent }) => {
    const selected = canvas.getByRole("tab", { selected: true });
    const next = canvas.getByRole("tab", { name: "Summary" });
    await expect(canvas.getByRole("tab", { name: "Schedule" })).toBeDisabled();
    await userEvent.click(selected);
    await userEvent.keyboard("{ArrowDown}");
    await expect(next).toHaveFocus();
    await expect(selected).toHaveAttribute("aria-selected", "true");
    await userEvent.keyboard("{Enter}");
    await expect(next).toHaveAttribute("aria-selected", "true");
    await expect(canvas.getByRole("tabpanel", { name: "Summary" })).toBeVisible();
  },
};

export const VerticalManualLineDisabledDefault: Story = {
  args: {
    label: "Report setup",
    tabs: [
      {
        id: "summary",
        label: "Summary",
        panel: "Report overview",
      },
      {
        id: "schedule",
        label: "Schedule",
        panel: "Set a publishing schedule",
        disabled: true,
      },
      {
        id: "delivery",
        label: "Delivery",
        panel: "Manage recipients",
      },
    ],
    orientation: "vertical",
    activationMode: "manual",
    variant: "line",
    defaultValue: "schedule",
  },
  render: (args) => <Tabs {...args} />,
  play: async ({ canvas, userEvent }) => {
    const selected = canvas.getByRole("tab", { selected: true });
    const next = canvas.getByRole("tab", { name: "Delivery" });
    await expect(canvas.getByRole("tab", { name: "Schedule" })).toBeDisabled();
    await userEvent.click(selected);
    await userEvent.keyboard("{ArrowDown}");
    await expect(next).toHaveFocus();
    await expect(selected).toHaveAttribute("aria-selected", "true");
    await userEvent.keyboard("{Enter}");
    await expect(next).toHaveAttribute("aria-selected", "true");
    await expect(canvas.getByRole("tabpanel", { name: "Delivery" })).toBeVisible();
  },
};

export const VerticalManualLineUnknownDefault: Story = {
  args: {
    label: "Report setup",
    tabs: [
      {
        id: "summary",
        label: "Summary",
        panel: "Report overview",
      },
      {
        id: "schedule",
        label: "Schedule",
        panel: "Set a publishing schedule",
        disabled: true,
      },
      {
        id: "delivery",
        label: "Delivery",
        panel: "Manage recipients",
      },
    ],
    orientation: "vertical",
    activationMode: "manual",
    variant: "line",
    defaultValue: "archive",
  },
  render: (args) => <Tabs {...args} />,
  play: async ({ canvas, userEvent }) => {
    const selected = canvas.getByRole("tab", { selected: true });
    const next = canvas.getByRole("tab", { name: "Delivery" });
    await expect(canvas.getByRole("tab", { name: "Schedule" })).toBeDisabled();
    await userEvent.click(selected);
    await userEvent.keyboard("{ArrowDown}");
    await expect(next).toHaveFocus();
    await expect(selected).toHaveAttribute("aria-selected", "true");
    await userEvent.keyboard("{Enter}");
    await expect(next).toHaveAttribute("aria-selected", "true");
    await expect(canvas.getByRole("tabpanel", { name: "Delivery" })).toBeVisible();
  },
};

export const VerticalManualPillStart: Story = {
  args: {
    label: "Report setup",
    tabs: [
      {
        id: "summary",
        label: "Summary",
        panel: "Report overview",
      },
      {
        id: "schedule",
        label: "Schedule",
        panel: "Set a publishing schedule",
        disabled: true,
      },
      {
        id: "delivery",
        label: "Delivery",
        panel: "Manage recipients",
      },
    ],
    orientation: "vertical",
    activationMode: "manual",
    variant: "pill",
    defaultValue: "summary",
  },
  render: (args) => <Tabs {...args} />,
  play: async ({ canvas, userEvent }) => {
    const selected = canvas.getByRole("tab", { selected: true });
    const next = canvas.getByRole("tab", { name: "Delivery" });
    await expect(canvas.getByRole("tab", { name: "Schedule" })).toBeDisabled();
    await userEvent.click(selected);
    await userEvent.keyboard("{ArrowDown}");
    await expect(next).toHaveFocus();
    await expect(selected).toHaveAttribute("aria-selected", "true");
    await userEvent.keyboard("{Enter}");
    await expect(next).toHaveAttribute("aria-selected", "true");
    await expect(canvas.getByRole("tabpanel", { name: "Delivery" })).toBeVisible();
  },
};

export const VerticalManualPillEnd: Story = {
  args: {
    label: "Report setup",
    tabs: [
      {
        id: "summary",
        label: "Summary",
        panel: "Report overview",
      },
      {
        id: "schedule",
        label: "Schedule",
        panel: "Set a publishing schedule",
        disabled: true,
      },
      {
        id: "delivery",
        label: "Delivery",
        panel: "Manage recipients",
      },
    ],
    orientation: "vertical",
    activationMode: "manual",
    variant: "pill",
    defaultValue: "delivery",
  },
  render: (args) => <Tabs {...args} />,
  play: async ({ canvas, userEvent }) => {
    const selected = canvas.getByRole("tab", { selected: true });
    const next = canvas.getByRole("tab", { name: "Summary" });
    await expect(canvas.getByRole("tab", { name: "Schedule" })).toBeDisabled();
    await userEvent.click(selected);
    await userEvent.keyboard("{ArrowDown}");
    await expect(next).toHaveFocus();
    await expect(selected).toHaveAttribute("aria-selected", "true");
    await userEvent.keyboard("{Enter}");
    await expect(next).toHaveAttribute("aria-selected", "true");
    await expect(canvas.getByRole("tabpanel", { name: "Summary" })).toBeVisible();
  },
};

export const VerticalManualPillDisabledDefault: Story = {
  args: {
    label: "Report setup",
    tabs: [
      {
        id: "summary",
        label: "Summary",
        panel: "Report overview",
      },
      {
        id: "schedule",
        label: "Schedule",
        panel: "Set a publishing schedule",
        disabled: true,
      },
      {
        id: "delivery",
        label: "Delivery",
        panel: "Manage recipients",
      },
    ],
    orientation: "vertical",
    activationMode: "manual",
    variant: "pill",
    defaultValue: "schedule",
  },
  render: (args) => <Tabs {...args} />,
  play: async ({ canvas, userEvent }) => {
    const selected = canvas.getByRole("tab", { selected: true });
    const next = canvas.getByRole("tab", { name: "Delivery" });
    await expect(canvas.getByRole("tab", { name: "Schedule" })).toBeDisabled();
    await userEvent.click(selected);
    await userEvent.keyboard("{ArrowDown}");
    await expect(next).toHaveFocus();
    await expect(selected).toHaveAttribute("aria-selected", "true");
    await userEvent.keyboard("{Enter}");
    await expect(next).toHaveAttribute("aria-selected", "true");
    await expect(canvas.getByRole("tabpanel", { name: "Delivery" })).toBeVisible();
  },
};

export const VerticalManualPillUnknownDefault: Story = {
  args: {
    label: "Report setup",
    tabs: [
      {
        id: "summary",
        label: "Summary",
        panel: "Report overview",
      },
      {
        id: "schedule",
        label: "Schedule",
        panel: "Set a publishing schedule",
        disabled: true,
      },
      {
        id: "delivery",
        label: "Delivery",
        panel: "Manage recipients",
      },
    ],
    orientation: "vertical",
    activationMode: "manual",
    variant: "pill",
    defaultValue: "archive",
  },
  render: (args) => <Tabs {...args} />,
  play: async ({ canvas, userEvent }) => {
    const selected = canvas.getByRole("tab", { selected: true });
    const next = canvas.getByRole("tab", { name: "Delivery" });
    await expect(canvas.getByRole("tab", { name: "Schedule" })).toBeDisabled();
    await userEvent.click(selected);
    await userEvent.keyboard("{ArrowDown}");
    await expect(next).toHaveFocus();
    await expect(selected).toHaveAttribute("aria-selected", "true");
    await userEvent.keyboard("{Enter}");
    await expect(next).toHaveAttribute("aria-selected", "true");
    await expect(canvas.getByRole("tabpanel", { name: "Delivery" })).toBeVisible();
  },
};
