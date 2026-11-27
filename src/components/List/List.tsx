import { useTheme } from "@emotion/react";

export interface ListItem {
  label: string;
  description?: string;
  href?: string;
}

export interface ListProps {
  items: readonly ListItem[];
  label?: string;
  type?: "unordered" | "ordered" | "plain";
  marker?: "disc" | "circle" | "square" | "decimal" | "decimal-leading-zero" | "lower-alpha" | "upper-roman";
  start?: number;
  reversed?: boolean;
  density?: "compact" | "normal" | "relaxed";
  dividers?: boolean;
}

export default function List({
  items,
  label,
  type = "unordered",
  marker,
  start,
  reversed,
  density = "normal",
  dividers = false,
}: ListProps) {
  const theme = useTheme();
  const { color, spacing } = theme;
  const ordered = type === "ordered";
  const ListElement = ordered ? "ol" : "ul";
  const rowPadding = { compact: spacing[1], normal: spacing[2], relaxed: spacing[3] }[density];
  const listStyleType = type === "plain" ? "none" : (marker ?? (ordered ? "decimal" : "disc"));

  return (
    <ListElement
      role={type === "plain" ? "list" : undefined}
      aria-label={label}
      start={ordered ? start : undefined}
      reversed={ordered ? reversed : undefined}
      css={{
        boxSizing: "border-box",
        maxWidth: "min(34rem, 88vw)",
        listStyleType,
        margin: 0,
        paddingBlock: 0,
        paddingInlineStart: type === "plain" ? 0 : spacing[8],
        color: color.slate900,
        fontFamily: theme.fontFamily.sans,
        fontSize: theme.fontSize[14],
        overflowWrap: "anywhere",
      }}
    >
      {items.map(({ label: itemLabel, description, href }, index) => (
        <li
          key={`${index}:${itemLabel}`}
          css={{
            paddingBlock: rowPadding,
            paddingInlineStart: type === "plain" ? 0 : spacing[1],
            "&:not(:last-child)": {
              borderBlockEnd: dividers ? `1px solid ${color.slate300}` : undefined,
            },
            "&::marker": { color: color.slate600 },
          }}
        >
          {href ? (
            <a href={href} css={{ color: color.blue600, textUnderlineOffset: "0.15em" }}>{itemLabel}</a>
          ) : (
            <span>{itemLabel}</span>
          )}
          {description && (
            <p css={{ margin: `${spacing[1]} 0 0`, color: color.slate600, fontSize: theme.fontSize[12] }}>
              {description}
            </p>
          )}
        </li>
      ))}
    </ListElement>
  );
}
