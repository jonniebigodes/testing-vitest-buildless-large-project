import { useTheme } from "@emotion/react";
import { useId } from "react";

export interface ProgressProps {
  label: string;
  /** Omit the value while completion is unknown. */
  value?: number;
  max?: number;
  tone?: "neutral" | "success" | "warning" | "danger";
  size?: "small" | "medium" | "large";
  showLabel?: boolean;
  description?: string;
  valueText?: string;
}

export default function Progress({
  label,
  value,
  max = 100,
  tone = "neutral",
  size = "medium",
  showLabel = true,
  description,
  valueText,
}: ProgressProps) {
  const theme = useTheme();
  const descriptionId = useId();
  const height = {
    small: theme.spacing[2],
    medium: theme.spacing[3],
    large: theme.spacing[4],
  }[size];
  const fill = {
    neutral: theme.color.blue600,
    success: theme.color.green600,
    warning: theme.color.yellow500,
    danger: theme.color.orange600,
  }[tone];
  const track = theme.color.slate100;
  const stripes = `repeating-linear-gradient(135deg, ${fill} 0 0.375rem, ${track} 0.375rem 0.75rem)`;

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
      <progress
        aria-label={label}
        aria-describedby={description ? descriptionId : undefined}
        aria-valuetext={value === undefined ? undefined : valueText}
        value={value}
        max={max}
        css={{
          display: "block",
          width: "100%",
          height,
          border: 0,
          borderRadius: theme.spacing[4],
          overflow: "hidden",
          appearance: "none",
          accentColor: fill,
          backgroundColor: track,
          "&::-webkit-progress-bar": { background: track },
          "&::-webkit-progress-value": { background: fill },
          "&::-moz-progress-bar": { background: fill },
          "&:indeterminate::-webkit-progress-bar": { background: stripes },
          "&:indeterminate::-moz-progress-bar": { background: stripes },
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
