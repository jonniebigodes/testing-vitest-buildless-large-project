import { useTheme } from "@emotion/react";
import { useRef, useState, type KeyboardEvent } from "react";

export interface TreeNode {
  id: string;
  label: string;
  children?: readonly TreeNode[];
  disabled?: boolean;
}

export interface TreeViewProps {
  label: string;
  nodes: readonly TreeNode[];
  selectedId?: string | null;
  defaultSelectedId?: string;
  onSelect?: (id: string) => void;
  expandedIds?: readonly string[];
  defaultExpandedIds?: readonly string[];
  onExpandedChange?: (ids: string[]) => void;
  density?: "compact" | "comfortable";
  showIcons?: boolean;
}

function visibleNodes(
  nodes: readonly TreeNode[],
  expanded: ReadonlySet<string>,
  parent?: TreeNode,
): Array<{ node: TreeNode; parent?: TreeNode }> {
  return nodes.flatMap((node) => [
    { node, parent },
    ...(node.children && expanded.has(node.id)
      ? visibleNodes(node.children, expanded, node)
      : []),
  ]);
}

function TreeView({
  label,
  nodes,
  selectedId,
  defaultSelectedId,
  onSelect,
  expandedIds,
  defaultExpandedIds = [],
  onExpandedChange,
  density = "comfortable",
  showIcons = true,
}: TreeViewProps) {
  const theme = useTheme();
  const itemRefs = useRef(new Map<string, HTMLLIElement>());
  const [internalSelection, setInternalSelection] = useState(defaultSelectedId);
  const [internalExpanded, setInternalExpanded] = useState(defaultExpandedIds);
  const [focusedId, setFocusedId] = useState<string>();
  const expanded = new Set(expandedIds ?? internalExpanded);
  const selection = selectedId === undefined ? internalSelection : selectedId;
  const enabled = visibleNodes(nodes, expanded).filter(
    ({ node }) => !node.disabled,
  );
  const focusable =
    enabled.find(({ node }) => node.id === focusedId) ??
    enabled.find(({ node }) => node.id === selection) ??
    enabled[0];
  const compact = density === "compact";

  function select(node: TreeNode) {
    if (node.disabled || selection === node.id) return;
    if (selectedId === undefined) setInternalSelection(node.id);
    onSelect?.(node.id);
  }

  function toggle(node: TreeNode) {
    if (!node.children?.length || node.disabled) return;
    const next = expanded.has(node.id)
      ? [...expanded].filter((id) => id !== node.id)
      : [...expanded, node.id];
    if (expandedIds === undefined) setInternalExpanded(next);
    onExpandedChange?.(next);
  }

  function focus(node?: TreeNode) {
    if (node && !node.disabled) itemRefs.current.get(node.id)?.focus();
  }

  function handleKey(event: KeyboardEvent<HTMLLIElement>, node: TreeNode) {
    if (
      event.target !== event.currentTarget ||
      node.disabled ||
      event.altKey ||
      event.ctrlKey ||
      event.metaKey
    )
      return;
    const index = enabled.findIndex((item) => item.node.id === node.id);
    switch (event.key) {
      case "ArrowDown":
        focus(enabled[index + 1]?.node);
        break;
      case "ArrowUp":
        focus(enabled[index - 1]?.node);
        break;
      case "ArrowRight":
        if (expanded.has(node.id))
          focus(node.children?.find((child) => !child.disabled));
        else toggle(node);
        break;
      case "ArrowLeft":
        if (expanded.has(node.id)) toggle(node);
        else focus(enabled[index]?.parent);
        break;
      case "Home":
        focus(enabled[0]?.node);
        break;
      case "End":
        focus(enabled.at(-1)?.node);
        break;
      case "Enter":
      case " ":
        select(node);
        break;
      default:
        return;
    }
    event.preventDefault();
  }

  function renderNodes(items: readonly TreeNode[]) {
    return items.map((node) => {
      const hasChildren = !!node.children?.length;
      const isExpanded = hasChildren && expanded.has(node.id);
      const selected = selection === node.id;
      return (
        <li
          key={node.id}
          ref={(element) => {
            if (element) itemRefs.current.set(node.id, element);
            else itemRefs.current.delete(node.id);
          }}
          role="treeitem"
          aria-label={node.label}
          aria-selected={selected}
          aria-expanded={hasChildren ? isExpanded : undefined}
          aria-disabled={node.disabled || undefined}
          tabIndex={focusable?.node.id === node.id ? 0 : -1}
          onFocus={(event) => {
            if (event.currentTarget === event.target) setFocusedId(node.id);
          }}
          onKeyDown={(event) => handleKey(event, node)}
          css={{
            outline: 0,
            "&:focus-visible > div": {
              outline: `2px solid ${theme.color.blue600}`,
              outlineOffset: -2,
            },
          }}
        >
          <div
            onClick={() => {
              focus(node);
              select(node);
              toggle(node);
            }}
            css={{
              display: "flex",
              alignItems: "center",
              gap: theme.spacing[2],
              padding: `${compact ? theme.spacing[1] : theme.spacing[2]} ${theme.spacing[2]}`,
              borderRadius: theme.spacing[1],
              backgroundColor: selected ? theme.color.blue100 : "transparent",
              color: node.disabled
                ? theme.color.slate600
                : theme.color.slate900,
              cursor: node.disabled ? "not-allowed" : "pointer",
              overflowWrap: "anywhere",
              "&:hover": node.disabled
                ? undefined
                : {
                    backgroundColor: selected
                      ? theme.color.blue100
                      : theme.color.blue50,
                  },
            }}
          >
            {showIcons && (
              <span
                aria-hidden="true"
                css={{ width: theme.spacing[3], flexShrink: 0 }}
              >
                {hasChildren ? (isExpanded ? "▾" : "▸") : "·"}
              </span>
            )}
            <span>{node.label}</span>
          </div>
          {isExpanded && node.children && (
            <ul
              role="group"
              css={{
                listStyle: "none",
                margin: 0,
                paddingInlineStart: theme.spacing[4],
              }}
            >
              {renderNodes(node.children)}
            </ul>
          )}
        </li>
      );
    });
  }

  return (
    <div
      css={{
        boxSizing: "border-box",
        width: "min(24rem, 100%)",
        padding: theme.spacing[2],
        border: `1px solid ${theme.color.slate300}`,
        borderRadius: theme.spacing[2],
        color: theme.color.slate900,
        fontFamily: theme.fontFamily.sans,
        fontSize: theme.fontSize[14],
      }}
    >
      <strong css={{ display: "block", padding: theme.spacing[2] }}>
        {label}
      </strong>
      {nodes.length > 0 ? (
        <ul
          role="tree"
          aria-label={label}
          css={{ listStyle: "none", margin: 0, padding: 0 }}
        >
          {renderNodes(nodes)}
        </ul>
      ) : (
        <p
          css={{
            margin: 0,
            padding: theme.spacing[2],
            color: theme.color.slate700,
          }}
        >
          No items available
        </p>
      )}
    </div>
  );
}

export default TreeView;
