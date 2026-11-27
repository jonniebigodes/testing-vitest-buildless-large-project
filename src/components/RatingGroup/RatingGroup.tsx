import { useTheme } from "@emotion/react";
import { useId, useState } from "react";

export interface RatingGroupProps {
  label: string;
  count?: number;
  value?: number;
  defaultValue?: number;
  onValueChange?: (value: number) => void;
  name?: string;
  disabled?: boolean;
  required?: boolean;
  showValue?: boolean;
  size?: "small" | "medium" | "large";
  shape?: "star" | "heart" | "circle";
  color?: "yellow" | "blue" | "pink" | "purple";
}

const symbols = {
  star: { empty: "☆", filled: "★" },
  heart: { empty: "♡", filled: "♥" },
  circle: { empty: "○", filled: "●" },
};

const itemSizes = {
  small: { space: 6, font: 16 },
  medium: { space: 8, font: 20 },
  large: { space: 10, font: 24 },
} as const;

function RatingGroup({
  label,
  count = 5,
  value,
  defaultValue = 0,
  onValueChange,
  name,
  disabled = false,
  required = false,
  showValue = false,
  size = "medium",
  shape = "star",
  color = "yellow",
}: RatingGroupProps) {
  const theme = useTheme();
  const id = useId();
  const [internalValue, setInternalValue] = useState(defaultValue);
  const itemCount = Number.isFinite(count) ? Math.max(1, Math.floor(count)) : 5;
  const requestedValue = value ?? internalValue;
  const selectedValue = Number.isFinite(requestedValue)
    ? Math.min(itemCount, Math.max(0, Math.round(requestedValue)))
    : 0;
  const tone = theme.color[`${color}300`];
  const itemSize = itemSizes[size];

  function select(option: number) {
    if (value === undefined) setInternalValue(option);
    onValueChange?.(option);
  }

  return (
    <fieldset
      disabled={disabled}
      css={{
        minWidth: 0,
        margin: 0,
        padding: 0,
        border: 0,
        fontFamily: theme.fontFamily.sans,
        color: theme.color.slate900,
        opacity: disabled ? 0.65 : 1,
      }}
    >
      <legend
        css={{
          marginBottom: theme.spacing[2],
          padding: 0,
          fontSize: theme.fontSize[14],
          fontWeight: theme.fontWeight.semibold,
        }}
      >
        {label}
        {required && <span aria-hidden="true"> *</span>}
      </legend>
      <div css={{ display: "flex", flexWrap: "wrap", gap: theme.spacing[1] }}>
        {Array.from({ length: itemCount }, (_, index) => {
          const option = index + 1;
          const filled = option <= selectedValue;

          return (
            <label
              key={option}
              css={{
                display: "grid",
                position: "relative",
                width: theme.spacing[itemSize.space],
                height: theme.spacing[itemSize.space],
              }}
            >
              <input
                type="radio"
                name={name ?? id}
                value={option}
                checked={option === selectedValue}
                required={required}
                onChange={() => select(option)}
                aria-label={`${option} of ${itemCount}`}
                css={{
                  position: "absolute",
                  inset: 0,
                  width: "100%",
                  height: "100%",
                  margin: 0,
                  opacity: 0,
                  cursor: disabled ? "not-allowed" : "pointer",
                  "&:enabled:hover + span": {
                    borderColor: theme.color.slate500,
                  },
                  "&:focus-visible + span": {
                    outline: `2px solid ${theme.color.blue600}`,
                    outlineOffset: 2,
                  },
                }}
              />
              <span
                aria-hidden="true"
                css={{
                  display: "grid",
                  placeItems: "center",
                  pointerEvents: "none",
                  boxSizing: "border-box",
                  border: `1px solid ${filled ? tone : theme.color.slate400}`,
                  borderRadius: theme.spacing[1],
                  color: theme.color.slate900,
                  backgroundColor: filled ? tone : theme.color.slate50,
                  fontSize: theme.fontSize[itemSize.font],
                  lineHeight: 1,
                }}
              >
                {symbols[shape][filled ? "filled" : "empty"]}
              </span>
            </label>
          );
        })}
      </div>
      {showValue && (
        <div
          aria-hidden="true"
          css={{
            marginTop: theme.spacing[2],
            color: theme.color.slate700,
            fontSize: theme.fontSize[12],
          }}
        >
          {selectedValue} / {itemCount}
        </div>
      )}
    </fieldset>
  );
}

export default RatingGroup;
