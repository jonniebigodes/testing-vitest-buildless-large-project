import { useTheme } from "@emotion/react";
import { useState, type ReactNode } from "react";

export interface ToggleProps {
  label: string;
  icon?: ReactNode;
  iconOnly?: boolean;
  pressed?: boolean;
  defaultPressed?: boolean;
  onPressedChange?: (pressed: boolean) => void;
  disabled?: boolean;
  variant?: "solid" | "outline" | "ghost";
  size?: "small" | "medium" | "large";
  color?: "blue" | "purple" | "neutral";
}

const sizes = {
  small: { height: 6, gap: 1, padding: 2, font: 12 },
  medium: { height: 8, gap: 2, padding: 3, font: 14 },
  large: { height: 10, gap: 2, padding: 4, font: 16 },
} as const;

function Toggle({
  label,
  icon,
  iconOnly = false,
  pressed,
  defaultPressed = false,
  onPressedChange,
  disabled = false,
  variant = "solid",
  size = "medium",
  color = "blue",
}: ToggleProps) {
  const theme = useTheme();
  const [internalPressed, setInternalPressed] = useState(defaultPressed);
  const isPressed = pressed ?? internalPressed;
  const sizeStyle = sizes[size];
  const hideLabel = iconOnly && icon != null;
  const tones = {
    blue: { accent: theme.color.blue600, tint: theme.color.blue100 },
    purple: { accent: theme.color.purple600, tint: theme.color.purple100 },
    neutral: { accent: theme.color.slate800, tint: theme.color.slate200 },
  };
  const { accent, tint } = tones[color];
  const filled = variant === "solid" && isPressed;

  function toggle() {
    const next = !isPressed;
    if (pressed === undefined) setInternalPressed(next);
    onPressedChange?.(next);
  }

  return (
    <button
      type="button"
      aria-pressed={isPressed}
      aria-label={hideLabel ? label : undefined}
      disabled={disabled}
      onClick={toggle}
      css={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        gap: theme.spacing[sizeStyle.gap],
        minHeight: theme.spacing[sizeStyle.height],
        minWidth: theme.spacing[sizeStyle.height],
        maxWidth: "100%",
        padding: `${theme.spacing[1]} ${hideLabel ? 0 : theme.spacing[sizeStyle.padding]}`,
        border: "1px solid",
        borderColor:
          variant === "ghost"
            ? "transparent"
            : isPressed || variant === "outline"
              ? accent
              : theme.color.slate400,
        borderRadius: theme.spacing[1],
        backgroundColor: filled
          ? accent
          : isPressed
            ? tint
            : variant === "solid"
              ? theme.color.slate50
              : "transparent",
        color: filled ? theme.color.white : theme.color.slate800,
        fontFamily: theme.fontFamily.sans,
        fontSize: theme.fontSize[sizeStyle.font],
        fontWeight: theme.fontWeight.semibold,
        textAlign: "center",
        overflowWrap: "anywhere",
        cursor: disabled ? "not-allowed" : "pointer",
        opacity: disabled ? 0.55 : 1,
        "&:enabled:hover": { backgroundColor: filled ? accent : tint },
        "&:focus-visible": {
          outline: `2px solid ${accent}`,
          outlineOffset: theme.spacing[0.5],
        },
      }}
    >
      {icon != null && <span aria-hidden="true">{icon}</span>}
      {!hideLabel && label}
    </button>
  );
}

export default Toggle;
