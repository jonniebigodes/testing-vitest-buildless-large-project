import type { GuidedTourProps } from './GuidedTour';

export interface TourCase extends GuidedTourProps {
  delayedTarget?: boolean;
}

const topics = {
  Workspace: ["Workspace shortcuts", "Saved views"],
  Billing: ["Invoices", "Billing contacts"],
  Reports: ["Report filters", "Export options"],
  Projects: ["Project settings", "Team access"],
  Editor: ["Editing tools", "Document history"],
};

function example(topic: keyof typeof topics, mode: "closed" | "open" | "top" | "left" | "right" | "centered" | "second" | "missing"): TourCase {
  const [first, second] = topics[topic];
  const targetId = mode === 'centered' ? undefined : mode === 'missing' ? 'missing-target' : 'first-target';
  return {
    triggerLabel: `Start ${topic.toLowerCase()} tour`,
    defaultOpen: mode !== 'closed',
    defaultStep: mode === 'second' ? 1 : 0,
    steps: [
      { id: 'first', title: first, description: `Use this control to find ${first.toLowerCase()}.`, targetId, placement: mode === 'top' || mode === 'left' || mode === 'right' ? mode : undefined },
      { id: 'second', title: second, description: `Open ${second.toLowerCase()} to continue.`, targetId: 'second-target' },
    ],
  };
}

const base = example('Workspace', 'closed');
const active = { ...base, defaultOpen: true };

export const tourCases = {
  Default: example('Workspace', 'closed'),
  WorkspaceOpen: example('Workspace', 'open'),
  WorkspaceTop: example('Workspace', 'top'),
  WorkspaceLeft: example('Workspace', 'left'),
  WorkspaceRight: example('Workspace', 'right'),
  WorkspaceCentered: example('Workspace', 'centered'),
  WorkspaceSecond: example('Workspace', 'second'),
  WorkspaceMissing: example('Workspace', 'missing'),
  BillingClosed: example('Billing', 'closed'),
  BillingOpen: example('Billing', 'open'),
  BillingTop: example('Billing', 'top'),
  BillingLeft: example('Billing', 'left'),
  BillingRight: example('Billing', 'right'),
  BillingCentered: example('Billing', 'centered'),
  BillingSecond: example('Billing', 'second'),
  BillingMissing: example('Billing', 'missing'),
  ReportsClosed: example('Reports', 'closed'),
  ReportsOpen: example('Reports', 'open'),
  ReportsTop: example('Reports', 'top'),
  ReportsLeft: example('Reports', 'left'),
  ReportsRight: example('Reports', 'right'),
  ReportsCentered: example('Reports', 'centered'),
  ReportsSecond: example('Reports', 'second'),
  ReportsMissing: example('Reports', 'missing'),
  ProjectsClosed: example('Projects', 'closed'),
  ProjectsOpen: example('Projects', 'open'),
  ProjectsTop: example('Projects', 'top'),
  ProjectsLeft: example('Projects', 'left'),
  ProjectsRight: example('Projects', 'right'),
  ProjectsCentered: example('Projects', 'centered'),
  ProjectsSecond: example('Projects', 'second'),
  ProjectsMissing: example('Projects', 'missing'),
  EditorClosed: example('Editor', 'closed'),
  EditorOpen: example('Editor', 'open'),
  EditorTop: example('Editor', 'top'),
  EditorLeft: example('Editor', 'left'),
  EditorRight: example('Editor', 'right'),
  EditorCentered: example('Editor', 'centered'),
  EditorSecond: example('Editor', 'second'),
  EditorMissing: example('Editor', 'missing'),
  EmptyTour: { ...base, steps: [] },
  SingleStep: { ...active, steps: [active.steps[0]] },
  ControlledOpen: { ...base, open: true },
  ControlledClosed: { ...base, open: false },
  SkipFromTrigger: base,
  EscapeFromTrigger: base,
  FinishFromTrigger: base,
  BackFromSecond: { ...active, defaultStep: 1 },
  DelayedTarget: { ...active, delayedTarget: true },
  LongDescription: {
    ...active,
    steps: [{ ...active.steps[0], description: 'This area shows your available shortcuts. Open the menu to switch views, return to the dashboard or change notification settings in your workspace.' }, active.steps[1]],
  },
} satisfies Record<string, TourCase>;
