import type { ToolbarItem, ToolbarProps } from "./Toolbar";

function commands(prefix: string, labels: readonly string[]) {
  return labels.map((label, index) => ({ id: `${prefix}-${index}`, label }));
}

function variants(label: string, labels: readonly string[]) {
  const [first, middle, last] = commands(label.toLowerCase(), labels);
  const base = { label, items: [first, middle, last] };
  return {
    regular: base,
    compact: { ...base, size: "compact" },
    inverted: { ...base, inverted: true },
    vertical: { ...base, orientation: "vertical" },
    verticalCompact: { ...base, orientation: "vertical", size: "compact" },
    verticalInverted: { ...base, orientation: "vertical", inverted: true },
    grouped: { ...base, items: [first, { id: "group-divider", kind: "separator" }, middle, last] },
    unavailableAction: { ...base, items: [first, { ...middle, disabled: true }, last] },
  } satisfies Record<string, ToolbarProps>;
}

const edit = variants("Edit", ["Cut","Copy","Paste"]);
const media = variants("Media", ["Previous","Play","Next"]);
const view = variants("View", ["Zoom out","Fit to screen","Zoom in"]);
const history = variants("History", ["Undo","Redo","Reset"]);
const exporting = variants("Export", ["Download", "Share", "Print"]);

const formatting: ToolbarItem[] = [
  { kind: "toggle", id: "bold", label: "Bold", icon: "B", iconOnly: true, defaultPressed: true },
  { kind: "toggle", id: "italic", label: "Italic", icon: "𝘐", iconOnly: true },
  { kind: "toggle", id: "underline", label: "Underline", icon: "U", iconOnly: true },
];

export const toolbarScenarios = {
  Default: edit.regular,
  EditCompact: edit.compact,
  EditInverted: edit.inverted,
  EditVertical: edit.vertical,
  EditVerticalCompact: edit.verticalCompact,
  EditVerticalInverted: edit.verticalInverted,
  EditGrouped: edit.grouped,
  EditUnavailableAction: edit.unavailableAction,
  Media: media.regular,
  MediaCompact: media.compact,
  MediaInverted: media.inverted,
  MediaVertical: media.vertical,
  MediaVerticalCompact: media.verticalCompact,
  MediaVerticalInverted: media.verticalInverted,
  MediaGrouped: media.grouped,
  MediaUnavailableAction: media.unavailableAction,
  View: view.regular,
  ViewCompact: view.compact,
  ViewInverted: view.inverted,
  ViewVertical: view.vertical,
  ViewVerticalCompact: view.verticalCompact,
  ViewVerticalInverted: view.verticalInverted,
  ViewGrouped: view.grouped,
  ViewUnavailableAction: view.unavailableAction,
  History: history.regular,
  HistoryCompact: history.compact,
  HistoryInverted: history.inverted,
  HistoryVertical: history.vertical,
  HistoryVerticalCompact: history.verticalCompact,
  HistoryVerticalInverted: history.verticalInverted,
  HistoryGrouped: history.grouped,
  HistoryUnavailableAction: history.unavailableAction,
  Export: exporting.regular,
  ExportCompact: exporting.compact,
  ExportInverted: exporting.inverted,
  ExportVertical: exporting.vertical,
  ExportVerticalCompact: exporting.verticalCompact,
  ExportVerticalInverted: exporting.verticalInverted,
  ExportGrouped: exporting.grouped,
  ExportUnavailableAction: exporting.unavailableAction,
  Formatting: { label: "Text formatting", items: formatting },
  FormattingVertical: { label: "Text formatting", items: formatting, orientation: "vertical" },
  FormattingInverted: { label: "Text formatting", items: formatting, inverted: true },
  FormattingWithSeparator: {
    label: "Text formatting",
    items: [...formatting, { id: "divider", kind: "separator" }, { id: "clear", label: "Clear formatting" }],
  },
  ControlledToggle: {
    label: "Document view",
    items: [{ kind: "toggle", id: "grid", label: "Show grid", pressed: true }, { id: "reset", label: "Reset view" }],
  },
  DisabledToggle: {
    label: "Playback modes",
    items: [{ kind: "toggle", id: "repeat", label: "Repeat", disabled: true }, { id: "play", label: "Play" }],
  },
  IconOnly: {
    label: "Page controls",
    items: [
      { id: "back", label: "Previous page", icon: "←", iconOnly: true },
      { id: "next", label: "Next page", icon: "→", iconOnly: true },
    ],
  },
  RightToLeft: { ...edit.regular, dir: "rtl" },
  AllDisabled: { label: "Read-only selection", items: [{ id: "delete", label: "Delete", disabled: true }] },
  SingleAction: { label: "Search", size: "compact", items: [{ id: "search", label: "Search" }] },
} satisfies Record<string, ToolbarProps>;
