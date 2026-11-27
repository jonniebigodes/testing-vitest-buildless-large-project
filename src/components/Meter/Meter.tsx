import { useTheme } from "@emotion/react";
import { useId } from "react";

export interface MeterProps {
  label: string;
  value: number;
  min?: number;
  max?: number;
  low?: number;
  high?: number;
  optimum?: number;
  size?: "small" | "medium" | "large";
  showLabel?: boolean;
  description?: string;
  valueText?: string;
}

export default function Meter({
  label,
  value,
  min = 0,
  max = 100,
  low,
  high,
  optimum,
  size = "medium",
  showLabel = true,
  description,
  valueText,
}: MeterProps) {
  const theme = useTheme();
  const descriptionId = useId();
  const height = {
    small: theme.spacing[2],
    medium: theme.spacing[3],
    large: theme.spacing[4],
  }[size];
  const optimumFill = { backgroundColor: theme.color.green600 };
  const suboptimalFill = { backgroundColor: theme.color.yellow500 };
  const criticalFill = { backgroundColor: theme.color.orange600 };

  return (
    <div
      css={{
        display: "grid",
        gap: theme.spacing[1],
        width: "min(22rem, 80vw)",
        color: theme.color.slate900,
        fontFamily: theme.fontFamily.sans,
        fontSize: theme.fontSize[14],
      }}
    >
      {showLabel && <span css={{ fontWeight: theme.fontWeight.semibold }}>{label}</span>}
      <meter
        aria-label={label}
        aria-describedby={description ? descriptionId : undefined}
        aria-valuetext={valueText}
        value={value}
        min={min}
        max={max}
        low={low}
        high={high}
        optimum={optimum}
        css={{
          display: "block",
          width: "100%",
          height,
          borderRadius: theme.spacing[4],
          backgroundColor: theme.color.slate100,
          appearance: "none",
          "&::-webkit-meter-bar": {
            height: "100%",
            border: 0,
            borderRadius: "inherit",
            background: theme.color.slate100,
          },
          "&::-webkit-meter-optimum-value": optimumFill,
          "&::-webkit-meter-suboptimum-value": suboptimalFill,
          "&::-webkit-meter-even-less-good-value": criticalFill,
          "&:-moz-meter-optimum::-moz-meter-bar": optimumFill,
          "&:-moz-meter-sub-optimum::-moz-meter-bar": suboptimalFill,
          "&:-moz-meter-sub-sub-optimum::-moz-meter-bar": criticalFill,
          "@media (forced-colors: active)": { appearance: "auto" },
        }}
      />
      {description && (
        <span id={descriptionId} css={{ color: theme.color.slate600, fontSize: theme.fontSize[12] }}>
          {description}
        </span>
      )}
    </div>
  );
}
