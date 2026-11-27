import { useTheme } from "@emotion/react";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export interface BreadcrumbProps {
  items: readonly BreadcrumbItem[];
  label?: string;
  separator?: "slash" | "chevron" | "dot";
  size?: "small" | "medium" | "large";
  wrap?: boolean;
  dir?: "ltr" | "rtl";
}

export default function Breadcrumb({
  items,
  label = "Breadcrumb",
  separator = "chevron",
  size = "medium",
  wrap = true,
  dir,
}: BreadcrumbProps) {
  const theme = useTheme();
  const { color, spacing } = theme;
  const separatorText = { slash: "/", chevron: dir === "rtl" ? "‹" : "›", dot: "·" }[separator];
  const fontSize = { small: theme.fontSize[12], medium: theme.fontSize[14], large: theme.fontSize[16] }[size];

  if (items.length === 0) return null;

  return (
    <nav aria-label={label} dir={dir} css={{ maxWidth: "min(40rem, 88vw)" }}>
      <ol
        role="list"
        css={{
          display: "flex",
          flexWrap: wrap ? "wrap" : "nowrap",
          gap: spacing[2],
          alignItems: "center",
          margin: 0,
          padding: 0,
          overflowX: wrap ? "visible" : "auto",
          listStyle: "none",
          fontFamily: theme.fontFamily.sans,
          fontSize,
          color: color.slate700,
        }}
      >
        {items.map(({ label: itemLabel, href }, index) => {
          const current = index === items.length - 1;
          const currentPage = current ? "page" : undefined;
          const currentStyle = current
            ? { color: color.slate900, fontWeight: theme.fontWeight.semibold }
            : undefined;
          return (
            <li
              key={`${index}:${itemLabel}`}
              css={{
                display: "inline-flex",
                alignItems: "baseline",
                gap: spacing[2],
                whiteSpace: wrap ? "normal" : "nowrap",
                overflowWrap: "anywhere",
              }}
            >
              {index > 0 && <span aria-hidden="true">{separatorText}</span>}
              {href ? (
                <a
                  href={href}
                  aria-current={currentPage}
                  css={{ color: color.blue600, textUnderlineOffset: "0.15em", ...currentStyle }}
                >
                  {itemLabel}
                </a>
              ) : (
                <span aria-current={currentPage} css={currentStyle}>{itemLabel}</span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
