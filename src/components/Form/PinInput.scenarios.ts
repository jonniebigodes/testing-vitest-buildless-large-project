import type { PinInputProps } from './PinInput';
import type { PinInputScenarioMode } from './FormScenario';

type PinInputScenarioProps = PinInputProps & { label: string };
interface PinInputScenario {
  props: PinInputScenarioProps;
  mode?: PinInputScenarioMode;
}
const scenario = (
  props: PinInputScenarioProps,
  mode?: PinInputScenarioMode,
): PinInputScenario => ({ props, mode });
const code = (value: string) =>
  [...value].map((character) => (character === ' ' ? '' : character));

export const pinInputScenarios = {
  Default: scenario({ label: 'Verification code' }),
  SingleCharacter: scenario({ label: 'Extension digit', length: 1 }),
  TwoCharacters: scenario({ label: 'Two-digit confirmation', length: 2 }),
  ThreeCharacters: scenario({ label: 'Short access code', length: 3 }),
  FourCharacters: scenario({ label: 'Four-digit PIN', length: 4 }),
  FiveCharacters: scenario({ label: 'Five-digit security code', length: 5 }),
  SevenCharacters: scenario({ label: 'Recovery code', length: 7 }),
  EightCharacters: scenario({ label: 'Backup code', length: 8 }),
  WrappedCode: scenario({
    label: 'Ten-character recovery code',
    length: 10,
    type: 'alphanumeric',
    defaultValue: code('B8T1F644J0'),
  }),
  PartialDefault: scenario({
    label: 'Verification code',
    defaultValue: code('42'),
  }),
  CompleteDefault: scenario({
    label: 'Verification code',
    defaultValue: code('428719'),
  }),
  LeadingZero: scenario({
    label: 'Access code',
    length: 4,
    defaultValue: code('0281'),
  }),
  EmptyMiddleSlot: scenario({
    label: 'Access code',
    length: 4,
    defaultValue: code('2 41'),
  }),
  UnicodePlaceholder: scenario({ label: 'Security code', placeholder: '·' }),
  DashPlaceholder: scenario({
    label: 'Security code',
    placeholder: '–',
    length: 4,
  }),
  Alphanumeric: scenario({
    label: 'Invite code',
    type: 'alphanumeric',
    length: 5,
  }),
  AlphanumericMixedCase: scenario({
    label: 'Case-sensitive recovery code',
    type: 'alphanumeric',
    defaultValue: code('a7Bd9E'),
  }),
  Masked: scenario({ label: 'Enter PIN', mask: true, length: 4 }),
  MaskedComplete: scenario({
    label: 'Enter PIN',
    mask: true,
    length: 4,
    defaultValue: code('3165'),
  }),
  MaskedAlphanumeric: scenario({
    label: 'Private access key',
    mask: true,
    length: 5,
    type: 'alphanumeric',
    defaultValue: code('J8X7Q'),
  }),
  WithDescription: scenario({
    label: 'Verification code',
    description: 'Use the six digits from your authenticator app.',
  }),
  WithLongDescription: scenario({
    label: 'Recovery code',
    description:
      'Find the recovery code in the list you saved when setting up two-factor authentication. Each recovery code can only be used once.',
    length: 8,
    type: 'alphanumeric',
  }),
  WithError: scenario({
    label: 'Verification code',
    error: 'That verification code has expired.',
    defaultValue: code('055781'),
  }),
  DescriptionAndError: scenario({
    label: 'Sign-in code',
    description: 'Use the code from your latest message.',
    error: 'Enter the remaining characters.',
    defaultValue: code('781'),
    required: true,
  }),
  Required: scenario({ label: 'Enter PIN', length: 4, required: true }),
  RequiredComplete: scenario({
    label: 'Enter PIN',
    length: 4,
    required: true,
    defaultValue: code('7528'),
  }),
  Disabled: scenario({
    label: 'Verification temporarily unavailable',
    disabled: true,
  }),
  DisabledComplete: scenario({
    label: 'Saved verification code',
    disabled: true,
    defaultValue: code('081956'),
  }),
  ReadOnly: scenario({
    label: 'Device pairing code',
    readOnly: true,
    type: 'alphanumeric',
    length: 4,
    defaultValue: code('P8X1'),
  }),
  MaskedReadOnly: scenario({
    label: 'Stored transaction PIN',
    readOnly: true,
    mask: true,
    length: 4,
    defaultValue: code('1348'),
  }),
  Inverted: scenario({ label: 'Verification code', inverted: true }),
  InvertedComplete: scenario({
    label: 'Verification code',
    inverted: true,
    defaultValue: code('361279'),
  }),
  InvertedDisabled: scenario({
    label: 'Verification temporarily unavailable',
    inverted: true,
    disabled: true,
  }),
  InvertedError: scenario({
    label: 'Backup code',
    inverted: true,
    error: 'This backup code was already used.',
    length: 8,
    type: 'alphanumeric',
    defaultValue: code('427K5P6B'),
  }),
  InvertedMasked: scenario({
    label: 'Transaction PIN',
    inverted: true,
    mask: true,
    length: 4,
    defaultValue: code('82'),
  }),
  WithOneTimeCodeAutocomplete: scenario({
    label: 'SMS code',
    autoComplete: true,
    required: true,
  }),
  LocalizedLabel: scenario({
    label: 'Código de verificação',
    description: 'Introduza o código de seis dígitos.',
    placeholder: '·',
  }),
  ControlledComplete: scenario(
    { label: 'Controlled verification code', value: code('852276') },
    'controlled',
  ),
  ControlledPartial: scenario(
    { label: 'Controlled access code', length: 4, value: code('13') },
    'controlled',
  ),
  TypingCompletion: scenario(
    { label: 'Guest access code', length: 4 },
    'completion',
  ),
  PasteFormattedNumeric: scenario({
    label: 'Paste a verification code',
    length: 6,
  }),
  PasteAlphanumeric: scenario({
    label: 'Paste an invite code',
    length: 5,
    type: 'alphanumeric',
  }),
  PasteFromMiddle: scenario({
    label: 'Copy the remaining digits',
    length: 6,
    defaultValue: code('48'),
  }),
  KeyboardNavigation: scenario({
    label: 'Edit the saved code',
    length: 4,
    defaultValue: code('5271'),
  }),
  BackspaceFromEmptySlot: scenario({
    label: 'Correct the previous digit',
    length: 4,
    defaultValue: code('57'),
  }),
  RejectInvalidCharacters: scenario({
    label: 'Digits-only access code',
    length: 4,
  }),
  FormSubmission: scenario(
    { label: 'Verification code', name: 'code', defaultValue: code('021578') },
    'form',
  ),
  FormRequiredValidation: scenario(
    {
      label: 'Confirm with your PIN',
      name: 'pin',
      required: true,
      length: 4,
      defaultValue: code('38'),
    },
    'form',
  ),
  FormReset: scenario(
    {
      label: 'Verification code',
      name: 'code',
      length: 4,
      defaultValue: code('5276'),
    },
    'form',
  ),
  FormDisabledExclusion: scenario(
    {
      label: 'Verification code locked',
      name: 'code',
      disabled: true,
      defaultValue: code('021578'),
    },
    'form',
  ),
};
