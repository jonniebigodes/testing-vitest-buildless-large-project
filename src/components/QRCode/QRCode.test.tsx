import { configure, takeSnapshot } from '@chromatic-com/vitest';
import { expect, test, vi } from 'vitest';
import { renderScenario } from '../../test-setup';
import { theme } from '../../tokens/theme';
import QRCode from './QRCode';
import { qrCases, type QRCase } from './QRCode.scenarios';

configure({ title: 'src/components/QRCode/QRCode' });

const cases = Object.entries<QRCase>(qrCases).map(([name, fixture]) => ({ name, ...fixture }));

test.for(cases)('$name', async (scenario) => {
  const { name, props } = scenario;
  const screen = await renderScenario(<QRCode {...props} />, 'centered');
  const image = screen.getByRole('img', { name: props.label ?? 'QR code' });
  const download = screen.getByRole('link', { name: 'Download QR code' });

  if (!('modules' in scenario)) {
    await expect.element(image).toBeVisible();
    await expect.element(image).toHaveAttribute('src', scenario.props.src);
    await expect.element(image).toHaveAttribute('width', String(props.size ?? 176));
    const img = image.element() as HTMLImageElement;
    await img.decode();
    expect(img.naturalWidth).toBe(1000);
    expect(img.naturalHeight).toBe(1000);

    if (props.downloadName) {
      await expect.element(download).toHaveAttribute('download', props.downloadName);
      const link = download.element() as HTMLAnchorElement;
      expect(link.href).toBe(img.currentSrc);
      if (name === 'Default') {
        const createObjectURL = vi.spyOn(URL, 'createObjectURL');
        try {
          await download.click();
          await vi.waitFor(() => expect(createObjectURL).toHaveBeenCalled());
          const file = createObjectURL.mock.calls[0][0] as Blob;
          expect(file.type).toBe('image/png');
          const signature = new Uint8Array(await file.arrayBuffer(), 0, 8);
          expect([...signature]).toEqual([137, 80, 78, 71, 13, 10, 26, 10]);
        } finally {
          createObjectURL.mockRestore();
        }
      }
    }
  } else if (scenario.modules === null) {
    await expect.element(image).not.toBeInTheDocument();
    await expect.element(screen.getByRole('status')).toHaveTextContent(
      props.value ? 'This QR code needs a shorter value.' : 'Enter a value to generate a QR code.',
    );
  } else {
    const { modules } = scenario;
    const dimension = modules + 8;
    await expect.element(image).toBeVisible();
    await expect.element(image).toHaveAttribute('viewBox', `0 0 ${dimension} ${dimension}`);
    await expect.element(image).toHaveAttribute('width', String(props.size ?? 176));
    const path = image.element().querySelector('path');
    const color = { black: theme.color.black, slate: theme.color.slate900, blue: theme.color.blue600, purple: theme.color.purple600 };
    expect(path).toHaveAttribute('fill', color[props.tone ?? 'black']);
    const drawing = path?.getAttribute('d') ?? '';
    const points = [...drawing.matchAll(/M(\d+) (\d+)h1v1h-1z/g)];
    expect(points.length).toBeGreaterThan(modules);
    expect(points.every(([, x, y]) => [Number(x), Number(y)].every(axis => axis >= 4 && axis < dimension - 4))).toBe(true);
    const dark = new Set(points.map(([, x, y]) => `${x},${y}`));
    for (const [left, top] of [[4, 4], [modules - 3, 4], [4, modules - 3]]) {
      for (let y = 0; y < 7; y++) {
        for (let x = 0; x < 7; x++) {
          expect(dark.has(`${left + x},${top + y}`)).toBe(Math.max(Math.abs(x - 3), Math.abs(y - 3)) !== 2);
        }
      }
    }
    if (props.downloadName) {
      await expect.element(download).toHaveAttribute('download', props.downloadName);
      const href = download.element().getAttribute('href') ?? '';
      const exported = new DOMParser().parseFromString(decodeURIComponent(href.split(',').slice(1).join(',')), 'image/svg+xml');
      expect(exported.querySelector('path')).toHaveAttribute('d', drawing);
    }
  }
  if (!props.downloadName) await expect.element(download).not.toBeInTheDocument();
  await takeSnapshot(`QRCode - ${name}`);
});
