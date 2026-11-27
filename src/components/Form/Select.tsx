import { useTheme } from '@emotion/react';
import { useId, type ReactNode, type SelectHTMLAttributes } from 'react';
import Label from './Label';

export interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface SelectOptionGroup {
  label: string;
  options: readonly SelectOption[];
  disabled?: boolean;
}

export interface SelectProps extends Omit<
  SelectHTMLAttributes<HTMLSelectElement>,
  'children' | 'defaultValue' | 'multiple' | 'size' | 'value'
> {
  label: ReactNode;
  options: readonly (SelectOption | SelectOptionGroup)[];
  description?: ReactNode;
  error?: ReactNode;
  placeholder?: string;
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  inverted?: boolean;
  size?: 'small' | 'medium' | 'large';
}

function renderOption(option: SelectOption) {
  return (
    <option key={option.value} value={option.value} disabled={option.disabled}>
      {option.label}
    </option>
  );
}

export default function Select({
  label,
  options,
  description,
  error,
  placeholder,
  value,
  defaultValue,
  onChange,
  onValueChange,
  inverted = false,
  size = 'medium',
  id,
  disabled,
  required,
  'aria-describedby': describedBy,
  'aria-invalid': ariaInvalid,
  ...props
}: SelectProps) {
  const theme = useTheme();
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const descriptionId = description ? `${inputId}-description` : undefined;
  const errorId = error ? `${inputId}-error` : undefined;
  const detailIds =
    [describedBy, descriptionId, errorId].filter(Boolean).join(' ') ||
    undefined;
  const focusColor = inverted ? theme.color.blue300 : theme.color.blue600;
  const detailColor = inverted ? theme.color.slate300 : theme.color.slate600;
  const errorColor = inverted ? theme.color.pink200 : theme.color.pink600;
  const minHeight = {
    small: theme.spacing[8],
    medium: theme.spacing[10],
    large: theme.spacing[12],
  }[size];

  return (
    <div css={{ fontFamily: theme.fontFamily.sans, minWidth: 0 }}>
      <Label htmlFor={inputId} inverted={inverted}>
        {label}
        {required && (
          <span aria-hidden="true" css={{ color: errorColor }}>
            {' '}
            *
          </span>
        )}
      </Label>
      <select
        {...props}
        id={inputId}
        disabled={disabled}
        required={required}
        value={value}
        defaultValue={
          value === undefined
            ? (defaultValue ?? (placeholder ? '' : undefined))
            : undefined
        }
        aria-describedby={detailIds}
        aria-invalid={error ? true : ariaInvalid}
        onChange={(event) => {
          onChange?.(event);
          onValueChange?.(event.currentTarget.value);
        }}
        css={{
          display: 'block',
          width: '100%',
          minHeight,
          boxSizing: 'border-box',
          border: `1px solid ${error ? errorColor : inverted ? theme.color.slate500 : theme.color.slate400}`,
          borderRadius: theme.spacing[2],
          padding: `${theme.spacing[1]} ${theme.spacing[2]}`,
          backgroundColor: inverted ? theme.color.slate800 : theme.color.white,
          color: inverted ? theme.color.white : theme.color.slate800,
          colorScheme: inverted ? 'dark' : 'light',
          fontFamily: 'inherit',
          fontSize: size === 'large' ? theme.fontSize[16] : theme.fontSize[14],
          cursor: disabled ? 'not-allowed' : 'pointer',
          opacity: disabled ? 0.65 : 1,
          '&:focus-visible': {
            outline: `2px solid ${focusColor}`,
            outlineOffset: theme.spacing[0.5],
          },
        }}
      >
        {placeholder && (
          <option value="" disabled>
            {placeholder}
          </option>
        )}
        {options.map((item) =>
          'options' in item ? (
            <optgroup
              key={item.label}
              label={item.label}
              disabled={item.disabled}
            >
              {item.options.map(renderOption)}
            </optgroup>
          ) : (
            renderOption(item)
          ),
        )}
      </select>
      {description && (
        <p
          id={descriptionId}
          css={{
            color: detailColor,
            fontSize: theme.fontSize[14],
            margin: `${theme.spacing[2]} 0 0`,
          }}
        >
          {description}
        </p>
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
