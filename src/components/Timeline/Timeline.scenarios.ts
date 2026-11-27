import type { TimelineProps } from "./Timeline";

export const scenarios = {
  Default: {
    items: [
      { title: "Draft created", time: { label: "9:00 AM", dateTime: "2026-05-09T09:00:00Z" } },
      {
        title: "Peer review complete",
        time: { label: "11:20 AM", dateTime: "2026-05-09T11:20:00Z" },
      },
      { title: "Published", time: { label: "2:15 PM", dateTime: "2026-05-09T14:15:00Z" } },
    ],
  },
  SingleEvent: { items: [{ title: "Workspace created" }] },
  TwoEvents: { items: [{ title: "Request opened" }, { title: "Request accepted" }] },
  ManyEvents: {
    items: [
      { title: "Planning" },
      { title: "Research" },
      { title: "Design" },
      { title: "Prototype" },
      { title: "Implementation" },
      { title: "Quality review" },
      { title: "Publication" },
    ],
  },
  NamedTimeline: {
    label: "Workspace activity",
    items: [{ title: "Member added" }, { title: "Settings updated" }],
  },
  TimestampOnlyItem: {
    items: [{ title: "Account created", time: { label: "May 9", dateTime: "2026-05-09" } }],
  },
  DateOnlyValues: {
    items: [
      { title: "Release scheduled", time: { label: "May 7, 2026", dateTime: "2026-05-07" } },
      { title: "Release launched", time: { label: "May 15, 2026", dateTime: "2026-05-15" } },
    ],
  },
  TimeOnlyValues: {
    items: [
      { title: "Doors open", time: { label: "8:30 AM", dateTime: "08:30" } },
      { title: "Talk begins", time: { label: "9:15 AM", dateTime: "09:15" } },
    ],
  },
  UTCDateTime: {
    items: [
      {
        title: "Backup completed",
        time: { label: "06:15 UTC", dateTime: "2026-05-09T06:15:00Z" },
      },
    ],
  },
  OffsetDateTime: {
    items: [
      {
        title: "Draft saved",
        time: { label: "14:45 local time", dateTime: "2026-05-09T14:45:00+01:00" },
      },
    ],
  },
  WithDescription: {
    items: [
      { title: "Release ready", description: "All required files were uploaded and verified." },
    ],
  },
  DescriptionsAcrossEvents: {
    items: [
      { title: "Design proposed", description: "Shared an updated interaction model." },
      {
        title: "Changes accepted",
        description: "Feedback was incorporated into the next draft.",
      },
    ],
  },
  MixedDescriptions: {
    items: [
      { title: "Feedback requested" },
      { title: "Feedback collected", description: "Received feedback from three teams." },
      { title: "Results shared" },
    ],
  },
  WithTimeAndDescription: {
    items: [
      {
        title: "Test started",
        time: { label: "10:00 AM", dateTime: "10:00" },
        description: "Running the smoke tests on the staging build.",
      },
    ],
  },
  WithLink: {
    items: [
      {
        title: "Meeting recorded",
        action: { label: "Open recording notes", href: "#recording" },
      },
    ],
  },
  MultipleLinks: {
    items: [
      {
        title: "Proposal created",
        action: { label: "Read proposal", href: "/projects/proposal" },
      },
      { title: "Review completed", action: { label: "Read review", href: "/projects/review" } },
    ],
  },
  MixedLinks: {
    items: [
      { title: "Checklist started" },
      {
        title: "Checklist finished",
        action: { label: "View checklist", href: "/checklists/publish" },
      },
    ],
  },
  DescriptionAndLink: {
    items: [
      {
        title: "Results available",
        description: "The assessment is ready for review.",
        action: { label: "Read assessment", href: "#assessment" },
      },
    ],
  },
  FullEventDetails: {
    items: [
      {
        title: "Reviewing changes",
        status: "current",
        time: { label: "May 9", dateTime: "2026-05-09" },
        description: "The accessibility review is in progress.",
        action: { label: "View review checklist", href: "#checklist" },
      },
    ],
    showStatus: true,
  },
  Completed: { items: [{ title: "Email verified", status: "completed" }] },
  Current: { items: [{ title: "Verification in progress", status: "current" }] },
  Upcoming: { items: [{ title: "Scheduled maintenance", status: "upcoming" }] },
  Failed: { items: [{ title: "Data import failed", status: "failed" }] },
  CompletedStatusVisible: {
    items: [{ title: "Files synchronized", status: "completed" }],
    showStatus: true,
  },
  CurrentStatusVisible: {
    items: [{ title: "Searching archive", status: "current" }],
    showStatus: true,
  },
  UpcomingStatusVisible: {
    items: [{ title: "Review scheduled", status: "upcoming" }],
    showStatus: true,
  },
  FailedStatusVisible: {
    items: [{ title: "Deployment canceled", status: "failed" }],
    showStatus: true,
  },
  MixedStatuses: {
    items: [
      { title: "Build finished", status: "completed" },
      { title: "Rolling out", status: "current" },
      { title: "Smoke tests", status: "upcoming" },
    ],
  },
  MixedStatusesVisible: {
    items: [
      { title: "Build finished", status: "completed" },
      { title: "Rolling out", status: "current" },
      { title: "Smoke tests", status: "upcoming" },
    ],
    showStatus: true,
  },
  FailedProcess: {
    items: [
      { title: "Source connected" },
      {
        title: "Import could not continue",
        status: "failed",
        description: "The source file header is missing.",
        action: { label: "Review file format", href: "#format" },
      },
      { title: "Review records", status: "upcoming" },
    ],
  },
  FailedProcessStatusVisible: {
    items: [
      { title: "Source connected" },
      {
        title: "Import could not continue",
        status: "failed",
        description: "The source file header is missing.",
        action: { label: "Review file format", href: "#format" },
      },
      { title: "Review records", status: "upcoming" },
    ],
    showStatus: true,
  },
  UpcomingOnly: {
    items: [
      { title: "Design review", status: "upcoming" },
      { title: "Prototype testing", status: "upcoming" },
      { title: "Release planning", status: "upcoming" },
    ],
  },
  CurrentFirst: {
    items: [
      { title: "Collecting preferences", status: "current" },
      { title: "Generating plan", status: "upcoming" },
    ],
  },
  CurrentLast: {
    items: [{ title: "Checklist approved" }, { title: "Submitting release", status: "current" }],
  },
  Compact: {
    items: [
      { title: "Draft created", time: { label: "9:00 AM", dateTime: "2026-05-09T09:00:00Z" } },
      {
        title: "Peer review complete",
        time: { label: "11:20 AM", dateTime: "2026-05-09T11:20:00Z" },
      },
      { title: "Published", time: { label: "2:15 PM", dateTime: "2026-05-09T14:15:00Z" } },
    ],
    density: "compact",
  },
  CompactDescriptions: {
    items: [
      { title: "Record added", description: "Created a new supplier record." },
      { title: "Record updated", description: "Verified the address." },
    ],
    density: "compact",
  },
  CompactStatusVisible: {
    items: [
      { title: "Build finished", status: "completed" },
      { title: "Rolling out", status: "current" },
      { title: "Smoke tests", status: "upcoming" },
    ],
    density: "compact",
    showStatus: true,
  },
  ComfortableStatusVisible: {
    items: [{ title: "Form accepted" }, { title: "Scheduling", status: "current" }],
    showStatus: true,
    density: "comfortable",
  },
  Reversed: {
    items: [
      { title: "Draft created", time: { label: "9:00 AM", dateTime: "2026-05-09T09:00:00Z" } },
      {
        title: "Peer review complete",
        time: { label: "11:20 AM", dateTime: "2026-05-09T11:20:00Z" },
      },
      { title: "Published", time: { label: "2:15 PM", dateTime: "2026-05-09T14:15:00Z" } },
    ],
    reverse: true,
  },
  ReversedCompact: {
    items: [
      { title: "Draft created", time: { label: "9:00 AM", dateTime: "2026-05-09T09:00:00Z" } },
      {
        title: "Peer review complete",
        time: { label: "11:20 AM", dateTime: "2026-05-09T11:20:00Z" },
      },
      { title: "Published", time: { label: "2:15 PM", dateTime: "2026-05-09T14:15:00Z" } },
    ],
    reverse: true,
    density: "compact",
  },
  ReversedStatuses: {
    items: [
      { title: "Build finished", status: "completed" },
      { title: "Rolling out", status: "current" },
      { title: "Smoke tests", status: "upcoming" },
    ],
    reverse: true,
    showStatus: true,
  },
  ReversedWithLinks: {
    items: [
      { title: "Report drafted", action: { label: "Read draft", href: "#draft" } },
      { title: "Report published", action: { label: "Read report", href: "#report" } },
    ],
    reverse: true,
  },
  RepeatedTitles: {
    items: [
      { title: "Profile updated", time: { label: "May 8", dateTime: "2026-05-08" } },
      { title: "Profile updated", time: { label: "May 9", dateTime: "2026-05-09" } },
    ],
  },
  LongTitle: {
    items: [
      {
        title: "Updated the workspace permissions to allow additional people to view the documentation collection",
      },
    ],
  },
  LongDescription: {
    items: [
      {
        title: "Deployment delayed",
        status: "failed",
        description: "The secondary environment was offline during verification. The deployment will be retried automatically after the environment is restored.",
      },
    ],
  },
  JapaneseEvents: {
    label: "更新履歴",
    items: [
      { title: "作成済み", time: { label: "5月9日", dateTime: "2026-05-09" } },
      { title: "更新済み", time: { label: "5月10日", dateTime: "2026-05-10" } },
    ],
  },
  ArabicEvents: {
    label: "سجل النشاط",
    items: [{ title: "تم إنشاء الملف" }, { title: "تمت مراجعته" }],
  },
  CrossDayTimeline: {
    items: [
      {
        title: "Case opened",
        time: { label: "May 9, 11:59 PM", dateTime: "2026-05-09T23:59:00Z" },
      },
      {
        title: "Case reviewed",
        time: { label: "May 10, 12:01 AM", dateTime: "2026-05-10T00:01:00Z" },
      },
    ],
  },
  HistoricalEvents: {
    items: [
      { title: "First edition", time: { label: "1970", dateTime: "1970" } },
      { title: "Digital edition", time: { label: "2026", dateTime: "2026" } },
    ],
  },
  ActionableCurrentEvent: {
    label: "Receiving process",
    showStatus: true,
    items: [
      { title: "Order placed" },
      {
        title: "Confirm delivery address",
        status: "current",
        action: { label: "Confirm address", href: "#confirm-address" },
      },
      { title: "Dispatch package", status: "upcoming" },
    ],
  },
} satisfies Record<string, TimelineProps>;
