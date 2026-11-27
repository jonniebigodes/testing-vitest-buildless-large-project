import { configure, takeSnapshot } from '@chromatic-com/vitest';
import { expect, test, vi } from 'vitest';
import { renderScenario } from '../../test-setup';
import LogViewer, { type LogViewerProps } from './LogViewer';
import { logCases } from './LogViewer.scenarios';

configure({ title: 'src/components/LogViewer/LogViewer' });

const cases = Object.entries<LogViewerProps>(logCases).map(([name, props]) => ({ name, props }));
const atBottom = (element: HTMLElement) => Math.abs(element.scrollHeight - element.clientHeight - element.scrollTop) < 2;

test.for(cases)('$name', async ({ name, props }) => {
  const onPausedChange = vi.fn();
  const example = (args: LogViewerProps) => <div css={{ padding: 16, background: props.inverted ? '#1e293b' : undefined }}>
    <LogViewer {...args} onPausedChange={onPausedChange} />
  </div>;
  const screen = await renderScenario(example(props), 'centered');
  const viewport = screen.getByRole('log', { name: props.label });
  const element = viewport.element() as HTMLElement;
  const search = screen.getByRole('searchbox', { name: 'Search logs' });
  const paused = props.paused ?? props.defaultPaused ?? false;
  const query = props.searchable === false ? '' : props.defaultQuery ?? '';
  const matches = query ? props.entries.filter(row => row.message.includes(query)).length : 0;

  await expect.element(viewport).toHaveAttribute('aria-live', paused ? 'off' : 'polite');
  expect(element.querySelectorAll('li')).toHaveLength(props.entries.length);
  if (props.entries.length) {
    const row = element.querySelector('li');
    expect(row).toHaveStyle({ whiteSpace: props.wrap ? 'pre-wrap' : 'pre' });
    expect(row?.querySelector('[aria-hidden="true"]')?.textContent).toBe(props.showLineNumbers ? '1' : undefined);
  } else await expect.element(viewport.getByText('No log entries.')).toBeVisible();
  if (props.searchable === false) await expect.element(search).not.toBeInTheDocument();
  else await expect.element(search).toHaveValue(query);
  if (query) {
    await expect.element(screen.getByRole('status')).toHaveTextContent(matches ? `Match 1 of ${matches}` : 'No matches');
    expect(element.querySelectorAll('mark')).toHaveLength(matches);
  }
  if (!paused && !query) expect(atBottom(element)).toBe(true);
  await takeSnapshot(`LogViewer - ${name}`);

  if (name.endsWith('Append')) {
    const start = element.scrollTop;
    const entries = [...props.entries, { id: 'new', message: 'A new fixture line' }];
    await screen.rerender(example({ ...props, entries }));
    await expect.element(viewport.getByText('A new fixture line')).toBeInTheDocument();
    if (paused) expect(element.scrollTop).toBe(start);
    else expect(atBottom(element)).toBe(true);
    if (name === 'ResumeAppend') {
      await screen.getByRole('button', { name: 'Resume following' }).click();
      expect(atBottom(element)).toBe(true);
      expect(onPausedChange).toHaveBeenCalledExactlyOnceWith(false);
    }
  } else if (name === 'MatchNavigation') {
    const initial = element.querySelector('[aria-current="true"]');
    await screen.getByRole('button', { name: 'Next match' }).click();
    await expect.element(screen.getByRole('status')).toHaveTextContent('Match 2');
    expect(element.querySelector('[aria-current="true"]')).not.toBe(initial);
    await screen.getByRole('button', { name: 'Previous match' }).click();
    expect(element.querySelector('[aria-current="true"]')).toBe(initial);
  } else {
    await screen.getByRole('button', { name: paused ? 'Resume following' : 'Pause following' }).click();
    expect(onPausedChange).toHaveBeenCalledExactlyOnceWith(!paused);
    const expected = props.paused ?? !paused;
    await expect.element(viewport).toHaveAttribute('aria-live', expected ? 'off' : 'polite');
  }
});
