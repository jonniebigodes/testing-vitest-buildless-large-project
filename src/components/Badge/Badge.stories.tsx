import type { Meta, StoryObj } from "@storybook/react-vite";
import Badge from "./Badge";
import { badgeScenarios } from "./Badge.scenarios";

const meta = {
  title: "Components/Badge",
  component: Badge,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
  render: (args) => (
    <div css={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
      {args.count !== undefined && <span>Inbox</span>}
      <Badge {...args} />
    </div>
  ),
} satisfies Meta<typeof Badge>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { args: badgeScenarios.Default };
export const NeutralMediumCount: Story = { args: badgeScenarios.NeutralMediumCount };
export const NeutralMediumOverflow: Story = { args: badgeScenarios.NeutralMediumOverflow };
export const NeutralMediumZero: Story = { args: badgeScenarios.NeutralMediumZero };
export const NeutralSmallStatus: Story = { args: badgeScenarios.NeutralSmallStatus };
export const NeutralSmallCount: Story = { args: badgeScenarios.NeutralSmallCount };
export const NeutralSmallOverflow: Story = { args: badgeScenarios.NeutralSmallOverflow };
export const NeutralSmallZero: Story = { args: badgeScenarios.NeutralSmallZero };
export const InfoMediumStatus: Story = { args: badgeScenarios.InfoMediumStatus };
export const InfoMediumCount: Story = { args: badgeScenarios.InfoMediumCount };
export const InfoMediumOverflow: Story = { args: badgeScenarios.InfoMediumOverflow };
export const InfoMediumZero: Story = { args: badgeScenarios.InfoMediumZero };
export const InfoSmallStatus: Story = { args: badgeScenarios.InfoSmallStatus };
export const InfoSmallCount: Story = { args: badgeScenarios.InfoSmallCount };
export const InfoSmallOverflow: Story = { args: badgeScenarios.InfoSmallOverflow };
export const InfoSmallZero: Story = { args: badgeScenarios.InfoSmallZero };
export const SuccessMediumStatus: Story = { args: badgeScenarios.SuccessMediumStatus };
export const SuccessMediumCount: Story = { args: badgeScenarios.SuccessMediumCount };
export const SuccessMediumOverflow: Story = { args: badgeScenarios.SuccessMediumOverflow };
export const SuccessMediumZero: Story = { args: badgeScenarios.SuccessMediumZero };
export const SuccessSmallStatus: Story = { args: badgeScenarios.SuccessSmallStatus };
export const SuccessSmallCount: Story = { args: badgeScenarios.SuccessSmallCount };
export const SuccessSmallOverflow: Story = { args: badgeScenarios.SuccessSmallOverflow };
export const SuccessSmallZero: Story = { args: badgeScenarios.SuccessSmallZero };
export const WarningMediumStatus: Story = { args: badgeScenarios.WarningMediumStatus };
export const WarningMediumCount: Story = { args: badgeScenarios.WarningMediumCount };
export const WarningMediumOverflow: Story = { args: badgeScenarios.WarningMediumOverflow };
export const WarningMediumZero: Story = { args: badgeScenarios.WarningMediumZero };
export const WarningSmallStatus: Story = { args: badgeScenarios.WarningSmallStatus };
export const WarningSmallCount: Story = { args: badgeScenarios.WarningSmallCount };
export const WarningSmallOverflow: Story = { args: badgeScenarios.WarningSmallOverflow };
export const WarningSmallZero: Story = { args: badgeScenarios.WarningSmallZero };
export const DangerMediumStatus: Story = { args: badgeScenarios.DangerMediumStatus };
export const DangerMediumCount: Story = { args: badgeScenarios.DangerMediumCount };
export const DangerMediumOverflow: Story = { args: badgeScenarios.DangerMediumOverflow };
export const DangerMediumZero: Story = { args: badgeScenarios.DangerMediumZero };
export const DangerSmallStatus: Story = { args: badgeScenarios.DangerSmallStatus };
export const DangerSmallCount: Story = { args: badgeScenarios.DangerSmallCount };
export const DangerSmallOverflow: Story = { args: badgeScenarios.DangerSmallOverflow };
export const DangerSmallZero: Story = { args: badgeScenarios.DangerSmallZero };
export const HiddenZero: Story = { args: badgeScenarios.HiddenZero };
export const HiddenZeroLive: Story = { args: badgeScenarios.HiddenZeroLive };
export const AtMaximum: Story = { args: badgeScenarios.AtMaximum };
export const CustomMaximum: Story = { args: badgeScenarios.CustomMaximum };
export const AtCustomMaximum: Story = { args: badgeScenarios.AtCustomMaximum };
export const ZeroMaximum: Story = { args: badgeScenarios.ZeroMaximum };
export const FractionalCount: Story = { args: badgeScenarios.FractionalCount };
export const NegativeCount: Story = { args: badgeScenarios.NegativeCount };
export const AnnouncedCount: Story = { args: badgeScenarios.AnnouncedCount };
export const LongStatus: Story = { args: badgeScenarios.LongStatus };
