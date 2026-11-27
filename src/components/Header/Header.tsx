import { useTheme } from "@emotion/react";
import type { ReactNode } from "react";

export interface HeaderLink {
  label: string;
  href: string;
  current?: boolean;
}

export interface HeaderProps {
  brand: string;
  brandHref?: string;
  logo?: ReactNode;
  links?: readonly HeaderLink[];
  navigationLabel?: string;
  actions?: ReactNode;
  inverted?: boolean;
  sticky?: boolean;
  size?: "compact" | "regular";
}

export default function Header({
  brand,
  brandHref,
  logo,
  links = [],
  navigationLabel = "Main navigation",
  actions,
  inverted = false,
  sticky = false,
  size = "regular",
}: HeaderProps) {
  const t = useTheme();
  const foreground = inverted ? t.color.white : t.color.slate900;
  const active = inverted ? t.color.blue200 : t.color.blue600;
  const hover = inverted ? t.color.whiteTr10 : t.color.slate100;
  const focus = {
    outline: `2px solid ${active}`,
    outlineOffset: t.spacing[0.5],
  };
  const brandStyles = {
    display: "inline-flex",
    alignItems: "center",
    gap: t.spacing[2],
    color: foreground,
    textDecoration: "none",
    fontSize: size === "compact" ? t.fontSize[16] : t.fontSize[20],
    fontWeight: t.fontWeight.bold,
    borderRadius: t.spacing[1],
    overflowWrap: "anywhere",
    "&:focus-visible": focus,
  } as const;
  const brandContent = (
    <>
      {logo && <span aria-hidden="true">{logo}</span>}
      <span>{brand}</span>
    </>
  );

  return (
    <header
      css={{
        position: sticky ? "sticky" : "relative",
        top: sticky ? 0 : undefined,
        zIndex: sticky ? 10 : undefined,
        color: foreground,
        backgroundColor: inverted ? t.color.slate900 : t.color.white,
        borderBottom: `1px solid ${inverted ? t.color.slate700 : t.color.slate300}`,
        fontFamily: t.fontFamily.sans,
      }}
    >
      <div
        css={{
          boxSizing: "border-box",
          margin: "0 auto",
          maxWidth: t.breakpoint.xl,
          padding: `${size === "compact" ? t.spacing[2] : t.spacing[4]} ${t.spacing[4]}`,
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          gap: t.spacing[4],
        }}
      >
        {brandHref ? (
          <a href={brandHref} css={brandStyles}>{brandContent}</a>
        ) : (
          <span css={brandStyles}>{brandContent}</span>
        )}
        {links.length > 0 && (
          <nav aria-label={navigationLabel}>
            <ul css={{
              display: "flex",
              flexWrap: "wrap",
              gap: t.spacing[1],
              listStyle: "none",
              padding: 0,
              margin: 0,
            }}>
              {links.map(({ label, href, current }) => (
                <li key={href}>
                  <a
                    href={href}
                    aria-current={current ? "page" : undefined}
                    css={{
                      display: "block",
                      padding: `${t.spacing[1]} ${t.spacing[2]}`,
                      borderRadius: t.spacing[1],
                      color: current ? active : foreground,
                      fontSize: t.fontSize[14],
                      fontWeight: current ? t.fontWeight.bold : t.fontWeight.medium,
                      textDecoration: current ? "underline" : "none",
                      textUnderlineOffset: t.spacing[1],
                      overflowWrap: "anywhere",
                      "&:hover": { backgroundColor: hover },
                      "&:focus-visible": focus,
                    }}
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        )}
        {actions && <div css={{ marginInlineStart: "auto" }}>{actions}</div>}
      </div>
    </header>
  );
}
