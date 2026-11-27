import type { OTPInputProps } from './OTPInput';
import type { PinInputScenarioMode } from './FormScenario';

const code = (value: string) =>
  [...value].map((character) => (character === ' ' ? '' : character));
const fixture = (props: OTPInputProps, mode?: PinInputScenarioMode) => ({
  props,
  mode,
});

export const otpScenarios = {
  Default: fixture({}),
  ThreeDigitCode: fixture({ label: 'Short verification code', length: 3 }),
  FourDigitCode: fixture({ label: 'ATM confirmation code', length: 4 }),
  FiveDigitCode: fixture({ label: 'Email confirmation code', length: 5 }),
  SevenDigitCode: fixture({ label: 'Backup sign-in code', length: 7 }),
  EightDigitCode: fixture({ label: 'Recovery code', length: 8 }),
  TenCharacterBackup: fixture({
    label: 'Recovery code',
    length: 10,
    format: 'alphanumeric',
    defaultValue: code('GX0W75FJ83'),
  }),
  OneDigitApproval: fixture({ label: 'Approval digit', length: 1 }),
  TwoDigitChallenge: fixture({ label: 'Device challenge', length: 2 }),
  SMSCode: fixture({
    label: 'SMS verification',
    description: 'Use the code sent to the phone number ending in 42.',
  }),
  EmailCode: fixture({
    label: 'Email verification',
    description: 'Enter the latest code from your inbox.',
  }),
  AuthenticatorApp: fixture({
    label: 'Authenticator code',
    description: 'Use the current code shown in your authenticator app.',
  }),
  OptionalCode: fixture({ label: 'Temporary access code', required: false }),
  RequiredCode: fixture({
    label: 'Confirm your identity',
    required: true,
    length: 4,
  }),
  CompleteCode: fixture({
    label: 'Confirmation code',
    defaultValue: code('534851'),
  }),
  PartialCode: fixture({
    label: 'Confirmation code',
    defaultValue: code('594'),
  }),
  LeadingZeros: fixture({
    label: 'Security code',
    defaultValue: code('002148'),
  }),
  EmptyInterior: fixture({
    label: 'Recovery code',
    defaultValue: code('3 5178'),
  }),
  Masked: fixture({ label: 'Secure passcode', mask: true }),
  MaskedPartial: fixture({
    label: 'Secure passcode',
    mask: true,
    defaultValue: code('41'),
  }),
  MaskedComplete: fixture({
    label: 'Secure passcode',
    mask: true,
    defaultValue: code('683108'),
  }),
  WithDotPlaceholder: fixture({ label: 'Confirmation code', placeholder: '·' }),
  WithDashPlaceholder: fixture({
    label: 'Confirmation code',
    placeholder: '–',
  }),
  AlphaNumeric: fixture({
    label: 'Recovery code',
    format: 'alphanumeric',
    length: 8,
  }),
  MixedCase: fixture({
    label: 'Case-sensitive backup code',
    format: 'alphanumeric',
    defaultValue: code('t7B82m'),
  }),
  AlphaNumericMasked: fixture({
    label: 'Private backup code',
    length: 8,
    format: 'alphanumeric',
    mask: true,
    defaultValue: code('A6C0Z91h'),
  }),
  Inverted: fixture({ label: 'Verification code', inverted: true }),
  InvertedPrefilled: fixture({
    label: 'Verification code',
    inverted: true,
    defaultValue: code('758391'),
  }),
  InvertedMasked: fixture({
    label: 'Confirm device',
    inverted: true,
    mask: true,
    defaultValue: code('83'),
  }),
  InvertedPlaceholder: fixture({
    label: 'Verification code',
    inverted: true,
    placeholder: '·',
  }),
  Disabled: fixture({ label: 'Verification unavailable', disabled: true }),
  DisabledPrefilled: fixture({
    label: 'Verification unavailable',
    disabled: true,
    defaultValue: code('855194'),
  }),
  ReadOnly: fixture({
    label: 'Saved security code',
    readOnly: true,
    defaultValue: code('401638'),
  }),
  ReadOnlyMasked: fixture({
    label: 'Saved security code',
    readOnly: true,
    mask: true,
    defaultValue: code('831593'),
  }),
  ExpiredCode: fixture({
    label: 'Verification code',
    error: 'This code expired. Request a new code.',
    defaultValue: code('051784'),
  }),
  InvalidCode: fixture({
    label: 'Verification code',
    error: 'Check the code and try again.',
    defaultValue: code('316921'),
  }),
  InvertedError: fixture({
    label: 'Verification code',
    error: 'This code was already used.',
    inverted: true,
    defaultValue: code('246081'),
  }),
  DescriptionAndError: fixture({
    label: 'SMS verification',
    description: 'Use the latest message on your phone.',
    error: 'Enter all six characters.',
    defaultValue: code('84'),
  }),
  LocalizedLabel: fixture({
    label: 'Código de verificação',
    description: 'Introduza o código de seis dígitos.',
  }),
  ControlledEmpty: fixture(
    { label: 'Controlled verification code', value: [] },
    'controlled',
  ),
  ControlledPartial: fixture(
    { label: 'Controlled verification code', value: code('14') },
    'controlled',
  ),
  ControlledComplete: fixture(
    { label: 'Controlled verification code', value: code('310594') },
    'controlled',
  ),
  CompleteByTyping: fixture(
    { label: 'Guest verification code', length: 4 },
    'completion',
  ),
  PasteFormattedCode: fixture(
    { label: 'Paste your verification code' },
    'completion',
  ),
  PasteAlphanumericCode: fixture(
    { label: 'Paste your recovery code', length: 8, format: 'alphanumeric' },
    'completion',
  ),
  RejectLetters: fixture({ label: 'Numbers only', length: 4 }),
  KeyboardEditing: fixture({
    label: 'Correct the verification code',
    length: 4,
    defaultValue: code('123'),
  }),
  DefaultNameSubmission: fixture({ defaultValue: code('001452') }, 'form'),
  RequiredFormValidation: fixture(
    {
      label: 'Confirm device',
      name: 'security',
      length: 4,
      defaultValue: code('37'),
    },
    'form',
  ),
  FormReset: fixture(
    {
      label: 'Reset code',
      name: 'security',
      length: 4,
      defaultValue: code('3168'),
    },
    'form',
  ),
};
