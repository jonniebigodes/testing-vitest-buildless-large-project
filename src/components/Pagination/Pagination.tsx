import { useTheme } from "@emotion/react";
import { useState } from "react";

export interface PaginationProps {
  label?: string;
  totalPages: number;
  page?: number;
  defaultPage?: number;
  onPageChange?: (page: number) => void;
  siblingCount?: 0 | 1 | 2 | 3;
  compact?: boolean;
  showFirstLast?: boolean;
}

function Pagination({
  label = "Pagination",
  totalPages,
  page,
  defaultPage = 1,
  onPageChange,
  siblingCount = 1,
  compact = false,
  showFirstLast = false,
}: PaginationProps) {
  const theme = useTheme();
  const [internalPage, setInternalPage] = useState(defaultPage);
  const last = Number.isFinite(totalPages)
    ? Math.max(1, Math.min(Number.MAX_SAFE_INTEGER, Math.floor(totalPages)))
    : 1;
  const requestedPage = page ?? internalPage;
  const current = Number.isFinite(requestedPage)
    ? Math.max(1, Math.min(last, Math.floor(requestedPage)))
    : 1;
  const visiblePages = new Set([1, last]);
  for (
    let candidate = Math.max(1, current - siblingCount);
    candidate <= Math.min(last, current + siblingCount);
    candidate++
  ) {
    visiblePages.add(candidate);
  }
  const sortedPages = [...visiblePages].sort((first, next) => first - next);
  const buttonStyle = {
    minWidth: theme.spacing[8],
    minHeight: theme.spacing[8],
    padding: `0 ${theme.spacing[2]}`,
    border: `1px solid ${theme.color.slate400}`,
    borderRadius: theme.spacing[1],
    color: theme.color.slate900,
    backgroundColor: theme.color.white,
    font: "inherit",
    cursor: "pointer",
    "&:disabled": { opacity: 0.55, cursor: "not-allowed" },
    "&:focus-visible": {
      outline: `2px solid ${theme.color.blue600}`,
      outlineOffset: 2,
    },
  };

  function select(next: number) {
    if (next === current) return;
    if (page === undefined) setInternalPage(next);
    onPageChange?.(next);
  }

  function pageButton(number: number) {
    const selected = number === current;
    return (
      <button
        key={number}
        type="button"
        aria-label={`Page ${number}`}
        aria-current={selected ? "page" : undefined}
        onClick={() => select(number)}
        css={[
          buttonStyle,
          selected && {
            borderColor: theme.color.blue600,
            backgroundColor: theme.color.blue600,
            color: theme.color.white,
          },
        ]}
      >
        {number}
      </button>
    );
  }

  return (
    <nav
      aria-label={label}
      css={{
        display: "flex",
        alignItems: "center",
        flexWrap: "wrap",
        gap: theme.spacing[1],
        color: theme.color.slate900,
        fontFamily: theme.fontFamily.sans,
        fontSize: theme.fontSize[14],
        fontVariantNumeric: "tabular-nums",
      }}
    >
      {showFirstLast && (
        <button
          type="button"
          css={buttonStyle}
          disabled={current === 1}
          onClick={() => select(1)}
        >
          First page
        </button>
      )}
      <button
        type="button"
        css={buttonStyle}
        disabled={current === 1}
        onClick={() => select(current - 1)}
      >
        Previous page
      </button>
      {compact ? (
        <span aria-live="polite" css={{ padding: `0 ${theme.spacing[2]}` }}>
          Page {current} of {last}
        </span>
      ) : (
        sortedPages.map((number, index) => {
          const previous = sortedPages[index - 1];
          const gap = previous === undefined ? 0 : number - previous;
          return [
            gap > 2 && (
              <span
                key={`gap-${number}`}
                aria-hidden="true"
                css={{ padding: `0 ${theme.spacing[1]}` }}
              >
                …
              </span>
            ),
            gap === 2 && pageButton(number - 1),
            pageButton(number),
          ];
        })
      )}
      <button
        type="button"
        css={buttonStyle}
        disabled={current === last}
        onClick={() => select(current + 1)}
      >
        Next page
      </button>
      {showFirstLast && (
        <button
          type="button"
          css={buttonStyle}
          disabled={current === last}
          onClick={() => select(last)}
        >
          Last page
        </button>
      )}
    </nav>
  );
}

export default Pagination;
