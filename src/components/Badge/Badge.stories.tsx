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

// Prop permutations
export const NeutralSmallAnnouncedStatus: Story = {
  args: {
    label: "Unread messages",
    tone: "neutral",
    size: "small",
    announce: true,
  },
  render: (args) => (
    <div css={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
      {args.count !== undefined && <span>Inbox</span>}
      <Badge {...args} />
    </div>
  ),
};

export const NeutralSmallAnnouncedOne: Story = {
  args: {
    label: "Unread messages",
    tone: "neutral",
    size: "small",
    announce: true,
    count: 1,
  },
  render: (args) => (
    <div css={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
      {args.count !== undefined && <span>Inbox</span>}
      <Badge {...args} />
    </div>
  ),
};

export const NeutralSmallAnnouncedZero: Story = {
  args: {
    label: "Unread messages",
    tone: "neutral",
    size: "small",
    announce: true,
    count: 0,
    showZero: true,
  },
  render: (args) => (
    <div css={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
      {args.count !== undefined && <span>Inbox</span>}
      <Badge {...args} />
    </div>
  ),
};

export const NeutralSmallAnnouncedOverflow: Story = {
  args: {
    label: "Unread messages",
    tone: "neutral",
    size: "small",
    announce: true,
    count: 124,
  },
  render: (args) => (
    <div css={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
      {args.count !== undefined && <span>Inbox</span>}
      <Badge {...args} />
    </div>
  ),
};

export const NeutralSmallAtCustomLimit: Story = {
  args: {
    label: "Unread messages",
    tone: "neutral",
    size: "small",
    count: 9,
    max: 9,
  },
  render: (args) => (
    <div css={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
      {args.count !== undefined && <span>Inbox</span>}
      <Badge {...args} />
    </div>
  ),
};

export const NeutralSmallAboveCustomLimit: Story = {
  args: {
    label: "Unread messages",
    tone: "neutral",
    size: "small",
    count: 10,
    max: 9,
  },
  render: (args) => (
    <div css={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
      {args.count !== undefined && <span>Inbox</span>}
      <Badge {...args} />
    </div>
  ),
};

export const NeutralMediumAnnouncedStatus: Story = {
  args: {
    label: "Unread messages",
    tone: "neutral",
    size: "medium",
    announce: true,
  },
  render: (args) => (
    <div css={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
      {args.count !== undefined && <span>Inbox</span>}
      <Badge {...args} />
    </div>
  ),
};

export const NeutralMediumAnnouncedOne: Story = {
  args: {
    label: "Unread messages",
    tone: "neutral",
    size: "medium",
    announce: true,
    count: 1,
  },
  render: (args) => (
    <div css={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
      {args.count !== undefined && <span>Inbox</span>}
      <Badge {...args} />
    </div>
  ),
};

export const NeutralMediumAnnouncedZero: Story = {
  args: {
    label: "Unread messages",
    tone: "neutral",
    size: "medium",
    announce: true,
    count: 0,
    showZero: true,
  },
  render: (args) => (
    <div css={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
      {args.count !== undefined && <span>Inbox</span>}
      <Badge {...args} />
    </div>
  ),
};

export const NeutralMediumAnnouncedOverflow: Story = {
  args: {
    label: "Unread messages",
    tone: "neutral",
    size: "medium",
    announce: true,
    count: 124,
  },
  render: (args) => (
    <div css={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
      {args.count !== undefined && <span>Inbox</span>}
      <Badge {...args} />
    </div>
  ),
};

export const NeutralMediumAtCustomLimit: Story = {
  args: {
    label: "Unread messages",
    tone: "neutral",
    size: "medium",
    count: 9,
    max: 9,
  },
  render: (args) => (
    <div css={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
      {args.count !== undefined && <span>Inbox</span>}
      <Badge {...args} />
    </div>
  ),
};

export const NeutralMediumAboveCustomLimit: Story = {
  args: {
    label: "Unread messages",
    tone: "neutral",
    size: "medium",
    count: 10,
    max: 9,
  },
  render: (args) => (
    <div css={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
      {args.count !== undefined && <span>Inbox</span>}
      <Badge {...args} />
    </div>
  ),
};

export const InfoSmallAnnouncedStatus: Story = {
  args: {
    label: "Unread messages",
    tone: "info",
    size: "small",
    announce: true,
  },
  render: (args) => (
    <div css={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
      {args.count !== undefined && <span>Inbox</span>}
      <Badge {...args} />
    </div>
  ),
};

export const InfoSmallAnnouncedOne: Story = {
  args: {
    label: "Unread messages",
    tone: "info",
    size: "small",
    announce: true,
    count: 1,
  },
  render: (args) => (
    <div css={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
      {args.count !== undefined && <span>Inbox</span>}
      <Badge {...args} />
    </div>
  ),
};

export const InfoSmallAnnouncedZero: Story = {
  args: {
    label: "Unread messages",
    tone: "info",
    size: "small",
    announce: true,
    count: 0,
    showZero: true,
  },
  render: (args) => (
    <div css={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
      {args.count !== undefined && <span>Inbox</span>}
      <Badge {...args} />
    </div>
  ),
};

export const InfoSmallAnnouncedOverflow: Story = {
  args: {
    label: "Unread messages",
    tone: "info",
    size: "small",
    announce: true,
    count: 124,
  },
  render: (args) => (
    <div css={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
      {args.count !== undefined && <span>Inbox</span>}
      <Badge {...args} />
    </div>
  ),
};

export const InfoSmallAtCustomLimit: Story = {
  args: {
    label: "Unread messages",
    tone: "info",
    size: "small",
    count: 9,
    max: 9,
  },
  render: (args) => (
    <div css={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
      {args.count !== undefined && <span>Inbox</span>}
      <Badge {...args} />
    </div>
  ),
};

export const InfoSmallAboveCustomLimit: Story = {
  args: {
    label: "Unread messages",
    tone: "info",
    size: "small",
    count: 10,
    max: 9,
  },
  render: (args) => (
    <div css={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
      {args.count !== undefined && <span>Inbox</span>}
      <Badge {...args} />
    </div>
  ),
};

export const InfoMediumAnnouncedStatus: Story = {
  args: {
    label: "Unread messages",
    tone: "info",
    size: "medium",
    announce: true,
  },
  render: (args) => (
    <div css={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
      {args.count !== undefined && <span>Inbox</span>}
      <Badge {...args} />
    </div>
  ),
};

export const InfoMediumAnnouncedOne: Story = {
  args: {
    label: "Unread messages",
    tone: "info",
    size: "medium",
    announce: true,
    count: 1,
  },
  render: (args) => (
    <div css={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
      {args.count !== undefined && <span>Inbox</span>}
      <Badge {...args} />
    </div>
  ),
};

export const InfoMediumAnnouncedZero: Story = {
  args: {
    label: "Unread messages",
    tone: "info",
    size: "medium",
    announce: true,
    count: 0,
    showZero: true,
  },
  render: (args) => (
    <div css={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
      {args.count !== undefined && <span>Inbox</span>}
      <Badge {...args} />
    </div>
  ),
};

export const InfoMediumAnnouncedOverflow: Story = {
  args: {
    label: "Unread messages",
    tone: "info",
    size: "medium",
    announce: true,
    count: 124,
  },
  render: (args) => (
    <div css={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
      {args.count !== undefined && <span>Inbox</span>}
      <Badge {...args} />
    </div>
  ),
};

export const InfoMediumAtCustomLimit: Story = {
  args: {
    label: "Unread messages",
    tone: "info",
    size: "medium",
    count: 9,
    max: 9,
  },
  render: (args) => (
    <div css={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
      {args.count !== undefined && <span>Inbox</span>}
      <Badge {...args} />
    </div>
  ),
};

export const InfoMediumAboveCustomLimit: Story = {
  args: {
    label: "Unread messages",
    tone: "info",
    size: "medium",
    count: 10,
    max: 9,
  },
  render: (args) => (
    <div css={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
      {args.count !== undefined && <span>Inbox</span>}
      <Badge {...args} />
    </div>
  ),
};

export const SuccessSmallAnnouncedStatus: Story = {
  args: {
    label: "Unread messages",
    tone: "success",
    size: "small",
    announce: true,
  },
  render: (args) => (
    <div css={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
      {args.count !== undefined && <span>Inbox</span>}
      <Badge {...args} />
    </div>
  ),
};

export const SuccessSmallAnnouncedOne: Story = {
  args: {
    label: "Unread messages",
    tone: "success",
    size: "small",
    announce: true,
    count: 1,
  },
  render: (args) => (
    <div css={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
      {args.count !== undefined && <span>Inbox</span>}
      <Badge {...args} />
    </div>
  ),
};

export const SuccessSmallAnnouncedZero: Story = {
  args: {
    label: "Unread messages",
    tone: "success",
    size: "small",
    announce: true,
    count: 0,
    showZero: true,
  },
  render: (args) => (
    <div css={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
      {args.count !== undefined && <span>Inbox</span>}
      <Badge {...args} />
    </div>
  ),
};

export const SuccessSmallAnnouncedOverflow: Story = {
  args: {
    label: "Unread messages",
    tone: "success",
    size: "small",
    announce: true,
    count: 124,
  },
  render: (args) => (
    <div css={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
      {args.count !== undefined && <span>Inbox</span>}
      <Badge {...args} />
    </div>
  ),
};

export const SuccessSmallAtCustomLimit: Story = {
  args: {
    label: "Unread messages",
    tone: "success",
    size: "small",
    count: 9,
    max: 9,
  },
  render: (args) => (
    <div css={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
      {args.count !== undefined && <span>Inbox</span>}
      <Badge {...args} />
    </div>
  ),
};

export const SuccessSmallAboveCustomLimit: Story = {
  args: {
    label: "Unread messages",
    tone: "success",
    size: "small",
    count: 10,
    max: 9,
  },
  render: (args) => (
    <div css={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
      {args.count !== undefined && <span>Inbox</span>}
      <Badge {...args} />
    </div>
  ),
};

export const SuccessMediumAnnouncedStatus: Story = {
  args: {
    label: "Unread messages",
    tone: "success",
    size: "medium",
    announce: true,
  },
  render: (args) => (
    <div css={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
      {args.count !== undefined && <span>Inbox</span>}
      <Badge {...args} />
    </div>
  ),
};

export const SuccessMediumAnnouncedOne: Story = {
  args: {
    label: "Unread messages",
    tone: "success",
    size: "medium",
    announce: true,
    count: 1,
  },
  render: (args) => (
    <div css={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
      {args.count !== undefined && <span>Inbox</span>}
      <Badge {...args} />
    </div>
  ),
};

export const SuccessMediumAnnouncedZero: Story = {
  args: {
    label: "Unread messages",
    tone: "success",
    size: "medium",
    announce: true,
    count: 0,
    showZero: true,
  },
  render: (args) => (
    <div css={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
      {args.count !== undefined && <span>Inbox</span>}
      <Badge {...args} />
    </div>
  ),
};

export const SuccessMediumAnnouncedOverflow: Story = {
  args: {
    label: "Unread messages",
    tone: "success",
    size: "medium",
    announce: true,
    count: 124,
  },
  render: (args) => (
    <div css={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
      {args.count !== undefined && <span>Inbox</span>}
      <Badge {...args} />
    </div>
  ),
};

export const SuccessMediumAtCustomLimit: Story = {
  args: {
    label: "Unread messages",
    tone: "success",
    size: "medium",
    count: 9,
    max: 9,
  },
  render: (args) => (
    <div css={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
      {args.count !== undefined && <span>Inbox</span>}
      <Badge {...args} />
    </div>
  ),
};

export const SuccessMediumAboveCustomLimit: Story = {
  args: {
    label: "Unread messages",
    tone: "success",
    size: "medium",
    count: 10,
    max: 9,
  },
  render: (args) => (
    <div css={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
      {args.count !== undefined && <span>Inbox</span>}
      <Badge {...args} />
    </div>
  ),
};

export const WarningSmallAnnouncedStatus: Story = {
  args: {
    label: "Unread messages",
    tone: "warning",
    size: "small",
    announce: true,
  },
  render: (args) => (
    <div css={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
      {args.count !== undefined && <span>Inbox</span>}
      <Badge {...args} />
    </div>
  ),
};

export const WarningSmallAnnouncedOne: Story = {
  args: {
    label: "Unread messages",
    tone: "warning",
    size: "small",
    announce: true,
    count: 1,
  },
  render: (args) => (
    <div css={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
      {args.count !== undefined && <span>Inbox</span>}
      <Badge {...args} />
    </div>
  ),
};

export const WarningSmallAnnouncedZero: Story = {
  args: {
    label: "Unread messages",
    tone: "warning",
    size: "small",
    announce: true,
    count: 0,
    showZero: true,
  },
  render: (args) => (
    <div css={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
      {args.count !== undefined && <span>Inbox</span>}
      <Badge {...args} />
    </div>
  ),
};

export const WarningSmallAnnouncedOverflow: Story = {
  args: {
    label: "Unread messages",
    tone: "warning",
    size: "small",
    announce: true,
    count: 124,
  },
  render: (args) => (
    <div css={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
      {args.count !== undefined && <span>Inbox</span>}
      <Badge {...args} />
    </div>
  ),
};

export const WarningSmallAtCustomLimit: Story = {
  args: {
    label: "Unread messages",
    tone: "warning",
    size: "small",
    count: 9,
    max: 9,
  },
  render: (args) => (
    <div css={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
      {args.count !== undefined && <span>Inbox</span>}
      <Badge {...args} />
    </div>
  ),
};

export const WarningSmallAboveCustomLimit: Story = {
  args: {
    label: "Unread messages",
    tone: "warning",
    size: "small",
    count: 10,
    max: 9,
  },
  render: (args) => (
    <div css={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
      {args.count !== undefined && <span>Inbox</span>}
      <Badge {...args} />
    </div>
  ),
};

export const WarningMediumAnnouncedStatus: Story = {
  args: {
    label: "Unread messages",
    tone: "warning",
    size: "medium",
    announce: true,
  },
  render: (args) => (
    <div css={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
      {args.count !== undefined && <span>Inbox</span>}
      <Badge {...args} />
    </div>
  ),
};

export const WarningMediumAnnouncedOne: Story = {
  args: {
    label: "Unread messages",
    tone: "warning",
    size: "medium",
    announce: true,
    count: 1,
  },
  render: (args) => (
    <div css={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
      {args.count !== undefined && <span>Inbox</span>}
      <Badge {...args} />
    </div>
  ),
};

export const WarningMediumAnnouncedZero: Story = {
  args: {
    label: "Unread messages",
    tone: "warning",
    size: "medium",
    announce: true,
    count: 0,
    showZero: true,
  },
  render: (args) => (
    <div css={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
      {args.count !== undefined && <span>Inbox</span>}
      <Badge {...args} />
    </div>
  ),
};

export const WarningMediumAnnouncedOverflow: Story = {
  args: {
    label: "Unread messages",
    tone: "warning",
    size: "medium",
    announce: true,
    count: 124,
  },
  render: (args) => (
    <div css={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
      {args.count !== undefined && <span>Inbox</span>}
      <Badge {...args} />
    </div>
  ),
};

export const WarningMediumAtCustomLimit: Story = {
  args: {
    label: "Unread messages",
    tone: "warning",
    size: "medium",
    count: 9,
    max: 9,
  },
  render: (args) => (
    <div css={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
      {args.count !== undefined && <span>Inbox</span>}
      <Badge {...args} />
    </div>
  ),
};

export const WarningMediumAboveCustomLimit: Story = {
  args: {
    label: "Unread messages",
    tone: "warning",
    size: "medium",
    count: 10,
    max: 9,
  },
  render: (args) => (
    <div css={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
      {args.count !== undefined && <span>Inbox</span>}
      <Badge {...args} />
    </div>
  ),
};

export const DangerSmallAnnouncedStatus: Story = {
  args: {
    label: "Unread messages",
    tone: "danger",
    size: "small",
    announce: true,
  },
  render: (args) => (
    <div css={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
      {args.count !== undefined && <span>Inbox</span>}
      <Badge {...args} />
    </div>
  ),
};

export const DangerSmallAnnouncedOne: Story = {
  args: {
    label: "Unread messages",
    tone: "danger",
    size: "small",
    announce: true,
    count: 1,
  },
  render: (args) => (
    <div css={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
      {args.count !== undefined && <span>Inbox</span>}
      <Badge {...args} />
    </div>
  ),
};

export const DangerSmallAnnouncedZero: Story = {
  args: {
    label: "Unread messages",
    tone: "danger",
    size: "small",
    announce: true,
    count: 0,
    showZero: true,
  },
  render: (args) => (
    <div css={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
      {args.count !== undefined && <span>Inbox</span>}
      <Badge {...args} />
    </div>
  ),
};

export const DangerSmallAnnouncedOverflow: Story = {
  args: {
    label: "Unread messages",
    tone: "danger",
    size: "small",
    announce: true,
    count: 124,
  },
  render: (args) => (
    <div css={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
      {args.count !== undefined && <span>Inbox</span>}
      <Badge {...args} />
    </div>
  ),
};

export const DangerSmallAtCustomLimit: Story = {
  args: {
    label: "Unread messages",
    tone: "danger",
    size: "small",
    count: 9,
    max: 9,
  },
  render: (args) => (
    <div css={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
      {args.count !== undefined && <span>Inbox</span>}
      <Badge {...args} />
    </div>
  ),
};

export const DangerSmallAboveCustomLimit: Story = {
  args: {
    label: "Unread messages",
    tone: "danger",
    size: "small",
    count: 10,
    max: 9,
  },
  render: (args) => (
    <div css={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
      {args.count !== undefined && <span>Inbox</span>}
      <Badge {...args} />
    </div>
  ),
};

export const DangerMediumAnnouncedStatus: Story = {
  args: {
    label: "Unread messages",
    tone: "danger",
    size: "medium",
    announce: true,
  },
  render: (args) => (
    <div css={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
      {args.count !== undefined && <span>Inbox</span>}
      <Badge {...args} />
    </div>
  ),
};

export const DangerMediumAnnouncedOne: Story = {
  args: {
    label: "Unread messages",
    tone: "danger",
    size: "medium",
    announce: true,
    count: 1,
  },
  render: (args) => (
    <div css={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
      {args.count !== undefined && <span>Inbox</span>}
      <Badge {...args} />
    </div>
  ),
};

export const DangerMediumAnnouncedZero: Story = {
  args: {
    label: "Unread messages",
    tone: "danger",
    size: "medium",
    announce: true,
    count: 0,
    showZero: true,
  },
  render: (args) => (
    <div css={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
      {args.count !== undefined && <span>Inbox</span>}
      <Badge {...args} />
    </div>
  ),
};

export const DangerMediumAnnouncedOverflow: Story = {
  args: {
    label: "Unread messages",
    tone: "danger",
    size: "medium",
    announce: true,
    count: 124,
  },
  render: (args) => (
    <div css={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
      {args.count !== undefined && <span>Inbox</span>}
      <Badge {...args} />
    </div>
  ),
};

export const DangerMediumAtCustomLimit: Story = {
  args: {
    label: "Unread messages",
    tone: "danger",
    size: "medium",
    count: 9,
    max: 9,
  },
  render: (args) => (
    <div css={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
      {args.count !== undefined && <span>Inbox</span>}
      <Badge {...args} />
    </div>
  ),
};

export const DangerMediumAboveCustomLimit: Story = {
  args: {
    label: "Unread messages",
    tone: "danger",
    size: "medium",
    count: 10,
    max: 9,
  },
  render: (args) => (
    <div css={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
      {args.count !== undefined && <span>Inbox</span>}
      <Badge {...args} />
    </div>
  ),
};
