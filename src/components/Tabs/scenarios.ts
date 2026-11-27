import type { TabItem, TabsProps } from "./Tabs";

const workspace: TabItem[] = [
  {
    id: "overview",
    label: "Overview",
    panel: "Review recent changes and pending decisions.",
  },
  {
    id: "activity",
    label: "Activity",
    panel: "Browse updates to this workspace.",
  },
  {
    id: "settings",
    label: "Settings",
    panel: "Manage visibility, alerts, and permissions.",
  },
];
const account: TabItem[] = [
  {
    id: "profile",
    label: "Profile",
    panel: "Update the details displayed on your profile.",
  },
  {
    id: "security",
    label: "Security",
    panel: "Review active sessions and authentication methods.",
  },
  {
    id: "billing",
    label: "Billing",
    panel: "Review monthly statements.",
    disabled: true,
  },
  {
    id: "preferences",
    label: "Preferences",
    panel: "Choose preferred language and time zone.",
  },
];
const manuals: TabItem[] = [
  {
    id: "install",
    label: "Install",
    panel: "Follow the installation instructions for your device.",
  },
  {
    id: "setup",
    label: "Set up",
    panel: "Choose a workspace and connect existing accounts.",
  },
  { id: "sync", label: "Sync", panel: "Synchronize settings between devices." },
  {
    id: "audit",
    label: "Audit",
    panel: "Review the recent device activity log.",
  },
  { id: "remove", label: "Remove", panel: "Disconnect unused devices." },
];
const withDisabledFirst = [
  { ...workspace[0], disabled: true },
  ...workspace.slice(1),
];
const allDisabled = workspace.map((tab) => ({ ...tab, disabled: true }));
const longText: TabItem[] = [
  {
    id: "access",
    label: "Accessibility preferences for this project",
    panel:
      "Adjust contrast, motion, keyboard navigation, and your preferred layout. These options are saved for this workspace.",
  },
  {
    id: "collaboration",
    label: "Collaboration and sharing permissions",
    panel:
      "Review who can edit this document and which linked projects inherit access.",
  },
];
const vertical = { orientation: "vertical" } as const;
const manual = { activationMode: "manual" } as const;
const pill = { variant: "pill" } as const;

export const scenarios = {
  Default: { label: "Workspace views", tabs: workspace },
  Empty: { label: "Empty workspace", tabs: [] },
  SingleTab: { label: "Workspace summary", tabs: workspace.slice(0, 1) },
  TwoTabs: { label: "Setup tabs", tabs: manuals.slice(0, 2) },
  SelectedMiddle: {
    label: "Change history",
    tabs: workspace,
    defaultValue: "activity",
  },
  SelectedLast: {
    label: "Workspace configuration",
    tabs: workspace,
    defaultValue: "settings",
  },
  ManyTabs: { label: "Device guide", tabs: manuals },
  ManyTabsMiddle: {
    label: "Device synchronization",
    tabs: manuals,
    defaultValue: "sync",
  },
  ManyTabsLast: {
    label: "Device removal",
    tabs: manuals,
    defaultValue: "remove",
  },
  UnknownDefault: {
    label: "Imported default",
    tabs: workspace,
    defaultValue: "unavailable",
  },
  WithDisabledTab: { label: "Account details", tabs: account },
  DisabledFirst: { label: "Limited workspace", tabs: withDisabledFirst },
  DisabledDefault: {
    label: "Restricted statement",
    tabs: account,
    defaultValue: "billing",
  },
  AllDisabled: { label: "Unavailable workspace views", tabs: allDisabled },
  SingleDisabled: {
    label: "Unavailable overview",
    tabs: allDisabled.slice(0, 1),
  },
  SelectedAfterDisabled: {
    label: "Account preferences",
    tabs: account,
    defaultValue: "preferences",
  },
  ControlledFirst: {
    label: "Shared overview",
    tabs: workspace,
    value: "overview",
  },
  ControlledMiddle: {
    label: "Shared activity",
    tabs: workspace,
    value: "activity",
  },
  ControlledLast: {
    label: "Shared settings",
    tabs: workspace,
    value: "settings",
  },
  ControlledOverridesDefault: {
    label: "Externally selected view",
    tabs: workspace,
    value: "activity",
    defaultValue: "settings",
  },
  UnknownControlled: {
    label: "Restored selection",
    tabs: workspace,
    value: "legacy",
  },
  DisabledControlled: {
    label: "Billing access",
    tabs: account,
    value: "billing",
  },
  Vertical: { label: "Vertical workspace tabs", tabs: workspace, ...vertical },
  VerticalSelected: {
    label: "Vertical workspace activity",
    tabs: workspace,
    ...vertical,
    defaultValue: "activity",
  },
  VerticalWithDisabled: {
    label: "Vertical account tabs",
    tabs: account,
    ...vertical,
  },
  VerticalMany: {
    label: "Vertical setup guide",
    tabs: manuals,
    ...vertical,
    defaultValue: "audit",
  },
  VerticalControlled: {
    label: "Shared vertical settings",
    tabs: workspace,
    ...vertical,
    value: "settings",
  },
  VerticalSingle: {
    label: "One device tab",
    tabs: manuals.slice(0, 1),
    ...vertical,
  },
  Pill: { label: "Workspace quick views", tabs: workspace, ...pill },
  PillMiddle: {
    label: "Quick activity",
    tabs: workspace,
    ...pill,
    defaultValue: "activity",
  },
  PillLast: {
    label: "Quick settings",
    tabs: workspace,
    ...pill,
    defaultValue: "settings",
  },
  PillVertical: {
    label: "Selectable device steps",
    tabs: manuals,
    ...pill,
    ...vertical,
    defaultValue: "setup",
  },
  PillDisabledTab: { label: "Quick account options", tabs: account, ...pill },
  Manual: { label: "Preview workspace options", tabs: workspace, ...manual },
  ManualSelected: {
    label: "Preview workspace activity",
    tabs: workspace,
    ...manual,
    defaultValue: "activity",
  },
  ManualVertical: {
    label: "Preview account options",
    tabs: account,
    ...manual,
    ...vertical,
  },
  ManualWithDisabled: {
    label: "Preview available options",
    tabs: account,
    ...manual,
    defaultValue: "security",
  },
  ManualControlled: {
    label: "Externally saved view",
    tabs: workspace,
    ...manual,
    value: "settings",
    ...pill,
  },
  KeyboardNext: { label: "Next workspace tab", tabs: workspace },
  KeyboardPrevious: {
    label: "Previous setup step",
    tabs: manuals,
    defaultValue: "setup",
  },
  KeyboardHome: {
    label: "First setup step",
    tabs: manuals,
    defaultValue: "audit",
  },
  KeyboardEnd: {
    label: "Last setup step",
    tabs: manuals,
    defaultValue: "setup",
  },
  KeyboardWrap: {
    label: "Wrap to first workspace tab",
    tabs: workspace,
    defaultValue: "settings",
  },
  KeyboardSkipDisabled: {
    label: "Skip restricted billing",
    tabs: account,
    defaultValue: "security",
  },
  KeyboardVertical: {
    label: "Navigate down through tabs",
    tabs: workspace,
    ...vertical,
  },
  ManualSpace: { label: "Activate tab with Space", tabs: workspace, ...manual },
  CurrentNoChange: {
    label: "Keep active settings tab",
    tabs: workspace,
    defaultValue: "settings",
  },
  LongLabels: { label: "Project preferences", tabs: longText, ...pill },
  LongVerticalLabels: {
    label: "Project permissions",
    tabs: longText,
    ...vertical,
    defaultValue: "collaboration",
  },
  Localized: {
    label: "Compte",
    tabs: [
      {
        id: "profile",
        label: "Profil",
        panel: "Gérer les informations du compte.",
      },
      {
        id: "security",
        label: "Sécurité",
        panel: "Vérifier les options de sécurité.",
      },
    ],
    ...pill,
  },
} satisfies Record<string, TabsProps>;
