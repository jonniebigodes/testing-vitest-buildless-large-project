import type { TooltipPlacement, TooltipProps } from "./Tooltip";

export const tooltipDescriptionId = "save-status";

export type TooltipInteraction =
  | "initial" | "focus" | "hover" | "dismiss" | "controlled"
  | "disabled" | "blur" | "pointerLeave" | "controlledClosed";

export interface TooltipScenario {
  props: TooltipProps;
  triggerName: string;
  description: string;
  interaction: TooltipInteraction;
  additionalDescription?: string;
}

const examples = {
  open: ["Save draft","Save changes without publishing."],
  focus: ["Keyboard shortcuts","Show shortcuts for the current editor."],
  hover: ["Refresh data","Fetch the most recent report data."],
  dismiss: ["Archive project","Move this project to the archive."],
  controlled: ["View permissions","See who can access this document."],
} as const;

function example(
  placement: TooltipPlacement,
  tone: TooltipProps["tone"],
  mode: keyof typeof examples,
): TooltipScenario {
  const [triggerName, description] = examples[mode];
  return {
    props: {
      children: <button type="button">{triggerName}</button>,
      content: description,
      placement,
      tone,
      defaultOpen: mode === "open" || mode === "dismiss",
      open: mode === "controlled" ? true : undefined,
    },
    triggerName,
    description,
    interaction: mode === "open" ? "initial" : mode,
  };
}

const save = example("top", "dark", "open");
const refresh = example("right", "light", "hover");

export const tooltipScenarios = {
  Default: example("top", "dark", "open"),
  TopDarkFocus: example("top", "dark", "focus"),
  TopDarkHover: example("top", "dark", "hover"),
  TopDarkDismiss: example("top", "dark", "dismiss"),
  TopDarkControlled: example("top", "dark", "controlled"),
  TopLightOpen: example("top", "light", "open"),
  TopLightFocus: example("top", "light", "focus"),
  TopLightHover: example("top", "light", "hover"),
  TopLightDismiss: example("top", "light", "dismiss"),
  TopLightControlled: example("top", "light", "controlled"),
  RightDarkOpen: example("right", "dark", "open"),
  RightDarkFocus: example("right", "dark", "focus"),
  RightDarkHover: example("right", "dark", "hover"),
  RightDarkDismiss: example("right", "dark", "dismiss"),
  RightDarkControlled: example("right", "dark", "controlled"),
  RightLightOpen: example("right", "light", "open"),
  RightLightFocus: example("right", "light", "focus"),
  RightLightHover: example("right", "light", "hover"),
  RightLightDismiss: example("right", "light", "dismiss"),
  RightLightControlled: example("right", "light", "controlled"),
  BottomDarkOpen: example("bottom", "dark", "open"),
  BottomDarkFocus: example("bottom", "dark", "focus"),
  BottomDarkHover: example("bottom", "dark", "hover"),
  BottomDarkDismiss: example("bottom", "dark", "dismiss"),
  BottomDarkControlled: example("bottom", "dark", "controlled"),
  BottomLightOpen: example("bottom", "light", "open"),
  BottomLightFocus: example("bottom", "light", "focus"),
  BottomLightHover: example("bottom", "light", "hover"),
  BottomLightDismiss: example("bottom", "light", "dismiss"),
  BottomLightControlled: example("bottom", "light", "controlled"),
  LeftDarkOpen: example("left", "dark", "open"),
  LeftDarkFocus: example("left", "dark", "focus"),
  LeftDarkHover: example("left", "dark", "hover"),
  LeftDarkDismiss: example("left", "dark", "dismiss"),
  LeftDarkControlled: example("left", "dark", "controlled"),
  LeftLightOpen: example("left", "light", "open"),
  LeftLightFocus: example("left", "light", "focus"),
  LeftLightHover: example("left", "light", "hover"),
  LeftLightDismiss: example("left", "light", "dismiss"),
  LeftLightControlled: example("left", "light", "controlled"),
  IconTrigger: {
    ...save,
    props: { ...save.props, children: <button type="button" aria-label={save.triggerName}>↓</button> },
  },
  LinkTrigger: {
    ...save,
    props: { ...save.props, children: <a href="/drafts">{save.triggerName}</a> },
  },
  InlineMarkup: {
    ...save,
    description: "Use Ctrl+S to save.",
    props: { ...save.props, content: <>Use <kbd>Ctrl+S</kbd> to save.</> },
  },
  LongDescription: {
    ...save,
    description: "Draft changes stay private until you publish. You can leave and continue from another device at any time.",
    props: {
      ...save.props,
      content: "Draft changes stay private until you publish. You can leave and continue from another device at any time.",
      placement: "bottom",
    },
  },
  Disabled: {
    ...refresh,
    props: { ...refresh.props, disabled: true },
    interaction: "disabled",
  },
  DisabledOpen: {
    ...save,
    props: { ...save.props, open: true, disabled: true },
    interaction: "disabled",
  },
  ExistingDescription: {
    ...save,
    additionalDescription: "Your changes were last saved today.",
    props: { ...save.props, children: <button type="button" aria-describedby={tooltipDescriptionId}>{save.triggerName}</button> },
  },
  BlurCloses: {
    ...example("bottom", "dark", "focus"),
    interaction: "blur",
  },
  PointerLeaveCloses: { ...refresh, interaction: "pointerLeave" },
  ControlledClosed: {
    ...refresh,
    props: { ...refresh.props, open: false },
    interaction: "controlledClosed",
  },
} satisfies Record<string, TooltipScenario>;
