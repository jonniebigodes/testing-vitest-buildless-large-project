import { useTheme } from "@emotion/react";
import {
  useId,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from "react";

export interface TabItem {
  id: string;
  label: string;
  panel: ReactNode;
  disabled?: boolean;
}

export interface TabsProps {
  label: string;
  tabs: readonly TabItem[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  orientation?: "horizontal" | "vertical";
  activationMode?: "automatic" | "manual";
  variant?: "line" | "pill";
}

function Tabs({
  label,
  tabs,
  value,
  defaultValue,
  onValueChange,
  orientation = "horizontal",
  activationMode = "automatic",
  variant = "line",
}: TabsProps) {
  const theme = useTheme();
  const id = useId();
  const tabRefs = useRef(new Map<string, HTMLButtonElement>());
  const [internalValue, setInternalValue] = useState(defaultValue);
  const [focusedId, setFocusedId] = useState<string>();
  const enabledTabs = tabs.filter((tab) => !tab.disabled);
  const requested = value ?? internalValue;
  const selected =
    enabledTabs.find((tab) => tab.id === requested) ?? enabledTabs[0];
  const focusable = enabledTabs.find((tab) => tab.id === focusedId) ?? selected;
  const horizontal = orientation === "horizontal";

  function select(next: string) {
    if (selected?.id === next) return;
    if (value === undefined) setInternalValue(next);
    onValueChange?.(next);
  }

  function handleKey(
    event: KeyboardEvent<HTMLButtonElement>,
    currentId: string,
  ) {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    const before = horizontal ? "ArrowLeft" : "ArrowUp";
    const after = horizontal ? "ArrowRight" : "ArrowDown";
    const currentIndex = enabledTabs.findIndex((tab) => tab.id === currentId);
    const count = enabledTabs.length;
    let targetIndex: number;
    if (event.key === "Home") targetIndex = 0;
    else if (event.key === "End") targetIndex = count - 1;
    else if (event.key === before)
      targetIndex = (currentIndex + count - 1) % count;
    else if (event.key === after) targetIndex = (currentIndex + 1) % count;
    else return;
    const target = enabledTabs[targetIndex];
    if (!target) return;
    event.preventDefault();
    tabRefs.current.get(target.id)?.focus();
    if (activationMode === "automatic") select(target.id);
  }

  return (
    <div
      css={{
        display: "flex",
        flexDirection: horizontal ? "column" : "row",
        alignItems: horizontal ? "stretch" : "flex-start",
        gap: theme.spacing[2],
        width: "min(32rem, 100%)",
        color: theme.color.slate900,
        fontFamily: theme.fontFamily.sans,
        fontSize: theme.fontSize[14],
      }}
    >
      <div
        role="tablist"
        aria-label={label}
        aria-orientation={orientation}
        onBlur={(event) => {
          if (
            !event.relatedTarget ||
            !event.currentTarget.contains(event.relatedTarget)
          )
            setFocusedId(undefined);
        }}
        css={{
          display: "flex",
          flexDirection: horizontal ? "row" : "column",
          flexWrap: horizontal ? "wrap" : "nowrap",
          alignItems: horizontal ? "end" : "stretch",
          gap: theme.spacing[1],
          maxWidth: horizontal ? "100%" : "40%",
        }}
      >
        {tabs.map((tab, index) => (
          <button
            key={tab.id}
            ref={(element) => {
              if (element) tabRefs.current.set(tab.id, element);
              else tabRefs.current.delete(tab.id);
            }}
            type="button"
            id={`${id}-tab-${index}`}
            role="tab"
            aria-selected={selected?.id === tab.id}
            aria-controls={`${id}-panel-${index}`}
            tabIndex={focusable?.id === tab.id ? 0 : -1}
            disabled={tab.disabled}
            onFocus={() => setFocusedId(tab.id)}
            onClick={() => select(tab.id)}
            onKeyDown={(event) => handleKey(event, tab.id)}
            css={{
              minHeight: theme.spacing[8],
              border: 0,
              borderBottom:
                variant === "line"
                  ? `2px solid ${selected?.id === tab.id ? theme.color.blue600 : theme.color.slate300}`
                  : undefined,
              borderRadius: variant === "pill" ? theme.spacing[2] : undefined,
              backgroundColor:
                selected?.id === tab.id
                  ? theme.color.blue100
                  : theme.color.slate50,
              color: theme.color.slate900,
              padding: `${theme.spacing[1]} ${theme.spacing[2]}`,
              font: "inherit",
              fontWeight:
                selected?.id === tab.id
                  ? theme.fontWeight.semibold
                  : theme.fontWeight.regular,
              cursor: "pointer",
              overflowWrap: "anywhere",
              "&:disabled": { opacity: 0.55, cursor: "not-allowed" },
              "&:focus-visible": {
                outline: `2px solid ${theme.color.blue600}`,
                outlineOffset: 2,
              },
            }}
          >
            {tab.label}
          </button>
        ))}
      </div>
      {!selected && <p css={{ margin: 0 }}>No tabs available</p>}
      {tabs.map((tab, index) => (
        <div
          key={tab.id}
          role="tabpanel"
          id={`${id}-panel-${index}`}
          aria-labelledby={`${id}-tab-${index}`}
          hidden={selected?.id !== tab.id}
          tabIndex={selected?.id === tab.id ? 0 : -1}
          css={{
            flex: 1,
            boxSizing: "border-box",
            minWidth: 0,
            minHeight: theme.spacing[16],
            padding: theme.spacing[3],
            border: `1px solid ${theme.color.slate300}`,
            borderRadius: theme.spacing[1],
            backgroundColor: theme.color.white,
            overflowWrap: "anywhere",
            "&:focus-visible": { outline: `2px solid ${theme.color.blue600}` },
          }}
        >
          {tab.panel}
        </div>
      ))}
    </div>
  );
}

export default Tabs;
