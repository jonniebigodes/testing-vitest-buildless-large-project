import type { Meta, StoryObj } from "@storybook/react-vite";
import Timeline from "./Timeline";
import { scenarios } from "./Timeline.scenarios";

const meta = {
  title: "Components/Timeline",
  component: Timeline,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
} satisfies Meta<typeof Timeline>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { args: scenarios.Default };
export const SingleEvent: Story = { args: scenarios.SingleEvent };
export const TwoEvents: Story = { args: scenarios.TwoEvents };
export const ManyEvents: Story = { args: scenarios.ManyEvents };
export const NamedTimeline: Story = { args: scenarios.NamedTimeline };
export const TimestampOnlyItem: Story = { args: scenarios.TimestampOnlyItem };
export const DateOnlyValues: Story = { args: scenarios.DateOnlyValues };
export const TimeOnlyValues: Story = { args: scenarios.TimeOnlyValues };
export const UTCDateTime: Story = { args: scenarios.UTCDateTime };
export const OffsetDateTime: Story = { args: scenarios.OffsetDateTime };
export const WithDescription: Story = { args: scenarios.WithDescription };
export const DescriptionsAcrossEvents: Story = { args: scenarios.DescriptionsAcrossEvents };
export const MixedDescriptions: Story = { args: scenarios.MixedDescriptions };
export const WithTimeAndDescription: Story = { args: scenarios.WithTimeAndDescription };
export const WithLink: Story = { args: scenarios.WithLink };
export const MultipleLinks: Story = { args: scenarios.MultipleLinks };
export const MixedLinks: Story = { args: scenarios.MixedLinks };
export const DescriptionAndLink: Story = { args: scenarios.DescriptionAndLink };
export const FullEventDetails: Story = { args: scenarios.FullEventDetails };
export const Completed: Story = { args: scenarios.Completed };
export const Current: Story = { args: scenarios.Current };
export const Upcoming: Story = { args: scenarios.Upcoming };
export const Failed: Story = { args: scenarios.Failed };
export const CompletedStatusVisible: Story = { args: scenarios.CompletedStatusVisible };
export const CurrentStatusVisible: Story = { args: scenarios.CurrentStatusVisible };
export const UpcomingStatusVisible: Story = { args: scenarios.UpcomingStatusVisible };
export const FailedStatusVisible: Story = { args: scenarios.FailedStatusVisible };
export const MixedStatuses: Story = { args: scenarios.MixedStatuses };
export const MixedStatusesVisible: Story = { args: scenarios.MixedStatusesVisible };
export const FailedProcess: Story = { args: scenarios.FailedProcess };
export const FailedProcessStatusVisible: Story = { args: scenarios.FailedProcessStatusVisible };
export const UpcomingOnly: Story = { args: scenarios.UpcomingOnly };
export const CurrentFirst: Story = { args: scenarios.CurrentFirst };
export const CurrentLast: Story = { args: scenarios.CurrentLast };
export const Compact: Story = { args: scenarios.Compact };
export const CompactDescriptions: Story = { args: scenarios.CompactDescriptions };
export const CompactStatusVisible: Story = { args: scenarios.CompactStatusVisible };
export const ComfortableStatusVisible: Story = { args: scenarios.ComfortableStatusVisible };
export const Reversed: Story = { args: scenarios.Reversed };
export const ReversedCompact: Story = { args: scenarios.ReversedCompact };
export const ReversedStatuses: Story = { args: scenarios.ReversedStatuses };
export const ReversedWithLinks: Story = { args: scenarios.ReversedWithLinks };
export const RepeatedTitles: Story = { args: scenarios.RepeatedTitles };
export const LongTitle: Story = { args: scenarios.LongTitle };
export const LongDescription: Story = { args: scenarios.LongDescription };
export const JapaneseEvents: Story = { args: scenarios.JapaneseEvents };
export const ArabicEvents: Story = { args: scenarios.ArabicEvents };
export const CrossDayTimeline: Story = { args: scenarios.CrossDayTimeline };
export const HistoricalEvents: Story = { args: scenarios.HistoricalEvents };
export const ActionableCurrentEvent: Story = { args: scenarios.ActionableCurrentEvent };
