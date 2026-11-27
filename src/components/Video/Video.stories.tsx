import type { Meta, StoryObj } from '@storybook/react-vite';
import Video from './Video';
import { scenarios } from './scenarios';

const meta = {
  title: 'Components/Video',
  component: Video,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
} satisfies Meta<typeof Video>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { args: scenarios.Default };
export const Wide: Story = { args: scenarios.Wide };
export const Compact: Story = { args: scenarios.Compact };
export const Small: Story = { args: scenarios.Small };
export const TallFrame: Story = { args: scenarios.TallFrame };
export const SquareFrame: Story = { args: scenarios.SquareFrame };
export const PanoramaFrame: Story = { args: scenarios.PanoramaFrame };
export const Rounded: Story = { args: scenarios.Rounded };
export const RoundedCompact: Story = { args: scenarios.RoundedCompact };
export const RoundedSquare: Story = { args: scenarios.RoundedSquare };
export const Cover: Story = { args: scenarios.Cover };
export const Contain: Story = { args: scenarios.Contain };
export const Fill: Story = { args: scenarios.Fill };
export const ScaleDown: Story = { args: scenarios.ScaleDown };
export const NaturalClip: Story = { args: scenarios.NaturalClip };
export const AlignTop: Story = { args: scenarios.AlignTop };
export const AlignBottom: Story = { args: scenarios.AlignBottom };
export const AlignLeft: Story = { args: scenarios.AlignLeft };
export const AlignRight: Story = { args: scenarios.AlignRight };
export const AlignOffset: Story = { args: scenarios.AlignOffset };
export const NoControls: Story = { args: scenarios.NoControls };
export const NoControlsRounded: Story = { args: scenarios.NoControlsRounded };
export const NoControlsSquare: Story = { args: scenarios.NoControlsSquare };
export const Muted: Story = { args: scenarios.Muted };
export const Loop: Story = { args: scenarios.Loop };
export const MutedLoop: Story = { args: scenarios.MutedLoop };
export const PreloadNone: Story = { args: scenarios.PreloadNone };
export const PreloadMetadata: Story = { args: scenarios.PreloadMetadata };
export const PreloadAuto: Story = { args: scenarios.PreloadAuto };
export const InlinePlayback: Story = { args: scenarios.InlinePlayback };
export const NativeFullscreenPlayback: Story = {
  args: scenarios.NativeFullscreenPlayback,
};
export const WithoutPoster: Story = { args: scenarios.WithoutPoster };
export const PosterOnly: Story = { args: scenarios.PosterOnly };
export const LowResolutionPoster: Story = {
  args: scenarios.LowResolutionPoster,
};
export const RoundedPosterOnly: Story = { args: scenarios.RoundedPosterOnly };
export const SourceElement: Story = { args: scenarios.SourceElement };
export const SourceWithoutMime: Story = { args: scenarios.SourceWithoutMime };
export const SourceFallback: Story = { args: scenarios.SourceFallback };
export const WithCaptions: Story = { args: scenarios.WithCaptions };
export const DefaultCaptions: Story = { args: scenarios.DefaultCaptions };
export const WithSubtitles: Story = { args: scenarios.WithSubtitles };
export const WithLocalizedTracks: Story = {
  args: scenarios.WithLocalizedTracks,
};
export const DefaultLocalizedSubtitle: Story = {
  args: scenarios.DefaultLocalizedSubtitle,
};
export const DownloadFallback: Story = { args: scenarios.DownloadFallback };
export const FallbackWithoutSource: Story = {
  args: scenarios.FallbackWithoutSource,
};
export const LocalizedLabel: Story = { args: scenarios.LocalizedLabel };
export const TitleText: Story = { args: scenarios.TitleText };
export const AspectRatioFromMedia: Story = {
  args: scenarios.AspectRatioFromMedia,
};
export const Playback: Story = { args: scenarios.Playback };
export const SeekAndPause: Story = { args: scenarios.SeekAndPause };
