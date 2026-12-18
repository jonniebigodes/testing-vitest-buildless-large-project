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

// Prop permutations
export const SlashSmallWrapLongPath: Story = {
  args: {
    label: "Workspace navigation",
    items: [
      {
        label: "Workspace",
        href: "#workspace",
      },
      {
        label: "Projects",
        href: "#projects",
      },
      {
        label: "Reporting",
        href: "#reporting",
      },
      {
        label: "Access settings",
      },
    ],
    separator: "slash",
    size: "small",
    wrap: true,
    dir: "ltr",
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
    }}>
      <Breadcrumb {...args} />
    </div>
  ),
};

export const SlashSmallWrapMixedLinkPath: Story = {
  args: {
    label: "Workspace navigation",
    items: [
      {
        label: "Workspace",
        href: "#workspace",
      },
      {
        label: "Archived projects",
      },
      {
        label: "Access settings",
      },
    ],
    separator: "slash",
    size: "small",
    wrap: true,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
    }}>
      <Breadcrumb {...args} />
    </div>
  ),
};

export const SlashSmallWrapArabicPath: Story = {
  args: {
    label: "Workspace navigation",
    items: [
      {
        label: "مساحة العمل",
        href: "#workspace",
      },
      {
        label: "المشاريع",
        href: "#projects",
      },
      {
        label: "إعدادات الوصول",
      },
    ],
    separator: "slash",
    size: "small",
    wrap: true,
    dir: "rtl",
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
    }}>
      <Breadcrumb {...args} />
    </div>
  ),
};

export const SlashSmallNoWrapLongPath: Story = {
  args: {
    label: "Workspace navigation",
    items: [
      {
        label: "Workspace",
        href: "#workspace",
      },
      {
        label: "Projects",
        href: "#projects",
      },
      {
        label: "Reporting",
        href: "#reporting",
      },
      {
        label: "Access settings",
      },
    ],
    separator: "slash",
    size: "small",
    wrap: false,
    dir: "ltr",
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
    }}>
      <Breadcrumb {...args} />
    </div>
  ),
};

export const SlashSmallNoWrapMixedLinkPath: Story = {
  args: {
    label: "Workspace navigation",
    items: [
      {
        label: "Workspace",
        href: "#workspace",
      },
      {
        label: "Archived projects",
      },
      {
        label: "Access settings",
      },
    ],
    separator: "slash",
    size: "small",
    wrap: false,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
    }}>
      <Breadcrumb {...args} />
    </div>
  ),
};

export const SlashSmallNoWrapArabicPath: Story = {
  args: {
    label: "Workspace navigation",
    items: [
      {
        label: "مساحة العمل",
        href: "#workspace",
      },
      {
        label: "المشاريع",
        href: "#projects",
      },
      {
        label: "إعدادات الوصول",
      },
    ],
    separator: "slash",
    size: "small",
    wrap: false,
    dir: "rtl",
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
    }}>
      <Breadcrumb {...args} />
    </div>
  ),
};

export const SlashMediumWrapLongPath: Story = {
  args: {
    label: "Workspace navigation",
    items: [
      {
        label: "Workspace",
        href: "#workspace",
      },
      {
        label: "Projects",
        href: "#projects",
      },
      {
        label: "Reporting",
        href: "#reporting",
      },
      {
        label: "Access settings",
      },
    ],
    separator: "slash",
    size: "medium",
    wrap: true,
    dir: "ltr",
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
    }}>
      <Breadcrumb {...args} />
    </div>
  ),
};

export const SlashMediumWrapMixedLinkPath: Story = {
  args: {
    label: "Workspace navigation",
    items: [
      {
        label: "Workspace",
        href: "#workspace",
      },
      {
        label: "Archived projects",
      },
      {
        label: "Access settings",
      },
    ],
    separator: "slash",
    size: "medium",
    wrap: true,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
    }}>
      <Breadcrumb {...args} />
    </div>
  ),
};

export const SlashMediumWrapArabicPath: Story = {
  args: {
    label: "Workspace navigation",
    items: [
      {
        label: "مساحة العمل",
        href: "#workspace",
      },
      {
        label: "المشاريع",
        href: "#projects",
      },
      {
        label: "إعدادات الوصول",
      },
    ],
    separator: "slash",
    size: "medium",
    wrap: true,
    dir: "rtl",
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
    }}>
      <Breadcrumb {...args} />
    </div>
  ),
};

export const SlashMediumNoWrapLongPath: Story = {
  args: {
    label: "Workspace navigation",
    items: [
      {
        label: "Workspace",
        href: "#workspace",
      },
      {
        label: "Projects",
        href: "#projects",
      },
      {
        label: "Reporting",
        href: "#reporting",
      },
      {
        label: "Access settings",
      },
    ],
    separator: "slash",
    size: "medium",
    wrap: false,
    dir: "ltr",
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
    }}>
      <Breadcrumb {...args} />
    </div>
  ),
};

export const SlashMediumNoWrapMixedLinkPath: Story = {
  args: {
    label: "Workspace navigation",
    items: [
      {
        label: "Workspace",
        href: "#workspace",
      },
      {
        label: "Archived projects",
      },
      {
        label: "Access settings",
      },
    ],
    separator: "slash",
    size: "medium",
    wrap: false,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
    }}>
      <Breadcrumb {...args} />
    </div>
  ),
};

export const SlashMediumNoWrapArabicPath: Story = {
  args: {
    label: "Workspace navigation",
    items: [
      {
        label: "مساحة العمل",
        href: "#workspace",
      },
      {
        label: "المشاريع",
        href: "#projects",
      },
      {
        label: "إعدادات الوصول",
      },
    ],
    separator: "slash",
    size: "medium",
    wrap: false,
    dir: "rtl",
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
    }}>
      <Breadcrumb {...args} />
    </div>
  ),
};

export const SlashLargeWrapLongPath: Story = {
  args: {
    label: "Workspace navigation",
    items: [
      {
        label: "Workspace",
        href: "#workspace",
      },
      {
        label: "Projects",
        href: "#projects",
      },
      {
        label: "Reporting",
        href: "#reporting",
      },
      {
        label: "Access settings",
      },
    ],
    separator: "slash",
    size: "large",
    wrap: true,
    dir: "ltr",
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
    }}>
      <Breadcrumb {...args} />
    </div>
  ),
};

export const SlashLargeWrapMixedLinkPath: Story = {
  args: {
    label: "Workspace navigation",
    items: [
      {
        label: "Workspace",
        href: "#workspace",
      },
      {
        label: "Archived projects",
      },
      {
        label: "Access settings",
      },
    ],
    separator: "slash",
    size: "large",
    wrap: true,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
    }}>
      <Breadcrumb {...args} />
    </div>
  ),
};

export const SlashLargeWrapArabicPath: Story = {
  args: {
    label: "Workspace navigation",
    items: [
      {
        label: "مساحة العمل",
        href: "#workspace",
      },
      {
        label: "المشاريع",
        href: "#projects",
      },
      {
        label: "إعدادات الوصول",
      },
    ],
    separator: "slash",
    size: "large",
    wrap: true,
    dir: "rtl",
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
    }}>
      <Breadcrumb {...args} />
    </div>
  ),
};

export const SlashLargeNoWrapLongPath: Story = {
  args: {
    label: "Workspace navigation",
    items: [
      {
        label: "Workspace",
        href: "#workspace",
      },
      {
        label: "Projects",
        href: "#projects",
      },
      {
        label: "Reporting",
        href: "#reporting",
      },
      {
        label: "Access settings",
      },
    ],
    separator: "slash",
    size: "large",
    wrap: false,
    dir: "ltr",
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
    }}>
      <Breadcrumb {...args} />
    </div>
  ),
};

export const SlashLargeNoWrapMixedLinkPath: Story = {
  args: {
    label: "Workspace navigation",
    items: [
      {
        label: "Workspace",
        href: "#workspace",
      },
      {
        label: "Archived projects",
      },
      {
        label: "Access settings",
      },
    ],
    separator: "slash",
    size: "large",
    wrap: false,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
    }}>
      <Breadcrumb {...args} />
    </div>
  ),
};

export const SlashLargeNoWrapArabicPath: Story = {
  args: {
    label: "Workspace navigation",
    items: [
      {
        label: "مساحة العمل",
        href: "#workspace",
      },
      {
        label: "المشاريع",
        href: "#projects",
      },
      {
        label: "إعدادات الوصول",
      },
    ],
    separator: "slash",
    size: "large",
    wrap: false,
    dir: "rtl",
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
    }}>
      <Breadcrumb {...args} />
    </div>
  ),
};

export const ChevronSmallWrapLongPath: Story = {
  args: {
    label: "Workspace navigation",
    items: [
      {
        label: "Workspace",
        href: "#workspace",
      },
      {
        label: "Projects",
        href: "#projects",
      },
      {
        label: "Reporting",
        href: "#reporting",
      },
      {
        label: "Access settings",
      },
    ],
    separator: "chevron",
    size: "small",
    wrap: true,
    dir: "ltr",
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
    }}>
      <Breadcrumb {...args} />
    </div>
  ),
};

export const ChevronSmallWrapMixedLinkPath: Story = {
  args: {
    label: "Workspace navigation",
    items: [
      {
        label: "Workspace",
        href: "#workspace",
      },
      {
        label: "Archived projects",
      },
      {
        label: "Access settings",
      },
    ],
    separator: "chevron",
    size: "small",
    wrap: true,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
    }}>
      <Breadcrumb {...args} />
    </div>
  ),
};

export const ChevronSmallWrapArabicPath: Story = {
  args: {
    label: "Workspace navigation",
    items: [
      {
        label: "مساحة العمل",
        href: "#workspace",
      },
      {
        label: "المشاريع",
        href: "#projects",
      },
      {
        label: "إعدادات الوصول",
      },
    ],
    separator: "chevron",
    size: "small",
    wrap: true,
    dir: "rtl",
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
    }}>
      <Breadcrumb {...args} />
    </div>
  ),
};

export const ChevronSmallNoWrapLongPath: Story = {
  args: {
    label: "Workspace navigation",
    items: [
      {
        label: "Workspace",
        href: "#workspace",
      },
      {
        label: "Projects",
        href: "#projects",
      },
      {
        label: "Reporting",
        href: "#reporting",
      },
      {
        label: "Access settings",
      },
    ],
    separator: "chevron",
    size: "small",
    wrap: false,
    dir: "ltr",
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
    }}>
      <Breadcrumb {...args} />
    </div>
  ),
};

export const ChevronSmallNoWrapMixedLinkPath: Story = {
  args: {
    label: "Workspace navigation",
    items: [
      {
        label: "Workspace",
        href: "#workspace",
      },
      {
        label: "Archived projects",
      },
      {
        label: "Access settings",
      },
    ],
    separator: "chevron",
    size: "small",
    wrap: false,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
    }}>
      <Breadcrumb {...args} />
    </div>
  ),
};

export const ChevronSmallNoWrapArabicPath: Story = {
  args: {
    label: "Workspace navigation",
    items: [
      {
        label: "مساحة العمل",
        href: "#workspace",
      },
      {
        label: "المشاريع",
        href: "#projects",
      },
      {
        label: "إعدادات الوصول",
      },
    ],
    separator: "chevron",
    size: "small",
    wrap: false,
    dir: "rtl",
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
    }}>
      <Breadcrumb {...args} />
    </div>
  ),
};

export const ChevronMediumWrapLongPath: Story = {
  args: {
    label: "Workspace navigation",
    items: [
      {
        label: "Workspace",
        href: "#workspace",
      },
      {
        label: "Projects",
        href: "#projects",
      },
      {
        label: "Reporting",
        href: "#reporting",
      },
      {
        label: "Access settings",
      },
    ],
    separator: "chevron",
    size: "medium",
    wrap: true,
    dir: "ltr",
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
    }}>
      <Breadcrumb {...args} />
    </div>
  ),
};

export const ChevronMediumWrapMixedLinkPath: Story = {
  args: {
    label: "Workspace navigation",
    items: [
      {
        label: "Workspace",
        href: "#workspace",
      },
      {
        label: "Archived projects",
      },
      {
        label: "Access settings",
      },
    ],
    separator: "chevron",
    size: "medium",
    wrap: true,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
    }}>
      <Breadcrumb {...args} />
    </div>
  ),
};

export const ChevronMediumWrapArabicPath: Story = {
  args: {
    label: "Workspace navigation",
    items: [
      {
        label: "مساحة العمل",
        href: "#workspace",
      },
      {
        label: "المشاريع",
        href: "#projects",
      },
      {
        label: "إعدادات الوصول",
      },
    ],
    separator: "chevron",
    size: "medium",
    wrap: true,
    dir: "rtl",
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
    }}>
      <Breadcrumb {...args} />
    </div>
  ),
};

export const ChevronMediumNoWrapLongPath: Story = {
  args: {
    label: "Workspace navigation",
    items: [
      {
        label: "Workspace",
        href: "#workspace",
      },
      {
        label: "Projects",
        href: "#projects",
      },
      {
        label: "Reporting",
        href: "#reporting",
      },
      {
        label: "Access settings",
      },
    ],
    separator: "chevron",
    size: "medium",
    wrap: false,
    dir: "ltr",
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
    }}>
      <Breadcrumb {...args} />
    </div>
  ),
};

export const ChevronMediumNoWrapMixedLinkPath: Story = {
  args: {
    label: "Workspace navigation",
    items: [
      {
        label: "Workspace",
        href: "#workspace",
      },
      {
        label: "Archived projects",
      },
      {
        label: "Access settings",
      },
    ],
    separator: "chevron",
    size: "medium",
    wrap: false,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
    }}>
      <Breadcrumb {...args} />
    </div>
  ),
};

export const ChevronMediumNoWrapArabicPath: Story = {
  args: {
    label: "Workspace navigation",
    items: [
      {
        label: "مساحة العمل",
        href: "#workspace",
      },
      {
        label: "المشاريع",
        href: "#projects",
      },
      {
        label: "إعدادات الوصول",
      },
    ],
    separator: "chevron",
    size: "medium",
    wrap: false,
    dir: "rtl",
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
    }}>
      <Breadcrumb {...args} />
    </div>
  ),
};

export const ChevronLargeWrapLongPath: Story = {
  args: {
    label: "Workspace navigation",
    items: [
      {
        label: "Workspace",
        href: "#workspace",
      },
      {
        label: "Projects",
        href: "#projects",
      },
      {
        label: "Reporting",
        href: "#reporting",
      },
      {
        label: "Access settings",
      },
    ],
    separator: "chevron",
    size: "large",
    wrap: true,
    dir: "ltr",
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
    }}>
      <Breadcrumb {...args} />
    </div>
  ),
};

export const ChevronLargeWrapMixedLinkPath: Story = {
  args: {
    label: "Workspace navigation",
    items: [
      {
        label: "Workspace",
        href: "#workspace",
      },
      {
        label: "Archived projects",
      },
      {
        label: "Access settings",
      },
    ],
    separator: "chevron",
    size: "large",
    wrap: true,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
    }}>
      <Breadcrumb {...args} />
    </div>
  ),
};

export const ChevronLargeWrapArabicPath: Story = {
  args: {
    label: "Workspace navigation",
    items: [
      {
        label: "مساحة العمل",
        href: "#workspace",
      },
      {
        label: "المشاريع",
        href: "#projects",
      },
      {
        label: "إعدادات الوصول",
      },
    ],
    separator: "chevron",
    size: "large",
    wrap: true,
    dir: "rtl",
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
    }}>
      <Breadcrumb {...args} />
    </div>
  ),
};

export const ChevronLargeNoWrapLongPath: Story = {
  args: {
    label: "Workspace navigation",
    items: [
      {
        label: "Workspace",
        href: "#workspace",
      },
      {
        label: "Projects",
        href: "#projects",
      },
      {
        label: "Reporting",
        href: "#reporting",
      },
      {
        label: "Access settings",
      },
    ],
    separator: "chevron",
    size: "large",
    wrap: false,
    dir: "ltr",
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
    }}>
      <Breadcrumb {...args} />
    </div>
  ),
};

export const ChevronLargeNoWrapMixedLinkPath: Story = {
  args: {
    label: "Workspace navigation",
    items: [
      {
        label: "Workspace",
        href: "#workspace",
      },
      {
        label: "Archived projects",
      },
      {
        label: "Access settings",
      },
    ],
    separator: "chevron",
    size: "large",
    wrap: false,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
    }}>
      <Breadcrumb {...args} />
    </div>
  ),
};

export const ChevronLargeNoWrapArabicPath: Story = {
  args: {
    label: "Workspace navigation",
    items: [
      {
        label: "مساحة العمل",
        href: "#workspace",
      },
      {
        label: "المشاريع",
        href: "#projects",
      },
      {
        label: "إعدادات الوصول",
      },
    ],
    separator: "chevron",
    size: "large",
    wrap: false,
    dir: "rtl",
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
    }}>
      <Breadcrumb {...args} />
    </div>
  ),
};

export const DotSmallWrapLongPath: Story = {
  args: {
    label: "Workspace navigation",
    items: [
      {
        label: "Workspace",
        href: "#workspace",
      },
      {
        label: "Projects",
        href: "#projects",
      },
      {
        label: "Reporting",
        href: "#reporting",
      },
      {
        label: "Access settings",
      },
    ],
    separator: "dot",
    size: "small",
    wrap: true,
    dir: "ltr",
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
    }}>
      <Breadcrumb {...args} />
    </div>
  ),
};

export const DotSmallWrapMixedLinkPath: Story = {
  args: {
    label: "Workspace navigation",
    items: [
      {
        label: "Workspace",
        href: "#workspace",
      },
      {
        label: "Archived projects",
      },
      {
        label: "Access settings",
      },
    ],
    separator: "dot",
    size: "small",
    wrap: true,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
    }}>
      <Breadcrumb {...args} />
    </div>
  ),
};

export const DotSmallWrapArabicPath: Story = {
  args: {
    label: "Workspace navigation",
    items: [
      {
        label: "مساحة العمل",
        href: "#workspace",
      },
      {
        label: "المشاريع",
        href: "#projects",
      },
      {
        label: "إعدادات الوصول",
      },
    ],
    separator: "dot",
    size: "small",
    wrap: true,
    dir: "rtl",
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
    }}>
      <Breadcrumb {...args} />
    </div>
  ),
};

export const DotSmallNoWrapLongPath: Story = {
  args: {
    label: "Workspace navigation",
    items: [
      {
        label: "Workspace",
        href: "#workspace",
      },
      {
        label: "Projects",
        href: "#projects",
      },
      {
        label: "Reporting",
        href: "#reporting",
      },
      {
        label: "Access settings",
      },
    ],
    separator: "dot",
    size: "small",
    wrap: false,
    dir: "ltr",
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
    }}>
      <Breadcrumb {...args} />
    </div>
  ),
};

export const DotSmallNoWrapMixedLinkPath: Story = {
  args: {
    label: "Workspace navigation",
    items: [
      {
        label: "Workspace",
        href: "#workspace",
      },
      {
        label: "Archived projects",
      },
      {
        label: "Access settings",
      },
    ],
    separator: "dot",
    size: "small",
    wrap: false,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
    }}>
      <Breadcrumb {...args} />
    </div>
  ),
};

export const DotSmallNoWrapArabicPath: Story = {
  args: {
    label: "Workspace navigation",
    items: [
      {
        label: "مساحة العمل",
        href: "#workspace",
      },
      {
        label: "المشاريع",
        href: "#projects",
      },
      {
        label: "إعدادات الوصول",
      },
    ],
    separator: "dot",
    size: "small",
    wrap: false,
    dir: "rtl",
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
    }}>
      <Breadcrumb {...args} />
    </div>
  ),
};

export const DotMediumWrapLongPath: Story = {
  args: {
    label: "Workspace navigation",
    items: [
      {
        label: "Workspace",
        href: "#workspace",
      },
      {
        label: "Projects",
        href: "#projects",
      },
      {
        label: "Reporting",
        href: "#reporting",
      },
      {
        label: "Access settings",
      },
    ],
    separator: "dot",
    size: "medium",
    wrap: true,
    dir: "ltr",
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
    }}>
      <Breadcrumb {...args} />
    </div>
  ),
};

export const DotMediumWrapMixedLinkPath: Story = {
  args: {
    label: "Workspace navigation",
    items: [
      {
        label: "Workspace",
        href: "#workspace",
      },
      {
        label: "Archived projects",
      },
      {
        label: "Access settings",
      },
    ],
    separator: "dot",
    size: "medium",
    wrap: true,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
    }}>
      <Breadcrumb {...args} />
    </div>
  ),
};

export const DotMediumWrapArabicPath: Story = {
  args: {
    label: "Workspace navigation",
    items: [
      {
        label: "مساحة العمل",
        href: "#workspace",
      },
      {
        label: "المشاريع",
        href: "#projects",
      },
      {
        label: "إعدادات الوصول",
      },
    ],
    separator: "dot",
    size: "medium",
    wrap: true,
    dir: "rtl",
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
    }}>
      <Breadcrumb {...args} />
    </div>
  ),
};

export const DotMediumNoWrapLongPath: Story = {
  args: {
    label: "Workspace navigation",
    items: [
      {
        label: "Workspace",
        href: "#workspace",
      },
      {
        label: "Projects",
        href: "#projects",
      },
      {
        label: "Reporting",
        href: "#reporting",
      },
      {
        label: "Access settings",
      },
    ],
    separator: "dot",
    size: "medium",
    wrap: false,
    dir: "ltr",
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
    }}>
      <Breadcrumb {...args} />
    </div>
  ),
};

export const DotMediumNoWrapMixedLinkPath: Story = {
  args: {
    label: "Workspace navigation",
    items: [
      {
        label: "Workspace",
        href: "#workspace",
      },
      {
        label: "Archived projects",
      },
      {
        label: "Access settings",
      },
    ],
    separator: "dot",
    size: "medium",
    wrap: false,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
    }}>
      <Breadcrumb {...args} />
    </div>
  ),
};

export const DotMediumNoWrapArabicPath: Story = {
  args: {
    label: "Workspace navigation",
    items: [
      {
        label: "مساحة العمل",
        href: "#workspace",
      },
      {
        label: "المشاريع",
        href: "#projects",
      },
      {
        label: "إعدادات الوصول",
      },
    ],
    separator: "dot",
    size: "medium",
    wrap: false,
    dir: "rtl",
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
    }}>
      <Breadcrumb {...args} />
    </div>
  ),
};

export const DotLargeWrapLongPath: Story = {
  args: {
    label: "Workspace navigation",
    items: [
      {
        label: "Workspace",
        href: "#workspace",
      },
      {
        label: "Projects",
        href: "#projects",
      },
      {
        label: "Reporting",
        href: "#reporting",
      },
      {
        label: "Access settings",
      },
    ],
    separator: "dot",
    size: "large",
    wrap: true,
    dir: "ltr",
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
    }}>
      <Breadcrumb {...args} />
    </div>
  ),
};

export const DotLargeWrapMixedLinkPath: Story = {
  args: {
    label: "Workspace navigation",
    items: [
      {
        label: "Workspace",
        href: "#workspace",
      },
      {
        label: "Archived projects",
      },
      {
        label: "Access settings",
      },
    ],
    separator: "dot",
    size: "large",
    wrap: true,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
    }}>
      <Breadcrumb {...args} />
    </div>
  ),
};

export const DotLargeWrapArabicPath: Story = {
  args: {
    label: "Workspace navigation",
    items: [
      {
        label: "مساحة العمل",
        href: "#workspace",
      },
      {
        label: "المشاريع",
        href: "#projects",
      },
      {
        label: "إعدادات الوصول",
      },
    ],
    separator: "dot",
    size: "large",
    wrap: true,
    dir: "rtl",
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
    }}>
      <Breadcrumb {...args} />
    </div>
  ),
};

export const DotLargeNoWrapLongPath: Story = {
  args: {
    label: "Workspace navigation",
    items: [
      {
        label: "Workspace",
        href: "#workspace",
      },
      {
        label: "Projects",
        href: "#projects",
      },
      {
        label: "Reporting",
        href: "#reporting",
      },
      {
        label: "Access settings",
      },
    ],
    separator: "dot",
    size: "large",
    wrap: false,
    dir: "ltr",
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
    }}>
      <Breadcrumb {...args} />
    </div>
  ),
};

export const DotLargeNoWrapMixedLinkPath: Story = {
  args: {
    label: "Workspace navigation",
    items: [
      {
        label: "Workspace",
        href: "#workspace",
      },
      {
        label: "Archived projects",
      },
      {
        label: "Access settings",
      },
    ],
    separator: "dot",
    size: "large",
    wrap: false,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
    }}>
      <Breadcrumb {...args} />
    </div>
  ),
};

export const DotLargeNoWrapArabicPath: Story = {
  args: {
    label: "Workspace navigation",
    items: [
      {
        label: "مساحة العمل",
        href: "#workspace",
      },
      {
        label: "المشاريع",
        href: "#projects",
      },
      {
        label: "إعدادات الوصول",
      },
    ],
    separator: "dot",
    size: "large",
    wrap: false,
    dir: "rtl",
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
    }}>
      <Breadcrumb {...args} />
    </div>
  ),
};
