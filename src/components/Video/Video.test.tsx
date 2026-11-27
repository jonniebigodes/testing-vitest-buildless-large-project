import { configure, takeSnapshot } from '@chromatic-com/vitest';
import { describe, expect, test, vi } from 'vitest';
import { renderScenario } from '../../test-setup';
import Video from './Video';
import { scenarios } from './scenarios';

configure({ title: 'src/components/Video/Video' });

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
};

describe('Video', () => {
  test.for(cases)('$name', async ({ name, props }) => {
    const screen = await renderScenario(<Video {...props} />, 'centered');
    const media = screen.container.querySelector('video');
    if (!media) throw new Error('Expected a native video element');

    expect(media).toBeVisible();
    expect(media).toHaveAccessibleName(props.label);
    expect(media.controls).toBe(props.controls ?? true);
    expect(media.playsInline).toBe(props.playsInline ?? true);
    expect(media.muted).toBe(props.muted ?? false);
    expect(media.loop).toBe(props.loop ?? false);
    expect(media.preload).toBe(props.preload ?? 'metadata');
    const position = props.position ?? 'center';
    expect(media).toHaveStyle({
      objectFit: props.fit ?? 'contain',
      objectPosition: positions[position] ?? position,
      borderRadius: props.rounded ? '12px' : '0px',
    });
    for (const [attribute, value] of Object.entries({
      width: props.width,
      height: props.height,
      src: props.src,
      poster: props.poster,
      title: props.title,
    })) {
      if (value !== undefined)
        expect(media).toHaveAttribute(attribute, String(value));
      else expect(media).not.toHaveAttribute(attribute);
    }

    const sources = [...media.querySelectorAll('source')];
    expect(sources).toHaveLength(props.sources?.length ?? 0);
    for (const [index, source] of (props.sources ?? []).entries()) {
      expect(sources[index]).toHaveAttribute('src', source.src);
      if (source.type)
        expect(sources[index]).toHaveAttribute('type', source.type);
    }
    const tracks = [...media.querySelectorAll('track')];
    expect(tracks).toHaveLength(props.tracks?.length ?? 0);
    for (const [index, track] of (props.tracks ?? []).entries()) {
      expect(tracks[index]).toHaveAttribute('kind', track.kind);
      expect(tracks[index]).toHaveAttribute('src', track.src);
      expect(tracks[index].srclang).toBe(track.srcLang ?? '');
      expect(tracks[index].label).toBe(track.label ?? '');
      expect(tracks[index].default).toBe(track.default ?? false);
    }
    if (props.fallbackHref)
      expect(media.querySelector('a')).toHaveAttribute(
        'href',
        props.fallbackHref,
      );

    if ((props.src || props.sources?.length) && props.preload !== 'none') {
      await vi.waitFor(
        () => expect(media.readyState).toBeGreaterThanOrEqual(HTMLMediaElement.HAVE_METADATA),
        { timeout: 4000 },
      );
      expect(media.videoWidth).toBeGreaterThan(0);
      expect(Number.isFinite(media.duration)).toBe(true);
      expect(media.duration).toBeGreaterThan(1);
    }
    if (name === 'WithLocalizedTracks') {
      for (const { track } of tracks) {
        const initialMode = track.mode;
        track.mode = 'hidden';
        await vi.waitFor(() => expect(track.cues?.length).toBeGreaterThan(0));
        track.mode = initialMode;
      }
    }
    await takeSnapshot(`Video - ${name}`);

    if (name === 'Playback') {
      media.muted = true;
      await media.play();
      await vi.waitFor(() => expect(media.currentTime).toBeGreaterThan(0));
      media.pause();
      expect(media.paused).toBe(true);
    }
    if (name === 'SeekAndPause') {
      media.currentTime = 1;
      await vi.waitFor(() => expect(media.seeking).toBe(false));
      expect(media.currentTime).toBeCloseTo(1);
      expect(media.paused).toBe(true);
    }
  });
});
