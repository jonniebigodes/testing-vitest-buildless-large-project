import type { Meta, StoryObj } from "@storybook/react-vite";
import Toolbar from "./Toolbar";
import { toolbarScenarios } from "./Toolbar.scenarios";

const meta = {
  title: "Components/Toolbar",
  component: Toolbar,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
} satisfies Meta<typeof Toolbar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { args: toolbarScenarios.Default };
export const EditCompact: Story = { args: toolbarScenarios.EditCompact };
export const EditInverted: Story = { args: toolbarScenarios.EditInverted };
export const EditVertical: Story = { args: toolbarScenarios.EditVertical };
export const EditVerticalCompact: Story = { args: toolbarScenarios.EditVerticalCompact };
export const EditVerticalInverted: Story = { args: toolbarScenarios.EditVerticalInverted };
export const EditGrouped: Story = { args: toolbarScenarios.EditGrouped };
export const EditUnavailableAction: Story = { args: toolbarScenarios.EditUnavailableAction };
export const Media: Story = { args: toolbarScenarios.Media };
export const MediaCompact: Story = { args: toolbarScenarios.MediaCompact };
export const MediaInverted: Story = { args: toolbarScenarios.MediaInverted };
export const MediaVertical: Story = { args: toolbarScenarios.MediaVertical };
export const MediaVerticalCompact: Story = { args: toolbarScenarios.MediaVerticalCompact };
export const MediaVerticalInverted: Story = { args: toolbarScenarios.MediaVerticalInverted };
export const MediaGrouped: Story = { args: toolbarScenarios.MediaGrouped };
export const MediaUnavailableAction: Story = { args: toolbarScenarios.MediaUnavailableAction };
export const View: Story = { args: toolbarScenarios.View };
export const ViewCompact: Story = { args: toolbarScenarios.ViewCompact };
export const ViewInverted: Story = { args: toolbarScenarios.ViewInverted };
export const ViewVertical: Story = { args: toolbarScenarios.ViewVertical };
export const ViewVerticalCompact: Story = { args: toolbarScenarios.ViewVerticalCompact };
export const ViewVerticalInverted: Story = { args: toolbarScenarios.ViewVerticalInverted };
export const ViewGrouped: Story = { args: toolbarScenarios.ViewGrouped };
export const ViewUnavailableAction: Story = { args: toolbarScenarios.ViewUnavailableAction };
export const History: Story = { args: toolbarScenarios.History };
export const HistoryCompact: Story = { args: toolbarScenarios.HistoryCompact };
export const HistoryInverted: Story = { args: toolbarScenarios.HistoryInverted };
export const HistoryVertical: Story = { args: toolbarScenarios.HistoryVertical };
export const HistoryVerticalCompact: Story = { args: toolbarScenarios.HistoryVerticalCompact };
export const HistoryVerticalInverted: Story = { args: toolbarScenarios.HistoryVerticalInverted };
export const HistoryGrouped: Story = { args: toolbarScenarios.HistoryGrouped };
export const HistoryUnavailableAction: Story = { args: toolbarScenarios.HistoryUnavailableAction };
export const Export: Story = { args: toolbarScenarios.Export };
export const ExportCompact: Story = { args: toolbarScenarios.ExportCompact };
export const ExportInverted: Story = { args: toolbarScenarios.ExportInverted };
export const ExportVertical: Story = { args: toolbarScenarios.ExportVertical };
export const ExportVerticalCompact: Story = { args: toolbarScenarios.ExportVerticalCompact };
export const ExportVerticalInverted: Story = { args: toolbarScenarios.ExportVerticalInverted };
export const ExportGrouped: Story = { args: toolbarScenarios.ExportGrouped };
export const ExportUnavailableAction: Story = { args: toolbarScenarios.ExportUnavailableAction };
export const Formatting: Story = { args: toolbarScenarios.Formatting };
export const FormattingVertical: Story = { args: toolbarScenarios.FormattingVertical };
export const FormattingInverted: Story = { args: toolbarScenarios.FormattingInverted };
export const FormattingWithSeparator: Story = { args: toolbarScenarios.FormattingWithSeparator };
export const ControlledToggle: Story = { args: toolbarScenarios.ControlledToggle };
export const DisabledToggle: Story = { args: toolbarScenarios.DisabledToggle };
export const IconOnly: Story = { args: toolbarScenarios.IconOnly };
export const RightToLeft: Story = { args: toolbarScenarios.RightToLeft };
export const AllDisabled: Story = { args: toolbarScenarios.AllDisabled };
export const SingleAction: Story = { args: toolbarScenarios.SingleAction };
