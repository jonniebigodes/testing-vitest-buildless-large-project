import type { Meta, StoryObj } from "@storybook/react-vite";
import Breadcrumb from "./Breadcrumb";
import { scenarios } from "./Breadcrumb.scenarios";

const meta = {
  title: "Components/Breadcrumb",
  component: Breadcrumb,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
} satisfies Meta<typeof Breadcrumb>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { args: scenarios.Default };
export const SingleCurrentPage: Story = { args: scenarios.SingleCurrentPage };
export const SingleCurrentLink: Story = { args: scenarios.SingleCurrentLink };
export const TwoLevels: Story = { args: scenarios.TwoLevels };
export const FourLevels: Story = { args: scenarios.FourLevels };
export const FiveLevels: Story = { args: scenarios.FiveLevels };
export const SixLevels: Story = { args: scenarios.SixLevels };
export const MixedAncestorLinks: Story = { args: scenarios.MixedAncestorLinks };
export const PlainTextPath: Story = { args: scenarios.PlainTextPath };
export const CurrentPageLink: Story = { args: scenarios.CurrentPageLink };
export const RelativeLink: Story = { args: scenarios.RelativeLink };
export const FragmentLink: Story = { args: scenarios.FragmentLink };
export const QueryStringLink: Story = { args: scenarios.QueryStringLink };
export const EncodedLink: Story = { args: scenarios.EncodedLink };
export const ExternalAncestor: Story = { args: scenarios.ExternalAncestor };
export const RepeatedAncestorLabels: Story = { args: scenarios.RepeatedAncestorLabels };
export const RepeatedCurrentLabel: Story = { args: scenarios.RepeatedCurrentLabel };
export const NamedNavigation: Story = { args: scenarios.NamedNavigation };
export const NamedFilePath: Story = { args: scenarios.NamedFilePath };
export const SlashSeparator: Story = { args: scenarios.SlashSeparator };
export const SlashDeepPath: Story = { args: scenarios.SlashDeepPath };
export const SlashSingleItem: Story = { args: scenarios.SlashSingleItem };
export const SlashCurrentLink: Story = { args: scenarios.SlashCurrentLink };
export const DotSeparator: Story = { args: scenarios.DotSeparator };
export const DotDeepPath: Story = { args: scenarios.DotDeepPath };
export const DotCurrentPageLink: Story = { args: scenarios.DotCurrentPageLink };
export const DotPlainText: Story = { args: scenarios.DotPlainText };
export const Small: Story = { args: scenarios.Small };
export const SmallSlash: Story = { args: scenarios.SmallSlash };
export const SmallDot: Story = { args: scenarios.SmallDot };
export const Large: Story = { args: scenarios.Large };
export const LargeSlash: Story = { args: scenarios.LargeSlash };
export const LargeDot: Story = { args: scenarios.LargeDot };
export const LongCurrentPage: Story = { args: scenarios.LongCurrentPage };
export const LongAncestor: Story = { args: scenarios.LongAncestor };
export const LongUnbrokenLabel: Story = { args: scenarios.LongUnbrokenLabel };
export const WrapLongPath: Story = { args: scenarios.WrapLongPath };
export const NoWrapLongPath: Story = { args: scenarios.NoWrapLongPath };
export const NoWrapShortPath: Story = { args: scenarios.NoWrapShortPath };
export const NoWrapSlash: Story = { args: scenarios.NoWrapSlash };
export const NoWrapDot: Story = { args: scenarios.NoWrapDot };
export const JapanesePath: Story = { args: scenarios.JapanesePath };
export const FrenchPath: Story = { args: scenarios.FrenchPath };
export const ArabicRTL: Story = { args: scenarios.ArabicRTL };
export const ArabicRTLSlash: Story = { args: scenarios.ArabicRTLSlash };
export const HebrewRTLDot: Story = { args: scenarios.HebrewRTLDot };
export const RTLCurrentLink: Story = { args: scenarios.RTLCurrentLink };
export const RTLNoWrap: Story = { args: scenarios.RTLNoWrap };
export const ForcedLTR: Story = { args: scenarios.ForcedLTR };
export const SymbolsAndNumbers: Story = { args: scenarios.SymbolsAndNumbers };
