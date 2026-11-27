import { useTheme } from '@emotion/react';
import { useEffect, useId, useRef, useState, type ReactNode } from 'react';
import Label from '../Form/Label';

export interface ColorPreset {
  label: string;
  value: string;
}

export interface ColorpickerProps {
  label: string;
  description?: ReactNode;
  error?: ReactNode;
  id?: string;
  name?: string;
  form?: string;
  value?: string;
  defaultValue?: string;
  onValueChange?: (color: string) => void;
  disabled?: boolean;
  inverted?: boolean;
  showValue?: boolean;
  presets?: readonly ColorPreset[];
}

const DEFAULT_COLOR = '#000000';

function normalizeHex(value: string) {
  if (/^#[0-9a-f]{6}$/i.test(value)) return value.toLowerCase();
  if (/^#[0-9a-f]{3}$/i.test(value)) {
    return (
      '#' +
      [...value.slice(1).toLowerCase()].map((digit) => digit.repeat(2)).join('')
    );
  }
  return DEFAULT_COLOR;
}

export default function Colorpicker({
  label,
  description,
  error,
  id,
  name,
  form,
  value,
  defaultValue = DEFAULT_COLOR,
  onValueChange,
  disabled = false,
  inverted = false,
  showValue = true,
  presets = [],
}: ColorpickerProps) {
  const theme = useTheme();
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const input = useRef<HTMLInputElement>(null);
  const [initial] = useState(() => normalizeHex(defaultValue));
  const [localValue, setLocalValue] = useState(initial);
  const controlled = value !== undefined;
  const selected = value === undefined ? localValue : normalizeHex(value);
  const textColor = inverted ? theme.color.white : theme.color.slate800;
  const secondaryColor = inverted ? theme.color.slate300 : theme.color.slate600;
  const accentColor = inverted ? theme.color.blue300 : theme.color.blue600;
  const errorColor = inverted ? theme.color.pink200 : theme.color.pink600;
  const borderColor = error
    ? errorColor
    : inverted
      ? theme.color.slate500
      : theme.color.slate400;
  const descriptionId = description ? `${inputId}-description` : undefined;
  const errorId = error ? `${inputId}-error` : undefined;

  useEffect(() => {
    const owner = input.current?.form;
    if (!owner || controlled) return;
    const reset = (event: Event) =>
      queueMicrotask(() => {
        if (!event.defaultPrevented) setLocalValue(initial);
      });
    owner.addEventListener('reset', reset);
    return () => owner.removeEventListener('reset', reset);
  }, [controlled, form, initial]);

  function choose(next: string) {
    if (disabled || next === selected) return;
    if (!controlled) setLocalValue(next);
    onValueChange?.(next);
  }

  return (
    <div css={{ color: textColor, fontFamily: theme.fontFamily.sans }}>
      <Label htmlFor={inputId} inverted={inverted}>
        {label}
      </Label>
      <div
        css={{ display: 'flex', alignItems: 'center', gap: theme.spacing[3] }}
      >
        <input
          ref={input}
          id={inputId}
          type="color"
          name={name}
          form={form}
          disabled={disabled}
          value={selected}
          aria-invalid={error ? true : undefined}
          aria-describedby={
            [descriptionId, errorId].filter(Boolean).join(' ') || undefined
          }
          onChange={(event) => choose(event.currentTarget.value)}
          css={{
            width: theme.spacing[12],
            height: theme.spacing[8],
            padding: theme.spacing[0.5],
            border: `1px solid ${borderColor}`,
            borderRadius: theme.spacing[1],
            backgroundColor: inverted
              ? theme.color.slate800
              : theme.color.white,
            opacity: disabled ? 0.65 : 1,
            cursor: disabled ? 'not-allowed' : 'pointer',
            '&:focus-visible': {
              outline: `2px solid ${accentColor}`,
              outlineOffset: theme.spacing[0.5],
            },
          }}
        />
        {showValue && (
          <span
            css={{
              fontFamily: theme.fontFamily.mono,
              fontSize: theme.fontSize[14],
            }}
          >
            {selected}
          </span>
        )}
      </div>
      {description && (
        <p
          id={descriptionId}
          css={{
            color: secondaryColor,
            fontSize: theme.fontSize[14],
            margin: `${theme.spacing[2]} 0 0`,
          }}
        >
          {description}
        </p>
      )}
      {presets.length > 0 && (
        <div
          role="group"
          aria-label={`${label} presets`}
          css={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: theme.spacing[2],
            marginTop: theme.spacing[3],
          }}
        >
          {presets.map((preset) => {
            const color = normalizeHex(preset.value);
            const pressed = selected === color;
            return (
              <button
                type="button"
                key={preset.value}
                aria-label={preset.label}
                title={preset.label}
                aria-pressed={pressed}
                disabled={disabled}
                onClick={() => choose(color)}
                css={{
                  width: theme.spacing[6],
                  height: theme.spacing[6],
                  padding: 0,
                  borderRadius: '50%',
                  border: `1px solid ${borderColor}`,
                  backgroundColor: color,
                  cursor: disabled ? 'not-allowed' : 'pointer',
                  outline: pressed ? `2px solid ${accentColor}` : undefined,
                  outlineOffset: theme.spacing[0.5],
                  '&:focus-visible': { outline: `2px dashed ${accentColor}` },
                }}
              />
            );
          })}
        </div>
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
    </div>
  );
}
