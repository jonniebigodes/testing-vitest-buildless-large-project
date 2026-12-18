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

// Prop permutations
export const NeutralSmallAsTextHashZeroCount: Story = {
  args: {
    label: "Design systems",
    tone: "neutral",
    size: "small",
    showHash: true,
    count: 0,
  },
  render: (args) => <Tag {...args} />,
};

export const NeutralSmallAsTextHashOneItem: Story = {
  args: {
    label: "Design systems",
    tone: "neutral",
    size: "small",
    showHash: true,
    count: 1,
  },
  render: (args) => <Tag {...args} />,
};

export const NeutralSmallAsTextHashThousands: Story = {
  args: {
    label: "Design systems",
    tone: "neutral",
    size: "small",
    showHash: true,
    count: 1280,
  },
  render: (args) => <Tag {...args} />,
};

export const NeutralSmallAsTextNoHashZeroCount: Story = {
  args: {
    label: "Design systems",
    tone: "neutral",
    size: "small",
    showHash: false,
    count: 0,
  },
  render: (args) => <Tag {...args} />,
};

export const NeutralSmallAsTextNoHashOneItem: Story = {
  args: {
    label: "Design systems",
    tone: "neutral",
    size: "small",
    showHash: false,
    count: 1,
  },
  render: (args) => <Tag {...args} />,
};

export const NeutralSmallAsTextNoHashThousands: Story = {
  args: {
    label: "Design systems",
    tone: "neutral",
    size: "small",
    showHash: false,
    count: 1280,
  },
  render: (args) => <Tag {...args} />,
};

export const NeutralSmallAsLinkHashZeroCount: Story = {
  args: {
    label: "Design systems",
    tone: "neutral",
    size: "small",
    href: "#design-systems",
    showHash: true,
    count: 0,
  },
  render: (args) => <Tag {...args} />,
};

export const NeutralSmallAsLinkHashOneItem: Story = {
  args: {
    label: "Design systems",
    tone: "neutral",
    size: "small",
    href: "#design-systems",
    showHash: true,
    count: 1,
  },
  render: (args) => <Tag {...args} />,
};

export const NeutralSmallAsLinkHashThousands: Story = {
  args: {
    label: "Design systems",
    tone: "neutral",
    size: "small",
    href: "#design-systems",
    showHash: true,
    count: 1280,
  },
  render: (args) => <Tag {...args} />,
};

export const NeutralSmallAsLinkNoHashZeroCount: Story = {
  args: {
    label: "Design systems",
    tone: "neutral",
    size: "small",
    href: "#design-systems",
    showHash: false,
    count: 0,
  },
  render: (args) => <Tag {...args} />,
};

export const NeutralSmallAsLinkNoHashOneItem: Story = {
  args: {
    label: "Design systems",
    tone: "neutral",
    size: "small",
    href: "#design-systems",
    showHash: false,
    count: 1,
  },
  render: (args) => <Tag {...args} />,
};

export const NeutralSmallAsLinkNoHashThousands: Story = {
  args: {
    label: "Design systems",
    tone: "neutral",
    size: "small",
    href: "#design-systems",
    showHash: false,
    count: 1280,
  },
  render: (args) => <Tag {...args} />,
};

export const NeutralMediumAsTextHashZeroCount: Story = {
  args: {
    label: "Design systems",
    tone: "neutral",
    size: "medium",
    showHash: true,
    count: 0,
  },
  render: (args) => <Tag {...args} />,
};

export const NeutralMediumAsTextHashOneItem: Story = {
  args: {
    label: "Design systems",
    tone: "neutral",
    size: "medium",
    showHash: true,
    count: 1,
  },
  render: (args) => <Tag {...args} />,
};

export const NeutralMediumAsTextHashThousands: Story = {
  args: {
    label: "Design systems",
    tone: "neutral",
    size: "medium",
    showHash: true,
    count: 1280,
  },
  render: (args) => <Tag {...args} />,
};

export const NeutralMediumAsTextNoHashZeroCount: Story = {
  args: {
    label: "Design systems",
    tone: "neutral",
    size: "medium",
    showHash: false,
    count: 0,
  },
  render: (args) => <Tag {...args} />,
};

export const NeutralMediumAsTextNoHashOneItem: Story = {
  args: {
    label: "Design systems",
    tone: "neutral",
    size: "medium",
    showHash: false,
    count: 1,
  },
  render: (args) => <Tag {...args} />,
};

export const NeutralMediumAsTextNoHashThousands: Story = {
  args: {
    label: "Design systems",
    tone: "neutral",
    size: "medium",
    showHash: false,
    count: 1280,
  },
  render: (args) => <Tag {...args} />,
};

export const NeutralMediumAsLinkHashZeroCount: Story = {
  args: {
    label: "Design systems",
    tone: "neutral",
    size: "medium",
    href: "#design-systems",
    showHash: true,
    count: 0,
  },
  render: (args) => <Tag {...args} />,
};

export const NeutralMediumAsLinkHashOneItem: Story = {
  args: {
    label: "Design systems",
    tone: "neutral",
    size: "medium",
    href: "#design-systems",
    showHash: true,
    count: 1,
  },
  render: (args) => <Tag {...args} />,
};

export const NeutralMediumAsLinkHashThousands: Story = {
  args: {
    label: "Design systems",
    tone: "neutral",
    size: "medium",
    href: "#design-systems",
    showHash: true,
    count: 1280,
  },
  render: (args) => <Tag {...args} />,
};

export const NeutralMediumAsLinkNoHashZeroCount: Story = {
  args: {
    label: "Design systems",
    tone: "neutral",
    size: "medium",
    href: "#design-systems",
    showHash: false,
    count: 0,
  },
  render: (args) => <Tag {...args} />,
};

export const NeutralMediumAsLinkNoHashOneItem: Story = {
  args: {
    label: "Design systems",
    tone: "neutral",
    size: "medium",
    href: "#design-systems",
    showHash: false,
    count: 1,
  },
  render: (args) => <Tag {...args} />,
};

export const NeutralMediumAsLinkNoHashThousands: Story = {
  args: {
    label: "Design systems",
    tone: "neutral",
    size: "medium",
    href: "#design-systems",
    showHash: false,
    count: 1280,
  },
  render: (args) => <Tag {...args} />,
};

export const NeutralLargeAsTextHashZeroCount: Story = {
  args: {
    label: "Design systems",
    tone: "neutral",
    size: "large",
    showHash: true,
    count: 0,
  },
  render: (args) => <Tag {...args} />,
};

export const NeutralLargeAsTextHashOneItem: Story = {
  args: {
    label: "Design systems",
    tone: "neutral",
    size: "large",
    showHash: true,
    count: 1,
  },
  render: (args) => <Tag {...args} />,
};

export const NeutralLargeAsTextHashThousands: Story = {
  args: {
    label: "Design systems",
    tone: "neutral",
    size: "large",
    showHash: true,
    count: 1280,
  },
  render: (args) => <Tag {...args} />,
};

export const NeutralLargeAsTextNoHashZeroCount: Story = {
  args: {
    label: "Design systems",
    tone: "neutral",
    size: "large",
    showHash: false,
    count: 0,
  },
  render: (args) => <Tag {...args} />,
};

export const NeutralLargeAsTextNoHashOneItem: Story = {
  args: {
    label: "Design systems",
    tone: "neutral",
    size: "large",
    showHash: false,
    count: 1,
  },
  render: (args) => <Tag {...args} />,
};

export const NeutralLargeAsTextNoHashThousands: Story = {
  args: {
    label: "Design systems",
    tone: "neutral",
    size: "large",
    showHash: false,
    count: 1280,
  },
  render: (args) => <Tag {...args} />,
};

export const NeutralLargeAsLinkHashZeroCount: Story = {
  args: {
    label: "Design systems",
    tone: "neutral",
    size: "large",
    href: "#design-systems",
    showHash: true,
    count: 0,
  },
  render: (args) => <Tag {...args} />,
};

export const NeutralLargeAsLinkHashOneItem: Story = {
  args: {
    label: "Design systems",
    tone: "neutral",
    size: "large",
    href: "#design-systems",
    showHash: true,
    count: 1,
  },
  render: (args) => <Tag {...args} />,
};

export const NeutralLargeAsLinkHashThousands: Story = {
  args: {
    label: "Design systems",
    tone: "neutral",
    size: "large",
    href: "#design-systems",
    showHash: true,
    count: 1280,
  },
  render: (args) => <Tag {...args} />,
};

export const NeutralLargeAsLinkNoHashZeroCount: Story = {
  args: {
    label: "Design systems",
    tone: "neutral",
    size: "large",
    href: "#design-systems",
    showHash: false,
    count: 0,
  },
  render: (args) => <Tag {...args} />,
};

export const NeutralLargeAsLinkNoHashOneItem: Story = {
  args: {
    label: "Design systems",
    tone: "neutral",
    size: "large",
    href: "#design-systems",
    showHash: false,
    count: 1,
  },
  render: (args) => <Tag {...args} />,
};

export const NeutralLargeAsLinkNoHashThousands: Story = {
  args: {
    label: "Design systems",
    tone: "neutral",
    size: "large",
    href: "#design-systems",
    showHash: false,
    count: 1280,
  },
  render: (args) => <Tag {...args} />,
};

export const InfoSmallAsTextHashZeroCount: Story = {
  args: {
    label: "Design systems",
    tone: "info",
    size: "small",
    showHash: true,
    count: 0,
  },
  render: (args) => <Tag {...args} />,
};

export const InfoSmallAsTextHashOneItem: Story = {
  args: {
    label: "Design systems",
    tone: "info",
    size: "small",
    showHash: true,
    count: 1,
  },
  render: (args) => <Tag {...args} />,
};

export const InfoSmallAsTextHashThousands: Story = {
  args: {
    label: "Design systems",
    tone: "info",
    size: "small",
    showHash: true,
    count: 1280,
  },
  render: (args) => <Tag {...args} />,
};

export const InfoSmallAsTextNoHashZeroCount: Story = {
  args: {
    label: "Design systems",
    tone: "info",
    size: "small",
    showHash: false,
    count: 0,
  },
  render: (args) => <Tag {...args} />,
};

export const InfoSmallAsTextNoHashOneItem: Story = {
  args: {
    label: "Design systems",
    tone: "info",
    size: "small",
    showHash: false,
    count: 1,
  },
  render: (args) => <Tag {...args} />,
};

export const InfoSmallAsTextNoHashThousands: Story = {
  args: {
    label: "Design systems",
    tone: "info",
    size: "small",
    showHash: false,
    count: 1280,
  },
  render: (args) => <Tag {...args} />,
};

export const InfoSmallAsLinkHashZeroCount: Story = {
  args: {
    label: "Design systems",
    tone: "info",
    size: "small",
    href: "#design-systems",
    showHash: true,
    count: 0,
  },
  render: (args) => <Tag {...args} />,
};

export const InfoSmallAsLinkHashOneItem: Story = {
  args: {
    label: "Design systems",
    tone: "info",
    size: "small",
    href: "#design-systems",
    showHash: true,
    count: 1,
  },
  render: (args) => <Tag {...args} />,
};

export const InfoSmallAsLinkHashThousands: Story = {
  args: {
    label: "Design systems",
    tone: "info",
    size: "small",
    href: "#design-systems",
    showHash: true,
    count: 1280,
  },
  render: (args) => <Tag {...args} />,
};

export const InfoSmallAsLinkNoHashZeroCount: Story = {
  args: {
    label: "Design systems",
    tone: "info",
    size: "small",
    href: "#design-systems",
    showHash: false,
    count: 0,
  },
  render: (args) => <Tag {...args} />,
};

export const InfoSmallAsLinkNoHashOneItem: Story = {
  args: {
    label: "Design systems",
    tone: "info",
    size: "small",
    href: "#design-systems",
    showHash: false,
    count: 1,
  },
  render: (args) => <Tag {...args} />,
};

export const InfoSmallAsLinkNoHashThousands: Story = {
  args: {
    label: "Design systems",
    tone: "info",
    size: "small",
    href: "#design-systems",
    showHash: false,
    count: 1280,
  },
  render: (args) => <Tag {...args} />,
};

export const InfoMediumAsTextHashZeroCount: Story = {
  args: {
    label: "Design systems",
    tone: "info",
    size: "medium",
    showHash: true,
    count: 0,
  },
  render: (args) => <Tag {...args} />,
};

export const InfoMediumAsTextHashOneItem: Story = {
  args: {
    label: "Design systems",
    tone: "info",
    size: "medium",
    showHash: true,
    count: 1,
  },
  render: (args) => <Tag {...args} />,
};

export const InfoMediumAsTextHashThousands: Story = {
  args: {
    label: "Design systems",
    tone: "info",
    size: "medium",
    showHash: true,
    count: 1280,
  },
  render: (args) => <Tag {...args} />,
};

export const InfoMediumAsTextNoHashZeroCount: Story = {
  args: {
    label: "Design systems",
    tone: "info",
    size: "medium",
    showHash: false,
    count: 0,
  },
  render: (args) => <Tag {...args} />,
};

export const InfoMediumAsTextNoHashOneItem: Story = {
  args: {
    label: "Design systems",
    tone: "info",
    size: "medium",
    showHash: false,
    count: 1,
  },
  render: (args) => <Tag {...args} />,
};

export const InfoMediumAsTextNoHashThousands: Story = {
  args: {
    label: "Design systems",
    tone: "info",
    size: "medium",
    showHash: false,
    count: 1280,
  },
  render: (args) => <Tag {...args} />,
};

export const InfoMediumAsLinkHashZeroCount: Story = {
  args: {
    label: "Design systems",
    tone: "info",
    size: "medium",
    href: "#design-systems",
    showHash: true,
    count: 0,
  },
  render: (args) => <Tag {...args} />,
};

export const InfoMediumAsLinkHashOneItem: Story = {
  args: {
    label: "Design systems",
    tone: "info",
    size: "medium",
    href: "#design-systems",
    showHash: true,
    count: 1,
  },
  render: (args) => <Tag {...args} />,
};

export const InfoMediumAsLinkHashThousands: Story = {
  args: {
    label: "Design systems",
    tone: "info",
    size: "medium",
    href: "#design-systems",
    showHash: true,
    count: 1280,
  },
  render: (args) => <Tag {...args} />,
};

export const InfoMediumAsLinkNoHashZeroCount: Story = {
  args: {
    label: "Design systems",
    tone: "info",
    size: "medium",
    href: "#design-systems",
    showHash: false,
    count: 0,
  },
  render: (args) => <Tag {...args} />,
};

export const InfoMediumAsLinkNoHashOneItem: Story = {
  args: {
    label: "Design systems",
    tone: "info",
    size: "medium",
    href: "#design-systems",
    showHash: false,
    count: 1,
  },
  render: (args) => <Tag {...args} />,
};

export const InfoMediumAsLinkNoHashThousands: Story = {
  args: {
    label: "Design systems",
    tone: "info",
    size: "medium",
    href: "#design-systems",
    showHash: false,
    count: 1280,
  },
  render: (args) => <Tag {...args} />,
};

export const InfoLargeAsTextHashZeroCount: Story = {
  args: {
    label: "Design systems",
    tone: "info",
    size: "large",
    showHash: true,
    count: 0,
  },
  render: (args) => <Tag {...args} />,
};

export const InfoLargeAsTextHashOneItem: Story = {
  args: {
    label: "Design systems",
    tone: "info",
    size: "large",
    showHash: true,
    count: 1,
  },
  render: (args) => <Tag {...args} />,
};

export const InfoLargeAsTextHashThousands: Story = {
  args: {
    label: "Design systems",
    tone: "info",
    size: "large",
    showHash: true,
    count: 1280,
  },
  render: (args) => <Tag {...args} />,
};

export const InfoLargeAsTextNoHashZeroCount: Story = {
  args: {
    label: "Design systems",
    tone: "info",
    size: "large",
    showHash: false,
    count: 0,
  },
  render: (args) => <Tag {...args} />,
};

export const InfoLargeAsTextNoHashOneItem: Story = {
  args: {
    label: "Design systems",
    tone: "info",
    size: "large",
    showHash: false,
    count: 1,
  },
  render: (args) => <Tag {...args} />,
};

export const InfoLargeAsTextNoHashThousands: Story = {
  args: {
    label: "Design systems",
    tone: "info",
    size: "large",
    showHash: false,
    count: 1280,
  },
  render: (args) => <Tag {...args} />,
};

export const InfoLargeAsLinkHashZeroCount: Story = {
  args: {
    label: "Design systems",
    tone: "info",
    size: "large",
    href: "#design-systems",
    showHash: true,
    count: 0,
  },
  render: (args) => <Tag {...args} />,
};

export const InfoLargeAsLinkHashOneItem: Story = {
  args: {
    label: "Design systems",
    tone: "info",
    size: "large",
    href: "#design-systems",
    showHash: true,
    count: 1,
  },
  render: (args) => <Tag {...args} />,
};

export const InfoLargeAsLinkHashThousands: Story = {
  args: {
    label: "Design systems",
    tone: "info",
    size: "large",
    href: "#design-systems",
    showHash: true,
    count: 1280,
  },
  render: (args) => <Tag {...args} />,
};

export const InfoLargeAsLinkNoHashZeroCount: Story = {
  args: {
    label: "Design systems",
    tone: "info",
    size: "large",
    href: "#design-systems",
    showHash: false,
    count: 0,
  },
  render: (args) => <Tag {...args} />,
};

export const InfoLargeAsLinkNoHashOneItem: Story = {
  args: {
    label: "Design systems",
    tone: "info",
    size: "large",
    href: "#design-systems",
    showHash: false,
    count: 1,
  },
  render: (args) => <Tag {...args} />,
};

export const InfoLargeAsLinkNoHashThousands: Story = {
  args: {
    label: "Design systems",
    tone: "info",
    size: "large",
    href: "#design-systems",
    showHash: false,
    count: 1280,
  },
  render: (args) => <Tag {...args} />,
};

export const SuccessSmallAsTextHashZeroCount: Story = {
  args: {
    label: "Design systems",
    tone: "success",
    size: "small",
    showHash: true,
    count: 0,
  },
  render: (args) => <Tag {...args} />,
};

export const SuccessSmallAsTextHashOneItem: Story = {
  args: {
    label: "Design systems",
    tone: "success",
    size: "small",
    showHash: true,
    count: 1,
  },
  render: (args) => <Tag {...args} />,
};

export const SuccessSmallAsTextHashThousands: Story = {
  args: {
    label: "Design systems",
    tone: "success",
    size: "small",
    showHash: true,
    count: 1280,
  },
  render: (args) => <Tag {...args} />,
};

export const SuccessSmallAsTextNoHashZeroCount: Story = {
  args: {
    label: "Design systems",
    tone: "success",
    size: "small",
    showHash: false,
    count: 0,
  },
  render: (args) => <Tag {...args} />,
};

export const SuccessSmallAsTextNoHashOneItem: Story = {
  args: {
    label: "Design systems",
    tone: "success",
    size: "small",
    showHash: false,
    count: 1,
  },
  render: (args) => <Tag {...args} />,
};

export const SuccessSmallAsTextNoHashThousands: Story = {
  args: {
    label: "Design systems",
    tone: "success",
    size: "small",
    showHash: false,
    count: 1280,
  },
  render: (args) => <Tag {...args} />,
};

export const SuccessSmallAsLinkHashZeroCount: Story = {
  args: {
    label: "Design systems",
    tone: "success",
    size: "small",
    href: "#design-systems",
    showHash: true,
    count: 0,
  },
  render: (args) => <Tag {...args} />,
};

export const SuccessSmallAsLinkHashOneItem: Story = {
  args: {
    label: "Design systems",
    tone: "success",
    size: "small",
    href: "#design-systems",
    showHash: true,
    count: 1,
  },
  render: (args) => <Tag {...args} />,
};

export const SuccessSmallAsLinkHashThousands: Story = {
  args: {
    label: "Design systems",
    tone: "success",
    size: "small",
    href: "#design-systems",
    showHash: true,
    count: 1280,
  },
  render: (args) => <Tag {...args} />,
};

export const SuccessSmallAsLinkNoHashZeroCount: Story = {
  args: {
    label: "Design systems",
    tone: "success",
    size: "small",
    href: "#design-systems",
    showHash: false,
    count: 0,
  },
  render: (args) => <Tag {...args} />,
};

export const SuccessSmallAsLinkNoHashOneItem: Story = {
  args: {
    label: "Design systems",
    tone: "success",
    size: "small",
    href: "#design-systems",
    showHash: false,
    count: 1,
  },
  render: (args) => <Tag {...args} />,
};

export const SuccessSmallAsLinkNoHashThousands: Story = {
  args: {
    label: "Design systems",
    tone: "success",
    size: "small",
    href: "#design-systems",
    showHash: false,
    count: 1280,
  },
  render: (args) => <Tag {...args} />,
};

export const SuccessMediumAsTextHashZeroCount: Story = {
  args: {
    label: "Design systems",
    tone: "success",
    size: "medium",
    showHash: true,
    count: 0,
  },
  render: (args) => <Tag {...args} />,
};

export const SuccessMediumAsTextHashOneItem: Story = {
  args: {
    label: "Design systems",
    tone: "success",
    size: "medium",
    showHash: true,
    count: 1,
  },
  render: (args) => <Tag {...args} />,
};

export const SuccessMediumAsTextHashThousands: Story = {
  args: {
    label: "Design systems",
    tone: "success",
    size: "medium",
    showHash: true,
    count: 1280,
  },
  render: (args) => <Tag {...args} />,
};

export const SuccessMediumAsTextNoHashZeroCount: Story = {
  args: {
    label: "Design systems",
    tone: "success",
    size: "medium",
    showHash: false,
    count: 0,
  },
  render: (args) => <Tag {...args} />,
};

export const SuccessMediumAsTextNoHashOneItem: Story = {
  args: {
    label: "Design systems",
    tone: "success",
    size: "medium",
    showHash: false,
    count: 1,
  },
  render: (args) => <Tag {...args} />,
};

export const SuccessMediumAsTextNoHashThousands: Story = {
  args: {
    label: "Design systems",
    tone: "success",
    size: "medium",
    showHash: false,
    count: 1280,
  },
  render: (args) => <Tag {...args} />,
};

export const SuccessMediumAsLinkHashZeroCount: Story = {
  args: {
    label: "Design systems",
    tone: "success",
    size: "medium",
    href: "#design-systems",
    showHash: true,
    count: 0,
  },
  render: (args) => <Tag {...args} />,
};

export const SuccessMediumAsLinkHashOneItem: Story = {
  args: {
    label: "Design systems",
    tone: "success",
    size: "medium",
    href: "#design-systems",
    showHash: true,
    count: 1,
  },
  render: (args) => <Tag {...args} />,
};

export const SuccessMediumAsLinkHashThousands: Story = {
  args: {
    label: "Design systems",
    tone: "success",
    size: "medium",
    href: "#design-systems",
    showHash: true,
    count: 1280,
  },
  render: (args) => <Tag {...args} />,
};

export const SuccessMediumAsLinkNoHashZeroCount: Story = {
  args: {
    label: "Design systems",
    tone: "success",
    size: "medium",
    href: "#design-systems",
    showHash: false,
    count: 0,
  },
  render: (args) => <Tag {...args} />,
};

export const SuccessMediumAsLinkNoHashOneItem: Story = {
  args: {
    label: "Design systems",
    tone: "success",
    size: "medium",
    href: "#design-systems",
    showHash: false,
    count: 1,
  },
  render: (args) => <Tag {...args} />,
};

export const SuccessMediumAsLinkNoHashThousands: Story = {
  args: {
    label: "Design systems",
    tone: "success",
    size: "medium",
    href: "#design-systems",
    showHash: false,
    count: 1280,
  },
  render: (args) => <Tag {...args} />,
};

export const SuccessLargeAsTextHashZeroCount: Story = {
  args: {
    label: "Design systems",
    tone: "success",
    size: "large",
    showHash: true,
    count: 0,
  },
  render: (args) => <Tag {...args} />,
};

export const SuccessLargeAsTextHashOneItem: Story = {
  args: {
    label: "Design systems",
    tone: "success",
    size: "large",
    showHash: true,
    count: 1,
  },
  render: (args) => <Tag {...args} />,
};

export const SuccessLargeAsTextHashThousands: Story = {
  args: {
    label: "Design systems",
    tone: "success",
    size: "large",
    showHash: true,
    count: 1280,
  },
  render: (args) => <Tag {...args} />,
};

export const SuccessLargeAsTextNoHashZeroCount: Story = {
  args: {
    label: "Design systems",
    tone: "success",
    size: "large",
    showHash: false,
    count: 0,
  },
  render: (args) => <Tag {...args} />,
};

export const SuccessLargeAsTextNoHashOneItem: Story = {
  args: {
    label: "Design systems",
    tone: "success",
    size: "large",
    showHash: false,
    count: 1,
  },
  render: (args) => <Tag {...args} />,
};

export const SuccessLargeAsTextNoHashThousands: Story = {
  args: {
    label: "Design systems",
    tone: "success",
    size: "large",
    showHash: false,
    count: 1280,
  },
  render: (args) => <Tag {...args} />,
};

export const SuccessLargeAsLinkHashZeroCount: Story = {
  args: {
    label: "Design systems",
    tone: "success",
    size: "large",
    href: "#design-systems",
    showHash: true,
    count: 0,
  },
  render: (args) => <Tag {...args} />,
};

export const SuccessLargeAsLinkHashOneItem: Story = {
  args: {
    label: "Design systems",
    tone: "success",
    size: "large",
    href: "#design-systems",
    showHash: true,
    count: 1,
  },
  render: (args) => <Tag {...args} />,
};

export const SuccessLargeAsLinkHashThousands: Story = {
  args: {
    label: "Design systems",
    tone: "success",
    size: "large",
    href: "#design-systems",
    showHash: true,
    count: 1280,
  },
  render: (args) => <Tag {...args} />,
};

export const SuccessLargeAsLinkNoHashZeroCount: Story = {
  args: {
    label: "Design systems",
    tone: "success",
    size: "large",
    href: "#design-systems",
    showHash: false,
    count: 0,
  },
  render: (args) => <Tag {...args} />,
};

export const SuccessLargeAsLinkNoHashOneItem: Story = {
  args: {
    label: "Design systems",
    tone: "success",
    size: "large",
    href: "#design-systems",
    showHash: false,
    count: 1,
  },
  render: (args) => <Tag {...args} />,
};

export const SuccessLargeAsLinkNoHashThousands: Story = {
  args: {
    label: "Design systems",
    tone: "success",
    size: "large",
    href: "#design-systems",
    showHash: false,
    count: 1280,
  },
  render: (args) => <Tag {...args} />,
};

export const AccentSmallAsTextHashZeroCount: Story = {
  args: {
    label: "Design systems",
    tone: "accent",
    size: "small",
    showHash: true,
    count: 0,
  },
  render: (args) => <Tag {...args} />,
};

export const AccentSmallAsTextHashOneItem: Story = {
  args: {
    label: "Design systems",
    tone: "accent",
    size: "small",
    showHash: true,
    count: 1,
  },
  render: (args) => <Tag {...args} />,
};

export const AccentSmallAsTextHashThousands: Story = {
  args: {
    label: "Design systems",
    tone: "accent",
    size: "small",
    showHash: true,
    count: 1280,
  },
  render: (args) => <Tag {...args} />,
};

export const AccentSmallAsTextNoHashZeroCount: Story = {
  args: {
    label: "Design systems",
    tone: "accent",
    size: "small",
    showHash: false,
    count: 0,
  },
  render: (args) => <Tag {...args} />,
};

export const AccentSmallAsTextNoHashOneItem: Story = {
  args: {
    label: "Design systems",
    tone: "accent",
    size: "small",
    showHash: false,
    count: 1,
  },
  render: (args) => <Tag {...args} />,
};

export const AccentSmallAsTextNoHashThousands: Story = {
  args: {
    label: "Design systems",
    tone: "accent",
    size: "small",
    showHash: false,
    count: 1280,
  },
  render: (args) => <Tag {...args} />,
};

export const AccentSmallAsLinkHashZeroCount: Story = {
  args: {
    label: "Design systems",
    tone: "accent",
    size: "small",
    href: "#design-systems",
    showHash: true,
    count: 0,
  },
  render: (args) => <Tag {...args} />,
};

export const AccentSmallAsLinkHashOneItem: Story = {
  args: {
    label: "Design systems",
    tone: "accent",
    size: "small",
    href: "#design-systems",
    showHash: true,
    count: 1,
  },
  render: (args) => <Tag {...args} />,
};

export const AccentSmallAsLinkHashThousands: Story = {
  args: {
    label: "Design systems",
    tone: "accent",
    size: "small",
    href: "#design-systems",
    showHash: true,
    count: 1280,
  },
  render: (args) => <Tag {...args} />,
};

export const AccentSmallAsLinkNoHashZeroCount: Story = {
  args: {
    label: "Design systems",
    tone: "accent",
    size: "small",
    href: "#design-systems",
    showHash: false,
    count: 0,
  },
  render: (args) => <Tag {...args} />,
};

export const AccentSmallAsLinkNoHashOneItem: Story = {
  args: {
    label: "Design systems",
    tone: "accent",
    size: "small",
    href: "#design-systems",
    showHash: false,
    count: 1,
  },
  render: (args) => <Tag {...args} />,
};

export const AccentSmallAsLinkNoHashThousands: Story = {
  args: {
    label: "Design systems",
    tone: "accent",
    size: "small",
    href: "#design-systems",
    showHash: false,
    count: 1280,
  },
  render: (args) => <Tag {...args} />,
};

export const AccentMediumAsTextHashZeroCount: Story = {
  args: {
    label: "Design systems",
    tone: "accent",
    size: "medium",
    showHash: true,
    count: 0,
  },
  render: (args) => <Tag {...args} />,
};

export const AccentMediumAsTextHashOneItem: Story = {
  args: {
    label: "Design systems",
    tone: "accent",
    size: "medium",
    showHash: true,
    count: 1,
  },
  render: (args) => <Tag {...args} />,
};

export const AccentMediumAsTextHashThousands: Story = {
  args: {
    label: "Design systems",
    tone: "accent",
    size: "medium",
    showHash: true,
    count: 1280,
  },
  render: (args) => <Tag {...args} />,
};

export const AccentMediumAsTextNoHashZeroCount: Story = {
  args: {
    label: "Design systems",
    tone: "accent",
    size: "medium",
    showHash: false,
    count: 0,
  },
  render: (args) => <Tag {...args} />,
};

export const AccentMediumAsTextNoHashOneItem: Story = {
  args: {
    label: "Design systems",
    tone: "accent",
    size: "medium",
    showHash: false,
    count: 1,
  },
  render: (args) => <Tag {...args} />,
};

export const AccentMediumAsTextNoHashThousands: Story = {
  args: {
    label: "Design systems",
    tone: "accent",
    size: "medium",
    showHash: false,
    count: 1280,
  },
  render: (args) => <Tag {...args} />,
};

export const AccentMediumAsLinkHashZeroCount: Story = {
  args: {
    label: "Design systems",
    tone: "accent",
    size: "medium",
    href: "#design-systems",
    showHash: true,
    count: 0,
  },
  render: (args) => <Tag {...args} />,
};

export const AccentMediumAsLinkHashOneItem: Story = {
  args: {
    label: "Design systems",
    tone: "accent",
    size: "medium",
    href: "#design-systems",
    showHash: true,
    count: 1,
  },
  render: (args) => <Tag {...args} />,
};

export const AccentMediumAsLinkHashThousands: Story = {
  args: {
    label: "Design systems",
    tone: "accent",
    size: "medium",
    href: "#design-systems",
    showHash: true,
    count: 1280,
  },
  render: (args) => <Tag {...args} />,
};

export const AccentMediumAsLinkNoHashZeroCount: Story = {
  args: {
    label: "Design systems",
    tone: "accent",
    size: "medium",
    href: "#design-systems",
    showHash: false,
    count: 0,
  },
  render: (args) => <Tag {...args} />,
};

export const AccentMediumAsLinkNoHashOneItem: Story = {
  args: {
    label: "Design systems",
    tone: "accent",
    size: "medium",
    href: "#design-systems",
    showHash: false,
    count: 1,
  },
  render: (args) => <Tag {...args} />,
};

export const AccentMediumAsLinkNoHashThousands: Story = {
  args: {
    label: "Design systems",
    tone: "accent",
    size: "medium",
    href: "#design-systems",
    showHash: false,
    count: 1280,
  },
  render: (args) => <Tag {...args} />,
};

export const AccentLargeAsTextHashZeroCount: Story = {
  args: {
    label: "Design systems",
    tone: "accent",
    size: "large",
    showHash: true,
    count: 0,
  },
  render: (args) => <Tag {...args} />,
};

export const AccentLargeAsTextHashOneItem: Story = {
  args: {
    label: "Design systems",
    tone: "accent",
    size: "large",
    showHash: true,
    count: 1,
  },
  render: (args) => <Tag {...args} />,
};

export const AccentLargeAsTextHashThousands: Story = {
  args: {
    label: "Design systems",
    tone: "accent",
    size: "large",
    showHash: true,
    count: 1280,
  },
  render: (args) => <Tag {...args} />,
};

export const AccentLargeAsTextNoHashZeroCount: Story = {
  args: {
    label: "Design systems",
    tone: "accent",
    size: "large",
    showHash: false,
    count: 0,
  },
  render: (args) => <Tag {...args} />,
};

export const AccentLargeAsTextNoHashOneItem: Story = {
  args: {
    label: "Design systems",
    tone: "accent",
    size: "large",
    showHash: false,
    count: 1,
  },
  render: (args) => <Tag {...args} />,
};

export const AccentLargeAsTextNoHashThousands: Story = {
  args: {
    label: "Design systems",
    tone: "accent",
    size: "large",
    showHash: false,
    count: 1280,
  },
  render: (args) => <Tag {...args} />,
};

export const AccentLargeAsLinkHashZeroCount: Story = {
  args: {
    label: "Design systems",
    tone: "accent",
    size: "large",
    href: "#design-systems",
    showHash: true,
    count: 0,
  },
  render: (args) => <Tag {...args} />,
};

export const AccentLargeAsLinkHashOneItem: Story = {
  args: {
    label: "Design systems",
    tone: "accent",
    size: "large",
    href: "#design-systems",
    showHash: true,
    count: 1,
  },
  render: (args) => <Tag {...args} />,
};

export const AccentLargeAsLinkHashThousands: Story = {
  args: {
    label: "Design systems",
    tone: "accent",
    size: "large",
    href: "#design-systems",
    showHash: true,
    count: 1280,
  },
  render: (args) => <Tag {...args} />,
};

export const AccentLargeAsLinkNoHashZeroCount: Story = {
  args: {
    label: "Design systems",
    tone: "accent",
    size: "large",
    href: "#design-systems",
    showHash: false,
    count: 0,
  },
  render: (args) => <Tag {...args} />,
};

export const AccentLargeAsLinkNoHashOneItem: Story = {
  args: {
    label: "Design systems",
    tone: "accent",
    size: "large",
    href: "#design-systems",
    showHash: false,
    count: 1,
  },
  render: (args) => <Tag {...args} />,
};

export const AccentLargeAsLinkNoHashThousands: Story = {
  args: {
    label: "Design systems",
    tone: "accent",
    size: "large",
    href: "#design-systems",
    showHash: false,
    count: 1280,
  },
  render: (args) => <Tag {...args} />,
};
