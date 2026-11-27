import { useTheme } from '@emotion/react';
import { useEffect, useId, useRef, useState } from 'react';
import Input from './Input';
import Label from './Label';

export interface SearchFieldProps {
  label: string;
  name?: string;
  id?: string;
  value?: string;
  defaultValue?: string;
  onValueChange?: (query: string) => void;
  onSearch?: (query: string) => void;
  onClear?: () => void;
  placeholder?: string;
  description?: string;
  error?: string;
  clearLabel?: string;
  submitLabel?: string;
  disabled?: boolean;
  readOnly?: boolean;
  required?: boolean;
  inverted?: boolean;
}

export default function SearchField({
  label, name, id: suppliedId, value, defaultValue = '', onValueChange, onSearch,
  onClear, placeholder, description, error, clearLabel = 'Clear search', submitLabel,
  disabled = false, readOnly = false, required = false, inverted = false,
}: SearchFieldProps) {
  const t = useTheme();
  const generated = useId();
  const id = suppliedId ?? generated;
  const input = useRef<HTMLInputElement>(null);
  const [initial] = useState(defaultValue);
  const [internal, setInternal] = useState(initial);
  const query = value ?? internal;
  const controlled = value !== undefined;
  const describedBy = [description && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(' ');

  useEffect(() => {
    const form = input.current?.form;
    function reset(event: Event) {
      queueMicrotask(() => {
        if (!controlled && !event.defaultPrevented) setInternal(initial);
      });
    }
    form?.addEventListener('reset', reset);
    return () => form?.removeEventListener('reset', reset);
  }, [controlled, initial]);

  function update(next: string) {
    if (!controlled) setInternal(next);
    onValueChange?.(next);
  }

  function clear() {
    update('');
    onClear?.();
    input.current?.focus();
  }

  function search() {
    if (input.current?.reportValidity()) onSearch?.(query);
  }

  const buttonStyle = {
    color: inverted ? t.color.white : t.color.slate900,
    backgroundColor: inverted ? t.color.slate800 : t.color.slate100,
    border: `1px solid ${t.color.slate400}`,
    borderRadius: t.spacing[2],
    font: 'inherit',
    paddingInline: t.spacing[2],
    minHeight: t.spacing[8],
    cursor: 'pointer',
    '&:disabled': { opacity: 0.55, cursor: 'not-allowed' },
  };

  return (
    <div css={{ width: 'min(25rem, 85vw)', fontFamily: t.fontFamily.sans, color: inverted ? t.color.white : t.color.slate900 }}>
      <Label htmlFor={id} inverted={inverted}>{label}</Label>
      <div css={{ display: 'flex', flexWrap: 'wrap', gap: t.spacing[1] }}>
        <div css={{ display: 'flex', flex: '1 1 10rem', minWidth: 0, alignItems: 'center', position: 'relative' }}>
          <Input
            ref={input}
            id={id}
            name={name}
            type="search"
            value={query}
            placeholder={placeholder}
            required={required}
            disabled={disabled}
            readOnly={readOnly}
            inverted={inverted}
            aria-invalid={error ? true : undefined}
            aria-describedby={describedBy || undefined}
            onChange={event => update(event.currentTarget.value)}
            onKeyDown={event => {
              if (event.nativeEvent.isComposing) return;
              if (event.key === 'Escape' && query && !readOnly) {
                event.preventDefault();
                event.stopPropagation();
                clear();
              }
              if (event.key === 'Enter' && onSearch) {
                event.preventDefault();
                search();
              }
            }}
            css={{ boxSizing: 'border-box', paddingInlineEnd: query && !disabled && !readOnly ? t.spacing[10] : undefined, '&::-webkit-search-cancel-button': { display: 'none' } }}
          />
          {query && !disabled && !readOnly && (
            <button type="button" aria-label={clearLabel} onClick={clear} css={{
              ...buttonStyle, position: 'absolute', insetInlineEnd: t.spacing[1],
              minHeight: t.spacing[6], border: 0, background: 'transparent',
            }}>
              <span aria-hidden="true">×</span>
            </button>
          )}
        </div>
        {submitLabel && <button type={onSearch ? 'button' : 'submit'} disabled={disabled} onClick={onSearch ? search : undefined} css={buttonStyle}>{submitLabel}</button>}
      </div>
      {description && <p id={`${id}-hint`} css={{ marginBlock: t.spacing[1] }}>{description}</p>}
      {error && <p id={`${id}-error`} css={{ color: inverted ? t.color.pink200 : t.color.pink600 }}>{error}</p>}
    </div>
  );
}
