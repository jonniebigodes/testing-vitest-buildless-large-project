import { configure, takeSnapshot } from '@chromatic-com/vitest';
import { describe, expect, test, vi } from 'vitest';
import { userEvent } from 'vitest/browser';
import { renderScenario } from '../../test-setup';
import Card, { type CardProps } from './Card';
import { scenarios } from './scenarios';

configure({ title: 'src/components/Card/Card' });

const cases = Object.entries<CardProps>(scenarios).map(([name, props]) => ({
  name,
  props,
}));

describe('Card', () => {
  test.for(cases)('$name', async ({ name, props }) => {
    const screen = await renderScenario(
      <div css={{ width: 'min(28rem, 88vw)' }}>
        <Card {...props} />
      </div>,
      'centered',
    );
    const article = screen.getByRole('article', {
      name: props.title,
      exact: true,
    });
    const heading = article.getByRole('heading', {
      name: props.title,
      level: props.headingLevel ?? 2,
      exact: true,
    });
    const link = heading.getByRole('link', { name: props.title, exact: true });
    const element = article.element();

    await expect.element(heading).toBeVisible();
    if (props.href)
      await expect.element(link).toHaveAttribute('href', props.href);
    else await expect.element(link).not.toBeInTheDocument();
    for (const text of [
      props.eyebrow,
      props.description,
      props.children,
      props.footer,
    ]) {
      if (typeof text === 'string')
        await expect
          .element(article.getByText(text, { exact: true }))
          .toBeVisible();
    }

    const footer = element.querySelector('footer');
    if (props.footer != null) expect(footer).toBeInTheDocument();
    else expect(footer).not.toBeInTheDocument();
    const image = element.querySelector('img');
    if (props.media) {
      expect(image).toHaveAttribute('src', props.media.src);
      expect(image).toHaveAttribute('alt', props.media.alt);
      await vi.waitFor(() => expect(image?.naturalWidth).toBeGreaterThan(0));
    } else {
      expect(image).not.toBeInTheDocument();
    }
    const style = getComputedStyle(element);
    const columns = style.gridTemplateColumns.split(' ');
    expect(columns).toHaveLength(
      props.orientation === 'horizontal' && props.media ? 2 : 1,
    );
    expect(style.boxShadow === 'none').toBe(props.variant !== 'elevated');
    if (props.inverted) expect(style.color).toBe('rgb(255, 255, 255)');

    await takeSnapshot(`Card - ${name}`);

    if (name === 'KeyboardLink') {
      await userEvent.keyboard('{Tab}');
      await expect.element(link).toHaveFocus();
    }
    if (name === 'WithFooterAction' || name === 'InvertedWithActions') {
      const action = article.getByRole('button', { name: 'Save guide' });
      await expect.element(action).toBeEnabled();
    }
  });
});
