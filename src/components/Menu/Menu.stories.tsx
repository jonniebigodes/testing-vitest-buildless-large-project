import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";
import Menu from "./Menu";
import { scenarios } from "./scenarios";

const meta = {
  title: "Components/Menu",
  component: Menu,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
  args: { onOpenChange: fn(), onSelect: fn() },
} satisfies Meta<typeof Menu>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { args: scenarios.Default };
export const Open: Story = { args: scenarios.Open };
export const SingleItem: Story = { args: scenarios.SingleItem };
export const SingleDisabled: Story = { args: scenarios.SingleDisabled };
export const Empty: Story = { args: scenarios.Empty };
export const EmptyClosed: Story = { args: scenarios.EmptyClosed };
export const TwoItems: Story = { args: scenarios.TwoItems };
export const DescribedItems: Story = { args: scenarios.DescribedItems };
export const MixedDescriptions: Story = { args: scenarios.MixedDescriptions };
export const DisabledItem: Story = { args: scenarios.DisabledItem };
export const DisabledFirstItem: Story = { args: scenarios.DisabledFirstItem };
export const DisabledLastItem: Story = { args: scenarios.DisabledLastItem };
export const AllItemsDisabled: Story = { args: scenarios.AllItemsDisabled };
export const DisabledTrigger: Story = { args: scenarios.DisabledTrigger };
export const DisabledEmptyTrigger: Story = {
  args: scenarios.DisabledEmptyTrigger,
};
export const DangerItem: Story = { args: scenarios.DangerItem };
export const GroupedItems: Story = { args: scenarios.GroupedItems };
export const LeadingSeparatorIgnored: Story = {
  args: scenarios.LeadingSeparatorIgnored,
};
export const LongList: Story = { args: scenarios.LongList };
export const LongItemText: Story = { args: scenarios.LongItemText };
export const LongTriggerText: Story = { args: scenarios.LongTriggerText };
export const LocalizedLabels: Story = { args: scenarios.LocalizedLabels };
export const EndAligned: Story = { args: scenarios.EndAligned };
export const EndAlignedClosed: Story = { args: scenarios.EndAlignedClosed };
export const EndAlignedLongList: Story = { args: scenarios.EndAlignedLongList };
export const EndAlignedDescriptions: Story = {
  args: scenarios.EndAlignedDescriptions,
};
export const EndAlignedDisabledItem: Story = {
  args: scenarios.EndAlignedDisabledItem,
};
export const Compact: Story = { args: scenarios.Compact };
export const CompactEnd: Story = { args: scenarios.CompactEnd };
export const CompactLongList: Story = { args: scenarios.CompactLongList };
export const CompactDescription: Story = { args: scenarios.CompactDescription };
export const CompactSharing: Story = { args: scenarios.CompactSharing };
export const ControlledClosed: Story = { args: scenarios.ControlledClosed };
export const ControlledOpen: Story = { args: scenarios.ControlledOpen };
export const ControlledOverridesDefault: Story = {
  args: scenarios.ControlledOverridesDefault,
};
export const ControlledOpenEnd: Story = { args: scenarios.ControlledOpenEnd };
export const KeyboardOpenDown: Story = { args: scenarios.KeyboardOpenDown };
export const KeyboardOpenUp: Story = { args: scenarios.KeyboardOpenUp };
export const KeyboardNext: Story = { args: scenarios.KeyboardNext };
export const KeyboardPrevious: Story = { args: scenarios.KeyboardPrevious };
export const KeyboardHome: Story = { args: scenarios.KeyboardHome };
export const KeyboardEnd: Story = { args: scenarios.KeyboardEnd };
export const Typeahead: Story = { args: scenarios.Typeahead };
export const TypeaheadRepeatingPrefix: Story = {
  args: scenarios.TypeaheadRepeatingPrefix,
};
export const EscapeDismiss: Story = { args: scenarios.EscapeDismiss };
export const EscapeFromTrigger: Story = { args: scenarios.EscapeFromTrigger };
export const DisabledSelection: Story = { args: scenarios.DisabledSelection };
export const KeyboardSelection: Story = { args: scenarios.KeyboardSelection };
export const OutsideDismiss: Story = { args: scenarios.OutsideDismiss };
export const ReorderedActions: Story = { args: scenarios.ReorderedActions };
