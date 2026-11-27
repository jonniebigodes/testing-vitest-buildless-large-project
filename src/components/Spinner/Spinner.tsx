import { keyframes, useTheme } from "@emotion/react";

const spin = keyframes`
  to { transform: rotate(360deg); }
`;

export interface SpinnerProps {
  label?: string;
  size?: "small" | "medium" | "large";
  tone?: "neutral" | "accent" | "inverse" | "success" | "warning";
  showLabel?: boolean;
  animated?: boolean;
  decorative?: boolean;
}

export default function Spinner({
  label = "Loading",
  size = "medium",
  tone = "accent",
  showLabel = false,
  animated = true,
  decorative = false,
}: SpinnerProps) {
  const t = useTheme();
  const color = {
    neutral: t.color.slate900,
    accent: t.color.blue600,
    inverse: t.color.white,
    success: t.color.green600,
    warning: t.color.orange600,
  }[tone];
  const diameter = { small: t.spacing[4], medium: t.spacing[6], large: t.spacing[10] }[size];

  return (
    <span
      role={decorative ? undefined : "status"}
      aria-label={decorative ? undefined : label}
      aria-hidden={decorative ? true : undefined}
      css={{
        display: "inline-flex",
        alignItems: "center",
        gap: t.spacing[2],
        fontFamily: t.fontFamily.sans,
        fontSize: t.fontSize[14],
        color,
      }}
    >
      <span aria-hidden="true" css={{
        width: diameter,
        height: diameter,
        flexShrink: 0,
        boxSizing: "border-box",
        border: `${size === "small" ? 2 : 3}px solid ${tone === "inverse" ? t.color.slate600 : t.color.slate300}`,
        borderTopColor: "currentColor",
        borderRadius: "50%",
        animation: animated ? `${spin} 0.9s linear infinite` : "none",
        "@media (prefers-reduced-motion: reduce)": { animation: "none" },
        "@media (forced-colors: active)": { forcedColorAdjust: "none", borderColor: "GrayText", borderTopColor: "CanvasText" },
      }} />
      {showLabel && <span>{label}</span>}
    </span>
  );
}
