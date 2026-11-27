import { useTheme } from "@emotion/react";

const visuallyHidden = {
  position: "absolute",
  width: 1,
  height: 1,
  overflow: "hidden",
  clipPath: "inset(50%)",
  whiteSpace: "nowrap",
} as const;

export interface BadgeProps {
  label: string;
  count?: number;
  max?: number;
  showZero?: boolean;
  tone?: "neutral" | "info" | "success" | "warning" | "danger";
  size?: "small" | "medium";
  announce?: boolean;
}

export default function Badge({
  label,
  count,
  max = 99,
  showZero = false,
  tone = "neutral",
  size = "medium",
  announce = false,
}: BadgeProps) {
  const t = useTheme();
  const total = count === undefined || !Number.isFinite(count) ? undefined : Math.max(0, Math.floor(count));
  const limit = Number.isFinite(max) ? Math.max(0, Math.floor(max)) : 99;
  const palette = {
    neutral: { background: t.color.slate200, color: t.color.slate900 },
    info: { background: t.color.blue100, color: t.color.slate900 },
    success: { background: t.color.green100, color: t.color.slate900 },
    warning: { background: t.color.yellow100, color: t.color.slate900 },
    danger: { background: t.color.pink600, color: t.color.white },
  }[tone];
  const dimension = size === "small" ? t.spacing[4] : t.spacing[5];
  const visible = total !== 0 || showZero;

  if (!visible && !announce) return null;

  return (
    <span role={announce ? "status" : undefined}>
      {!visible && <span css={visuallyHidden}>{total} {label}</span>}
      {visible && (
        <span css={{
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          minHeight: dimension,
          minWidth: dimension,
          boxSizing: "border-box",
          paddingInline: size === "small" ? t.spacing[1] : t.spacing[2],
          borderRadius: t.spacing[2],
          fontFamily: t.fontFamily.sans,
          fontSize: size === "small" ? t.fontSize[11] : t.fontSize[12],
          fontWeight: t.fontWeight.bold,
          fontVariantNumeric: "tabular-nums",
          overflowWrap: "anywhere",
          ...palette,
        }}>
          {total === undefined ? label : (
            <>
              <span aria-hidden="true">{total > limit ? `${limit}+` : total}</span>
              <span css={visuallyHidden}>{total} {label}</span>
            </>
          )}
        </span>
      )}
    </span>
  );
}
