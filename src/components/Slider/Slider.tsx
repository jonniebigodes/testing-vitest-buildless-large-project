import { useTheme } from "@emotion/react";
import { useId, useState } from "react";

export interface SliderProps {
  label: string;
  min?: number;
  max?: number;
  step?: number;
  value?: number;
  defaultValue?: number;
  onValueChange?: (value: number) => void;
  name?: string;
  disabled?: boolean;
  orientation?: "horizontal" | "vertical";
  size?: "small" | "medium" | "large";
  color?: "blue" | "green" | "pink" | "purple";
  showValue?: boolean;
  showBounds?: boolean;
  unit?: string;
}

const sizes = { small: 32, medium: 40, large: 48 } as const;

function Slider({
  label,
  min = 0,
  max = 100,
  step = 1,
  value,
  defaultValue,
  onValueChange,
  name,
  disabled = false,
  orientation = "horizontal",
  size = "medium",
  color = "blue",
  showValue = false,
  showBounds = false,
  unit = "",
}: SliderProps) {
  const theme = useTheme();
  const id = useId();
  const lower = Number.isFinite(min) ? min : 0;
  const upper = Number.isFinite(max)
    ? Math.max(lower, max)
    : Math.max(lower, 100);
  const increment = Number.isFinite(step) && step > 0 ? step : 1;
  const midpoint = lower + (upper - lower) / 2;
  const [internalValue, setInternalValue] = useState(defaultValue ?? midpoint);
  const requestedValue = value ?? internalValue;
  const finiteValue = Number.isFinite(requestedValue)
    ? requestedValue
    : midpoint;
  const ratio =
    (Math.max(lower, Math.min(upper, finiteValue)) - lower) / increment;
  const lastStep = Math.floor(
    Number(((upper - lower) / increment).toPrecision(15)),
  );
  const steps = Math.min(lastStep, Math.round(Number(ratio.toPrecision(15))));
  const normalizedValue = Number((lower + steps * increment).toPrecision(15));
  const vertical = orientation === "vertical";
  const length = theme.spacing[sizes[size]];
  const accent = theme.color[`${color}600`];
  const displayValue = `${normalizedValue}${unit}`;

  function changeValue(next: number) {
    if (value === undefined) setInternalValue(next);
    onValueChange?.(next);
  }

  return (
    <div
      css={{
        display: "grid",
        gridTemplateColumns: "minmax(0, 1fr)",
        justifyItems: vertical ? "center" : "stretch",
        gap: theme.spacing[2],
        width: vertical ? "max-content" : length,
        maxWidth: "100%",
        color: theme.color.slate900,
        fontFamily: theme.fontFamily.sans,
        opacity: disabled ? 0.65 : 1,
      }}
    >
      <div
        css={{
          display: "flex",
          alignItems: "baseline",
          justifyContent: "space-between",
          gap: theme.spacing[2],
          fontSize: theme.fontSize[14],
        }}
      >
        <label htmlFor={id} css={{ fontWeight: theme.fontWeight.semibold }}>
          {label}
        </label>
        {showValue && (
          <span aria-hidden="true" css={{ fontVariantNumeric: "tabular-nums" }}>
            {displayValue}
          </span>
        )}
      </div>
      <div
        css={{
          display: "flex",
          flexDirection: vertical ? "row" : "column",
          gap: theme.spacing[1],
        }}
      >
        <input
          id={id}
          type="range"
          min={lower}
          max={upper}
          step={increment}
          value={normalizedValue}
          name={name}
          disabled={disabled}
          aria-orientation={orientation}
          aria-valuetext={unit ? displayValue : undefined}
          onChange={(event) => changeValue(event.currentTarget.valueAsNumber)}
          css={{
            margin: 0,
            width: vertical ? theme.spacing[6] : "100%",
            height: vertical ? length : theme.spacing[6],
            writingMode: vertical ? "vertical-lr" : undefined,
            direction: vertical ? "rtl" : undefined,
            accentColor: accent,
            cursor: disabled ? "not-allowed" : "pointer",
            "&:focus-visible": {
              outline: `2px solid ${accent}`,
              outlineOffset: theme.spacing[0.5],
              borderRadius: theme.spacing[1],
            },
          }}
        />
        {showBounds && (
          <div
            aria-hidden="true"
            css={{
              display: "flex",
              flexDirection: vertical ? "column-reverse" : "row",
              justifyContent: "space-between",
              color: theme.color.slate700,
              fontSize: theme.fontSize[12],
              fontVariantNumeric: "tabular-nums",
            }}
          >
            <span>
              {lower}
              {unit}
            </span>
            <span>
              {upper}
              {unit}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}

export default Slider;
