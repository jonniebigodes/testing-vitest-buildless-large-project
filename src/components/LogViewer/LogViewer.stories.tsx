import type { Meta, StoryObj } from '@storybook/react-vite';
import LogViewer from './LogViewer';
import { logCases } from './LogViewer.scenarios';

const meta = {
  title: 'Components/LogViewer',
  component: LogViewer,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <LogViewer {...args} />
    </div>
  ),
} satisfies Meta<typeof LogViewer>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { args: logCases.Default };
export const BuildPaused: Story = { args: logCases.BuildPaused };
export const BuildWrapped: Story = { args: logCases.BuildWrapped };
export const BuildNumbered: Story = { args: logCases.BuildNumbered };
export const BuildInverted: Story = { args: logCases.BuildInverted };
export const BuildMatched: Story = { args: logCases.BuildMatched };
export const BuildUnmatched: Story = { args: logCases.BuildUnmatched };
export const BuildCompact: Story = { args: logCases.BuildCompact };
export const AccessPlain: Story = { args: logCases.AccessPlain };
export const AccessPaused: Story = { args: logCases.AccessPaused };
export const AccessWrapped: Story = { args: logCases.AccessWrapped };
export const AccessNumbered: Story = { args: logCases.AccessNumbered };
export const AccessInverted: Story = { args: logCases.AccessInverted };
export const AccessMatched: Story = { args: logCases.AccessMatched };
export const AccessUnmatched: Story = { args: logCases.AccessUnmatched };
export const AccessCompact: Story = { args: logCases.AccessCompact };
export const DeployPlain: Story = { args: logCases.DeployPlain };
export const DeployPaused: Story = { args: logCases.DeployPaused };
export const DeployWrapped: Story = { args: logCases.DeployWrapped };
export const DeployNumbered: Story = { args: logCases.DeployNumbered };
export const DeployInverted: Story = { args: logCases.DeployInverted };
export const DeployMatched: Story = { args: logCases.DeployMatched };
export const DeployUnmatched: Story = { args: logCases.DeployUnmatched };
export const DeployCompact: Story = { args: logCases.DeployCompact };
export const AuditPlain: Story = { args: logCases.AuditPlain };
export const AuditPaused: Story = { args: logCases.AuditPaused };
export const AuditWrapped: Story = { args: logCases.AuditWrapped };
export const AuditNumbered: Story = { args: logCases.AuditNumbered };
export const AuditInverted: Story = { args: logCases.AuditInverted };
export const AuditMatched: Story = { args: logCases.AuditMatched };
export const AuditUnmatched: Story = { args: logCases.AuditUnmatched };
export const AuditCompact: Story = { args: logCases.AuditCompact };
export const TasksPlain: Story = { args: logCases.TasksPlain };
export const TasksPaused: Story = { args: logCases.TasksPaused };
export const TasksWrapped: Story = { args: logCases.TasksWrapped };
export const TasksNumbered: Story = { args: logCases.TasksNumbered };
export const TasksInverted: Story = { args: logCases.TasksInverted };
export const TasksMatched: Story = { args: logCases.TasksMatched };
export const TasksUnmatched: Story = { args: logCases.TasksUnmatched };
export const TasksCompact: Story = { args: logCases.TasksCompact };
export const EmptyLog: Story = { args: logCases.EmptyLog };
export const EmptySearch: Story = { args: logCases.EmptySearch };
export const SearchHidden: Story = { args: logCases.SearchHidden };
export const LiteralSearch: Story = { args: logCases.LiteralSearch };
export const ControlledPaused: Story = { args: logCases.ControlledPaused };
export const ControlledFollowing: Story = { args: logCases.ControlledFollowing };
export const FollowAppend: Story = { args: logCases.FollowAppend };
export const PauseAppend: Story = { args: logCases.PauseAppend };
export const ResumeAppend: Story = { args: logCases.ResumeAppend };
export const MatchNavigation: Story = { args: logCases.MatchNavigation };
