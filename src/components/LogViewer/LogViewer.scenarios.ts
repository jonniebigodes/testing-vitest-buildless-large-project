import type { LogEntry, LogViewerProps } from './LogViewer';

const contexts = {
  Build: "Build",
  Access: "Access",
  Deploy: "Deployment",
  Audit: "Audit",
  Tasks: "Task",
};

function lines(label: string): LogEntry[] {
  return Array.from({ length: 26 }, (_, index) => ({
    id: String(index + 1),
    timestamp: `09:${String(index).padStart(2, '0')}:00`,
    level: index % 7 === 0 ? 'warning' : 'info',
    message: index % 7 === 0
      ? `${label} warning [retry] for task ${index + 1}`
      : `${label} task ${index + 1} completed for workspace /engineering/releases/verified-artifacts/2026-11`,
  }));
}

function example(context: keyof typeof contexts, mode: "plain" | "paused" | "wrapped" | "numbered" | "inverted" | "matched" | "unmatched" | "compact"): LogViewerProps {
  const label = contexts[context] + ' logs';
  return {
    label,
    entries: lines(contexts[context]),
    height: mode === 'compact' ? 104 : 216,
    defaultPaused: mode === 'paused',
    wrap: mode === 'wrapped',
    inverted: mode === 'inverted',
    showLineNumbers: mode === 'numbered',
    defaultQuery: mode === 'matched' ? 'warning' : mode === 'unmatched' ? 'absent value' : undefined,
  };
}
const base = example('Build', 'plain');
export const logCases = {
  Default: example('Build', 'plain'),
  BuildPaused: example('Build', 'paused'),
  BuildWrapped: example('Build', 'wrapped'),
  BuildNumbered: example('Build', 'numbered'),
  BuildInverted: example('Build', 'inverted'),
  BuildMatched: example('Build', 'matched'),
  BuildUnmatched: example('Build', 'unmatched'),
  BuildCompact: example('Build', 'compact'),
  AccessPlain: example('Access', 'plain'),
  AccessPaused: example('Access', 'paused'),
  AccessWrapped: example('Access', 'wrapped'),
  AccessNumbered: example('Access', 'numbered'),
  AccessInverted: example('Access', 'inverted'),
  AccessMatched: example('Access', 'matched'),
  AccessUnmatched: example('Access', 'unmatched'),
  AccessCompact: example('Access', 'compact'),
  DeployPlain: example('Deploy', 'plain'),
  DeployPaused: example('Deploy', 'paused'),
  DeployWrapped: example('Deploy', 'wrapped'),
  DeployNumbered: example('Deploy', 'numbered'),
  DeployInverted: example('Deploy', 'inverted'),
  DeployMatched: example('Deploy', 'matched'),
  DeployUnmatched: example('Deploy', 'unmatched'),
  DeployCompact: example('Deploy', 'compact'),
  AuditPlain: example('Audit', 'plain'),
  AuditPaused: example('Audit', 'paused'),
  AuditWrapped: example('Audit', 'wrapped'),
  AuditNumbered: example('Audit', 'numbered'),
  AuditInverted: example('Audit', 'inverted'),
  AuditMatched: example('Audit', 'matched'),
  AuditUnmatched: example('Audit', 'unmatched'),
  AuditCompact: example('Audit', 'compact'),
  TasksPlain: example('Tasks', 'plain'),
  TasksPaused: example('Tasks', 'paused'),
  TasksWrapped: example('Tasks', 'wrapped'),
  TasksNumbered: example('Tasks', 'numbered'),
  TasksInverted: example('Tasks', 'inverted'),
  TasksMatched: example('Tasks', 'matched'),
  TasksUnmatched: example('Tasks', 'unmatched'),
  TasksCompact: example('Tasks', 'compact'),
  EmptyLog: { ...base, entries: [] },
  EmptySearch: { ...base, entries: [], defaultQuery: 'warning' },
  SearchHidden: { ...base, searchable: false, defaultQuery: 'warning' },
  LiteralSearch: { ...base, defaultQuery: '[retry]' },
  ControlledPaused: { ...base, paused: true },
  ControlledFollowing: { ...base, paused: false },
  FollowAppend: { ...base, height: 100 },
  PauseAppend: { ...base, height: 100, defaultPaused: true },
  ResumeAppend: { ...base, height: 100, defaultPaused: true },
  MatchNavigation: { ...base, height: 100, defaultQuery: 'warning', showLineNumbers: true },
} satisfies Record<string, LogViewerProps>;
