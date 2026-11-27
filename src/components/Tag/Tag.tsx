import { useTheme } from "@emotion/react";

export interface TagProps {
  label: string;
  href?: string;
  tone?: "neutral" | "info" | "success" | "accent";
  size?: "small" | "medium" | "large";
  showHash?: boolean;
  count?: number;
}

export default function Tag({
  label,
  href,
  tone = "neutral",
  size = "medium",
  showHash = false,
  count,
}: TagProps) {
  const theme = useTheme();
  const { color, spacing } = theme;
  const palette = {
    neutral: { background: color.slate100, border: color.slate400 },
    info: { background: color.blue100, border: color.blue300 },
    success: { background: color.green100, border: color.green400 },
    accent: { background: color.purple100, border: color.purple300 },
  }[tone];
  const dimensions = {
    small: { fontSize: theme.fontSize[11], padding: `${spacing[0.5]} ${spacing[1]}` },
    medium: { fontSize: theme.fontSize[12], padding: `${spacing[1]} ${spacing[2]}` },
    large: { fontSize: theme.fontSize[14], padding: `${spacing[2]} ${spacing[3]}` },
  }[size];
  const Element = href ? "a" : "span";
  const countText = count === undefined ? undefined : `${count} ${count === 1 ? "item" : "items"}`;

  return (
    <Element
      href={href}
      aria-label={href && countText ? `${label}, ${countText}` : undefined}
      css={{
        display: "inline-flex",
        alignItems: "baseline",
        gap: spacing[1],
        boxSizing: "border-box",
        maxWidth: "min(26rem, 88vw)",
        color: color.slate900,
        backgroundColor: palette.background,
        border: `1px solid ${palette.border}`,
        borderRadius: spacing[1],
        fontFamily: theme.fontFamily.sans,
        fontWeight: theme.fontWeight.semibold,
        lineHeight: 1.25,
        textDecoration: "none",
        overflowWrap: "anywhere",
        ...dimensions,
        "&:is(a):hover": { textDecoration: "underline" },
        "&:focus-visible": { outline: `2px solid ${color.blue600}`, outlineOffset: 2 },
      }}
    >
      {showHash && <span aria-hidden="true">#</span>}
      <span dir="auto">{label}</span>
      {count !== undefined && (
        <span
          css={{
            color: color.slate700,
            borderInlineStart: `1px solid ${palette.border}`,
            paddingInlineStart: spacing[1],
          }}
        >
          {count}
          <span css={{ position: "absolute", width: 1, height: 1, overflow: "hidden", clipPath: "inset(50%)" }}>
            {" "}{count === 1 ? "item" : "items"}
          </span>
        </span>
      )}
    </Element>
  );
}
