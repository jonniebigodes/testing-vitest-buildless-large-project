import type { Meta, StoryObj } from '@storybook/react-vite';
import Card from './Card';
import { scenarios } from './scenarios';

const meta = {
  title: 'Components/Card',
  component: Card,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  render: (args) => (
    <div css={{ width: 'min(28rem, 88vw)' }}>
      <Card {...args} />
    </div>
  ),
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { args: scenarios.Default };
export const TitleOnly: Story = { args: scenarios.TitleOnly };
export const TitleAndDescription: Story = {
  args: scenarios.TitleAndDescription,
};
export const WithEyebrow: Story = { args: scenarios.WithEyebrow };
export const WithMedia: Story = { args: scenarios.WithMedia };
export const DecorativeMedia: Story = { args: scenarios.DecorativeMedia };
export const SmallMediaSource: Story = { args: scenarios.SmallMediaSource };
export const LinkedTitle: Story = { args: scenarios.LinkedTitle };
export const LinkedMediaCard: Story = { args: scenarios.LinkedMediaCard };
export const ExternalDestination: Story = {
  args: scenarios.ExternalDestination,
};
export const WithFooter: Story = { args: scenarios.WithFooter };
export const WithContent: Story = { args: scenarios.WithContent };
export const WithFooterAction: Story = { args: scenarios.WithFooterAction };
export const WithFooterLinks: Story = { args: scenarios.WithFooterLinks };
export const CompleteTravelCard: Story = { args: scenarios.CompleteTravelCard };
export const Outlined: Story = { args: scenarios.Outlined };
export const Elevated: Story = { args: scenarios.Elevated };
export const Filled: Story = { args: scenarios.Filled };
export const OutlinedWithMedia: Story = { args: scenarios.OutlinedWithMedia };
export const ElevatedWithMedia: Story = { args: scenarios.ElevatedWithMedia };
export const FilledWithMedia: Story = { args: scenarios.FilledWithMedia };
export const Compact: Story = { args: scenarios.Compact };
export const Comfortable: Story = { args: scenarios.Comfortable };
export const Spacious: Story = { args: scenarios.Spacious };
export const CompactWithMedia: Story = { args: scenarios.CompactWithMedia };
export const SpaciousWithMedia: Story = { args: scenarios.SpaciousWithMedia };
export const Horizontal: Story = { args: scenarios.Horizontal };
export const HorizontalCompact: Story = { args: scenarios.HorizontalCompact };
export const HorizontalSpacious: Story = { args: scenarios.HorizontalSpacious };
export const HorizontalElevated: Story = { args: scenarios.HorizontalElevated };
export const HorizontalWithFooter: Story = {
  args: scenarios.HorizontalWithFooter,
};
export const HorizontalLinked: Story = { args: scenarios.HorizontalLinked };
export const HorizontalWithoutMedia: Story = {
  args: scenarios.HorizontalWithoutMedia,
};
export const Inverted: Story = { args: scenarios.Inverted };
export const InvertedFilled: Story = { args: scenarios.InvertedFilled };
export const InvertedElevated: Story = { args: scenarios.InvertedElevated };
export const InvertedWithMedia: Story = { args: scenarios.InvertedWithMedia };
export const InvertedHorizontal: Story = { args: scenarios.InvertedHorizontal };
export const InvertedWithActions: Story = {
  args: scenarios.InvertedWithActions,
};
export const HeadingLevelThree: Story = { args: scenarios.HeadingLevelThree };
export const HeadingLevelFour: Story = { args: scenarios.HeadingLevelFour };
export const LongTitle: Story = { args: scenarios.LongTitle };
export const LongDescription: Story = { args: scenarios.LongDescription };
export const UnbrokenText: Story = { args: scenarios.UnbrokenText };
export const LocalizedCopy: Story = { args: scenarios.LocalizedCopy };
export const RightToLeftCopy: Story = { args: scenarios.RightToLeftCopy };
export const StatusCard: Story = { args: scenarios.StatusCard };
export const ProductSummary: Story = { args: scenarios.ProductSummary };
export const TripSummary: Story = { args: scenarios.TripSummary };
export const KeyboardLink: Story = { args: scenarios.KeyboardLink };
