import { useTheme } from "@emotion/react";
import { useEffect, useId, useRef, useState, type ReactNode } from "react";

export interface DrawerProps {
  label: string;
  triggerLabel: string;
  children: ReactNode;
  description?: string;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  placement?: "left" | "right" | "bottom";
  size?: "small" | "medium" | "large";
  disabled?: boolean;
  closeOnBackdrop?: boolean;
  closeLabel?: string;
}

const widths = { small: "17rem", medium: "23rem", large: "30rem" };
const heights = { small: "14rem", medium: "19rem", large: "27rem" };

function Drawer({
  label,
  triggerLabel,
  children,
  description,
  open,
  defaultOpen = false,
  onOpenChange,
  placement = "right",
  size = "medium",
  disabled = false,
  closeOnBackdrop = true,
  closeLabel = "Close drawer",
}: DrawerProps) {
  const theme = useTheme();
  const id = useId();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [internalOpen, setInternalOpen] = useState(defaultOpen);
  const isOpen = open ?? internalOpen;
  const bottom = placement === "bottom";
  const atLeft = placement === "left";

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (isOpen && !dialog.open) dialog.showModal();
    if (!isOpen && dialog.open) dialog.close();
  }, [isOpen]);

  function setOpen(next: boolean) {
    if (isOpen === next) return;
    if (open === undefined) setInternalOpen(next);
    onOpenChange?.(next);
  }

  const buttonStyle = {
    minHeight: theme.spacing[8],
    padding: `${theme.spacing[1]} ${theme.spacing[3]}`,
    border: `1px solid ${theme.color.slate400}`,
    borderRadius: theme.spacing[1],
    backgroundColor: theme.color.white,
    color: theme.color.slate800,
    fontFamily: theme.fontFamily.sans,
    fontSize: theme.fontSize[14],
    fontWeight: theme.fontWeight.medium,
    cursor: "pointer",
    "&:disabled": { opacity: 0.55, cursor: "not-allowed" },
    "&:focus-visible": {
      outline: `2px solid ${theme.color.blue600}`,
      outlineOffset: 2,
    },
  };

  return (
    <>
      <button
        type="button"
        aria-haspopup="dialog"
        aria-controls={id}
        aria-expanded={isOpen}
        disabled={disabled}
        css={buttonStyle}
        onClick={() => setOpen(true)}
      >
        {triggerLabel}
      </button>
      <dialog
        id={id}
        ref={dialogRef}
        aria-labelledby={`${id}-title`}
        aria-describedby={description ? `${id}-description` : undefined}
        onCancel={(event) => {
          event.preventDefault();
          setOpen(false);
        }}
        onClick={(event) => {
          if (!closeOnBackdrop || event.target !== event.currentTarget) return;
          const bounds = event.currentTarget.getBoundingClientRect();
          const { clientX, clientY } = event;
          if (
            clientX < bounds.left ||
            clientX > bounds.right ||
            clientY < bounds.top ||
            clientY > bounds.bottom
          ) {
            setOpen(false);
          }
        }}
        css={{
          position: "fixed",
          inset: "auto",
          top: bottom ? "auto" : 0,
          bottom: 0,
          left: atLeft || bottom ? 0 : "auto",
          right: atLeft ? "auto" : 0,
          boxSizing: "border-box",
          width: bottom ? "100%" : widths[size],
          height: bottom ? heights[size] : "100%",
          maxWidth: "100%",
          maxHeight: "100%",
          margin: 0,
          padding: theme.spacing[5],
          border: 0,
          borderRadius: bottom
            ? `${theme.spacing[2]} ${theme.spacing[2]} 0 0`
            : 0,
          backgroundColor: theme.color.white,
          color: theme.color.slate900,
          fontFamily: theme.fontFamily.sans,
          boxShadow: `0 0 18px ${theme.color.blackTr10}`,
          overflow: "auto",
          "&::backdrop": { backgroundColor: "rgba(15, 23, 42, 0.45)" },
        }}
      >
        <header
          css={{
            display: "flex",
            alignItems: "start",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: theme.spacing[2],
          }}
        >
          <h2
            id={`${id}-title`}
            css={{
              margin: 0,
              fontSize: theme.fontSize[20],
              overflowWrap: "anywhere",
            }}
          >
            {label}
          </h2>
          <button
            type="button"
            css={buttonStyle}
            onClick={() => setOpen(false)}
          >
            {closeLabel}
          </button>
        </header>
        {description && (
          <p
            id={`${id}-description`}
            css={{ color: theme.color.slate700, fontSize: theme.fontSize[14] }}
          >
            {description}
          </p>
        )}
        <div
          css={{
            marginTop: theme.spacing[4],
            fontSize: theme.fontSize[14],
            lineHeight: 1.5,
          }}
        >
          {children}
        </div>
      </dialog>
    </>
  );
}

export default Drawer;
