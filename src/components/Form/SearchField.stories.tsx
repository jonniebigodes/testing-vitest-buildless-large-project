import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import SearchField, { type SearchFieldProps } from './SearchField';
import { searchCases } from './SearchField.scenarios';

const meta = {
  title: 'Components/Form/SearchField',
  component: SearchField,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
  args: { onSearch: fn(), onClear: fn() },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <SearchField {...args} />
    </div>
  ),
} satisfies Meta<typeof SearchField>;

export default meta;
type Story = StoryObj<SearchFieldProps>;

const renderForm: Story['render'] = args => (
  <form onSubmit={event => event.preventDefault()}>
    <SearchField {...args} onSearch={undefined} />
    <button type="reset">Reset</button>
  </form>
);

export const Default: Story = { args: searchCases.Default };
export const FilesPopulated: Story = { args: searchCases.FilesPopulated };
export const FilesHint: Story = { args: searchCases.FilesHint };
export const FilesSubmit: Story = { args: searchCases.FilesSubmit };
export const FilesError: Story = { args: searchCases.FilesError };
export const FilesInverted: Story = { args: searchCases.FilesInverted };
export const FilesDisabled: Story = { args: searchCases.FilesDisabled };
export const FilesReadOnly: Story = { args: searchCases.FilesReadOnly };
export const PeopleEmpty: Story = { args: searchCases.PeopleEmpty };
export const PeoplePopulated: Story = { args: searchCases.PeoplePopulated };
export const PeopleHint: Story = { args: searchCases.PeopleHint };
export const PeopleSubmit: Story = { args: searchCases.PeopleSubmit };
export const PeopleError: Story = { args: searchCases.PeopleError };
export const PeopleInverted: Story = { args: searchCases.PeopleInverted };
export const PeopleDisabled: Story = { args: searchCases.PeopleDisabled };
export const PeopleReadOnly: Story = { args: searchCases.PeopleReadOnly };
export const OrdersEmpty: Story = { args: searchCases.OrdersEmpty };
export const OrdersPopulated: Story = { args: searchCases.OrdersPopulated };
export const OrdersHint: Story = { args: searchCases.OrdersHint };
export const OrdersSubmit: Story = { args: searchCases.OrdersSubmit };
export const OrdersError: Story = { args: searchCases.OrdersError };
export const OrdersInverted: Story = { args: searchCases.OrdersInverted };
export const OrdersDisabled: Story = { args: searchCases.OrdersDisabled };
export const OrdersReadOnly: Story = { args: searchCases.OrdersReadOnly };
export const KnowledgeEmpty: Story = { args: searchCases.KnowledgeEmpty };
export const KnowledgePopulated: Story = { args: searchCases.KnowledgePopulated };
export const KnowledgeHint: Story = { args: searchCases.KnowledgeHint };
export const KnowledgeSubmit: Story = { args: searchCases.KnowledgeSubmit };
export const KnowledgeError: Story = { args: searchCases.KnowledgeError };
export const KnowledgeInverted: Story = { args: searchCases.KnowledgeInverted };
export const KnowledgeDisabled: Story = { args: searchCases.KnowledgeDisabled };
export const KnowledgeReadOnly: Story = { args: searchCases.KnowledgeReadOnly };
export const ArchiveEmpty: Story = { args: searchCases.ArchiveEmpty };
export const ArchivePopulated: Story = { args: searchCases.ArchivePopulated };
export const ArchiveHint: Story = { args: searchCases.ArchiveHint };
export const ArchiveSubmit: Story = { args: searchCases.ArchiveSubmit };
export const ArchiveError: Story = { args: searchCases.ArchiveError };
export const ArchiveInverted: Story = { args: searchCases.ArchiveInverted };
export const ArchiveDisabled: Story = { args: searchCases.ArchiveDisabled };
export const ArchiveReadOnly: Story = { args: searchCases.ArchiveReadOnly };
export const KeyboardClear: Story = { args: searchCases.KeyboardClear };
export const CustomClearLabel: Story = { args: searchCases.CustomClearLabel };
export const KeyboardSubmit: Story = { args: searchCases.KeyboardSubmit };
export const ButtonSubmit: Story = { args: searchCases.ButtonSubmit };
export const Controlled: Story = { args: searchCases.Controlled };
export const RequiredEmpty: Story = { args: searchCases.RequiredEmpty };
export const NativeSubmit: Story = { args: searchCases.NativeSubmit, render: renderForm };
export const NativeReset: Story = { args: searchCases.NativeReset, render: renderForm };
export const Localized: Story = { args: searchCases.Localized };
export const LongQuery: Story = { args: searchCases.LongQuery };
