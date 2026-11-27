import type { Meta, StoryObj } from "@storybook/react-vite";
import Tag from "./Tag";
import { scenarios } from "./Tag.scenarios";

const meta = {
  title: "Components/Tag",
  component: Tag,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
} satisfies Meta<typeof Tag>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { args: scenarios.Default };
export const Info: Story = { args: scenarios.Info };
export const Success: Story = { args: scenarios.Success };
export const Accent: Story = { args: scenarios.Accent };
export const Small: Story = { args: scenarios.Small };
export const Large: Story = { args: scenarios.Large };
export const NeutralSmall: Story = { args: scenarios.NeutralSmall };
export const InfoSmall: Story = { args: scenarios.InfoSmall };
export const SuccessSmall: Story = { args: scenarios.SuccessSmall };
export const AccentSmall: Story = { args: scenarios.AccentSmall };
export const NeutralLarge: Story = { args: scenarios.NeutralLarge };
export const InfoLarge: Story = { args: scenarios.InfoLarge };
export const SuccessLarge: Story = { args: scenarios.SuccessLarge };
export const AccentLarge: Story = { args: scenarios.AccentLarge };
export const WithHash: Story = { args: scenarios.WithHash };
export const InfoHash: Story = { args: scenarios.InfoHash };
export const SuccessHash: Story = { args: scenarios.SuccessHash };
export const AccentHash: Story = { args: scenarios.AccentHash };
export const SmallHash: Story = { args: scenarios.SmallHash };
export const LargeHash: Story = { args: scenarios.LargeHash };
export const Linked: Story = { args: scenarios.Linked };
export const LinkedInfo: Story = { args: scenarios.LinkedInfo };
export const LinkedSuccess: Story = { args: scenarios.LinkedSuccess };
export const LinkedAccent: Story = { args: scenarios.LinkedAccent };
export const LinkedHash: Story = { args: scenarios.LinkedHash };
export const LinkedSmall: Story = { args: scenarios.LinkedSmall };
export const LinkedLarge: Story = { args: scenarios.LinkedLarge };
export const LinkedFragment: Story = { args: scenarios.LinkedFragment };
export const LinkedQuery: Story = { args: scenarios.LinkedQuery };
export const LinkedRelative: Story = { args: scenarios.LinkedRelative };
export const WithCount: Story = { args: scenarios.WithCount };
export const ZeroCount: Story = { args: scenarios.ZeroCount };
export const SingleCount: Story = { args: scenarios.SingleCount };
export const LargeCount: Story = { args: scenarios.LargeCount };
export const InfoCount: Story = { args: scenarios.InfoCount };
export const SuccessCount: Story = { args: scenarios.SuccessCount };
export const AccentCount: Story = { args: scenarios.AccentCount };
export const SmallCount: Story = { args: scenarios.SmallCount };
export const LargeWithCount: Story = { args: scenarios.LargeWithCount };
export const HashWithCount: Story = { args: scenarios.HashWithCount };
export const LinkedCount: Story = { args: scenarios.LinkedCount };
export const LinkedZeroCount: Story = { args: scenarios.LinkedZeroCount };
export const LinkedSingleCount: Story = { args: scenarios.LinkedSingleCount };
export const LinkedHashCount: Story = { args: scenarios.LinkedHashCount };
export const LongLabel: Story = { args: scenarios.LongLabel };
export const UnbrokenLabel: Story = { args: scenarios.UnbrokenLabel };
export const UnicodeLabel: Story = { args: scenarios.UnicodeLabel };
export const JapaneseLabel: Story = { args: scenarios.JapaneseLabel };
export const ArabicLabel: Story = { args: scenarios.ArabicLabel };
export const SymbolLabel: Story = { args: scenarios.SymbolLabel };
