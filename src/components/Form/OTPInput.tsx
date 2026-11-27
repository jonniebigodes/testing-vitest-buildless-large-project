import PinInput, { type PinInputProps } from './PinInput';

export interface OTPInputProps extends Omit<
  PinInputProps,
  'autoComplete' | 'label' | 'type'
> {
  label?: PinInputProps['label'];
  /** The format used by the provider to issue a one-time code. */
  format?: PinInputProps['type'];
}

export default function OTPInput({
  label = 'Verification code',
  name = 'otp',
  length = 6,
  format = 'numeric',
  required = true,
  ...props
}: OTPInputProps) {
  return (
    <PinInput
      {...props}
      label={label}
      name={name}
      length={length}
      type={format}
      required={required}
      autoComplete
    />
  );
}
