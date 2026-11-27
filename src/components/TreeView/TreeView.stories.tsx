import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";
import TreeView from "./TreeView";
import { scenarios } from "./scenarios";

const meta = {
  title: "Components/TreeView",
  component: TreeView,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
  args: { onSelect: fn(), onExpandedChange: fn() },
} satisfies Meta<typeof TreeView>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { args: scenarios.Default };
export const Empty: Story = { args: scenarios.Empty };
export const SingleLeaf: Story = { args: scenarios.SingleLeaf };
export const SingleBranch: Story = { args: scenarios.SingleBranch };
export const SingleBranchOpen: Story = { args: scenarios.SingleBranchOpen };
export const FlatList: Story = { args: scenarios.FlatList };
export const FlatSelectedFirst: Story = { args: scenarios.FlatSelectedFirst };
export const FlatSelectedLast: Story = { args: scenarios.FlatSelectedLast };
export const OpenSource: Story = { args: scenarios.OpenSource };
export const OpenDocumentation: Story = { args: scenarios.OpenDocumentation };
export const OpenBothFolders: Story = { args: scenarios.OpenBothFolders };
export const DeepExpansion: Story = { args: scenarios.DeepExpansion };
export const AllExpanded: Story = { args: scenarios.AllExpanded };
export const SelectedBranch: Story = { args: scenarios.SelectedBranch };
export const SelectedOpenBranch: Story = { args: scenarios.SelectedOpenBranch };
export const SelectedNestedLeaf: Story = { args: scenarios.SelectedNestedLeaf };
export const SelectedHiddenLeaf: Story = { args: scenarios.SelectedHiddenLeaf };
export const UnknownSelection: Story = { args: scenarios.UnknownSelection };
export const UnknownExpansion: Story = { args: scenarios.UnknownExpansion };
export const DuplicateExpansionIds: Story = {
  args: scenarios.DuplicateExpansionIds,
};
export const ControlledSelection: Story = {
  args: scenarios.ControlledSelection,
};
export const ControlledNoSelection: Story = {
  args: scenarios.ControlledNoSelection,
};
export const ControlledOverridesSelection: Story = {
  args: scenarios.ControlledOverridesSelection,
};
export const ControlledExpansion: Story = {
  args: scenarios.ControlledExpansion,
};
export const ControlledCollapsed: Story = {
  args: scenarios.ControlledCollapsed,
};
export const ControlledOverridesExpansion: Story = {
  args: scenarios.ControlledOverridesExpansion,
};
export const FullyControlled: Story = { args: scenarios.FullyControlled };
export const DisabledBranch: Story = { args: scenarios.DisabledBranch };
export const DisabledChild: Story = { args: scenarios.DisabledChild };
export const AllDisabled: Story = { args: scenarios.AllDisabled };
export const DisabledSelected: Story = { args: scenarios.DisabledSelected };
export const EmptyBranch: Story = { args: scenarios.EmptyBranch };
export const Compact: Story = { args: scenarios.Compact };
export const CompactExpanded: Story = { args: scenarios.CompactExpanded };
export const CompactFlat: Story = { args: scenarios.CompactFlat };
export const NoIcons: Story = { args: scenarios.NoIcons };
export const NoIconsExpanded: Story = { args: scenarios.NoIconsExpanded };
export const CompactNoIcons: Story = { args: scenarios.CompactNoIcons };
export const GeographicTree: Story = { args: scenarios.GeographicTree };
export const GeographicTreeExpanded: Story = {
  args: scenarios.GeographicTreeExpanded,
};
export const FullGeographicTree: Story = { args: scenarios.FullGeographicTree };
export const LongLabels: Story = { args: scenarios.LongLabels };
export const KeyboardDown: Story = { args: scenarios.KeyboardDown };
export const KeyboardUp: Story = { args: scenarios.KeyboardUp };
export const KeyboardHome: Story = { args: scenarios.KeyboardHome };
export const KeyboardEnd: Story = { args: scenarios.KeyboardEnd };
export const KeyboardExpand: Story = { args: scenarios.KeyboardExpand };
export const KeyboardCollapse: Story = { args: scenarios.KeyboardCollapse };
export const KeyboardEnterChild: Story = { args: scenarios.KeyboardEnterChild };
export const KeyboardReturnToParent: Story = {
  args: scenarios.KeyboardReturnToParent,
};
