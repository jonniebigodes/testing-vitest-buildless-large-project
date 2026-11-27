import type { MenuItem, MenuProps } from "./Menu";

const actions: MenuItem[] = [
  { id: "rename", label: "Rename" },
  { id: "duplicate", label: "Duplicate" },
  { id: "archive", label: "Archive", danger: true, separatorBefore: true },
];
const sorting: MenuItem[] = [
  { id: "title", label: "Title", description: "Sort alphabetically" },
  { id: "modified", label: "Last modified", description: "Most recent first" },
  { id: "size", label: "Size", description: "Smallest first" },
];
const sharing: MenuItem[] = [
  { id: "copy", label: "Copy link" },
  { id: "invite", label: "Invite people", disabled: true },
  { id: "access", label: "Manage access" },
];
const exports: MenuItem[] = [
  { id: "pdf", label: "PDF document" },
  { id: "csv", label: "CSV table" },
  { id: "txt", label: "Plain text" },
  { id: "markdown", label: "Markdown source" },
  { id: "json", label: "JSON data" },
  { id: "png", label: "PNG image" },
  { id: "svg", label: "SVG illustration" },
  { id: "zip", label: "ZIP archive", separatorBefore: true },
];
const longItems: MenuItem[] = [
  {
    id: "workspace",
    label: "Copy a link for everyone who has access to this workspace",
    description: "Existing access permissions remain in effect.",
  },
  { id: "external", label: "Generate a shareable external link" },
];
const opened = { defaultOpen: true } as const;
const end = { align: "end" } as const;
const compact = { density: "compact" } as const;
const allDisabled = sharing.map((item) => ({ ...item, disabled: true }));

export const scenarios = {
  Default: { label: "Actions", items: actions },
  Open: { label: "Actions", items: actions, ...opened },
  SingleItem: {
    label: "New",
    items: [{ id: "document", label: "New document" }],
    ...opened,
  },
  SingleDisabled: {
    label: "Publish",
    items: [{ id: "publish", label: "Publish now", disabled: true }],
    ...opened,
  },
  Empty: { label: "No recent actions", items: [], ...opened },
  EmptyClosed: { label: "Recent actions", items: [] },
  TwoItems: { label: "Folder actions", items: actions.slice(0, 2), ...opened },
  DescribedItems: { label: "Sort by", items: sorting, ...opened },
  MixedDescriptions: {
    label: "Export options",
    items: [exports[0], sorting[1], exports[3]],
    ...opened,
  },
  DisabledItem: { label: "Share", items: sharing, ...opened },
  DisabledFirstItem: {
    label: "Share options",
    items: [sharing[1], sharing[0], sharing[2]],
    ...opened,
  },
  DisabledLastItem: {
    label: "Sharing permissions",
    items: [sharing[0], sharing[2], sharing[1]],
    ...opened,
  },
  AllItemsDisabled: {
    label: "Restricted actions",
    items: allDisabled,
    ...opened,
  },
  DisabledTrigger: {
    label: "Sharing unavailable",
    items: sharing,
    disabled: true,
  },
  DisabledEmptyTrigger: {
    label: "Export unavailable",
    items: [],
    disabled: true,
  },
  DangerItem: {
    label: "Manage document",
    items: [
      actions[0],
      { id: "delete", label: "Delete permanently", danger: true },
    ],
    ...opened,
  },
  GroupedItems: {
    label: "Organization actions",
    items: [actions[0], { ...actions[1], separatorBefore: true }, actions[2]],
    ...opened,
  },
  LeadingSeparatorIgnored: {
    label: "Available actions",
    items: [actions[2], actions[0]],
    ...opened,
  },
  LongList: { label: "Export as", items: exports, ...opened },
  LongItemText: { label: "Share links", items: longItems, ...opened },
  LongTriggerText: {
    label: "Workspace visibility and sharing actions",
    items: sharing,
    ...opened,
  },
  LocalizedLabels: {
    label: "Options du fichier",
    items: [
      { id: "copy", label: "Copier" },
      { id: "delete", label: "Supprimer", danger: true },
    ],
    ...opened,
  },
  EndAligned: { label: "More actions", items: actions, ...end, ...opened },
  EndAlignedClosed: { label: "Options", items: actions, ...end },
  EndAlignedLongList: {
    label: "Choose file type",
    items: exports,
    ...end,
    ...opened,
  },
  EndAlignedDescriptions: {
    label: "Order by",
    items: sorting,
    ...end,
    ...opened,
  },
  EndAlignedDisabledItem: {
    label: "Collaborate",
    items: sharing,
    ...end,
    ...opened,
  },
  Compact: { label: "Quick actions", items: actions, ...compact, ...opened },
  CompactEnd: { label: "More", items: actions, ...compact, ...end, ...opened },
  CompactLongList: {
    label: "Available file types",
    items: exports,
    ...compact,
    ...opened,
  },
  CompactDescription: {
    label: "Arrange by",
    items: sorting,
    ...compact,
    ...opened,
  },
  CompactSharing: {
    label: "Quick sharing",
    items: sharing,
    ...compact,
    ...opened,
  },
  ControlledClosed: { label: "Shared options", items: actions, open: false },
  ControlledOpen: { label: "Shared actions", items: actions, open: true },
  ControlledOverridesDefault: {
    label: "Synced sharing",
    items: sharing,
    ...opened,
    open: false,
  },
  ControlledOpenEnd: {
    label: "Synced export",
    items: exports,
    ...end,
    open: true,
  },
  KeyboardOpenDown: { label: "Open first action", items: actions },
  KeyboardOpenUp: { label: "Open last action", items: actions },
  KeyboardNext: { label: "Browse next action", items: sharing, ...opened },
  KeyboardPrevious: {
    label: "Browse previous action",
    items: actions,
    ...opened,
  },
  KeyboardHome: { label: "Focus first file type", items: exports, ...opened },
  KeyboardEnd: { label: "Focus last file type", items: exports, ...opened },
  Typeahead: { label: "Find an action", items: actions, ...opened },
  TypeaheadRepeatingPrefix: {
    label: "Find a file type",
    items: [exports[0], exports[2], exports[5]],
    ...opened,
  },
  EscapeDismiss: { label: "Dismiss actions", items: actions, ...opened },
  EscapeFromTrigger: {
    label: "Dismiss from button",
    items: actions,
    ...opened,
  },
  DisabledSelection: {
    label: "Permission-limited actions",
    items: sharing,
    ...opened,
  },
  KeyboardSelection: {
    label: "Choose an action by key",
    items: actions,
    ...opened,
  },
  OutsideDismiss: { label: "Temporary action menu", items: sorting, ...opened },
  ReorderedActions: {
    label: "Destructive action first",
    items: [actions[2], actions[1], actions[0]],
    ...opened,
    ...compact,
    ...end,
  },
} satisfies Record<string, MenuProps>;
