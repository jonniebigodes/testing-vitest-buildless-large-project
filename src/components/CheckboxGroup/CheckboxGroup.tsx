import { useTheme } from '@emotion/react';
import { useEffect, useId, useRef, useState, type ReactNode } from 'react';
import Checkbox from '../Form/Checkbox';

export interface CheckboxGroupOption {
  value: string;
  label: ReactNode;
  disabled?: boolean;
}

export interface CheckboxGroupProps {
  label: string;
  options: readonly CheckboxGroupOption[];
  name?: string;
  value?: readonly string[];
  defaultValue?: readonly string[];
  onValueChange?: (value: string[]) => void;
  description?: string;
  error?: string;
  required?: boolean;
  disabled?: boolean;
  selectAllLabel?: string;
  orientation?: 'vertical' | 'horizontal';
  inverted?: boolean;
}

export default function CheckboxGroup({
  label, options, name, value, defaultValue = [], onValueChange, description,
  error, required = false, disabled = false, selectAllLabel,
  orientation = 'vertical', inverted = false,
}: CheckboxGroupProps) {
  const t = useTheme();
  const id = useId();
  const optionList = useRef<HTMLDivElement>(null);
  const [initial] = useState(() => [...defaultValue]);
  const [internal, setInternal] = useState(initial);
  const [attempted, setAttempted] = useState(false);
  const controlled = value !== undefined;
  const selected = new Set(value ?? internal);
  const enabled = options.filter(option => !option.disabled);
  const numberChecked = enabled.filter(option => selected.has(option.value)).length;
  const allChecked = enabled.length > 0 && numberChecked === enabled.length;
  const mixed = numberChecked > 0 && !allChecked;
  const missing = required && !disabled && enabled.length > 0 && numberChecked === 0;
  const requiredMessage = 'Select at least one option.';
  const message = error ?? (attempted && missing ? requiredMessage : undefined);
  const describedBy = [description && `${id}-hint`, message && `${id}-error`].filter(Boolean).join(' ');

  useEffect(() => {
    const anchor = optionList.current?.querySelector<HTMLInputElement>('input:not([disabled])');
    anchor?.setCustomValidity(missing ? requiredMessage : '');
    return () => anchor?.setCustomValidity('');
  }, [missing, options]);

  useEffect(() => {
    const form = optionList.current?.querySelector('input')?.form;
    function reset(event: Event) {
      queueMicrotask(() => {
        if (event.defaultPrevented) return;
        if (!controlled) setInternal(initial);
        setAttempted(false);
      });
    }
    form?.addEventListener('reset', reset);
    return () => form?.removeEventListener('reset', reset);
  }, [controlled, initial, options]);

  function update(next: Set<string>) {
    const values = options.filter(option => next.has(option.value)).map(option => option.value);
    if (!controlled) setInternal(values);
    onValueChange?.(values);
  }

  return (
    <fieldset
      disabled={disabled}
      aria-describedby={describedBy || undefined}
      aria-invalid={message ? true : undefined}
      onInvalid={() => setAttempted(true)}
      css={{ margin: 0, padding: 0, border: 0, minWidth: 0, color: inverted ? t.color.white : t.color.slate900, fontFamily: t.fontFamily.sans }}
    >
      <legend css={{ padding: 0, marginBlockEnd: t.spacing[2], fontWeight: t.fontWeight.semibold }}>
        {label}{required && <span aria-hidden="true"> *</span>}
      </legend>
      {description && <p id={`${id}-hint`} css={{ marginBlock: `0 ${t.spacing[2]}` }}>{description}</p>}
      {selectAllLabel && (
        <div css={{ marginBlockEnd: t.spacing[3], paddingBlockEnd: t.spacing[2], borderBottom: `1px solid ${t.color.slate400}` }}>
          <Checkbox
            checked={allChecked}
            indeterminate={mixed}
            disabled={disabled || enabled.length === 0}
            inverted={inverted}
            onCheckedChange={() => {
              const next = new Set(selected);
              for (const option of enabled) {
                if (allChecked) next.delete(option.value);
                else next.add(option.value);
              }
              update(next);
            }}
          >
            {selectAllLabel}
          </Checkbox>
        </div>
      )}
      <div ref={optionList} css={{ display: 'flex', flexWrap: 'wrap', flexDirection: orientation === 'vertical' ? 'column' : 'row', gap: t.spacing[2] }}>
        {options.map(option => (
          <Checkbox
            key={option.value}
            checked={selected.has(option.value)}
            name={name}
            value={option.value}
            disabled={disabled || option.disabled}
            inverted={inverted}
            onCheckedChange={({ checked }) => {
              const next = new Set(selected);
              if (checked) next.add(option.value);
              else next.delete(option.value);
              update(next);
            }}
          >
            {option.label}
          </Checkbox>
        ))}
      </div>
      {message && <p id={`${id}-error`} css={{ color: inverted ? t.color.pink200 : t.color.pink600, marginBlockEnd: 0 }}>{message}</p>}
    </fieldset>
  );
}
