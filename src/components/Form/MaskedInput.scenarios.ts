import type { MaskedInputProps } from './MaskedInput';

export interface MaskCase {
  props: MaskedInputProps;
  expected: string;
}

const examples = {
  Phone: ["Phone number", "(###) ###-####", "4155550123", "(415) 555-0123", "41555", "(415) 55"],
  Postal: ["Postal code", "#####-####", "123456789", "12345-6789", "123456", "12345-6"],
  Date: ["Date", "##/##/####", "07042027", "07/04/2027", "070", "07/0"],
  Ticket: ["Ticket reference", "AA-####", "QA1234", "QA-1234", "Q", "Q"],
  Batch: ["Batch identifier", "**-***", "A1B23", "A1-B23", "A1B", "A1-B"],
};

function example(context: keyof typeof examples, mode: "empty" | "partial" | "complete" | "inverted" | "disabled" | "readOnly" | "error" | "hint"): MaskCase {
  const [label, mask, full, formattedFull, partial, formattedPartial] = examples[context];
  const short = mode === 'partial' || mode === 'error';
  const clear = mode === 'empty' || mode === 'hint';
  return {
    props: {
      label, mask,
      defaultValue: clear ? undefined : short ? partial : full,
      inverted: mode === 'inverted',
      disabled: mode === 'disabled',
      readOnly: mode === 'readOnly',
      error: mode === 'error' ? 'Check the format before continuing.' : undefined,
      description: mode === 'hint' ? 'Enter one character per slot.' : undefined,
      placeholder: mode === 'hint' ? mask : undefined,
    },
    expected: clear ? '' : short ? formattedPartial : formattedFull,
  };
}

const code = { label: 'Numeric code', mask: '##-##' };

export const maskCases = {
  Default: example('Phone', 'empty'),
  PhonePartial: example('Phone', 'partial'),
  PhoneComplete: example('Phone', 'complete'),
  PhoneInverted: example('Phone', 'inverted'),
  PhoneDisabled: example('Phone', 'disabled'),
  PhoneReadOnly: example('Phone', 'readOnly'),
  PhoneError: example('Phone', 'error'),
  PhoneHint: example('Phone', 'hint'),
  PostalEmpty: example('Postal', 'empty'),
  PostalPartial: example('Postal', 'partial'),
  PostalComplete: example('Postal', 'complete'),
  PostalInverted: example('Postal', 'inverted'),
  PostalDisabled: example('Postal', 'disabled'),
  PostalReadOnly: example('Postal', 'readOnly'),
  PostalError: example('Postal', 'error'),
  PostalHint: example('Postal', 'hint'),
  DateEmpty: example('Date', 'empty'),
  DatePartial: example('Date', 'partial'),
  DateComplete: example('Date', 'complete'),
  DateInverted: example('Date', 'inverted'),
  DateDisabled: example('Date', 'disabled'),
  DateReadOnly: example('Date', 'readOnly'),
  DateError: example('Date', 'error'),
  DateHint: example('Date', 'hint'),
  TicketEmpty: example('Ticket', 'empty'),
  TicketPartial: example('Ticket', 'partial'),
  TicketComplete: example('Ticket', 'complete'),
  TicketInverted: example('Ticket', 'inverted'),
  TicketDisabled: example('Ticket', 'disabled'),
  TicketReadOnly: example('Ticket', 'readOnly'),
  TicketError: example('Ticket', 'error'),
  LiteralPrefixPaste: { props: { label: 'Reference', mask: 'ID AA-##' }, expected: '' },
  BatchEmpty: example('Batch', 'empty'),
  BatchPartial: example('Batch', 'partial'),
  BatchComplete: example('Batch', 'complete'),
  BatchInverted: example('Batch', 'inverted'),
  BatchDisabled: example('Batch', 'disabled'),
  BatchReadOnly: example('Batch', 'readOnly'),
  BatchError: example('Batch', 'error'),
  BatchHint: example('Batch', 'hint'),
  FormattedPaste: example('Phone', 'empty'),
  RejectLetters: { props: code, expected: '' },
  DeleteSeparatorBackward: { props: { ...code, defaultValue: '1234' }, expected: '12-34' },
  DeleteSeparatorForward: { props: { ...code, defaultValue: '1234' }, expected: '12-34' },
  ReplaceMiddle: { props: { ...code, defaultValue: '1234' }, expected: '12-34' },
  TrailingLiteral: { props: { label: 'Percent', mask: '###%', defaultValue: '100' }, expected: '100%' },
  Controlled: { props: { ...code, value: '1234' }, expected: '12-34' },
  FormRequired: { props: { ...code, name: 'code', required: true }, expected: '' },
  FormSubmission: { props: { ...code, name: 'code', defaultValue: '5678' }, expected: '56-78' },
  FormReset: { props: { ...code, name: 'code', defaultValue: '1234' }, expected: '12-34' },
} satisfies Record<string, MaskCase>;
