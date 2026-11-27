import { useTheme, type CSSObject } from "@emotion/react";
import {
  cloneElement, useEffect, useId, useRef, useState,
  type AriaAttributes, type ReactElement, type ReactNode,
} from "react";

export type TooltipPlacement = "top" | "right" | "bottom" | "left";

export interface TooltipProps {
  children: ReactElement<Pick<AriaAttributes, "aria-describedby">>;
  content: ReactNode;
  placement?: TooltipPlacement;
  tone?: "dark" | "light";
  open?: boolean;
  defaultOpen?: boolean;
  disabled?: boolean;
  onOpenChange?: (open: boolean) => void;
}

const placements: Record<TooltipPlacement, CSSObject> = {
  top: { bottom: "100%", left: "50%", transform: "translateX(-50%)" },
  right: { left: "100%", top: "50%", transform: "translateY(-50%)" },
  bottom: { top: "100%", left: "50%", transform: "translateX(-50%)" },
  left: { right: "100%", top: "50%", transform: "translateY(-50%)" },
};

export default function Tooltip({
  children,
  content,
  placement = "top",
  tone = "dark",
  open,
  defaultOpen = false,
  disabled = false,
  onOpenChange,
}: TooltipProps) {
  const t = useTheme();
  const id = useId();
  const [internalOpen, setInternalOpen] = useState(defaultOpen);
  const hovered = useRef(false);
  const focused = useRef(false);
  const visible = !disabled && (open ?? internalOpen);
  const describedBy = [children.props["aria-describedby"], disabled ? undefined : id]
    .filter(Boolean)
    .join(" ") || undefined;
  const gap = t.spacing[2];

  function changeOpen(next: boolean) {
    if (disabled || next === visible) return;
    if (open === undefined) setInternalOpen(next);
    onOpenChange?.(next);
  }

  useEffect(() => {
    if (!visible) return;

    function dismiss(event: KeyboardEvent) {
      if (event.key !== "Escape" || event.defaultPrevented) return;
      if (open === undefined) setInternalOpen(false);
      onOpenChange?.(false);
    }

    document.addEventListener("keydown", dismiss);
    return () => document.removeEventListener("keydown", dismiss);
  }, [visible, open, onOpenChange]);

  return (
    <span
      onPointerEnter={(event) => {
        if (event.pointerType === "touch") return;
        hovered.current = true;
        changeOpen(true);
      }}
      onPointerLeave={() => {
        hovered.current = false;
        if (!focused.current) changeOpen(false);
      }}
      onFocus={() => {
        focused.current = true;
        changeOpen(true);
      }}
      onBlur={(event) => {
        if (event.currentTarget.contains(event.relatedTarget)) return;
        focused.current = false;
        if (!hovered.current) changeOpen(false);
      }}
      css={{ display: "inline-flex", position: "relative" }}
    >
      {cloneElement(children, { "aria-describedby": describedBy })}
      <span
        id={id}
        role="tooltip"
        hidden={!visible}
        data-placement={placement}
        css={{
          position: "absolute",
          ...placements[placement],
          paddingBlock: placement === "top" || placement === "bottom" ? gap : undefined,
          paddingInline: placement === "left" || placement === "right" ? gap : undefined,
          zIndex: 20,
          width: "max-content",
          maxWidth: `min(16rem, calc(100vw - ${t.spacing[8]}))`,
        }}
      >
        <span css={{
          display: "block",
          padding: `${t.spacing[1]} ${t.spacing[2]}`,
          borderRadius: t.spacing[1],
          border: `1px solid ${tone === "light" ? t.color.slate300 : t.color.slate800}`,
          backgroundColor: tone === "light" ? t.color.white : t.color.slate900,
          color: tone === "light" ? t.color.slate900 : t.color.white,
          fontFamily: t.fontFamily.sans,
          fontSize: t.fontSize[14],
          lineHeight: t.lineHeight[20],
          overflowWrap: "anywhere",
        }}>
          {content}
        </span>
      </span>
    </span>
  );
}
