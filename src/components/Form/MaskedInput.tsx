import { useTheme } from '@emotion/react';
import { useEffect, useId, useRef, useState } from 'react';
import Input from './Input';
import Label from './Label';

const patterns: Record<string, RegExp> = {
  '#': /^[0-9]$/,
  A: /^[A-Za-z]$/,
  '*': /^[A-Za-z0-9]$/,
};

function parseMask(mask: string) {
  const slots: { prefix: string; accepts: RegExp }[] = [];
  let literal = '';
  for (const character of mask) {
    if (Object.hasOwn(patterns, character)) {
      slots.push({ prefix: literal, accepts: patterns[character] });
      literal = '';
    } else {
      literal += character;
    }
  }
  return { slots, suffix: literal };
}

function normalize(value: string, slots: ReturnType<typeof parseMask>['slots']) {
  let raw = '';
  for (const character of value) {
    const slot = slots[raw.length];
    if (!slot) break;
    if (slot.accepts.test(character)) raw += character;
  }
  return raw;
}

function format(value: string, { slots, suffix }: ReturnType<typeof parseMask>) {
  let display = '';
  const positions: number[] = [];
  for (const [index, character] of [...value].entries()) {
    display += slots[index].prefix;
    positions.push(display.length);
    display += character;
  }
  if (value && value.length === slots.length) display += suffix;
  return { display, positions };
}

function normalizeInsertion(value: string, slots: ReturnType<typeof parseMask>['slots'], suffix: string) {
  let raw = '';
  let position = 0;
  for (const slot of slots) {
    if (value.startsWith(slot.prefix, position)) position += slot.prefix.length;
    const character = value[position];
    if (!character || !slot.accepts.test(character)) break;
    raw += character;
    position++;
  }
  // Accept an exact formatted value without treating literal letters as editable input.
  return format(raw, { slots, suffix }).display === value ? raw : normalize(value, slots);
}

function getEdit(previous: string, next: string, caret: number) {
  let suffix = 0;
  while (suffix < previous.length && suffix < next.length - caret &&
    previous[previous.length - suffix - 1] === next[next.length - suffix - 1]) suffix++;
  let start = 0;
  while (start < caret && start < previous.length - suffix && previous[start] === next[start]) start++;
  return { start, end: previous.length - suffix, inserted: next.slice(start, next.length - suffix) };
}

export interface MaskedInputProps {
  label: string;
  /** Use # for digits, A for letters and * for alphanumeric positions. Other characters are literals. */
  mask: string;
  name?: string;
  /** Unformatted characters. The named form field submits this same raw value. */
  value?: string;
  defaultValue?: string;
  onValueChange?: (raw: string, formatted: string) => void;
  placeholder?: string;
  description?: string;
  error?: string;
  incompleteMessage?: string;
  required?: boolean;
  disabled?: boolean;
  readOnly?: boolean;
  inverted?: boolean;
}

export default function MaskedInput({
  label, mask, name, value, defaultValue = '', onValueChange, placeholder, description,
  error, incompleteMessage = 'Complete the field in the expected format.',
  required = false, disabled = false, readOnly = false, inverted = false,
}: MaskedInputProps) {
  const t = useTheme();
  const id = useId();
  const input = useRef<HTMLInputElement>(null);
  const [initial] = useState(defaultValue);
  const [internal, setInternal] = useState(initial);
  const [attempted, setAttempted] = useState(false);
  const pattern = parseMask(mask);
  const controlled = value !== undefined;
  const raw = normalize(value ?? internal, pattern.slots);
  const formatted = format(raw, pattern);
  const incomplete = raw.length > 0 && raw.length < pattern.slots.length;
  const message = error ?? (attempted && incomplete && !disabled && !readOnly ? incompleteMessage : undefined);
  const describedBy = [description && `${id}-hint`, message && `${id}-error`].filter(Boolean).join(' ');

  useEffect(() => {
    input.current?.setCustomValidity(incomplete && !disabled && !readOnly ? incompleteMessage : '');
  }, [incomplete, disabled, readOnly, incompleteMessage]);

  useEffect(() => {
    const form = input.current?.form;
    function reset(event: Event) {
      queueMicrotask(() => {
        if (event.defaultPrevented) return;
        if (!controlled) setInternal(initial);
        setAttempted(false);
      });
    }
    form?.addEventListener('reset', reset);
    return () => form?.removeEventListener('reset', reset);
  }, [controlled, initial]);

  function replace(start: number, end: number, inserted: string) {
    const prefix = raw.slice(0, start);
    const accepted = normalizeInsertion(inserted, pattern.slots.slice(start), pattern.suffix);
    if (inserted && !accepted) return;
    const next = normalize(prefix + accepted + raw.slice(end), pattern.slots);
    const result = format(next, pattern);
    const caretIndex = start + accepted.length;
    const position = caretIndex === 0 ? 0 : (result.positions[caretIndex - 1] ?? result.display.length - 1) + 1;
    if (next !== raw) {
      if (!controlled) setInternal(next);
      onValueChange?.(next, result.display);
    }
    queueMicrotask(() => {
      const field = input.current;
      if (field && field === document.activeElement) field.setSelectionRange(position, position);
    });
  }

  const slotBefore = (position: number) => formatted.positions.filter(offset => offset < position).length;

  return (
    <div css={{ width: 'min(24rem, 85vw)', fontFamily: t.fontFamily.sans, color: inverted ? t.color.white : t.color.slate900 }}>
      <Label htmlFor={id} inverted={inverted}>{label}</Label>
      <Input
        ref={input}
        id={id}
        value={formatted.display}
        placeholder={placeholder}
        inputMode={pattern.slots.every(slot => slot.accepts === patterns['#']) ? 'numeric' : 'text'}
        autoComplete="off"
        required={required}
        disabled={disabled}
        readOnly={readOnly}
        inverted={inverted}
        aria-invalid={message ? true : undefined}
        aria-describedby={describedBy || undefined}
        onBlur={() => setAttempted(true)}
        onInvalid={() => setAttempted(true)}
        onChange={event => {
          const field = event.currentTarget;
          const edit = getEdit(formatted.display, field.value, field.selectionStart ?? field.value.length);
          replace(slotBefore(edit.start), slotBefore(edit.end), edit.inserted);
        }}
        onPaste={event => {
          if (disabled || readOnly) return;
          const { selectionStart, selectionEnd } = event.currentTarget;
          const text = event.clipboardData.getData('text');
          if (selectionStart === null || selectionEnd === null || !text) return;
          event.preventDefault();
          replace(slotBefore(selectionStart), slotBefore(selectionEnd), text);
        }}
        onKeyDown={event => {
          if (disabled || readOnly || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
          const caret = event.currentTarget.selectionStart;
          if (caret === null || caret !== event.currentTarget.selectionEnd) return;
          if (event.key === 'Backspace' && caret > 0 && !formatted.positions.includes(caret - 1)) {
            const previous = formatted.positions.findLastIndex(position => position < caret);
            if (previous < 0) return;
            event.preventDefault();
            replace(previous, previous + 1, '');
          }
          if (event.key === 'Delete' && !formatted.positions.includes(caret)) {
            const next = formatted.positions.findIndex(position => position > caret);
            if (next < 0) return;
            event.preventDefault();
            replace(next, next + 1, '');
          }
        }}
        css={{ boxSizing: 'border-box' }}
      />
      {name && <input type="hidden" name={name} value={raw} disabled={disabled} />}
      {description && <p id={`${id}-hint`} css={{ marginBlock: t.spacing[1] }}>{description}</p>}
      {message && <p id={`${id}-error`} css={{ color: inverted ? t.color.pink200 : t.color.pink600 }}>{message}</p>}
    </div>
  );
}
