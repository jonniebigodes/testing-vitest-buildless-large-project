import { useTheme } from "@emotion/react";

export interface FooterProps {
  /**
   * Color of the footer background
   */
  color?: string;

  /**
   * Label text displayed in the footer
   */
  label?: string;

  /**
   * Array of link labels to populate the footer
   */
  children?: string[];

  /**
   * Renders the footer in inverted colors
   */
  inverted?: boolean;

  /**
   * Callback when a link is clicked
   */
  onLinkClick?: (link: string) => void;
}

const Footer = ({
  color: customColor,
  label = "© 2025 Company Name. All rights reserved.",
  children = [],
  inverted = false,
  onLinkClick,
}: FooterProps) => {
  const t = useTheme();
  const backgroundColor = inverted ? t.color.white : customColor ?? t.color.yellow400;
  const textColor = inverted || !customColor ? t.color.slate800 : t.color.white;
  const linkColor = inverted ? t.color.blue600 : customColor ? t.color.blue200 : t.color.slate900;
  const linkHoverColor = inverted ? t.color.blue600 : customColor ? t.color.blue50 : t.color.slate700;
  const borderColor = inverted ? t.color.slate200 : t.color.slate700;

  return (
    <footer
      css={{
        width: "100%",
        boxSizing: "border-box",
        backgroundColor,
        borderTop: `1px solid ${borderColor}`,
        padding: `${t.spacing[6]} ${t.spacing[8]}`,
        marginTop: "auto",
      }}
    >
      <div
        css={{
          maxWidth: "1200px",
          margin: "0 auto",
          display: "flex",
          flexDirection: "column",
          gap: t.spacing[4],
        }}
      >
        {children && children.length > 0 && (
          <nav
            aria-label="Footer navigation"
            css={{
              display: "flex",
              gap: t.spacing[6],
              flexWrap: "wrap",
              justifyContent: "center",
            }}
          >
            {children.map((link, index) => (
              <button
                key={index}
                type="button"
                css={{
                  border: 0,
                  padding: 0,
                  background: "transparent",
                  color: linkColor,
                  fontFamily: "inherit",
                  fontSize: t.fontSize[14],
                  cursor: "pointer",
                  transition: "color 0.2s ease",
                  "&:hover": {
                    color: linkHoverColor,
                    textDecoration: "underline",
                  },
                }}
                onClick={() => onLinkClick?.(link)}
              >
                {link}
              </button>
            ))}
          </nav>
        )}
        <p
          css={{
            color: textColor,
            fontSize: t.fontSize[14],
            textAlign: "center",
            margin: "0",
          }}
        >
          {label}
        </p>
      </div>
    </footer>
  );
};

export default Footer;
