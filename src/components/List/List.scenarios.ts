import type { ListProps } from "./List";

export const scenarios = {
  Default: { items: [{ label: "Apples" }, { label: "Pears" }, { label: "Plums" }] },
  SingleItem: { items: [{ label: "Workshop handout" }] },
  TwoItems: { items: [{ label: "Create account" }, { label: "Confirm email" }] },
  LongList: {
    items: [
      { label: "Barcelona" },
      { label: "Berlin" },
      { label: "Brussels" },
      { label: "Copenhagen" },
      { label: "Lisbon" },
      { label: "Madrid" },
      { label: "Oslo" },
      { label: "Paris" },
      { label: "Rome" },
      { label: "Vienna" },
    ],
  },
  NamedList: {
    label: "Packing list",
    items: [{ label: "Passport" }, { label: "Travel adapter" }, { label: "Notebook" }],
  },
  Plain: {
    type: "plain",
    items: [{ label: "Design" }, { label: "Product" }, { label: "Engineering" }],
  },
  PlainSingle: { type: "plain", items: [{ label: "No pending requests" }] },
  PlainWithDividers: {
    type: "plain",
    dividers: true,
    items: [
      { label: "Personal settings" },
      { label: "Account security" },
      { label: "Notification preferences" },
    ],
  },
  PlainCompact: {
    type: "plain",
    density: "compact",
    items: [{ label: "Paste" }, { label: "Copy" }, { label: "Select all" }],
  },
  PlainRelaxed: {
    type: "plain",
    density: "relaxed",
    items: [{ label: "Task details" }, { label: "Activity" }, { label: "Related issues" }],
  },
  DiscMarkers: {
    marker: "disc",
    items: [{ label: "Workspace" }, { label: "Projects" }, { label: "Teams" }],
  },
  CircleMarkers: {
    marker: "circle",
    items: [{ label: "Pencils" }, { label: "Erasers" }, { label: "Rulers" }],
  },
  SquareMarkers: {
    marker: "square",
    items: [{ label: "Scope" }, { label: "Schedule" }, { label: "Budget" }],
  },
  SquareDivider: {
    marker: "square",
    dividers: true,
    items: [
      { label: "Quarterly plan" },
      { label: "Implementation notes" },
      { label: "Results" },
    ],
  },
  CircleCompact: {
    marker: "circle",
    density: "compact",
    items: [{ label: "Sunrise" }, { label: "Noon" }, { label: "Sunset" }],
  },
  Ordered: {
    type: "ordered",
    items: [
      { label: "Create your profile" },
      { label: "Connect your account" },
      { label: "Invite teammates" },
    ],
  },
  OrderedSingle: { type: "ordered", items: [{ label: "Finish verification" }] },
  OrderedCustomStart: {
    type: "ordered",
    start: 4,
    items: [
      { label: "Create your profile" },
      { label: "Connect your account" },
      { label: "Invite teammates" },
    ],
  },
  OrderedZeroStart: {
    type: "ordered",
    start: 0,
    items: [{ label: "Initialize" }, { label: "Check inputs" }, { label: "Begin run" }],
  },
  OrderedNegativeStart: {
    type: "ordered",
    start: -2,
    items: [
      { label: "Before freeze" },
      { label: "Freeze incoming" },
      { label: "Release window" },
    ],
  },
  OrderedReverse: {
    type: "ordered",
    reversed: true,
    items: [{ label: "Mercury" }, { label: "Venus" }, { label: "Earth" }, { label: "Mars" }],
  },
  OrderedReverseWithStart: {
    type: "ordered",
    reversed: true,
    start: 10,
    items: [
      { label: "Latest release" },
      { label: "Previous release" },
      { label: "Initial release" },
    ],
  },
  OrderedLeadingZero: {
    type: "ordered",
    marker: "decimal-leading-zero",
    items: [
      { label: "Create your profile" },
      { label: "Connect your account" },
      { label: "Invite teammates" },
    ],
  },
  OrderedLetters: {
    type: "ordered",
    marker: "lower-alpha",
    items: [
      { label: "Read the brief" },
      { label: "Draft the plan" },
      { label: "Share the proposal" },
    ],
  },
  OrderedLettersStart: {
    type: "ordered",
    marker: "lower-alpha",
    start: 3,
    items: [
      { label: "Quality assurance" },
      { label: "Performance review" },
      { label: "Accessibility audit" },
    ],
  },
  OrderedRoman: {
    type: "ordered",
    marker: "upper-roman",
    items: [
      { label: "Introduction" },
      { label: "Methods" },
      { label: "Results" },
      { label: "Conclusion" },
    ],
  },
  OrderedRomanReverse: {
    type: "ordered",
    marker: "upper-roman",
    reversed: true,
    items: [{ label: "Production" }, { label: "Staging" }, { label: "Development" }],
  },
  OrderedDividers: {
    type: "ordered",
    dividers: true,
    items: [
      { label: "Create your profile" },
      { label: "Connect your account" },
      { label: "Invite teammates" },
    ],
  },
  OrderedCompact: {
    type: "ordered",
    density: "compact",
    items: [
      { label: "Create your profile" },
      { label: "Connect your account" },
      { label: "Invite teammates" },
    ],
  },
  OrderedRelaxed: {
    type: "ordered",
    density: "relaxed",
    items: [
      { label: "Create your profile" },
      { label: "Connect your account" },
      { label: "Invite teammates" },
    ],
  },
  Compact: {
    density: "compact",
    items: [{ label: "Apples" }, { label: "Pears" }, { label: "Plums" }],
  },
  Relaxed: {
    density: "relaxed",
    items: [{ label: "Apples" }, { label: "Pears" }, { label: "Plums" }],
  },
  WithDividers: {
    dividers: true,
    items: [{ label: "Apples" }, { label: "Pears" }, { label: "Plums" }],
  },
  CompactDividers: {
    density: "compact",
    dividers: true,
    items: [{ label: "Apples" }, { label: "Pears" }, { label: "Plums" }],
  },
  RelaxedDividers: {
    density: "relaxed",
    dividers: true,
    items: [{ label: "Apples" }, { label: "Pears" }, { label: "Plums" }],
  },
  SingleWithDivider: { dividers: true, items: [{ label: "Only result" }] },
  WithDescriptions: {
    items: [
      { label: "Accessible", description: "Usable by keyboard and assistive technology." },
      { label: "Responsive", description: "Adapts to available space." },
      { label: "Theme aware", description: "Uses the workspace design tokens." },
    ],
  },
  MixedDescriptions: {
    items: [
      { label: "Introduction" },
      { label: "Quickstart", description: "Install the package and create your first project." },
      { label: "Appendix" },
    ],
  },
  DescriptionDividers: {
    type: "plain",
    dividers: true,
    items: [
      { label: "Available", description: "Active in your workspace." },
      { label: "Pending", description: "Waiting for an administrator to confirm." },
    ],
  },
  WithLinks: {
    items: [
      { label: "Release notes", href: "#release" },
      { label: "Roadmap", href: "#roadmap" },
      { label: "Reference", href: "/docs/reference" },
    ],
  },
  MixedLinks: {
    items: [
      { label: "Intro" },
      { label: "API reference", href: "/docs/api" },
      { label: "Further reading" },
    ],
  },
  OrderedLinks: {
    type: "ordered",
    items: [
      { label: "Install", href: "#install" },
      { label: "Configure", href: "#configure" },
      { label: "Verify", href: "#verify" },
    ],
  },
  PlainLinks: {
    type: "plain",
    items: [
      { label: "Downloads", href: "/downloads" },
      { label: "Status page", href: "/status" },
    ],
  },
  DescribedLinks: {
    items: [
      {
        label: "Prepare your release",
        description: "Use the release checklist.",
        href: "#prep",
      },
      {
        label: "Publish artifacts",
        description: "Keep build outputs in the registry.",
        href: "#publish",
      },
      {
        label: "Announce the change",
        description: "Notify the release channel.",
        href: "#announce",
      },
    ],
  },
  DescribedLinksWithDividers: {
    items: [
      {
        label: "Prepare your release",
        description: "Use the release checklist.",
        href: "#prep",
      },
      {
        label: "Publish artifacts",
        description: "Keep build outputs in the registry.",
        href: "#publish",
      },
      {
        label: "Announce the change",
        description: "Notify the release channel.",
        href: "#announce",
      },
    ],
    type: "plain",
    dividers: true,
    density: "relaxed",
  },
  LongLabel: {
    items: [
      {
        label: "Confirm workspace access permissions with the engineering and operations teams before enabling automated deployment",
      },
      { label: "Request confirmation" },
    ],
  },
  LongDescription: {
    items: [
      {
        label: "Team sharing",
        description: "You can invite external collaborators after the organization administrator approves the requested sharing settings.",
      },
      { label: "Pending access" },
    ],
  },
  RepeatedLabels: {
    items: [
      { label: "Read more", description: "Using hooks.", href: "#hooks" },
      { label: "Read more", description: "Using context.", href: "#context" },
    ],
  },
  Localized: { items: [{ label: "管理者" }, { label: "担当者" }, { label: "共同編集者" }], label: "役割" },
  RightToLeftContent: {
    items: [{ label: "الحساب" }, { label: "الإشعارات" }, { label: "الخصوصية" }],
    type: "ordered",
    label: "الإعدادات",
  },
} satisfies Record<string, ListProps>;
