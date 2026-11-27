import { useTheme } from "@emotion/react";
import { useId, useRef, type ReactNode } from "react";
import Footer, { type FooterProps } from "../Footer";
import Header, { type HeaderProps } from "../Header";

export interface LayoutProps {
  header: HeaderProps;
  footer: FooterProps;
  children: ReactNode;
  contentWidth?: "narrow" | "standard" | "full";
  mainLabel?: string;
  skipLabel?: string;
  inverted?: boolean;
}

export default function Layout({
  header,
  footer,
  children,
  contentWidth = "standard",
  mainLabel,
  skipLabel = "Skip to main content",
  inverted = false,
}: LayoutProps) {
  const t = useTheme();
  const mainId = useId();
  const mainRef = useRef<HTMLElement>(null);
  const width = { narrow: t.breakpoint.sm, standard: t.breakpoint.xl, full: "none" }[contentWidth];

  return (
    <div css={{
      display: "flex",
      flexDirection: "column",
      minHeight: "100dvh",
      fontFamily: t.fontFamily.sans,
      color: inverted ? t.color.slate50 : t.color.slate900,
      backgroundColor: inverted ? t.color.slate900 : t.color.slate50,
    }}>
      <a
        href={`#${mainId}`}
        target="_self"
        onClick={(event) => {
          const main = mainRef.current;
          if (!main) return;
          event.preventDefault();
          main.focus();
          main.scrollIntoView({ block: "start" });
        }}
        css={{
          position: "absolute",
          insetBlockStart: t.spacing[2],
          insetInlineStart: t.spacing[2],
          zIndex: 30,
          transform: "translateY(-200%)",
          padding: t.spacing[2],
          borderRadius: t.spacing[1],
          backgroundColor: t.color.slate900,
          color: t.color.white,
          "&:focus": { transform: "translateY(0)" },
        }}
      >
        {skipLabel}
      </a>
      <Header inverted={inverted} {...header} />
      <main
        id={mainId}
        ref={mainRef}
        aria-label={mainLabel}
        tabIndex={-1}
        css={{
          flex: "1 0 auto",
          width: "100%",
          maxWidth: width,
          boxSizing: "border-box",
          marginInline: "auto",
          padding: t.spacing[4],
        }}
      >
        {children}
      </main>
      <Footer inverted={inverted} {...footer} />
    </div>
  );
}
