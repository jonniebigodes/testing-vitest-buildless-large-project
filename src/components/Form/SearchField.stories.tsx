import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn } from 'storybook/test';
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

// Prop permutations
export const LightEditableEmptyRequiredKeyboardSubmit: Story = {
  args: {
    label: "Search reports",
    placeholder: "Report title or keyword",
    name: "report-query",
    defaultValue: "",
    inverted: false,
    required: true,
    onSearch: fn(),
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <SearchField {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const search = canvas.getByRole("searchbox", { name: args.label });
    await userEvent.type(search, "annual");
    await userEvent.click(search);
    await userEvent.keyboard("{Enter}");
    await expect(search).toHaveValue("annual");
    await expect(args.onSearch).toHaveBeenCalledTimes(1);
    await expect(args.onSearch).toHaveBeenCalledWith("annual");
    await userEvent.click(canvas.getByRole("button", { name: args.clearLabel ?? "Clear search" }));
    await expect(search).toHaveValue("");
    await expect(search).toHaveFocus();
  },
};

export const LightEditableEmptyRequiredSubmitButton: Story = {
  args: {
    label: "Search reports",
    placeholder: "Report title or keyword",
    name: "report-query",
    defaultValue: "",
    inverted: false,
    required: true,
    submitLabel: "Search reports",
    onSearch: fn(),
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <SearchField {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const search = canvas.getByRole("searchbox", { name: args.label });
    await userEvent.type(search, "annual");
    await userEvent.click(canvas.getByRole("button", { name: args.submitLabel }));
    await expect(search).toHaveValue("annual");
    await expect(args.onSearch).toHaveBeenCalledTimes(1);
    await expect(args.onSearch).toHaveBeenCalledWith("annual");
    await userEvent.click(canvas.getByRole("button", { name: args.clearLabel ?? "Clear search" }));
    await expect(search).toHaveValue("");
    await expect(search).toHaveFocus();
  },
};

export const LightEditableEmptyRequiredCustomClear: Story = {
  args: {
    label: "Search reports",
    placeholder: "Report title or keyword",
    name: "report-query",
    defaultValue: "",
    inverted: false,
    required: true,
    clearLabel: "Clear report query",
    description: "Searches include archived reports.",
    onSearch: fn(),
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <SearchField {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const search = canvas.getByRole("searchbox", { name: args.label });
    await userEvent.type(search, "annual");
    await userEvent.click(search);
    await userEvent.keyboard("{Enter}");
    await expect(search).toHaveValue("annual");
    await expect(args.onSearch).toHaveBeenCalledTimes(1);
    await expect(args.onSearch).toHaveBeenCalledWith("annual");
    await userEvent.click(canvas.getByRole("button", { name: args.clearLabel ?? "Clear search" }));
    await expect(search).toHaveValue("");
    await expect(search).toHaveFocus();
  },
};

export const LightEditablePrefilledKeyboardSubmit: Story = {
  args: {
    label: "Search reports",
    placeholder: "Report title or keyword",
    name: "report-query",
    defaultValue: "quarterly",
    inverted: false,
    onSearch: fn(),
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <SearchField {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const search = canvas.getByRole("searchbox", { name: args.label });
    await userEvent.clear(search);
    await userEvent.type(search, "annual");
    await userEvent.click(search);
    await userEvent.keyboard("{Enter}");
    await expect(search).toHaveValue("annual");
    await expect(args.onSearch).toHaveBeenCalledTimes(1);
    await expect(args.onSearch).toHaveBeenCalledWith("annual");
    await userEvent.click(canvas.getByRole("button", { name: args.clearLabel ?? "Clear search" }));
    await expect(search).toHaveValue("");
    await expect(search).toHaveFocus();
  },
};

export const LightEditablePrefilledSubmitButton: Story = {
  args: {
    label: "Search reports",
    placeholder: "Report title or keyword",
    name: "report-query",
    defaultValue: "quarterly",
    inverted: false,
    submitLabel: "Search reports",
    onSearch: fn(),
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <SearchField {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const search = canvas.getByRole("searchbox", { name: args.label });
    await userEvent.clear(search);
    await userEvent.type(search, "annual");
    await userEvent.click(canvas.getByRole("button", { name: args.submitLabel }));
    await expect(search).toHaveValue("annual");
    await expect(args.onSearch).toHaveBeenCalledTimes(1);
    await expect(args.onSearch).toHaveBeenCalledWith("annual");
    await userEvent.click(canvas.getByRole("button", { name: args.clearLabel ?? "Clear search" }));
    await expect(search).toHaveValue("");
    await expect(search).toHaveFocus();
  },
};

export const LightEditablePrefilledCustomClear: Story = {
  args: {
    label: "Search reports",
    placeholder: "Report title or keyword",
    name: "report-query",
    defaultValue: "quarterly",
    inverted: false,
    clearLabel: "Clear report query",
    description: "Searches include archived reports.",
    onSearch: fn(),
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <SearchField {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const search = canvas.getByRole("searchbox", { name: args.label });
    await userEvent.clear(search);
    await userEvent.type(search, "annual");
    await userEvent.click(search);
    await userEvent.keyboard("{Enter}");
    await expect(search).toHaveValue("annual");
    await expect(args.onSearch).toHaveBeenCalledTimes(1);
    await expect(args.onSearch).toHaveBeenCalledWith("annual");
    await userEvent.click(canvas.getByRole("button", { name: args.clearLabel ?? "Clear search" }));
    await expect(search).toHaveValue("");
    await expect(search).toHaveFocus();
  },
};

export const LightEditableQueryWithErrorKeyboardSubmit: Story = {
  args: {
    label: "Search reports",
    placeholder: "Report title or keyword",
    name: "report-query",
    defaultValue: "draft",
    inverted: false,
    error: "The query is too broad.",
    onSearch: fn(),
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <SearchField {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const search = canvas.getByRole("searchbox", { name: args.label });
    await userEvent.clear(search);
    await userEvent.type(search, "annual");
    await userEvent.click(search);
    await userEvent.keyboard("{Enter}");
    await expect(search).toHaveValue("annual");
    await expect(args.onSearch).toHaveBeenCalledTimes(1);
    await expect(args.onSearch).toHaveBeenCalledWith("annual");
    await userEvent.click(canvas.getByRole("button", { name: args.clearLabel ?? "Clear search" }));
    await expect(search).toHaveValue("");
    await expect(search).toHaveFocus();
  },
};

export const LightEditableQueryWithErrorSubmitButton: Story = {
  args: {
    label: "Search reports",
    placeholder: "Report title or keyword",
    name: "report-query",
    defaultValue: "draft",
    inverted: false,
    error: "The query is too broad.",
    submitLabel: "Search reports",
    onSearch: fn(),
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <SearchField {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const search = canvas.getByRole("searchbox", { name: args.label });
    await userEvent.clear(search);
    await userEvent.type(search, "annual");
    await userEvent.click(canvas.getByRole("button", { name: args.submitLabel }));
    await expect(search).toHaveValue("annual");
    await expect(args.onSearch).toHaveBeenCalledTimes(1);
    await expect(args.onSearch).toHaveBeenCalledWith("annual");
    await userEvent.click(canvas.getByRole("button", { name: args.clearLabel ?? "Clear search" }));
    await expect(search).toHaveValue("");
    await expect(search).toHaveFocus();
  },
};

export const LightEditableQueryWithErrorCustomClear: Story = {
  args: {
    label: "Search reports",
    placeholder: "Report title or keyword",
    name: "report-query",
    defaultValue: "draft",
    inverted: false,
    error: "The query is too broad.",
    clearLabel: "Clear report query",
    description: "Searches include archived reports.",
    onSearch: fn(),
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <SearchField {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const search = canvas.getByRole("searchbox", { name: args.label });
    await userEvent.clear(search);
    await userEvent.type(search, "annual");
    await userEvent.click(search);
    await userEvent.keyboard("{Enter}");
    await expect(search).toHaveValue("annual");
    await expect(args.onSearch).toHaveBeenCalledTimes(1);
    await expect(args.onSearch).toHaveBeenCalledWith("annual");
    await userEvent.click(canvas.getByRole("button", { name: args.clearLabel ?? "Clear search" }));
    await expect(search).toHaveValue("");
    await expect(search).toHaveFocus();
  },
};

export const LightReadOnlyEmptyRequiredKeyboardSubmit: Story = {
  args: {
    label: "Search reports",
    placeholder: "Report title or keyword",
    name: "report-query",
    defaultValue: "",
    inverted: false,
    readOnly: true,
    required: true,
    onSearch: fn(),
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <SearchField {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const search = canvas.getByRole("searchbox", { name: args.label });
    await userEvent.click(search);
    await userEvent.keyboard("{Enter}");
    await expect(search).toHaveValue("");
    await expect(args.onSearch).toHaveBeenCalledTimes(1);
    await expect(args.onSearch).toHaveBeenCalledWith("");
  },
};

export const LightReadOnlyEmptyRequiredSubmitButton: Story = {
  args: {
    label: "Search reports",
    placeholder: "Report title or keyword",
    name: "report-query",
    defaultValue: "",
    inverted: false,
    readOnly: true,
    required: true,
    submitLabel: "Search reports",
    onSearch: fn(),
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <SearchField {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const search = canvas.getByRole("searchbox", { name: args.label });
    await userEvent.click(canvas.getByRole("button", { name: args.submitLabel }));
    await expect(search).toHaveValue("");
    await expect(args.onSearch).toHaveBeenCalledTimes(1);
    await expect(args.onSearch).toHaveBeenCalledWith("");
  },
};

export const LightReadOnlyEmptyRequiredCustomClear: Story = {
  args: {
    label: "Search reports",
    placeholder: "Report title or keyword",
    name: "report-query",
    defaultValue: "",
    inverted: false,
    readOnly: true,
    required: true,
    clearLabel: "Clear report query",
    description: "Searches include archived reports.",
    onSearch: fn(),
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <SearchField {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const search = canvas.getByRole("searchbox", { name: args.label });
    await userEvent.click(search);
    await userEvent.keyboard("{Enter}");
    await expect(search).toHaveValue("");
    await expect(args.onSearch).toHaveBeenCalledTimes(1);
    await expect(args.onSearch).toHaveBeenCalledWith("");
  },
};

export const LightReadOnlyPrefilledKeyboardSubmit: Story = {
  args: {
    label: "Search reports",
    placeholder: "Report title or keyword",
    name: "report-query",
    defaultValue: "quarterly",
    inverted: false,
    readOnly: true,
    onSearch: fn(),
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <SearchField {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const search = canvas.getByRole("searchbox", { name: args.label });
    await userEvent.click(search);
    await userEvent.keyboard("{Enter}");
    await expect(search).toHaveValue("quarterly");
    await expect(args.onSearch).toHaveBeenCalledTimes(1);
    await expect(args.onSearch).toHaveBeenCalledWith("quarterly");
  },
};

export const LightReadOnlyPrefilledSubmitButton: Story = {
  args: {
    label: "Search reports",
    placeholder: "Report title or keyword",
    name: "report-query",
    defaultValue: "quarterly",
    inverted: false,
    readOnly: true,
    submitLabel: "Search reports",
    onSearch: fn(),
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <SearchField {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const search = canvas.getByRole("searchbox", { name: args.label });
    await userEvent.click(canvas.getByRole("button", { name: args.submitLabel }));
    await expect(search).toHaveValue("quarterly");
    await expect(args.onSearch).toHaveBeenCalledTimes(1);
    await expect(args.onSearch).toHaveBeenCalledWith("quarterly");
  },
};

export const LightReadOnlyPrefilledCustomClear: Story = {
  args: {
    label: "Search reports",
    placeholder: "Report title or keyword",
    name: "report-query",
    defaultValue: "quarterly",
    inverted: false,
    readOnly: true,
    clearLabel: "Clear report query",
    description: "Searches include archived reports.",
    onSearch: fn(),
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <SearchField {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const search = canvas.getByRole("searchbox", { name: args.label });
    await userEvent.click(search);
    await userEvent.keyboard("{Enter}");
    await expect(search).toHaveValue("quarterly");
    await expect(args.onSearch).toHaveBeenCalledTimes(1);
    await expect(args.onSearch).toHaveBeenCalledWith("quarterly");
  },
};

export const LightReadOnlyQueryWithErrorKeyboardSubmit: Story = {
  args: {
    label: "Search reports",
    placeholder: "Report title or keyword",
    name: "report-query",
    defaultValue: "draft",
    inverted: false,
    readOnly: true,
    error: "The query is too broad.",
    onSearch: fn(),
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <SearchField {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const search = canvas.getByRole("searchbox", { name: args.label });
    await userEvent.click(search);
    await userEvent.keyboard("{Enter}");
    await expect(search).toHaveValue("draft");
    await expect(args.onSearch).toHaveBeenCalledTimes(1);
    await expect(args.onSearch).toHaveBeenCalledWith("draft");
  },
};

export const LightReadOnlyQueryWithErrorSubmitButton: Story = {
  args: {
    label: "Search reports",
    placeholder: "Report title or keyword",
    name: "report-query",
    defaultValue: "draft",
    inverted: false,
    readOnly: true,
    error: "The query is too broad.",
    submitLabel: "Search reports",
    onSearch: fn(),
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <SearchField {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const search = canvas.getByRole("searchbox", { name: args.label });
    await userEvent.click(canvas.getByRole("button", { name: args.submitLabel }));
    await expect(search).toHaveValue("draft");
    await expect(args.onSearch).toHaveBeenCalledTimes(1);
    await expect(args.onSearch).toHaveBeenCalledWith("draft");
  },
};

export const LightReadOnlyQueryWithErrorCustomClear: Story = {
  args: {
    label: "Search reports",
    placeholder: "Report title or keyword",
    name: "report-query",
    defaultValue: "draft",
    inverted: false,
    readOnly: true,
    error: "The query is too broad.",
    clearLabel: "Clear report query",
    description: "Searches include archived reports.",
    onSearch: fn(),
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <SearchField {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const search = canvas.getByRole("searchbox", { name: args.label });
    await userEvent.click(search);
    await userEvent.keyboard("{Enter}");
    await expect(search).toHaveValue("draft");
    await expect(args.onSearch).toHaveBeenCalledTimes(1);
    await expect(args.onSearch).toHaveBeenCalledWith("draft");
  },
};

export const LightDisabledEmptyRequiredKeyboardSubmit: Story = {
  args: {
    label: "Search reports",
    placeholder: "Report title or keyword",
    name: "report-query",
    defaultValue: "",
    inverted: false,
    disabled: true,
    required: true,
    onSearch: fn(),
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <SearchField {...args} />
    </div>
  ),
  play: async ({ args, canvas }) => {
    const search = canvas.getByRole("searchbox", { name: args.label });
    await expect(search).toBeDisabled();
  },
};

export const LightDisabledEmptyRequiredSubmitButton: Story = {
  args: {
    label: "Search reports",
    placeholder: "Report title or keyword",
    name: "report-query",
    defaultValue: "",
    inverted: false,
    disabled: true,
    required: true,
    submitLabel: "Search reports",
    onSearch: fn(),
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <SearchField {...args} />
    </div>
  ),
  play: async ({ args, canvas }) => {
    const search = canvas.getByRole("searchbox", { name: args.label });
    await expect(search).toBeDisabled();
  },
};

export const LightDisabledEmptyRequiredCustomClear: Story = {
  args: {
    label: "Search reports",
    placeholder: "Report title or keyword",
    name: "report-query",
    defaultValue: "",
    inverted: false,
    disabled: true,
    required: true,
    clearLabel: "Clear report query",
    description: "Searches include archived reports.",
    onSearch: fn(),
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <SearchField {...args} />
    </div>
  ),
  play: async ({ args, canvas }) => {
    const search = canvas.getByRole("searchbox", { name: args.label });
    await expect(search).toBeDisabled();
  },
};

export const LightDisabledPrefilledKeyboardSubmit: Story = {
  args: {
    label: "Search reports",
    placeholder: "Report title or keyword",
    name: "report-query",
    defaultValue: "quarterly",
    inverted: false,
    disabled: true,
    onSearch: fn(),
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <SearchField {...args} />
    </div>
  ),
  play: async ({ args, canvas }) => {
    const search = canvas.getByRole("searchbox", { name: args.label });
    await expect(search).toBeDisabled();
  },
};

export const LightDisabledPrefilledSubmitButton: Story = {
  args: {
    label: "Search reports",
    placeholder: "Report title or keyword",
    name: "report-query",
    defaultValue: "quarterly",
    inverted: false,
    disabled: true,
    submitLabel: "Search reports",
    onSearch: fn(),
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <SearchField {...args} />
    </div>
  ),
  play: async ({ args, canvas }) => {
    const search = canvas.getByRole("searchbox", { name: args.label });
    await expect(search).toBeDisabled();
  },
};

export const LightDisabledPrefilledCustomClear: Story = {
  args: {
    label: "Search reports",
    placeholder: "Report title or keyword",
    name: "report-query",
    defaultValue: "quarterly",
    inverted: false,
    disabled: true,
    clearLabel: "Clear report query",
    description: "Searches include archived reports.",
    onSearch: fn(),
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <SearchField {...args} />
    </div>
  ),
  play: async ({ args, canvas }) => {
    const search = canvas.getByRole("searchbox", { name: args.label });
    await expect(search).toBeDisabled();
  },
};

export const LightDisabledQueryWithErrorKeyboardSubmit: Story = {
  args: {
    label: "Search reports",
    placeholder: "Report title or keyword",
    name: "report-query",
    defaultValue: "draft",
    inverted: false,
    disabled: true,
    error: "The query is too broad.",
    onSearch: fn(),
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <SearchField {...args} />
    </div>
  ),
  play: async ({ args, canvas }) => {
    const search = canvas.getByRole("searchbox", { name: args.label });
    await expect(search).toBeDisabled();
  },
};

export const LightDisabledQueryWithErrorSubmitButton: Story = {
  args: {
    label: "Search reports",
    placeholder: "Report title or keyword",
    name: "report-query",
    defaultValue: "draft",
    inverted: false,
    disabled: true,
    error: "The query is too broad.",
    submitLabel: "Search reports",
    onSearch: fn(),
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <SearchField {...args} />
    </div>
  ),
  play: async ({ args, canvas }) => {
    const search = canvas.getByRole("searchbox", { name: args.label });
    await expect(search).toBeDisabled();
  },
};

export const LightDisabledQueryWithErrorCustomClear: Story = {
  args: {
    label: "Search reports",
    placeholder: "Report title or keyword",
    name: "report-query",
    defaultValue: "draft",
    inverted: false,
    disabled: true,
    error: "The query is too broad.",
    clearLabel: "Clear report query",
    description: "Searches include archived reports.",
    onSearch: fn(),
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <SearchField {...args} />
    </div>
  ),
  play: async ({ args, canvas }) => {
    const search = canvas.getByRole("searchbox", { name: args.label });
    await expect(search).toBeDisabled();
  },
};

export const InvertedEditableEmptyRequiredKeyboardSubmit: Story = {
  args: {
    label: "Search reports",
    placeholder: "Report title or keyword",
    name: "report-query",
    defaultValue: "",
    inverted: true,
    required: true,
    onSearch: fn(),
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <SearchField {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const search = canvas.getByRole("searchbox", { name: args.label });
    await userEvent.type(search, "annual");
    await userEvent.click(search);
    await userEvent.keyboard("{Enter}");
    await expect(search).toHaveValue("annual");
    await expect(args.onSearch).toHaveBeenCalledTimes(1);
    await expect(args.onSearch).toHaveBeenCalledWith("annual");
    await userEvent.click(canvas.getByRole("button", { name: args.clearLabel ?? "Clear search" }));
    await expect(search).toHaveValue("");
    await expect(search).toHaveFocus();
  },
};

export const InvertedEditableEmptyRequiredSubmitButton: Story = {
  args: {
    label: "Search reports",
    placeholder: "Report title or keyword",
    name: "report-query",
    defaultValue: "",
    inverted: true,
    required: true,
    submitLabel: "Search reports",
    onSearch: fn(),
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <SearchField {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const search = canvas.getByRole("searchbox", { name: args.label });
    await userEvent.type(search, "annual");
    await userEvent.click(canvas.getByRole("button", { name: args.submitLabel }));
    await expect(search).toHaveValue("annual");
    await expect(args.onSearch).toHaveBeenCalledTimes(1);
    await expect(args.onSearch).toHaveBeenCalledWith("annual");
    await userEvent.click(canvas.getByRole("button", { name: args.clearLabel ?? "Clear search" }));
    await expect(search).toHaveValue("");
    await expect(search).toHaveFocus();
  },
};

export const InvertedEditableEmptyRequiredCustomClear: Story = {
  args: {
    label: "Search reports",
    placeholder: "Report title or keyword",
    name: "report-query",
    defaultValue: "",
    inverted: true,
    required: true,
    clearLabel: "Clear report query",
    description: "Searches include archived reports.",
    onSearch: fn(),
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <SearchField {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const search = canvas.getByRole("searchbox", { name: args.label });
    await userEvent.type(search, "annual");
    await userEvent.click(search);
    await userEvent.keyboard("{Enter}");
    await expect(search).toHaveValue("annual");
    await expect(args.onSearch).toHaveBeenCalledTimes(1);
    await expect(args.onSearch).toHaveBeenCalledWith("annual");
    await userEvent.click(canvas.getByRole("button", { name: args.clearLabel ?? "Clear search" }));
    await expect(search).toHaveValue("");
    await expect(search).toHaveFocus();
  },
};

export const InvertedEditablePrefilledKeyboardSubmit: Story = {
  args: {
    label: "Search reports",
    placeholder: "Report title or keyword",
    name: "report-query",
    defaultValue: "quarterly",
    inverted: true,
    onSearch: fn(),
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <SearchField {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const search = canvas.getByRole("searchbox", { name: args.label });
    await userEvent.clear(search);
    await userEvent.type(search, "annual");
    await userEvent.click(search);
    await userEvent.keyboard("{Enter}");
    await expect(search).toHaveValue("annual");
    await expect(args.onSearch).toHaveBeenCalledTimes(1);
    await expect(args.onSearch).toHaveBeenCalledWith("annual");
    await userEvent.click(canvas.getByRole("button", { name: args.clearLabel ?? "Clear search" }));
    await expect(search).toHaveValue("");
    await expect(search).toHaveFocus();
  },
};

export const InvertedEditablePrefilledSubmitButton: Story = {
  args: {
    label: "Search reports",
    placeholder: "Report title or keyword",
    name: "report-query",
    defaultValue: "quarterly",
    inverted: true,
    submitLabel: "Search reports",
    onSearch: fn(),
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <SearchField {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const search = canvas.getByRole("searchbox", { name: args.label });
    await userEvent.clear(search);
    await userEvent.type(search, "annual");
    await userEvent.click(canvas.getByRole("button", { name: args.submitLabel }));
    await expect(search).toHaveValue("annual");
    await expect(args.onSearch).toHaveBeenCalledTimes(1);
    await expect(args.onSearch).toHaveBeenCalledWith("annual");
    await userEvent.click(canvas.getByRole("button", { name: args.clearLabel ?? "Clear search" }));
    await expect(search).toHaveValue("");
    await expect(search).toHaveFocus();
  },
};

export const InvertedEditablePrefilledCustomClear: Story = {
  args: {
    label: "Search reports",
    placeholder: "Report title or keyword",
    name: "report-query",
    defaultValue: "quarterly",
    inverted: true,
    clearLabel: "Clear report query",
    description: "Searches include archived reports.",
    onSearch: fn(),
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <SearchField {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const search = canvas.getByRole("searchbox", { name: args.label });
    await userEvent.clear(search);
    await userEvent.type(search, "annual");
    await userEvent.click(search);
    await userEvent.keyboard("{Enter}");
    await expect(search).toHaveValue("annual");
    await expect(args.onSearch).toHaveBeenCalledTimes(1);
    await expect(args.onSearch).toHaveBeenCalledWith("annual");
    await userEvent.click(canvas.getByRole("button", { name: args.clearLabel ?? "Clear search" }));
    await expect(search).toHaveValue("");
    await expect(search).toHaveFocus();
  },
};

export const InvertedEditableQueryWithErrorKeyboardSubmit: Story = {
  args: {
    label: "Search reports",
    placeholder: "Report title or keyword",
    name: "report-query",
    defaultValue: "draft",
    inverted: true,
    error: "The query is too broad.",
    onSearch: fn(),
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <SearchField {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const search = canvas.getByRole("searchbox", { name: args.label });
    await userEvent.clear(search);
    await userEvent.type(search, "annual");
    await userEvent.click(search);
    await userEvent.keyboard("{Enter}");
    await expect(search).toHaveValue("annual");
    await expect(args.onSearch).toHaveBeenCalledTimes(1);
    await expect(args.onSearch).toHaveBeenCalledWith("annual");
    await userEvent.click(canvas.getByRole("button", { name: args.clearLabel ?? "Clear search" }));
    await expect(search).toHaveValue("");
    await expect(search).toHaveFocus();
  },
};

export const InvertedEditableQueryWithErrorSubmitButton: Story = {
  args: {
    label: "Search reports",
    placeholder: "Report title or keyword",
    name: "report-query",
    defaultValue: "draft",
    inverted: true,
    error: "The query is too broad.",
    submitLabel: "Search reports",
    onSearch: fn(),
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <SearchField {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const search = canvas.getByRole("searchbox", { name: args.label });
    await userEvent.clear(search);
    await userEvent.type(search, "annual");
    await userEvent.click(canvas.getByRole("button", { name: args.submitLabel }));
    await expect(search).toHaveValue("annual");
    await expect(args.onSearch).toHaveBeenCalledTimes(1);
    await expect(args.onSearch).toHaveBeenCalledWith("annual");
    await userEvent.click(canvas.getByRole("button", { name: args.clearLabel ?? "Clear search" }));
    await expect(search).toHaveValue("");
    await expect(search).toHaveFocus();
  },
};

export const InvertedEditableQueryWithErrorCustomClear: Story = {
  args: {
    label: "Search reports",
    placeholder: "Report title or keyword",
    name: "report-query",
    defaultValue: "draft",
    inverted: true,
    error: "The query is too broad.",
    clearLabel: "Clear report query",
    description: "Searches include archived reports.",
    onSearch: fn(),
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <SearchField {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const search = canvas.getByRole("searchbox", { name: args.label });
    await userEvent.clear(search);
    await userEvent.type(search, "annual");
    await userEvent.click(search);
    await userEvent.keyboard("{Enter}");
    await expect(search).toHaveValue("annual");
    await expect(args.onSearch).toHaveBeenCalledTimes(1);
    await expect(args.onSearch).toHaveBeenCalledWith("annual");
    await userEvent.click(canvas.getByRole("button", { name: args.clearLabel ?? "Clear search" }));
    await expect(search).toHaveValue("");
    await expect(search).toHaveFocus();
  },
};

export const InvertedReadOnlyEmptyRequiredKeyboardSubmit: Story = {
  args: {
    label: "Search reports",
    placeholder: "Report title or keyword",
    name: "report-query",
    defaultValue: "",
    inverted: true,
    readOnly: true,
    required: true,
    onSearch: fn(),
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <SearchField {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const search = canvas.getByRole("searchbox", { name: args.label });
    await userEvent.click(search);
    await userEvent.keyboard("{Enter}");
    await expect(search).toHaveValue("");
    await expect(args.onSearch).toHaveBeenCalledTimes(1);
    await expect(args.onSearch).toHaveBeenCalledWith("");
  },
};

export const InvertedReadOnlyEmptyRequiredSubmitButton: Story = {
  args: {
    label: "Search reports",
    placeholder: "Report title or keyword",
    name: "report-query",
    defaultValue: "",
    inverted: true,
    readOnly: true,
    required: true,
    submitLabel: "Search reports",
    onSearch: fn(),
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <SearchField {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const search = canvas.getByRole("searchbox", { name: args.label });
    await userEvent.click(canvas.getByRole("button", { name: args.submitLabel }));
    await expect(search).toHaveValue("");
    await expect(args.onSearch).toHaveBeenCalledTimes(1);
    await expect(args.onSearch).toHaveBeenCalledWith("");
  },
};

export const InvertedReadOnlyEmptyRequiredCustomClear: Story = {
  args: {
    label: "Search reports",
    placeholder: "Report title or keyword",
    name: "report-query",
    defaultValue: "",
    inverted: true,
    readOnly: true,
    required: true,
    clearLabel: "Clear report query",
    description: "Searches include archived reports.",
    onSearch: fn(),
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <SearchField {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const search = canvas.getByRole("searchbox", { name: args.label });
    await userEvent.click(search);
    await userEvent.keyboard("{Enter}");
    await expect(search).toHaveValue("");
    await expect(args.onSearch).toHaveBeenCalledTimes(1);
    await expect(args.onSearch).toHaveBeenCalledWith("");
  },
};

export const InvertedReadOnlyPrefilledKeyboardSubmit: Story = {
  args: {
    label: "Search reports",
    placeholder: "Report title or keyword",
    name: "report-query",
    defaultValue: "quarterly",
    inverted: true,
    readOnly: true,
    onSearch: fn(),
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <SearchField {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const search = canvas.getByRole("searchbox", { name: args.label });
    await userEvent.click(search);
    await userEvent.keyboard("{Enter}");
    await expect(search).toHaveValue("quarterly");
    await expect(args.onSearch).toHaveBeenCalledTimes(1);
    await expect(args.onSearch).toHaveBeenCalledWith("quarterly");
  },
};

export const InvertedReadOnlyPrefilledSubmitButton: Story = {
  args: {
    label: "Search reports",
    placeholder: "Report title or keyword",
    name: "report-query",
    defaultValue: "quarterly",
    inverted: true,
    readOnly: true,
    submitLabel: "Search reports",
    onSearch: fn(),
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <SearchField {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const search = canvas.getByRole("searchbox", { name: args.label });
    await userEvent.click(canvas.getByRole("button", { name: args.submitLabel }));
    await expect(search).toHaveValue("quarterly");
    await expect(args.onSearch).toHaveBeenCalledTimes(1);
    await expect(args.onSearch).toHaveBeenCalledWith("quarterly");
  },
};

export const InvertedReadOnlyPrefilledCustomClear: Story = {
  args: {
    label: "Search reports",
    placeholder: "Report title or keyword",
    name: "report-query",
    defaultValue: "quarterly",
    inverted: true,
    readOnly: true,
    clearLabel: "Clear report query",
    description: "Searches include archived reports.",
    onSearch: fn(),
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <SearchField {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const search = canvas.getByRole("searchbox", { name: args.label });
    await userEvent.click(search);
    await userEvent.keyboard("{Enter}");
    await expect(search).toHaveValue("quarterly");
    await expect(args.onSearch).toHaveBeenCalledTimes(1);
    await expect(args.onSearch).toHaveBeenCalledWith("quarterly");
  },
};

export const InvertedReadOnlyQueryWithErrorKeyboardSubmit: Story = {
  args: {
    label: "Search reports",
    placeholder: "Report title or keyword",
    name: "report-query",
    defaultValue: "draft",
    inverted: true,
    readOnly: true,
    error: "The query is too broad.",
    onSearch: fn(),
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <SearchField {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const search = canvas.getByRole("searchbox", { name: args.label });
    await userEvent.click(search);
    await userEvent.keyboard("{Enter}");
    await expect(search).toHaveValue("draft");
    await expect(args.onSearch).toHaveBeenCalledTimes(1);
    await expect(args.onSearch).toHaveBeenCalledWith("draft");
  },
};

export const InvertedReadOnlyQueryWithErrorSubmitButton: Story = {
  args: {
    label: "Search reports",
    placeholder: "Report title or keyword",
    name: "report-query",
    defaultValue: "draft",
    inverted: true,
    readOnly: true,
    error: "The query is too broad.",
    submitLabel: "Search reports",
    onSearch: fn(),
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <SearchField {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const search = canvas.getByRole("searchbox", { name: args.label });
    await userEvent.click(canvas.getByRole("button", { name: args.submitLabel }));
    await expect(search).toHaveValue("draft");
    await expect(args.onSearch).toHaveBeenCalledTimes(1);
    await expect(args.onSearch).toHaveBeenCalledWith("draft");
  },
};

export const InvertedReadOnlyQueryWithErrorCustomClear: Story = {
  args: {
    label: "Search reports",
    placeholder: "Report title or keyword",
    name: "report-query",
    defaultValue: "draft",
    inverted: true,
    readOnly: true,
    error: "The query is too broad.",
    clearLabel: "Clear report query",
    description: "Searches include archived reports.",
    onSearch: fn(),
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <SearchField {...args} />
    </div>
  ),
  play: async ({ args, canvas, userEvent }) => {
    const search = canvas.getByRole("searchbox", { name: args.label });
    await userEvent.click(search);
    await userEvent.keyboard("{Enter}");
    await expect(search).toHaveValue("draft");
    await expect(args.onSearch).toHaveBeenCalledTimes(1);
    await expect(args.onSearch).toHaveBeenCalledWith("draft");
  },
};

export const InvertedDisabledEmptyRequiredKeyboardSubmit: Story = {
  args: {
    label: "Search reports",
    placeholder: "Report title or keyword",
    name: "report-query",
    defaultValue: "",
    inverted: true,
    disabled: true,
    required: true,
    onSearch: fn(),
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <SearchField {...args} />
    </div>
  ),
  play: async ({ args, canvas }) => {
    const search = canvas.getByRole("searchbox", { name: args.label });
    await expect(search).toBeDisabled();
  },
};

export const InvertedDisabledEmptyRequiredSubmitButton: Story = {
  args: {
    label: "Search reports",
    placeholder: "Report title or keyword",
    name: "report-query",
    defaultValue: "",
    inverted: true,
    disabled: true,
    required: true,
    submitLabel: "Search reports",
    onSearch: fn(),
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <SearchField {...args} />
    </div>
  ),
  play: async ({ args, canvas }) => {
    const search = canvas.getByRole("searchbox", { name: args.label });
    await expect(search).toBeDisabled();
  },
};

export const InvertedDisabledEmptyRequiredCustomClear: Story = {
  args: {
    label: "Search reports",
    placeholder: "Report title or keyword",
    name: "report-query",
    defaultValue: "",
    inverted: true,
    disabled: true,
    required: true,
    clearLabel: "Clear report query",
    description: "Searches include archived reports.",
    onSearch: fn(),
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <SearchField {...args} />
    </div>
  ),
  play: async ({ args, canvas }) => {
    const search = canvas.getByRole("searchbox", { name: args.label });
    await expect(search).toBeDisabled();
  },
};

export const InvertedDisabledPrefilledKeyboardSubmit: Story = {
  args: {
    label: "Search reports",
    placeholder: "Report title or keyword",
    name: "report-query",
    defaultValue: "quarterly",
    inverted: true,
    disabled: true,
    onSearch: fn(),
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <SearchField {...args} />
    </div>
  ),
  play: async ({ args, canvas }) => {
    const search = canvas.getByRole("searchbox", { name: args.label });
    await expect(search).toBeDisabled();
  },
};

export const InvertedDisabledPrefilledSubmitButton: Story = {
  args: {
    label: "Search reports",
    placeholder: "Report title or keyword",
    name: "report-query",
    defaultValue: "quarterly",
    inverted: true,
    disabled: true,
    submitLabel: "Search reports",
    onSearch: fn(),
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <SearchField {...args} />
    </div>
  ),
  play: async ({ args, canvas }) => {
    const search = canvas.getByRole("searchbox", { name: args.label });
    await expect(search).toBeDisabled();
  },
};

export const InvertedDisabledPrefilledCustomClear: Story = {
  args: {
    label: "Search reports",
    placeholder: "Report title or keyword",
    name: "report-query",
    defaultValue: "quarterly",
    inverted: true,
    disabled: true,
    clearLabel: "Clear report query",
    description: "Searches include archived reports.",
    onSearch: fn(),
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <SearchField {...args} />
    </div>
  ),
  play: async ({ args, canvas }) => {
    const search = canvas.getByRole("searchbox", { name: args.label });
    await expect(search).toBeDisabled();
  },
};

export const InvertedDisabledQueryWithErrorKeyboardSubmit: Story = {
  args: {
    label: "Search reports",
    placeholder: "Report title or keyword",
    name: "report-query",
    defaultValue: "draft",
    inverted: true,
    disabled: true,
    error: "The query is too broad.",
    onSearch: fn(),
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <SearchField {...args} />
    </div>
  ),
  play: async ({ args, canvas }) => {
    const search = canvas.getByRole("searchbox", { name: args.label });
    await expect(search).toBeDisabled();
  },
};

export const InvertedDisabledQueryWithErrorSubmitButton: Story = {
  args: {
    label: "Search reports",
    placeholder: "Report title or keyword",
    name: "report-query",
    defaultValue: "draft",
    inverted: true,
    disabled: true,
    error: "The query is too broad.",
    submitLabel: "Search reports",
    onSearch: fn(),
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <SearchField {...args} />
    </div>
  ),
  play: async ({ args, canvas }) => {
    const search = canvas.getByRole("searchbox", { name: args.label });
    await expect(search).toBeDisabled();
  },
};

export const InvertedDisabledQueryWithErrorCustomClear: Story = {
  args: {
    label: "Search reports",
    placeholder: "Report title or keyword",
    name: "report-query",
    defaultValue: "draft",
    inverted: true,
    disabled: true,
    error: "The query is too broad.",
    clearLabel: "Clear report query",
    description: "Searches include archived reports.",
    onSearch: fn(),
  },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <SearchField {...args} />
    </div>
  ),
  play: async ({ args, canvas }) => {
    const search = canvas.getByRole("searchbox", { name: args.label });
    await expect(search).toBeDisabled();
  },
};
