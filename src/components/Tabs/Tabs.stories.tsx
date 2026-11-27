import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";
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
