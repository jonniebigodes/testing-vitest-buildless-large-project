import { useTheme } from '@emotion/react';
import { useState, type ReactNode } from 'react';
import Form from './Form';
import OTPInput, { type OTPInputProps } from './OTPInput';
import PinInput, { type PinInputProps } from './PinInput';
import Radio, { type RadioProps } from './Radio';
import Select, { type SelectProps } from './Select';

export type FormScenarioMode = 'form' | 'controlled';
export type PinInputScenarioMode = FormScenarioMode | 'completion';

interface FormScenarioProps {
  children: ReactNode;
  inverted?: boolean;
  formName?: string;
}

export function FormScenario({
  children,
  inverted,
  formName,
}: FormScenarioProps) {
  const theme = useTheme();
  const [submittedValue, setSubmittedValue] = useState<string>();

  if (formName) {
    return (
      <Form
        inverted={inverted}
        onReset={() => setSubmittedValue(undefined)}
        onSubmit={(event) => {
          event.preventDefault();
          const value = new FormData(event.currentTarget).get(formName);
          setSubmittedValue(value === null ? '(none)' : String(value));
        }}
      >
        {children}
        <div css={{ display: 'flex', gap: theme.spacing[2] }}>
          <button type="submit">Submit</button>
          <button type="reset">Reset</button>
        </div>
        {submittedValue !== undefined && (
          <output>Submitted: {submittedValue}</output>
        )}
      </Form>
    );
  }

  return (
    <div
      css={{
        minWidth: theme.spacing[48],
        maxWidth: 480,
        display: 'grid',
        gap: theme.spacing[3],
        padding: theme.spacing[4],
        borderRadius: theme.spacing[2],
        backgroundColor: inverted ? theme.color.slate900 : theme.color.white,
        color: inverted ? theme.color.white : theme.color.slate800,
      }}
    >
      {children}
    </div>
  );
}

export function RadioExample({
  mode,
  ...props
}: RadioProps & { mode?: FormScenarioMode }) {
  const [selected, setSelected] = useState(props.value ?? '');
  return (
    <FormScenario
      inverted={props.inverted}
      formName={mode === 'form' ? props.name : undefined}
    >
      <Radio
        {...props}
        value={mode === 'controlled' ? selected : props.value}
        onValueChange={(value) => {
          if (mode === 'controlled') setSelected(value);
          props.onValueChange?.(value);
        }}
      />
      {mode === 'controlled' && (
        <output>Selected: {selected || '(none)'}</output>
      )}
    </FormScenario>
  );
}

export function PinInputExample({
  mode,
  ...props
}: PinInputProps & { mode?: PinInputScenarioMode }) {
  const [value, setValue] = useState(props.value ?? []);
  const [completeCode, setCompleteCode] = useState<string>();
  return (
    <FormScenario
      inverted={props.inverted}
      formName={mode === 'form' ? props.name : undefined}
    >
      <PinInput
        {...props}
        value={mode === 'controlled' ? value : props.value}
        onValueChange={(value) => {
          if (mode === 'controlled') setValue(value);
          props.onValueChange?.(value);
        }}
        onComplete={(code) => {
          if (mode === 'completion') setCompleteCode(code);
          props.onComplete?.(code);
        }}
      />
      {mode === 'controlled' && (
        <output>Code: {value.join('') || '(empty)'}</output>
      )}
      {mode === 'completion' && completeCode && (
        <output>Code entered: {completeCode}</output>
      )}
    </FormScenario>
  );
}

export function SelectExample({
  mode,
  ...props
}: SelectProps & { mode?: FormScenarioMode }) {
  const [selected, setSelected] = useState(props.value ?? '');
  return (
    <FormScenario
      inverted={props.inverted}
      formName={mode === 'form' ? props.name : undefined}
    >
      <Select
        {...props}
        value={mode === 'controlled' ? selected : props.value}
        onValueChange={(value) => {
          if (mode === 'controlled') setSelected(value);
          props.onValueChange?.(value);
        }}
      />
      {mode === 'controlled' && (
        <output>Selected: {selected || '(none)'}</output>
      )}
    </FormScenario>
  );
}

export function OTPInputExample({
  mode,
  ...props
}: OTPInputProps & { mode?: PinInputScenarioMode }) {
  const [value, setValue] = useState(props.value ?? []);
  const [completeCode, setCompleteCode] = useState<string>();
  return (
    <FormScenario
      inverted={props.inverted}
      formName={mode === 'form' ? (props.name ?? 'otp') : undefined}
    >
      <OTPInput
        {...props}
        value={mode === 'controlled' ? value : props.value}
        onValueChange={(next) => {
          if (mode === 'controlled') setValue(next);
          props.onValueChange?.(next);
        }}
        onComplete={(code) => {
          if (mode === 'completion') setCompleteCode(code);
          props.onComplete?.(code);
        }}
      />
      {mode === 'controlled' && (
        <output>Code: {value.join('') || '(empty)'}</output>
      )}
      {mode === 'completion' && completeCode && (
        <output>Code entered: {completeCode}</output>
      )}
    </FormScenario>
  );
}
