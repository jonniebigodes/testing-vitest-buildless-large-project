import { useTheme } from "@emotion/react";

export interface PillProps {
  label: string;
  tone?: "neutral" | "info" | "success" | "warning" | "danger" | "accent";
  variant?: "soft" | "solid" | "outline";
  size?: "small" | "medium" | "large";
  dot?: boolean;
  onDismiss?: () => void;
  dismissLabel?: string;
  disabled?: boolean;
}

export default function Pill({
  label,
  tone = "neutral",
  variant = "soft",
  size = "medium",
  dot = false,
  onDismiss,
  dismissLabel = `Remove ${label}`,
  disabled = false,
}: PillProps) {
  const theme = useTheme();
  const { color, spacing } = theme;
  const palette = {
    neutral: { soft: color.slate100, solid: color.slate800, onSolid: color.white },
    info: { soft: color.blue100, solid: color.blue600, onSolid: color.white },
    success: { soft: color.green100, solid: color.green500, onSolid: color.slate900 },
    warning: { soft: color.yellow100, solid: color.yellow500, onSolid: color.slate900 },
    danger: { soft: color.orange100, solid: color.orange500, onSolid: color.slate900 },
    accent: { soft: color.purple100, solid: color.purple600, onSolid: color.white },
  }[tone];
  const dimensions = {
    small: { minHeight: spacing[6], paddingInline: spacing[2], fontSize: theme.fontSize[11] },
    medium: { minHeight: spacing[8], paddingInline: spacing[3], fontSize: theme.fontSize[12] },
    large: { minHeight: spacing[10], paddingInline: spacing[4], fontSize: theme.fontSize[14] },
  }[size];
  const presentation = {
    soft: { backgroundColor: palette.soft, color: color.slate900, borderColor: "transparent" },
    solid: { backgroundColor: palette.solid, color: palette.onSolid, borderColor: "transparent" },
    outline: { backgroundColor: "transparent", color: color.slate900, borderColor: palette.solid },
  }[variant];

  return (
    <span
      css={{
        display: "inline-flex",
        alignItems: "center",
        gap: spacing[1],
        boxSizing: "border-box",
        border: "1px solid",
        borderRadius: spacing[40],
        fontFamily: theme.fontFamily.sans,
        fontWeight: theme.fontWeight.semibold,
        overflowWrap: "anywhere",
        ...dimensions,
        ...presentation,
      }}
    >
      {dot && (
        <span
          aria-hidden="true"
          css={{
            width: spacing[2],
            height: spacing[2],
            flex: "none",
            borderRadius: "50%",
            backgroundColor: variant === "solid" ? "currentColor" : palette.solid,
          }}
        />
      )}
      <span>{label}</span>
      {onDismiss && (
        <button
          type="button"
          aria-label={dismissLabel}
          disabled={disabled}
          onClick={onDismiss}
          css={{
            display: "grid",
            placeItems: "center",
            width: spacing[6],
            height: spacing[6],
            flex: "none",
            padding: 0,
            border: 0,
            borderRadius: "50%",
            background: "transparent",
            color: "inherit",
            font: "inherit",
            cursor: "pointer",
            "&:focus-visible": { outline: "2px solid currentColor", outlineOffset: "-2px" },
            "&:hover:not(:disabled)": { backgroundColor: color.blackTr10 },
            "&:disabled": { opacity: 0.55, cursor: "default" },
          }}
        >
          <span aria-hidden="true">×</span>
        </button>
      )}
    </span>
  );
}
