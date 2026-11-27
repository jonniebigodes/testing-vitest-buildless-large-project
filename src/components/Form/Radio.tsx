import { useTheme } from '@emotion/react';
import { useId, type ReactNode } from 'react';

export interface RadioOption {
  value: string;
  label: ReactNode;
  description?: ReactNode;
  disabled?: boolean;
}

export interface RadioProps {
  label: ReactNode;
  options: readonly RadioOption[];
  description?: ReactNode;
  error?: ReactNode;
  name?: string;
  form?: string;
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  required?: boolean;
  disabled?: boolean;
  inverted?: boolean;
  orientation?: 'vertical' | 'horizontal';
}

export default function Radio({
  label,
  options,
  description,
  error,
  name,
  form,
  value,
  defaultValue,
  onValueChange,
  required = false,
  disabled = false,
  inverted = false,
  orientation = 'vertical',
}: RadioProps) {
  const theme = useTheme();
  const id = useId();
  const descriptionId = description ? `${id}-description` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  const detailIds =
    [descriptionId, errorId].filter(Boolean).join(' ') || undefined;
  const textColor = inverted ? theme.color.white : theme.color.slate800;
  const detailColor = inverted ? theme.color.slate300 : theme.color.slate600;
  const accentColor = inverted ? theme.color.blue300 : theme.color.blue600;
  const errorColor = inverted ? theme.color.pink200 : theme.color.pink600;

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
      <div
        css={{
          display: 'flex',
          flexDirection: orientation === 'horizontal' ? 'row' : 'column',
          flexWrap: 'wrap',
          gap: theme.spacing[3],
        }}
      >
        {options.map((option, index) => {
          const optionId = `${id}-${index}`;
          const optionDescriptionId = option.description
            ? `${optionId}-description`
            : undefined;
          return (
            <div
              key={option.value}
              css={{
                display: 'grid',
                gridTemplateColumns: 'auto minmax(0, 1fr)',
                alignItems: 'start',
                gap: `${theme.spacing[1]} ${theme.spacing[2]}`,
                opacity: disabled || option.disabled ? 0.65 : 1,
              }}
            >
              <input
                id={optionId}
                type="radio"
                name={name ?? id}
                form={form}
                value={option.value}
                checked={
                  value === undefined ? undefined : value === option.value
                }
                defaultChecked={
                  value === undefined
                    ? defaultValue === option.value
                    : undefined
                }
                disabled={option.disabled}
                required={required}
                aria-describedby={optionDescriptionId}
                onChange={() => onValueChange?.(option.value)}
                css={{
                  width: theme.spacing[4],
                  height: theme.spacing[4],
                  margin: `${theme.spacing[0.5]} 0 0`,
                  accentColor,
                  cursor:
                    disabled || option.disabled ? 'not-allowed' : 'pointer',
                  '&:focus-visible': {
                    outline: `2px solid ${accentColor}`,
                    outlineOffset: theme.spacing[0.5],
                  },
                }}
              />
              <label
                htmlFor={optionId}
                css={{
                  fontSize: theme.fontSize[14],
                  cursor:
                    disabled || option.disabled ? 'not-allowed' : 'pointer',
                }}
              >
                {option.label}
              </label>
              {option.description && (
                <span
                  id={optionDescriptionId}
                  css={{
                    gridColumn: 2,
                    color: detailColor,
                    fontSize: theme.fontSize[12],
                  }}
                >
                  {option.description}
                </span>
              )}
            </div>
          );
        })}
      </div>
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
