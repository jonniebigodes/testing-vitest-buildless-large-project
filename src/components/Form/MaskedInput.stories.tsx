import type { Meta, StoryObj } from '@storybook/react-vite';
import MaskedInput from './MaskedInput';
import { maskCases } from './MaskedInput.scenarios';

const meta = {
  title: 'Components/Form/MaskedInput',
  component: MaskedInput,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
  render: args => (
    <div css={{ padding: 16, background: args.inverted ? '#1e293b' : undefined }}>
      <MaskedInput {...args} />
    </div>
  ),
} satisfies Meta<typeof MaskedInput>;

export default meta;
type Story = StoryObj<typeof meta>;

const renderForm: Story['render'] = args => (
  <form onSubmit={event => event.preventDefault()}>
    <MaskedInput {...args} />
    <button type="submit">Submit</button>
    <button type="reset">Reset</button>
  </form>
);

export const Default: Story = { args: maskCases.Default.props };
export const PhonePartial: Story = { args: maskCases.PhonePartial.props };
export const PhoneComplete: Story = { args: maskCases.PhoneComplete.props };
export const PhoneInverted: Story = { args: maskCases.PhoneInverted.props };
export const PhoneDisabled: Story = { args: maskCases.PhoneDisabled.props };
export const PhoneReadOnly: Story = { args: maskCases.PhoneReadOnly.props };
export const PhoneError: Story = { args: maskCases.PhoneError.props };
export const PhoneHint: Story = { args: maskCases.PhoneHint.props };
export const PostalEmpty: Story = { args: maskCases.PostalEmpty.props };
export const PostalPartial: Story = { args: maskCases.PostalPartial.props };
export const PostalComplete: Story = { args: maskCases.PostalComplete.props };
export const PostalInverted: Story = { args: maskCases.PostalInverted.props };
export const PostalDisabled: Story = { args: maskCases.PostalDisabled.props };
export const PostalReadOnly: Story = { args: maskCases.PostalReadOnly.props };
export const PostalError: Story = { args: maskCases.PostalError.props };
export const PostalHint: Story = { args: maskCases.PostalHint.props };
export const DateEmpty: Story = { args: maskCases.DateEmpty.props };
export const DatePartial: Story = { args: maskCases.DatePartial.props };
export const DateComplete: Story = { args: maskCases.DateComplete.props };
export const DateInverted: Story = { args: maskCases.DateInverted.props };
export const DateDisabled: Story = { args: maskCases.DateDisabled.props };
export const DateReadOnly: Story = { args: maskCases.DateReadOnly.props };
export const DateError: Story = { args: maskCases.DateError.props };
export const DateHint: Story = { args: maskCases.DateHint.props };
export const TicketEmpty: Story = { args: maskCases.TicketEmpty.props };
export const TicketPartial: Story = { args: maskCases.TicketPartial.props };
export const TicketComplete: Story = { args: maskCases.TicketComplete.props };
export const TicketInverted: Story = { args: maskCases.TicketInverted.props };
export const TicketDisabled: Story = { args: maskCases.TicketDisabled.props };
export const TicketReadOnly: Story = { args: maskCases.TicketReadOnly.props };
export const TicketError: Story = { args: maskCases.TicketError.props };
export const LiteralPrefixPaste: Story = { args: maskCases.LiteralPrefixPaste.props };
export const BatchEmpty: Story = { args: maskCases.BatchEmpty.props };
export const BatchPartial: Story = { args: maskCases.BatchPartial.props };
export const BatchComplete: Story = { args: maskCases.BatchComplete.props };
export const BatchInverted: Story = { args: maskCases.BatchInverted.props };
export const BatchDisabled: Story = { args: maskCases.BatchDisabled.props };
export const BatchReadOnly: Story = { args: maskCases.BatchReadOnly.props };
export const BatchError: Story = { args: maskCases.BatchError.props };
export const BatchHint: Story = { args: maskCases.BatchHint.props };
export const FormattedPaste: Story = { args: maskCases.FormattedPaste.props };
export const RejectLetters: Story = { args: maskCases.RejectLetters.props };
export const DeleteSeparatorBackward: Story = { args: maskCases.DeleteSeparatorBackward.props };
export const DeleteSeparatorForward: Story = { args: maskCases.DeleteSeparatorForward.props };
export const ReplaceMiddle: Story = { args: maskCases.ReplaceMiddle.props };
export const TrailingLiteral: Story = { args: maskCases.TrailingLiteral.props };
export const Controlled: Story = { args: maskCases.Controlled.props };
export const FormRequired: Story = { args: maskCases.FormRequired.props, render: renderForm };
export const FormSubmission: Story = { args: maskCases.FormSubmission.props, render: renderForm };
export const FormReset: Story = { args: maskCases.FormReset.props, render: renderForm };
