import type { Meta, StoryObj } from '@storybook/react-vite';
import GuidedTourExample from './GuidedTourExample';
import { tourCases } from './GuidedTour.scenarios';

const meta = {
  title: 'Components/GuidedTour',
  component: GuidedTourExample,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
} satisfies Meta<typeof GuidedTourExample>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { args: tourCases.Default };
export const WorkspaceOpen: Story = { args: tourCases.WorkspaceOpen };
export const WorkspaceTop: Story = { args: tourCases.WorkspaceTop };
export const WorkspaceLeft: Story = { args: tourCases.WorkspaceLeft };
export const WorkspaceRight: Story = { args: tourCases.WorkspaceRight };
export const WorkspaceCentered: Story = { args: tourCases.WorkspaceCentered };
export const WorkspaceSecond: Story = { args: tourCases.WorkspaceSecond };
export const WorkspaceMissing: Story = { args: tourCases.WorkspaceMissing };
export const BillingClosed: Story = { args: tourCases.BillingClosed };
export const BillingOpen: Story = { args: tourCases.BillingOpen };
export const BillingTop: Story = { args: tourCases.BillingTop };
export const BillingLeft: Story = { args: tourCases.BillingLeft };
export const BillingRight: Story = { args: tourCases.BillingRight };
export const BillingCentered: Story = { args: tourCases.BillingCentered };
export const BillingSecond: Story = { args: tourCases.BillingSecond };
export const BillingMissing: Story = { args: tourCases.BillingMissing };
export const ReportsClosed: Story = { args: tourCases.ReportsClosed };
export const ReportsOpen: Story = { args: tourCases.ReportsOpen };
export const ReportsTop: Story = { args: tourCases.ReportsTop };
export const ReportsLeft: Story = { args: tourCases.ReportsLeft };
export const ReportsRight: Story = { args: tourCases.ReportsRight };
export const ReportsCentered: Story = { args: tourCases.ReportsCentered };
export const ReportsSecond: Story = { args: tourCases.ReportsSecond };
export const ReportsMissing: Story = { args: tourCases.ReportsMissing };
export const ProjectsClosed: Story = { args: tourCases.ProjectsClosed };
export const ProjectsOpen: Story = { args: tourCases.ProjectsOpen };
export const ProjectsTop: Story = { args: tourCases.ProjectsTop };
export const ProjectsLeft: Story = { args: tourCases.ProjectsLeft };
export const ProjectsRight: Story = { args: tourCases.ProjectsRight };
export const ProjectsCentered: Story = { args: tourCases.ProjectsCentered };
export const ProjectsSecond: Story = { args: tourCases.ProjectsSecond };
export const ProjectsMissing: Story = { args: tourCases.ProjectsMissing };
export const EditorClosed: Story = { args: tourCases.EditorClosed };
export const EditorOpen: Story = { args: tourCases.EditorOpen };
export const EditorTop: Story = { args: tourCases.EditorTop };
export const EditorLeft: Story = { args: tourCases.EditorLeft };
export const EditorRight: Story = { args: tourCases.EditorRight };
export const EditorCentered: Story = { args: tourCases.EditorCentered };
export const EditorSecond: Story = { args: tourCases.EditorSecond };
export const EditorMissing: Story = { args: tourCases.EditorMissing };
export const EmptyTour: Story = { args: tourCases.EmptyTour };
export const SingleStep: Story = { args: tourCases.SingleStep };
export const ControlledOpen: Story = { args: tourCases.ControlledOpen };
export const ControlledClosed: Story = { args: tourCases.ControlledClosed };
export const SkipFromTrigger: Story = { args: tourCases.SkipFromTrigger };
export const EscapeFromTrigger: Story = { args: tourCases.EscapeFromTrigger };
export const FinishFromTrigger: Story = { args: tourCases.FinishFromTrigger };
export const BackFromSecond: Story = { args: tourCases.BackFromSecond };
export const DelayedTarget: Story = { args: tourCases.DelayedTarget };
export const LongDescription: Story = { args: tourCases.LongDescription };
