import { useTheme } from "@emotion/react";
import { useRef, useState, type KeyboardEvent, type ReactNode } from "react";

interface ToolbarButton {
  id: string;
  label: string;
  icon?: ReactNode;
  iconOnly?: boolean;
  disabled?: boolean;
}

export type ToolbarItem =
  | (ToolbarButton & { kind?: "action" })
  | (ToolbarButton & { kind: "toggle"; pressed?: boolean; defaultPressed?: boolean })
  | { kind: "separator"; id: string };

export interface ToolbarProps {
  label: string;
  items: readonly ToolbarItem[];
  orientation?: "horizontal" | "vertical";
  dir?: "ltr" | "rtl";
  size?: "compact" | "regular";
  inverted?: boolean;
  onAction?: (id: string) => void;
  onPressedChange?: (id: string, pressed: boolean) => void;
}

export default function Toolbar({
  label,
  items,
  orientation = "horizontal",
  dir,
  size = "regular",
  inverted = false,
  onAction,
  onPressedChange,
}: ToolbarProps) {
  const t = useTheme();
  const [focusId, setFocusId] = useState<string>();
  const [pressedItems, setPressedItems] = useState(new Map<string, boolean>());
  const refs = useRef(new Map<string, HTMLButtonElement>());
  const enabledIds = items.flatMap((item) =>
    item.kind !== "separator" && !item.disabled ? [item.id] : [],
  );
  const tabStop = focusId && enabledIds.includes(focusId) ? focusId : enabledIds[0];
  const vertical = orientation === "vertical";
  const border = inverted ? t.color.slate600 : t.color.slate300;
  const highlight = inverted ? t.color.blue200 : t.color.blue600;

  function moveFocus(event: KeyboardEvent<HTMLButtonElement>, id: string) {
    const index = enabledIds.indexOf(id);
    const rtl = !vertical && getComputedStyle(event.currentTarget).direction === "rtl";
    const previous = vertical ? "ArrowUp" : rtl ? "ArrowRight" : "ArrowLeft";
    const next = vertical ? "ArrowDown" : rtl ? "ArrowLeft" : "ArrowRight";
    let target: string | undefined;

    if (event.key === "Home") target = enabledIds[0];
    if (event.key === "End") target = enabledIds[enabledIds.length - 1];
    if (event.key === previous) {
      target = enabledIds[(index - 1 + enabledIds.length) % enabledIds.length];
    }
    if (event.key === next) target = enabledIds[(index + 1) % enabledIds.length];
    if (!target) return;

    event.preventDefault();
    refs.current.get(target)?.focus();
  }

  return (
    <div
      role="toolbar"
      aria-label={label}
      aria-orientation={orientation}
      dir={dir}
      css={{
        display: "inline-flex",
        flexDirection: vertical ? "column" : "row",
        alignItems: vertical ? "stretch" : "center",
        gap: t.spacing[1],
        padding: t.spacing[1],
        border: `1px solid ${border}`,
        borderRadius: t.spacing[2],
        background: inverted ? t.color.slate800 : t.color.white,
        color: inverted ? t.color.white : t.color.slate900,
        fontFamily: t.fontFamily.sans,
      }}
    >
      {items.map((item) => {
        if (item.kind === "separator") {
          return (
            <div
              key={item.id}
              role="separator"
              aria-orientation={vertical ? "horizontal" : "vertical"}
              css={{
                alignSelf: "stretch",
                flexShrink: 0,
                width: vertical ? "auto" : t.spacing[0.25],
                height: vertical ? t.spacing[0.25] : "auto",
                background: border,
              }}
            />
          );
        }

        const pressed = item.kind === "toggle"
          ? item.pressed ?? pressedItems.get(item.id) ?? item.defaultPressed ?? false
          : undefined;

        return (
          <button
            key={item.id}
            type="button"
            aria-label={item.label}
            aria-pressed={pressed}
            disabled={item.disabled}
            tabIndex={item.id === tabStop ? 0 : -1}
            ref={(button) => {
              if (button) refs.current.set(item.id, button);
              else refs.current.delete(item.id);
            }}
            onFocus={() => setFocusId(item.id)}
            onKeyDown={(event) => moveFocus(event, item.id)}
            onClick={() => {
              if (item.kind === "toggle") {
                const next = !pressed;
                if (item.pressed === undefined) {
                  setPressedItems((previous) => new Map(previous).set(item.id, next));
                }
                onPressedChange?.(item.id, next);
              } else {
                onAction?.(item.id);
              }
            }}
            css={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              gap: t.spacing[1],
              minHeight: size === "compact" ? t.spacing[6] : t.spacing[8],
              minWidth: size === "compact" ? t.spacing[6] : t.spacing[8],
              padding: `0 ${t.spacing[2]}`,
              borderRadius: t.spacing[1],
              border: "1px solid transparent",
              color: "inherit",
              backgroundColor: pressed
                ? (inverted ? t.color.slate600 : t.color.blue100)
                : "transparent",
              fontFamily: "inherit",
              fontSize: size === "compact" ? t.fontSize[12] : t.fontSize[14],
              fontWeight: t.fontWeight.medium,
              cursor: "pointer",
              "&:hover:not(:disabled)": { borderColor: border },
              "&:focus-visible": { outline: `2px solid ${highlight}`, outlineOffset: 1 },
              "&:disabled": { cursor: "not-allowed", opacity: 0.5 },
            }}
          >
            {item.icon && <span aria-hidden="true">{item.icon}</span>}
            {(!item.iconOnly || !item.icon) && item.label}
          </button>
        );
      })}
    </div>
  );
}
