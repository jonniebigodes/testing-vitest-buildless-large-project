import { configure, takeSnapshot } from '@chromatic-com/vitest';
import { describe, expect, test, vi } from 'vitest';
import { renderScenario } from '../../test-setup';
import Image from './Image';
import { scenarios } from './scenarios';

configure({ title: 'src/components/Image/Image' });

const cases = Object.entries(scenarios).map(([name, props]) => ({
  name,
  props,
}));
const positions: Record<string, string> = {
  top: '50% 0%',
  bottom: '50% 100%',
  left: '0% 50%',
  right: '100% 50%',
  center: '50% 50%',
  'left top': '0% 0%',
  'right bottom': '100% 100%',
};
const radii = { none: '0px', small: '4px', large: '12px', circle: '50%' };

describe('Image', () => {
  test.for(cases)('$name', async ({ name, props }) => {
    const onError = vi.fn();
    const screen = await renderScenario(
      <Image {...props} onError={onError} />,
      'centered',
    );
    const image = screen.container.querySelector('img');

    expect(image).toBeInTheDocument();
    expect(image).toHaveAttribute('alt', props.alt);
    if (props.alt)
      await expect
        .element(screen.getByRole('img', { name: props.alt, exact: true }))
        .toBeVisible();
    else await expect.element(screen.getByRole('img')).not.toBeInTheDocument();
    for (const [attribute, value] of Object.entries({
      width: props.width,
      height: props.height,
      title: props.title,
      loading: props.loading,
      decoding: props.decoding,
      fetchpriority: props.fetchPriority,
      srcset: props.srcSet,
      sizes: props.sizes,
    })) {
      if (value !== undefined)
        expect(image).toHaveAttribute(attribute, String(value));
    }

    const position = props.position ?? 'center';
    expect(image).toHaveStyle({
      objectFit: props.fit ?? 'cover',
      objectPosition: positions[position] ?? position,
      borderRadius: radii[props.radius ?? 'none'],
    });
    if (name === 'UnavailableImage') {
      await vi.waitFor(() => expect(onError).toHaveBeenCalledTimes(1));
      expect(image?.naturalWidth).toBe(0);
    } else {
      await vi.waitFor(() => expect(image?.naturalWidth).toBeGreaterThan(0));
      if (props.fallbackSrc) expect(onError).toHaveBeenCalledTimes(1);
      else expect(onError).not.toHaveBeenCalled();
    }
    expect(image).toHaveAttribute('src', props.fallbackSrc ?? props.src);

    await takeSnapshot(`Image - ${name}`);
  });
});
