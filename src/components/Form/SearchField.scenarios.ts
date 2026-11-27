import type { SearchFieldProps } from './SearchField';

const examples = {
  Files: ["Search files", "Quarterly report"],
  People: ["Find teammates", "Ada Lovelace"],
  Orders: ["Search orders", "ORDER-123"],
  Knowledge: ["Search help", "Keyboard shortcuts"],
  Archive: ["Search archive", "Archived projects"],
};

function example(context: keyof typeof examples, mode: "empty" | "populated" | "hint" | "submit" | "error" | "inverted" | "disabled" | "readOnly"): SearchFieldProps {
  const [label, query] = examples[context];
  return {
    label,
    placeholder: mode === 'empty' ? 'Enter a search term' : undefined,
    defaultValue: mode === 'empty' || mode === 'hint' ? undefined : query,
    description: mode === 'hint' ? 'Use a name or part of a title.' : undefined,
    error: mode === 'error' ? 'Enter a different search term.' : undefined,
    submitLabel: mode === 'submit' ? 'Search' : undefined,
    inverted: mode === 'inverted',
    disabled: mode === 'disabled',
    readOnly: mode === 'readOnly',
  };
}

const populated = example('Files', 'populated');

export const searchCases = {
  Default: example('Files', 'empty'),
  FilesPopulated: example('Files', 'populated'),
  FilesHint: example('Files', 'hint'),
  FilesSubmit: example('Files', 'submit'),
  FilesError: example('Files', 'error'),
  FilesInverted: example('Files', 'inverted'),
  FilesDisabled: example('Files', 'disabled'),
  FilesReadOnly: example('Files', 'readOnly'),
  PeopleEmpty: example('People', 'empty'),
  PeoplePopulated: example('People', 'populated'),
  PeopleHint: example('People', 'hint'),
  PeopleSubmit: example('People', 'submit'),
  PeopleError: example('People', 'error'),
  PeopleInverted: example('People', 'inverted'),
  PeopleDisabled: example('People', 'disabled'),
  PeopleReadOnly: example('People', 'readOnly'),
  OrdersEmpty: example('Orders', 'empty'),
  OrdersPopulated: example('Orders', 'populated'),
  OrdersHint: example('Orders', 'hint'),
  OrdersSubmit: example('Orders', 'submit'),
  OrdersError: example('Orders', 'error'),
  OrdersInverted: example('Orders', 'inverted'),
  OrdersDisabled: example('Orders', 'disabled'),
  OrdersReadOnly: example('Orders', 'readOnly'),
  KnowledgeEmpty: example('Knowledge', 'empty'),
  KnowledgePopulated: example('Knowledge', 'populated'),
  KnowledgeHint: example('Knowledge', 'hint'),
  KnowledgeSubmit: example('Knowledge', 'submit'),
  KnowledgeError: example('Knowledge', 'error'),
  KnowledgeInverted: example('Knowledge', 'inverted'),
  KnowledgeDisabled: example('Knowledge', 'disabled'),
  KnowledgeReadOnly: example('Knowledge', 'readOnly'),
  ArchiveEmpty: example('Archive', 'empty'),
  ArchivePopulated: example('Archive', 'populated'),
  ArchiveHint: example('Archive', 'hint'),
  ArchiveSubmit: example('Archive', 'submit'),
  ArchiveError: example('Archive', 'error'),
  ArchiveInverted: example('Archive', 'inverted'),
  ArchiveDisabled: example('Archive', 'disabled'),
  ArchiveReadOnly: example('Archive', 'readOnly'),
  KeyboardClear: populated,
  CustomClearLabel: { ...populated, clearLabel: 'Remove query' },
  KeyboardSubmit: populated,
  ButtonSubmit: { ...populated, submitLabel: 'Find files' },
  Controlled: { ...populated, value: 'Controlled query' },
  RequiredEmpty: { label: 'Search files', required: true, submitLabel: 'Search' },
  NativeSubmit: { ...populated, name: 'query', submitLabel: 'Find' },
  NativeReset: { ...populated, name: 'query' },
  Localized: { label: 'Pesquisar ficheiros', defaultValue: 'Relatórios', clearLabel: 'Limpar pesquisa' },
  LongQuery: { label: 'Search archive', defaultValue: 'Find all previously archived documents from the engineering team' },
} satisfies Record<string, SearchFieldProps>;
