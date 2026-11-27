import type { Meta, StoryObj } from '@storybook/react-vite';
import Image from './Image';
import { scenarios } from './scenarios';

const meta = {
  title: 'Components/Image',
  component: Image,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
} satisfies Meta<typeof Image>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { args: scenarios.Default };
export const WideCrop: Story = { args: scenarios.WideCrop };
export const Panorama: Story = { args: scenarios.Panorama };
export const PortraitCrop: Story = { args: scenarios.PortraitCrop };
export const SquareThumbnail: Story = { args: scenarios.SquareThumbnail };
export const LargeSquare: Story = { args: scenarios.LargeSquare };
export const SmallThumbnail: Story = { args: scenarios.SmallThumbnail };
export const FullDetail: Story = { args: scenarios.FullDetail };
export const Widescreen: Story = { args: scenarios.Widescreen };
export const Cover: Story = { args: scenarios.Cover };
export const Contain: Story = { args: scenarios.Contain };
export const Fill: Story = { args: scenarios.Fill };
export const ScaleDown: Story = { args: scenarios.ScaleDown };
export const NaturalCrop: Story = { args: scenarios.NaturalCrop };
export const PortraitContain: Story = { args: scenarios.PortraitContain };
export const SquareContain: Story = { args: scenarios.SquareContain };
export const SmallContain: Story = { args: scenarios.SmallContain };
export const TopAligned: Story = { args: scenarios.TopAligned };
export const BottomAligned: Story = { args: scenarios.BottomAligned };
export const LeftAligned: Story = { args: scenarios.LeftAligned };
export const RightAligned: Story = { args: scenarios.RightAligned };
export const CenterAligned: Story = { args: scenarios.CenterAligned };
export const UpperLeft: Story = { args: scenarios.UpperLeft };
export const LowerRight: Story = { args: scenarios.LowerRight };
export const PercentPosition: Story = { args: scenarios.PercentPosition };
export const OffsetPosition: Story = { args: scenarios.OffsetPosition };
export const SmallRadius: Story = { args: scenarios.SmallRadius };
export const LargeRadius: Story = { args: scenarios.LargeRadius };
export const CircularPortrait: Story = { args: scenarios.CircularPortrait };
export const CircularThumbnail: Story = { args: scenarios.CircularThumbnail };
export const RoundedContain: Story = { args: scenarios.RoundedContain };
export const RoundedPanorama: Story = { args: scenarios.RoundedPanorama };
export const Decorative: Story = { args: scenarios.Decorative };
export const DecorativeRound: Story = { args: scenarios.DecorativeRound };
export const LocalizedAlt: Story = { args: scenarios.LocalizedAlt };
export const LongAlt: Story = { args: scenarios.LongAlt };
export const TitleText: Story = { args: scenarios.TitleText };
export const NaturalRatio: Story = { args: scenarios.NaturalRatio };
export const IntrinsicSize: Story = { args: scenarios.IntrinsicSize };
export const EagerLoading: Story = { args: scenarios.EagerLoading };
export const LazyLoading: Story = { args: scenarios.LazyLoading };
export const AsyncDecoding: Story = { args: scenarios.AsyncDecoding };
export const SyncDecoding: Story = { args: scenarios.SyncDecoding };
export const HighPriority: Story = { args: scenarios.HighPriority };
export const LowPriority: Story = { args: scenarios.LowPriority };
export const ResponsiveDensity: Story = { args: scenarios.ResponsiveDensity };
export const ResponsiveSizes: Story = { args: scenarios.ResponsiveSizes };
export const WithFallback: Story = { args: scenarios.WithFallback };
export const RoundedFallback: Story = { args: scenarios.RoundedFallback };
export const UnavailableImage: Story = { args: scenarios.UnavailableImage };
