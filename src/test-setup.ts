import { ThemeProvider } from '@emotion/react';
import { render as baseRender } from 'vitest-browser-react';
import { createElement, type ReactNode } from 'react';
import { theme } from './tokens/theme';
import './test-layout.css';

const ThemeWrapper = ({ children }: { children: ReactNode }) =>
  createElement(ThemeProvider, { theme, children });

export const render = (ui: ReactNode, container?: HTMLElement) =>
  baseRender(ui, { container, wrapper: ThemeWrapper });

export function renderScenario(
  ui: ReactNode,
  layout: 'padded' | 'centered' | 'fullscreen' = 'padded',
) {
  const container = document.createElement('div');
  container.dataset.testLayout = layout;
  document.body.append(container);

  return render(ui, container);
}
