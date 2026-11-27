import { useTheme } from '@emotion/react';
import { useId, useLayoutEffect, useRef, useState } from 'react';

export interface LogEntry {
  id: string;
  message: string;
  timestamp?: string;
  level?: 'info' | 'warning' | 'error';
}

export interface LogViewerProps {
  label: string;
  entries: readonly LogEntry[];
  height?: number;
  wrap?: boolean;
  defaultPaused?: boolean;
  paused?: boolean;
  onPausedChange?: (paused: boolean) => void;
  searchable?: boolean;
  defaultQuery?: string;
  showLineNumbers?: boolean;
  inverted?: boolean;
}

function highlight(message: string, query: string) {
  if (!query) return message;
  const expression = new RegExp(query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi');
  const parts: (string | React.JSX.Element)[] = [];
  let end = 0;
  for (const match of message.matchAll(expression)) {
    parts.push(message.slice(end, match.index), <mark key={match.index}>{match[0]}</mark>);
    end = match.index + match[0].length;
  }
  return [...parts, message.slice(end)];
}

export default function LogViewer({
  label, entries, height = 240, wrap = false, defaultPaused = false, paused,
  onPausedChange, searchable = true, defaultQuery = '', showLineNumbers = false, inverted = false,
}: LogViewerProps) {
  const t = useTheme();
  const id = useId();
  const viewport = useRef<HTMLDivElement>(null);
  const [internalPaused, setInternalPaused] = useState(defaultPaused);
  const [query, setQuery] = useState(defaultQuery);
  const [active, setActive] = useState(0);
  const isPaused = paused ?? internalPaused;
  const term = searchable ? query.trim() : '';
  const matches = term ? entries.filter(entry => entry.message.toLowerCase().includes(term.toLowerCase())) : [];
  const index = matches.length === 0 ? 0 : Math.min(active, matches.length - 1);
  const current = matches[index]?.id;
  const tail = entries.at(-1);

  useLayoutEffect(() => {
    const view = viewport.current;
    if (view && !isPaused && !term) view.scrollTop = view.scrollHeight;
  }, [entries.length, tail, isPaused, term]);

  useLayoutEffect(() => {
    const view = viewport.current;
    const row = view?.querySelector<HTMLElement>('[aria-current="true"]');
    if (!view || !row) return;
    const top = row.offsetTop;
    const bottom = top + row.offsetHeight;
    if (top < view.scrollTop) view.scrollTop = top;
    else if (bottom > view.scrollTop + view.clientHeight) view.scrollTop = bottom - view.clientHeight;
  }, [current, term]);

  const buttonStyle = {
    font: 'inherit', padding: t.spacing[1], minHeight: t.spacing[8],
    border: `1px solid ${t.color.slate400}`, borderRadius: t.spacing[1], cursor: 'pointer',
    color: inverted ? t.color.white : t.color.slate900,
    backgroundColor: inverted ? t.color.slate800 : t.color.white,
    '&:disabled': { opacity: 0.55, cursor: 'not-allowed' },
  };
  const lineStyle = {
    color: inverted ? t.color.slate300 : t.color.slate600,
    userSelect: 'none',
    marginInlineEnd: t.spacing[2],
  } as const;

  return (
    <section aria-label={label} css={{ width: 'min(42rem, 86vw)', color: inverted ? t.color.white : t.color.slate900, fontFamily: t.fontFamily.sans }}>
      <div css={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: t.spacing[2], marginBlockEnd: t.spacing[2] }}>
        <button type="button" css={buttonStyle} onClick={() => {
          if (paused === undefined) setInternalPaused(!isPaused);
          onPausedChange?.(!isPaused);
        }}>
          {isPaused ? 'Resume following' : 'Pause following'}
        </button>
        {searchable && <>
          <label htmlFor={`${id}-query`}>Search logs</label>
          <input id={`${id}-query`} type="search" value={query} onChange={event => { setQuery(event.currentTarget.value); setActive(0); }}
            css={{ font: 'inherit', minWidth: 0, maxWidth: '100%', boxSizing: 'border-box', padding: t.spacing[1] }} />
          {term && <>
            <span role="status">{matches.length ? `Match ${index + 1} of ${matches.length}` : 'No matches'}</span>
            <button type="button" css={buttonStyle} disabled={matches.length < 2} onClick={() => setActive((index - 1 + matches.length) % matches.length)}>Previous match</button>
            <button type="button" css={buttonStyle} disabled={matches.length < 2} onClick={() => setActive((index + 1) % matches.length)}>Next match</button>
          </>}
        </>}
      </div>
      <div
        ref={viewport}
        role="log"
        aria-label={label}
        aria-live={isPaused ? 'off' : 'polite'}
        tabIndex={0}
        css={{
          position: 'relative', height, overflow: 'auto',
          border: `1px solid ${t.color.slate400}`, borderRadius: t.spacing[2],
          background: inverted ? t.color.slate900 : t.color.slate50,
          fontFamily: t.fontFamily.mono, fontSize: t.fontSize[12],
          '&:focus-visible': { outline: `2px solid ${t.color.blue500}`, outlineOffset: 2 },
        }}
      >
        {entries.length ? (
          <ol css={{ listStyle: 'none', padding: 0, margin: 0, minWidth: wrap ? undefined : 'max-content' }}>
            {entries.map((entry, line) => (
              <li key={entry.id} aria-current={entry.id === current ? true : undefined} css={{
                padding: `${t.spacing[1]} ${t.spacing[2]}`,
                whiteSpace: wrap ? 'pre-wrap' : 'pre',
                overflowWrap: wrap ? 'anywhere' : undefined,
                backgroundColor: entry.id === current ? inverted ? t.color.slate700 : t.color.blue100 : undefined,
                '& mark': { backgroundColor: t.color.yellow300, color: t.color.slate900 },
              }}>
                {showLineNumbers && <span aria-hidden="true" css={lineStyle}>{line + 1}</span>}
                {entry.timestamp && <span css={lineStyle}>{entry.timestamp}</span>}
                {entry.level && <span css={lineStyle}>[{entry.level.toUpperCase()}]</span>}
                {highlight(entry.message, term)}
              </li>
            ))}
          </ol>
        ) : <p css={{ margin: t.spacing[2] }}>No log entries.</p>}
      </div>
    </section>
  );
}
