import { useTheme } from "@emotion/react";
import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";

export interface MenuItem {
  id: string;
  label: string;
  description?: string;
  disabled?: boolean;
  danger?: boolean;
  separatorBefore?: boolean;
}

export interface MenuProps {
  label: string;
  items: readonly MenuItem[];
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  onSelect?: (item: MenuItem) => void;
  disabled?: boolean;
  align?: "start" | "end";
  density?: "compact" | "comfortable";
}

function Menu({
  label,
  items,
  open,
  defaultOpen = false,
  onOpenChange,
  onSelect,
  disabled = false,
  align = "start",
  density = "comfortable",
}: MenuProps) {
  const theme = useTheme();
  const id = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const requestedFocus = useRef<number>(-1);
  const [internalOpen, setInternalOpen] = useState(defaultOpen);
  const isOpen = open ?? internalOpen;
  const compact = density === "compact";

  useEffect(() => {
    if (isOpen && requestedFocus.current >= 0) {
      menuRef.current
        ?.querySelectorAll("button")
        [requestedFocus.current]?.focus();
      requestedFocus.current = -1;
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    function closeOutside(event: PointerEvent) {
      if (
        event.target instanceof Node &&
        rootRef.current?.contains(event.target)
      )
        return;
      if (open === undefined) setInternalOpen(false);
      onOpenChange?.(false);
    }
    document.addEventListener("pointerdown", closeOutside);
    return () => document.removeEventListener("pointerdown", closeOutside);
  }, [isOpen, open, onOpenChange]);

  function focusItem(index: number) {
    menuRef.current?.querySelectorAll("button")[index]?.focus();
  }

  function setOpen(next: boolean) {
    if (isOpen === next) return;
    if (open === undefined) setInternalOpen(next);
    onOpenChange?.(next);
  }

  function openMenu(index: number) {
    if (isOpen) {
      focusItem(index);
      return;
    }
    requestedFocus.current = index;
    setOpen(true);
  }

  function dismiss() {
    triggerRef.current?.focus();
    setOpen(false);
  }

  function handleItemKey(
    event: KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) {
    let next = index;
    switch (event.key) {
      case "ArrowDown":
        next = (index + 1) % items.length;
        break;
      case "ArrowUp":
        next = (index + items.length - 1) % items.length;
        break;
      case "Home":
        next = 0;
        break;
      case "End":
        next = items.length - 1;
        break;
      case "Escape":
        event.preventDefault();
        event.stopPropagation();
        dismiss();
        return;
      default: {
        if (
          event.key.trim().length !== 1 ||
          event.ctrlKey ||
          event.altKey ||
          event.metaKey
        )
          return;
        const prefix = event.key.toLocaleLowerCase();
        const after = items.findIndex(
          (candidate, itemIndex) =>
            itemIndex > index &&
            candidate.label.toLocaleLowerCase().startsWith(prefix),
        );
        next =
          after >= 0
            ? after
            : items.findIndex((candidate) =>
                candidate.label.toLocaleLowerCase().startsWith(prefix),
              );
      }
    }
    if (next < 0) return;
    event.preventDefault();
    focusItem(next);
  }

  return (
    <div
      ref={rootRef}
      css={{
        display: "inline-block",
        position: "relative",
        fontFamily: theme.fontFamily.sans,
        fontSize: theme.fontSize[14],
      }}
      onBlur={(event) => {
        if (
          isOpen &&
          event.relatedTarget &&
          !event.currentTarget.contains(event.relatedTarget)
        )
          setOpen(false);
      }}
    >
      <button
        id={`${id}-trigger`}
        ref={triggerRef}
        type="button"
        aria-haspopup="menu"
        aria-expanded={isOpen}
        aria-controls={isOpen ? id : undefined}
        disabled={disabled}
        onClick={() => (isOpen ? dismiss() : openMenu(0))}
        onKeyDown={(event) => {
          if (event.key === "ArrowDown" || event.key === "ArrowUp") {
            event.preventDefault();
            openMenu(
              event.key === "ArrowDown" ? 0 : Math.max(0, items.length - 1),
            );
          }
          if (event.key === "Escape" && isOpen) dismiss();
        }}
        css={{
          display: "inline-flex",
          alignItems: "center",
          gap: theme.spacing[2],
          minHeight: theme.spacing[8],
          padding: `0 ${theme.spacing[3]}`,
          border: `1px solid ${theme.color.slate400}`,
          borderRadius: theme.spacing[1],
          backgroundColor: theme.color.white,
          color: theme.color.slate900,
          font: "inherit",
          cursor: "pointer",
          "&:disabled": { opacity: 0.55, cursor: "not-allowed" },
          "&:focus-visible": {
            outline: `2px solid ${theme.color.blue600}`,
            outlineOffset: 2,
          },
        }}
      >
        {label} <span aria-hidden="true">▾</span>
      </button>
      {isOpen && (
        <div
          id={id}
          ref={menuRef}
          role="menu"
          aria-labelledby={`${id}-trigger`}
          css={{
            position: "absolute",
            top: `calc(100% + ${theme.spacing[1]})`,
            insetInlineStart: align === "start" ? 0 : "auto",
            insetInlineEnd: align === "end" ? 0 : "auto",
            zIndex: 1,
            boxSizing: "border-box",
            width: "max-content",
            minWidth: "12rem",
            maxWidth: "min(20rem, 90vw)",
            maxHeight: "40vh",
            overflowY: "auto",
            padding: theme.spacing[1],
            border: `1px solid ${theme.color.slate300}`,
            borderRadius: theme.spacing[2],
            backgroundColor: theme.color.white,
            color: theme.color.slate900,
            boxShadow: `0 6px 16px ${theme.color.blackTr10}`,
          }}
        >
          {items.length === 0 && (
            <div role="none" css={{ padding: theme.spacing[2] }}>
              No actions available
            </div>
          )}
          {items.map((item, index) => (
            <div key={item.id} role="none">
              {item.separatorBefore && index > 0 && (
                <div
                  role="separator"
                  css={{
                    borderTop: `1px solid ${theme.color.slate300}`,
                    margin: `${theme.spacing[1]} 0`,
                  }}
                />
              )}
              <button
                type="button"
                role="menuitem"
                aria-label={item.label}
                aria-describedby={
                  item.description ? `${id}-item-${index}` : undefined
                }
                aria-disabled={item.disabled || undefined}
                tabIndex={-1}
                onKeyDown={(event) => handleItemKey(event, index)}
                onClick={() => {
                  if (item.disabled) return;
                  onSelect?.(item);
                  dismiss();
                }}
                css={{
                  display: "grid",
                  gap: theme.spacing[1],
                  width: "100%",
                  padding: `${compact ? theme.spacing[1] : theme.spacing[2]} ${theme.spacing[2]}`,
                  border: 0,
                  borderRadius: theme.spacing[1],
                  backgroundColor: "transparent",
                  color: item.disabled
                    ? theme.color.slate600
                    : item.danger
                      ? "#9f2415"
                      : theme.color.slate900,
                  font: "inherit",
                  textAlign: "start",
                  overflowWrap: "anywhere",
                  cursor: item.disabled ? "not-allowed" : "pointer",
                  "&:hover, &:focus-visible": {
                    backgroundColor: theme.color.blue50,
                  },
                  "&:focus-visible": {
                    outline: `2px solid ${theme.color.blue600}`,
                    outlineOffset: -2,
                  },
                }}
              >
                <span>{item.label}</span>
                {item.description && (
                  <span
                    id={`${id}-item-${index}`}
                    css={{
                      color: theme.color.slate700,
                      fontSize: theme.fontSize[12],
                    }}
                  >
                    {item.description}
                  </span>
                )}
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Menu;
