import type { Meta, StoryObj } from "@storybook/react-vite";
import List from "./List";
import { scenarios } from "./List.scenarios";

const meta = {
  title: "Components/List",
  component: List,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
} satisfies Meta<typeof List>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { args: scenarios.Default };
export const SingleItem: Story = { args: scenarios.SingleItem };
export const TwoItems: Story = { args: scenarios.TwoItems };
export const LongList: Story = { args: scenarios.LongList };
export const NamedList: Story = { args: scenarios.NamedList };
export const Plain: Story = { args: scenarios.Plain };
export const PlainSingle: Story = { args: scenarios.PlainSingle };
export const PlainWithDividers: Story = { args: scenarios.PlainWithDividers };
export const PlainCompact: Story = { args: scenarios.PlainCompact };
export const PlainRelaxed: Story = { args: scenarios.PlainRelaxed };
export const DiscMarkers: Story = { args: scenarios.DiscMarkers };
export const CircleMarkers: Story = { args: scenarios.CircleMarkers };
export const SquareMarkers: Story = { args: scenarios.SquareMarkers };
export const SquareDivider: Story = { args: scenarios.SquareDivider };
export const CircleCompact: Story = { args: scenarios.CircleCompact };
export const Ordered: Story = { args: scenarios.Ordered };
export const OrderedSingle: Story = { args: scenarios.OrderedSingle };
export const OrderedCustomStart: Story = { args: scenarios.OrderedCustomStart };
export const OrderedZeroStart: Story = { args: scenarios.OrderedZeroStart };
export const OrderedNegativeStart: Story = { args: scenarios.OrderedNegativeStart };
export const OrderedReverse: Story = { args: scenarios.OrderedReverse };
export const OrderedReverseWithStart: Story = { args: scenarios.OrderedReverseWithStart };
export const OrderedLeadingZero: Story = { args: scenarios.OrderedLeadingZero };
export const OrderedLetters: Story = { args: scenarios.OrderedLetters };
export const OrderedLettersStart: Story = { args: scenarios.OrderedLettersStart };
export const OrderedRoman: Story = { args: scenarios.OrderedRoman };
export const OrderedRomanReverse: Story = { args: scenarios.OrderedRomanReverse };
export const OrderedDividers: Story = { args: scenarios.OrderedDividers };
export const OrderedCompact: Story = { args: scenarios.OrderedCompact };
export const OrderedRelaxed: Story = { args: scenarios.OrderedRelaxed };
export const Compact: Story = { args: scenarios.Compact };
export const Relaxed: Story = { args: scenarios.Relaxed };
export const WithDividers: Story = { args: scenarios.WithDividers };
export const CompactDividers: Story = { args: scenarios.CompactDividers };
export const RelaxedDividers: Story = { args: scenarios.RelaxedDividers };
export const SingleWithDivider: Story = { args: scenarios.SingleWithDivider };
export const WithDescriptions: Story = { args: scenarios.WithDescriptions };
export const MixedDescriptions: Story = { args: scenarios.MixedDescriptions };
export const DescriptionDividers: Story = { args: scenarios.DescriptionDividers };
export const WithLinks: Story = { args: scenarios.WithLinks };
export const MixedLinks: Story = { args: scenarios.MixedLinks };
export const OrderedLinks: Story = { args: scenarios.OrderedLinks };
export const PlainLinks: Story = { args: scenarios.PlainLinks };
export const DescribedLinks: Story = { args: scenarios.DescribedLinks };
export const DescribedLinksWithDividers: Story = { args: scenarios.DescribedLinksWithDividers };
export const LongLabel: Story = { args: scenarios.LongLabel };
export const LongDescription: Story = { args: scenarios.LongDescription };
export const RepeatedLabels: Story = { args: scenarios.RepeatedLabels };
export const Localized: Story = { args: scenarios.Localized };
export const RightToLeftContent: Story = { args: scenarios.RightToLeftContent };
