import type { TreeNode, TreeViewProps } from "./TreeView";

const project: TreeNode[] = [
  {
    id: "src",
    label: "Source",
    children: [
      { id: "app", label: "App.tsx" },
      {
        id: "components",
        label: "Components",
        children: [
          { id: "button", label: "Button.tsx" },
          { id: "tabs", label: "Tabs.tsx" },
        ],
      },
    ],
  },
  {
    id: "docs",
    label: "Documentation",
    children: [
      { id: "readme", label: "README.md" },
      { id: "contributing", label: "CONTRIBUTING.md" },
    ],
  },
  { id: "package", label: "package.json" },
];
const places: TreeNode[] = [
  {
    id: "europe",
    label: "Europe",
    children: [
      {
        id: "portugal",
        label: "Portugal",
        children: [
          { id: "porto", label: "Porto" },
          { id: "lisbon", label: "Lisbon" },
        ],
      },
      {
        id: "spain",
        label: "Spain",
        children: [{ id: "seville", label: "Seville" }],
      },
    ],
  },
  {
    id: "asia",
    label: "Asia",
    children: [
      { id: "japan", label: "Japan" },
      { id: "thailand", label: "Thailand" },
    ],
  },
  {
    id: "africa",
    label: "Africa",
    children: [{ id: "senegal", label: "Senegal" }],
  },
];
const files: TreeNode[] = [
  { id: "plan", label: "Project plan" },
  { id: "record", label: "Meeting notes" },
  { id: "scope", label: "Project scope" },
  { id: "review", label: "Review summary" },
];
const limited: TreeNode[] = [
  { ...project[0], disabled: true },
  {
    ...project[1],
    children: [
      { id: "draft", label: "Draft guide", disabled: true },
      { id: "manual", label: "User guide" },
    ],
  },
  project[2],
];
const compact = { density: "compact" } as const;
const withoutIcons = { showIcons: false } as const;

export const scenarios = {
  Default: { label: "Workspace files", nodes: project },
  Empty: { label: "Empty folder", nodes: [] },
  SingleLeaf: { label: "Project attachment", nodes: [files[0]] },
  SingleBranch: { label: "Source files", nodes: project.slice(0, 1) },
  SingleBranchOpen: {
    label: "Open source folder",
    nodes: project.slice(0, 1),
    defaultExpandedIds: ["src"],
  },
  FlatList: { label: "Project documents", nodes: files },
  FlatSelectedFirst: {
    label: "Selected project plan",
    nodes: files,
    defaultSelectedId: "plan",
  },
  FlatSelectedLast: {
    label: "Selected review summary",
    nodes: files,
    defaultSelectedId: "review",
  },
  OpenSource: {
    label: "Project source tree",
    nodes: project,
    defaultExpandedIds: ["src"],
  },
  OpenDocumentation: {
    label: "Project documentation",
    nodes: project,
    defaultExpandedIds: ["docs"],
  },
  OpenBothFolders: {
    label: "Project roots",
    nodes: project,
    defaultExpandedIds: ["src", "docs"],
  },
  DeepExpansion: {
    label: "Inspect component source",
    nodes: project,
    defaultExpandedIds: ["src", "components"],
  },
  AllExpanded: {
    label: "Full project tree",
    nodes: project,
    defaultExpandedIds: ["src", "components", "docs"],
  },
  SelectedBranch: {
    label: "Active source folder",
    nodes: project,
    defaultSelectedId: "src",
  },
  SelectedOpenBranch: {
    label: "Active component folder",
    nodes: project,
    defaultSelectedId: "components",
    defaultExpandedIds: ["src", "components"],
  },
  SelectedNestedLeaf: {
    label: "Selected implementation",
    nodes: project,
    defaultSelectedId: "button",
    defaultExpandedIds: ["src", "components"],
  },
  SelectedHiddenLeaf: {
    label: "Previously selected file",
    nodes: project,
    defaultSelectedId: "button",
  },
  UnknownSelection: {
    label: "Imported file selection",
    nodes: project,
    defaultSelectedId: "archived",
  },
  UnknownExpansion: {
    label: "Restored source folders",
    nodes: project,
    defaultExpandedIds: ["unknown", "src"],
  },
  DuplicateExpansionIds: {
    label: "Imported folder state",
    nodes: project,
    defaultExpandedIds: ["src", "src"],
  },
  ControlledSelection: {
    label: "Shared file selection",
    nodes: project,
    selectedId: "package",
  },
  ControlledNoSelection: {
    label: "Reset shared file tree",
    nodes: project,
    selectedId: null,
  },
  ControlledOverridesSelection: {
    label: "Externally selected folder",
    nodes: project,
    defaultSelectedId: "src",
    selectedId: "docs",
  },
  ControlledExpansion: {
    label: "Shared documentation tree",
    nodes: project,
    expandedIds: ["docs"],
  },
  ControlledCollapsed: {
    label: "Shared collapsed workspace",
    nodes: project,
    expandedIds: [],
  },
  ControlledOverridesExpansion: {
    label: "Externally opened folders",
    nodes: project,
    defaultExpandedIds: ["src"],
    expandedIds: ["docs"],
  },
  FullyControlled: {
    label: "Read-only workspace state",
    nodes: project,
    expandedIds: ["docs"],
    selectedId: "readme",
  },
  DisabledBranch: { label: "Restricted source access", nodes: limited },
  DisabledChild: {
    label: "Restricted documentation",
    nodes: limited,
    defaultExpandedIds: ["docs"],
  },
  AllDisabled: {
    label: "Unavailable project documents",
    nodes: files.map((node) => ({ ...node, disabled: true })),
  },
  DisabledSelected: {
    label: "Archived folder selection",
    nodes: limited,
    defaultSelectedId: "src",
  },
  EmptyBranch: {
    label: "Folder without contents",
    nodes: [{ id: "empty", label: "Empty folder", children: [] }],
  },
  Compact: { label: "Compact project files", nodes: project, ...compact },
  CompactExpanded: {
    label: "Compact source browser",
    nodes: project,
    defaultExpandedIds: ["src", "components"],
    ...compact,
  },
  CompactFlat: { label: "Compact document list", nodes: files, ...compact },
  NoIcons: {
    label: "Text-only project files",
    nodes: project,
    ...withoutIcons,
  },
  NoIconsExpanded: {
    label: "Text-only component tree",
    nodes: project,
    defaultExpandedIds: ["src", "components"],
    ...withoutIcons,
  },
  CompactNoIcons: {
    label: "Compact project documents",
    nodes: files,
    ...compact,
    ...withoutIcons,
  },
  GeographicTree: { label: "Travel destinations", nodes: places },
  GeographicTreeExpanded: {
    label: "Destinations in Portugal",
    nodes: places,
    defaultExpandedIds: ["europe", "portugal"],
    defaultSelectedId: "porto",
  },
  FullGeographicTree: {
    label: "All destinations",
    nodes: places,
    ...compact,
    defaultExpandedIds: ["europe", "portugal", "spain", "asia", "africa"],
  },
  LongLabels: {
    label: "Sharing documentation and configuration files",
    nodes: [
      {
        id: "policy",
        label:
          "Visibility and sharing rules for projects with publicly accessible links",
      },
      ...files,
    ],
    ...compact,
  },
  KeyboardDown: { label: "Next document by key", nodes: files },
  KeyboardUp: {
    label: "Previous document by key",
    nodes: files,
    defaultSelectedId: "scope",
  },
  KeyboardHome: {
    label: "First document by key",
    nodes: files,
    defaultSelectedId: "review",
  },
  KeyboardEnd: { label: "Last document by key", nodes: files },
  KeyboardExpand: { label: "Expand a folder by key", nodes: project },
  KeyboardCollapse: {
    label: "Collapse a folder by key",
    nodes: project,
    defaultExpandedIds: ["src"],
  },
  KeyboardEnterChild: {
    label: "Focus the first file",
    nodes: project,
    defaultExpandedIds: ["src"],
  },
  KeyboardReturnToParent: {
    label: "Return focus to a folder",
    nodes: project,
    defaultExpandedIds: ["src"],
    defaultSelectedId: "app",
  },
} satisfies Record<string, TreeViewProps>;
