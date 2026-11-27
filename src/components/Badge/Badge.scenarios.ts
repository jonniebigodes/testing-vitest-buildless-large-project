import type { BadgeProps } from "./Badge";

const statusLabels = {"neutral":"Draft","info":"New","success":"Verified","warning":"Review","danger":"Overdue"} as const;

function example(
  tone: NonNullable<BadgeProps["tone"]>,
  size: NonNullable<BadgeProps["size"]>,
  state: "status" | "count" | "overflow" | "zero",
): BadgeProps {
  if (state === "status") return { label: statusLabels[tone], tone, size };
  const count = { count: 7, overflow: 120, zero: 0 }[state];
  return { label: "notifications", tone, size, count, showZero: state === "zero" };
}

export const badgeScenarios = {
  Default: example("neutral", "medium", "status"),
  NeutralMediumCount: example("neutral", "medium", "count"),
  NeutralMediumOverflow: example("neutral", "medium", "overflow"),
  NeutralMediumZero: example("neutral", "medium", "zero"),
  NeutralSmallStatus: example("neutral", "small", "status"),
  NeutralSmallCount: example("neutral", "small", "count"),
  NeutralSmallOverflow: example("neutral", "small", "overflow"),
  NeutralSmallZero: example("neutral", "small", "zero"),
  InfoMediumStatus: example("info", "medium", "status"),
  InfoMediumCount: example("info", "medium", "count"),
  InfoMediumOverflow: example("info", "medium", "overflow"),
  InfoMediumZero: example("info", "medium", "zero"),
  InfoSmallStatus: example("info", "small", "status"),
  InfoSmallCount: example("info", "small", "count"),
  InfoSmallOverflow: example("info", "small", "overflow"),
  InfoSmallZero: example("info", "small", "zero"),
  SuccessMediumStatus: example("success", "medium", "status"),
  SuccessMediumCount: example("success", "medium", "count"),
  SuccessMediumOverflow: example("success", "medium", "overflow"),
  SuccessMediumZero: example("success", "medium", "zero"),
  SuccessSmallStatus: example("success", "small", "status"),
  SuccessSmallCount: example("success", "small", "count"),
  SuccessSmallOverflow: example("success", "small", "overflow"),
  SuccessSmallZero: example("success", "small", "zero"),
  WarningMediumStatus: example("warning", "medium", "status"),
  WarningMediumCount: example("warning", "medium", "count"),
  WarningMediumOverflow: example("warning", "medium", "overflow"),
  WarningMediumZero: example("warning", "medium", "zero"),
  WarningSmallStatus: example("warning", "small", "status"),
  WarningSmallCount: example("warning", "small", "count"),
  WarningSmallOverflow: example("warning", "small", "overflow"),
  WarningSmallZero: example("warning", "small", "zero"),
  DangerMediumStatus: example("danger", "medium", "status"),
  DangerMediumCount: example("danger", "medium", "count"),
  DangerMediumOverflow: example("danger", "medium", "overflow"),
  DangerMediumZero: example("danger", "medium", "zero"),
  DangerSmallStatus: example("danger", "small", "status"),
  DangerSmallCount: example("danger", "small", "count"),
  DangerSmallOverflow: example("danger", "small", "overflow"),
  DangerSmallZero: example("danger", "small", "zero"),
  HiddenZero: { label: "notifications", count: 0 },
  HiddenZeroLive: { label: "notifications", count: 0, announce: true },
  AtMaximum: { label: "unread", count: 99 },
  CustomMaximum: { label: "unread", count: 13, max: 9, tone: "danger" },
  AtCustomMaximum: { label: "unread", count: 9, max: 9 },
  ZeroMaximum: { label: "tasks", count: 2, max: 0 },
  FractionalCount: { label: "items", count: 2.9 },
  NegativeCount: { label: "messages", count: -8, showZero: true },
  AnnouncedCount: { label: "alerts", count: 18, announce: true, tone: "warning" },
  LongStatus: { label: "Awaiting editorial review", tone: "info" },
} satisfies Record<string, BadgeProps>;
