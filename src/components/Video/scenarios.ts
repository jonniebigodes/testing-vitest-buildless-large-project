import { flowerPoster, flowerPosterSmall, flowerVideo } from '../../assets/component-media';
import type { VideoProps, VideoTrack } from './Video';

const cue = (text: string) =>
  `data:text/vtt;charset=utf-8,${encodeURIComponent(`WEBVTT\n\n00:00:00.000 --> 00:00:02.000\n${text}\n`)}`;

const captions: VideoTrack = {
  src: cue('A bee visits a purple flower.'),
  kind: 'captions',
  srcLang: 'en',
  label: 'English',
};
const subtitles: VideoTrack = {
  src: cue('Uma abelha pousa numa flor roxa.'),
  kind: 'subtitles',
  srcLang: 'pt',
  label: 'Português',
};
const video = (extras: Partial<VideoProps> = {}): VideoProps => ({
  label: 'A bee visiting a flower',
  src: flowerVideo,
  poster: flowerPoster,
  width: 320,
  height: 180,
  ...extras,
});

export const scenarios = {
  Default: video(),
  Wide: video({ width: 416, height: 234 }),
  Compact: video({ width: 192, height: 108 }),
  Small: video({ width: 144, height: 81 }),
  TallFrame: video({ width: 184, height: 248 }),
  SquareFrame: video({ width: 232, height: 232 }),
  PanoramaFrame: video({ width: 384, height: 128 }),
  Rounded: video({ rounded: true }),
  RoundedCompact: video({ width: 208, height: 117, rounded: true }),
  RoundedSquare: video({
    width: 192,
    height: 192,
    rounded: true,
    fit: 'cover',
  }),
  Cover: video({ width: 264, height: 144, fit: 'cover' }),
  Contain: video({ width: 264, height: 144, fit: 'contain' }),
  Fill: video({ width: 264, height: 144, fit: 'fill' }),
  ScaleDown: video({ width: 384, height: 256, fit: 'scale-down' }),
  NaturalClip: video({ width: 240, height: 128, fit: 'none' }),
  AlignTop: video({ width: 288, height: 112, fit: 'cover', position: 'top' }),
  AlignBottom: video({
    width: 288,
    height: 112,
    fit: 'cover',
    position: 'bottom',
  }),
  AlignLeft: video({ width: 144, height: 224, fit: 'cover', position: 'left' }),
  AlignRight: video({
    width: 144,
    height: 224,
    fit: 'cover',
    position: 'right',
  }),
  AlignOffset: video({
    width: 144,
    height: 224,
    fit: 'cover',
    position: '24% 75%',
  }),
  NoControls: video({ controls: false }),
  NoControlsRounded: video({
    controls: false,
    rounded: true,
    width: 280,
    height: 160,
  }),
  NoControlsSquare: video({
    controls: false,
    rounded: true,
    width: 184,
    height: 184,
    fit: 'cover',
  }),
  Muted: video({ muted: true }),
  Loop: video({ loop: true }),
  MutedLoop: video({
    muted: true,
    loop: true,
    controls: false,
    width: 288,
    height: 162,
  }),
  PreloadNone: video({ preload: 'none' }),
  PreloadMetadata: video({ preload: 'metadata', width: 304, height: 171 }),
  PreloadAuto: video({ preload: 'auto', width: 336, height: 189 }),
  InlinePlayback: video({ playsInline: true, width: 340, height: 190 }),
  NativeFullscreenPlayback: video({
    playsInline: false,
    width: 340,
    height: 190,
  }),
  WithoutPoster: video({ poster: undefined }),
  PosterOnly: video({ src: undefined, preload: 'none' }),
  LowResolutionPoster: video({ poster: flowerPosterSmall }),
  RoundedPosterOnly: video({
    src: undefined,
    width: 224,
    height: 224,
    rounded: true,
    fit: 'cover',
  }),
  SourceElement: video({
    src: undefined,
    sources: [{ src: flowerVideo, type: 'video/webm' }],
  }),
  SourceWithoutMime: video({ src: undefined, sources: [{ src: flowerVideo }] }),
  SourceFallback: video({
    src: undefined,
    sources: [
      { src: 'data:video/nope,', type: 'video/nope' },
      { src: flowerVideo, type: 'video/webm' },
    ],
  }),
  WithCaptions: video({ tracks: [captions] }),
  DefaultCaptions: video({ tracks: [{ ...captions, default: true }] }),
  WithSubtitles: video({ tracks: [subtitles] }),
  WithLocalizedTracks: video({ tracks: [captions, subtitles] }),
  DefaultLocalizedSubtitle: video({
    tracks: [captions, { ...subtitles, default: true }],
  }),
  DownloadFallback: video({ fallbackHref: flowerVideo }),
  FallbackWithoutSource: video({
    src: undefined,
    fallbackHref: flowerVideo,
    width: 256,
    height: 144,
  }),
  LocalizedLabel: video({
    label: 'Uma abelha numa flor',
    width: 328,
    height: 184,
  }),
  TitleText: video({
    title: 'A closer look at a flower',
    width: 328,
    height: 184,
  }),
  AspectRatioFromMedia: video({
    width: 288,
    height: undefined,
    poster: undefined,
    preload: 'auto',
  }),
  Playback: video({ preload: 'auto', width: 352, height: 198 }),
  SeekAndPause: video({
    preload: 'auto',
    muted: true,
    width: 294,
    height: 165,
  }),
};
