import { useTheme } from '@emotion/react';
import {
  useEffect,
  useId,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from 'react';

export interface PinInputProps {
  label: ReactNode;
  description?: ReactNode;
  error?: ReactNode;
  length?: number;
  /** Values are ordered by slot. An empty string represents an empty slot. */
  value?: readonly string[];
  defaultValue?: readonly string[];
  onValueChange?: (value: string[]) => void;
  onComplete?: (code: string) => void;
  name?: string;
  form?: string;
  type?: 'numeric' | 'alphanumeric';
  placeholder?: string;
  autoComplete?: boolean;
  mask?: boolean;
  disabled?: boolean;
  readOnly?: boolean;
  required?: boolean;
  inverted?: boolean;
}

export default function PinInput({
  label,
  description,
  error,
  length = 6,
  value,
  defaultValue = [],
  onValueChange,
  onComplete,
  name,
  form,
  type = 'numeric',
  placeholder,
  autoComplete = false,
  mask = false,
  disabled = false,
  readOnly = false,
  required = false,
  inverted = false,
}: PinInputProps) {
  const theme = useTheme();
  const id = useId();
  const [initialValue] = useState(() => [...defaultValue]);
  const [internalValue, setInternalValue] = useState(initialValue);
  const inputs = useRef<Array<HTMLInputElement | null>>([]);
  const size = Number.isSafeInteger(length) && length > 0 ? length : 6;
  const sanitize = (text: string) =>
    text.replace(type === 'numeric' ? /[^0-9]/g : /[^a-z0-9]/gi, '');
  const slots = Array.from({ length: size }, (_, index) =>
    sanitize((value ?? internalValue)[index] ?? '').slice(0, 1),
  );
  const descriptionId = description ? `${id}-description` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  const detailIds =
    [descriptionId, errorId].filter(Boolean).join(' ') || undefined;
  const textColor = inverted ? theme.color.white : theme.color.slate800;
  const detailColor = inverted ? theme.color.slate300 : theme.color.slate600;
  const focusColor = inverted ? theme.color.blue300 : theme.color.blue600;
  const errorColor = inverted ? theme.color.pink200 : theme.color.pink600;

  const isControlled = value !== undefined;

  useEffect(() => {
    const owningForm = inputs.current[0]?.form;
    if (!owningForm || isControlled) return;
    const reset = (event: Event) =>
      queueMicrotask(() => {
        if (!event.defaultPrevented) setInternalValue(initialValue);
      });
    owningForm.addEventListener('reset', reset);
    return () => owningForm.removeEventListener('reset', reset);
  }, [form, initialValue, isControlled]);

  function focus(index: number) {
    inputs.current[Math.max(0, Math.min(index, size - 1))]?.focus();
  }

  function update(index: number, text: string) {
    if (disabled || readOnly) return;
    const characters = sanitize(text).slice(0, size - index);
    if (text && !characters) return;

    const next = [...slots];
    if (characters) {
      next.splice(index, characters.length, ...characters);
      focus(index + characters.length);
    } else {
      next[index] = '';
    }

    if (next.every((slot, slotIndex) => slot === slots[slotIndex])) return;
    if (!isControlled) setInternalValue(next);
    onValueChange?.([...next]);
    if (next.every(Boolean)) onComplete?.(next.join(''));
  }

  function handleKeyDown(
    event: KeyboardEvent<HTMLInputElement>,
    index: number,
  ) {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey)
      return;

    switch (event.key) {
      case 'ArrowLeft':
        event.preventDefault();
        focus(index - 1);
        break;
      case 'ArrowRight':
        event.preventDefault();
        focus(index + 1);
        break;
      case 'Home':
        event.preventDefault();
        focus(0);
        break;
      case 'End':
        event.preventDefault();
        focus(size - 1);
        break;
      case 'Backspace':
        if (!readOnly && !slots[index] && index > 0) {
          event.preventDefault();
          update(index - 1, '');
          focus(index - 1);
        }
        break;
    }
  }

  return (
    <fieldset
      disabled={disabled}
      aria-describedby={detailIds}
      aria-invalid={error ? true : undefined}
      css={{
        border: 0,
        padding: 0,
        margin: 0,
        minWidth: 0,
        color: textColor,
        fontFamily: theme.fontFamily.sans,
      }}
    >
      <legend
        css={{
          padding: 0,
          marginBottom: theme.spacing[2],
          fontWeight: theme.fontWeight.semibold,
        }}
      >
        {label}
        {required && (
          <span aria-hidden="true" css={{ color: errorColor }}>
            {' '}
            *
          </span>
        )}
      </legend>
      {description && (
        <p
          id={descriptionId}
          css={{
            color: detailColor,
            fontSize: theme.fontSize[14],
            margin: `0 0 ${theme.spacing[3]}`,
          }}
        >
          {description}
        </p>
      )}
      <div css={{ display: 'flex', flexWrap: 'wrap', gap: theme.spacing[2] }}>
        {slots.map((slot, index) => (
          <input
            key={index}
            ref={(input) => {
              inputs.current[index] = input;
            }}
            type={mask ? 'password' : 'text'}
            inputMode={type === 'numeric' ? 'numeric' : 'text'}
            autoComplete={autoComplete && index === 0 ? 'one-time-code' : 'off'}
            autoCapitalize="off"
            spellCheck={false}
            value={slot}
            form={form}
            required={required}
            readOnly={readOnly}
            placeholder={placeholder}
            aria-label={`Character ${index + 1} of ${size}`}
            aria-invalid={error ? true : undefined}
            onFocus={(event) => event.currentTarget.select()}
            onClick={(event) => event.currentTarget.select()}
            onChange={(event) => update(index, event.currentTarget.value)}
            onKeyDown={(event) => handleKeyDown(event, index)}
            onPaste={(event) => {
              event.preventDefault();
              const text = event.clipboardData.getData('text');
              if (text) update(index, text);
            }}
            css={{
              boxSizing: 'border-box',
              width: theme.spacing[12],
              height: theme.spacing[12],
              minWidth: 0,
              border: `1px solid ${error ? errorColor : inverted ? theme.color.slate500 : theme.color.slate400}`,
              borderRadius: theme.spacing[2],
              textAlign: 'center',
              backgroundColor: inverted
                ? theme.color.slate800
                : theme.color.white,
              color: textColor,
              fontFamily: theme.fontFamily.mono,
              fontSize: theme.fontSize[20],
              '&::placeholder': { color: detailColor, opacity: 1 },
              '&:focus-visible': {
                outline: `2px solid ${focusColor}`,
                outlineOffset: theme.spacing[0.5],
              },
              '&:disabled': { opacity: 0.65, cursor: 'not-allowed' },
            }}
          />
        ))}
      </div>
      {name && (
        <input
          type="hidden"
          name={name}
          value={slots.join('')}
          form={form}
          disabled={disabled}
        />
      )}
      {error && (
        <p
          id={errorId}
          css={{
            color: errorColor,
            fontSize: theme.fontSize[14],
            margin: `${theme.spacing[2]} 0 0`,
          }}
        >
          {error}
        </p>
      )}
    </fieldset>
  );
}
