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

// Prop permutations
export const DiscCompactWithDividersLabels: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Write release notes",
      },
      {
        label: "Review changes",
      },
      {
        label: "Publish release",
      },
    ],
    type: "unordered",
    marker: "disc",
    density: "compact",
    dividers: true,
  },
  render: (args) => <List {...args} />,
};

export const DiscCompactWithDividersDescriptions: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Write release notes",
        description: "Include migration steps.",
      },
      {
        label: "Review changes",
        description: "Confirm the supported versions.",
      },
      {
        label: "Publish release",
        description: "Update the documentation.",
      },
    ],
    type: "unordered",
    marker: "disc",
    density: "compact",
    dividers: true,
  },
  render: (args) => <List {...args} />,
};

export const DiscCompactWithDividersLinks: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Release notes",
        href: "#notes",
      },
      {
        label: "Review changes",
        href: "#review",
      },
      {
        label: "Publish release",
        href: "#publish",
      },
    ],
    type: "unordered",
    marker: "disc",
    density: "compact",
    dividers: true,
  },
  render: (args) => <List {...args} />,
};

export const DiscCompactWithDividersMixedContent: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Release notes",
        href: "#notes",
        description: "Include migration steps.",
      },
      {
        label: "Review changes",
      },
      {
        label: "Publish release",
        href: "#publish",
      },
    ],
    type: "unordered",
    marker: "disc",
    density: "compact",
    dividers: true,
  },
  render: (args) => <List {...args} />,
};

export const DiscCompactNoDividersLabels: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Write release notes",
      },
      {
        label: "Review changes",
      },
      {
        label: "Publish release",
      },
    ],
    type: "unordered",
    marker: "disc",
    density: "compact",
    dividers: false,
  },
  render: (args) => <List {...args} />,
};

export const DiscCompactNoDividersDescriptions: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Write release notes",
        description: "Include migration steps.",
      },
      {
        label: "Review changes",
        description: "Confirm the supported versions.",
      },
      {
        label: "Publish release",
        description: "Update the documentation.",
      },
    ],
    type: "unordered",
    marker: "disc",
    density: "compact",
    dividers: false,
  },
  render: (args) => <List {...args} />,
};

export const DiscCompactNoDividersLinks: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Release notes",
        href: "#notes",
      },
      {
        label: "Review changes",
        href: "#review",
      },
      {
        label: "Publish release",
        href: "#publish",
      },
    ],
    type: "unordered",
    marker: "disc",
    density: "compact",
    dividers: false,
  },
  render: (args) => <List {...args} />,
};

export const DiscCompactNoDividersMixedContent: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Release notes",
        href: "#notes",
        description: "Include migration steps.",
      },
      {
        label: "Review changes",
      },
      {
        label: "Publish release",
        href: "#publish",
      },
    ],
    type: "unordered",
    marker: "disc",
    density: "compact",
    dividers: false,
  },
  render: (args) => <List {...args} />,
};

export const DiscNormalWithDividersLabels: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Write release notes",
      },
      {
        label: "Review changes",
      },
      {
        label: "Publish release",
      },
    ],
    type: "unordered",
    marker: "disc",
    density: "normal",
    dividers: true,
  },
  render: (args) => <List {...args} />,
};

export const DiscNormalWithDividersDescriptions: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Write release notes",
        description: "Include migration steps.",
      },
      {
        label: "Review changes",
        description: "Confirm the supported versions.",
      },
      {
        label: "Publish release",
        description: "Update the documentation.",
      },
    ],
    type: "unordered",
    marker: "disc",
    density: "normal",
    dividers: true,
  },
  render: (args) => <List {...args} />,
};

export const DiscNormalWithDividersLinks: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Release notes",
        href: "#notes",
      },
      {
        label: "Review changes",
        href: "#review",
      },
      {
        label: "Publish release",
        href: "#publish",
      },
    ],
    type: "unordered",
    marker: "disc",
    density: "normal",
    dividers: true,
  },
  render: (args) => <List {...args} />,
};

export const DiscNormalWithDividersMixedContent: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Release notes",
        href: "#notes",
        description: "Include migration steps.",
      },
      {
        label: "Review changes",
      },
      {
        label: "Publish release",
        href: "#publish",
      },
    ],
    type: "unordered",
    marker: "disc",
    density: "normal",
    dividers: true,
  },
  render: (args) => <List {...args} />,
};

export const DiscNormalNoDividersLabels: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Write release notes",
      },
      {
        label: "Review changes",
      },
      {
        label: "Publish release",
      },
    ],
    type: "unordered",
    marker: "disc",
    density: "normal",
    dividers: false,
  },
  render: (args) => <List {...args} />,
};

export const DiscNormalNoDividersDescriptions: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Write release notes",
        description: "Include migration steps.",
      },
      {
        label: "Review changes",
        description: "Confirm the supported versions.",
      },
      {
        label: "Publish release",
        description: "Update the documentation.",
      },
    ],
    type: "unordered",
    marker: "disc",
    density: "normal",
    dividers: false,
  },
  render: (args) => <List {...args} />,
};

export const DiscNormalNoDividersLinks: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Release notes",
        href: "#notes",
      },
      {
        label: "Review changes",
        href: "#review",
      },
      {
        label: "Publish release",
        href: "#publish",
      },
    ],
    type: "unordered",
    marker: "disc",
    density: "normal",
    dividers: false,
  },
  render: (args) => <List {...args} />,
};

export const DiscNormalNoDividersMixedContent: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Release notes",
        href: "#notes",
        description: "Include migration steps.",
      },
      {
        label: "Review changes",
      },
      {
        label: "Publish release",
        href: "#publish",
      },
    ],
    type: "unordered",
    marker: "disc",
    density: "normal",
    dividers: false,
  },
  render: (args) => <List {...args} />,
};

export const DiscRelaxedWithDividersLabels: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Write release notes",
      },
      {
        label: "Review changes",
      },
      {
        label: "Publish release",
      },
    ],
    type: "unordered",
    marker: "disc",
    density: "relaxed",
    dividers: true,
  },
  render: (args) => <List {...args} />,
};

export const DiscRelaxedWithDividersDescriptions: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Write release notes",
        description: "Include migration steps.",
      },
      {
        label: "Review changes",
        description: "Confirm the supported versions.",
      },
      {
        label: "Publish release",
        description: "Update the documentation.",
      },
    ],
    type: "unordered",
    marker: "disc",
    density: "relaxed",
    dividers: true,
  },
  render: (args) => <List {...args} />,
};

export const DiscRelaxedWithDividersLinks: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Release notes",
        href: "#notes",
      },
      {
        label: "Review changes",
        href: "#review",
      },
      {
        label: "Publish release",
        href: "#publish",
      },
    ],
    type: "unordered",
    marker: "disc",
    density: "relaxed",
    dividers: true,
  },
  render: (args) => <List {...args} />,
};

export const DiscRelaxedWithDividersMixedContent: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Release notes",
        href: "#notes",
        description: "Include migration steps.",
      },
      {
        label: "Review changes",
      },
      {
        label: "Publish release",
        href: "#publish",
      },
    ],
    type: "unordered",
    marker: "disc",
    density: "relaxed",
    dividers: true,
  },
  render: (args) => <List {...args} />,
};

export const DiscRelaxedNoDividersLabels: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Write release notes",
      },
      {
        label: "Review changes",
      },
      {
        label: "Publish release",
      },
    ],
    type: "unordered",
    marker: "disc",
    density: "relaxed",
    dividers: false,
  },
  render: (args) => <List {...args} />,
};

export const DiscRelaxedNoDividersDescriptions: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Write release notes",
        description: "Include migration steps.",
      },
      {
        label: "Review changes",
        description: "Confirm the supported versions.",
      },
      {
        label: "Publish release",
        description: "Update the documentation.",
      },
    ],
    type: "unordered",
    marker: "disc",
    density: "relaxed",
    dividers: false,
  },
  render: (args) => <List {...args} />,
};

export const DiscRelaxedNoDividersLinks: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Release notes",
        href: "#notes",
      },
      {
        label: "Review changes",
        href: "#review",
      },
      {
        label: "Publish release",
        href: "#publish",
      },
    ],
    type: "unordered",
    marker: "disc",
    density: "relaxed",
    dividers: false,
  },
  render: (args) => <List {...args} />,
};

export const DiscRelaxedNoDividersMixedContent: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Release notes",
        href: "#notes",
        description: "Include migration steps.",
      },
      {
        label: "Review changes",
      },
      {
        label: "Publish release",
        href: "#publish",
      },
    ],
    type: "unordered",
    marker: "disc",
    density: "relaxed",
    dividers: false,
  },
  render: (args) => <List {...args} />,
};

export const CircleCompactWithDividersLabels: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Write release notes",
      },
      {
        label: "Review changes",
      },
      {
        label: "Publish release",
      },
    ],
    type: "unordered",
    marker: "circle",
    density: "compact",
    dividers: true,
  },
  render: (args) => <List {...args} />,
};

export const CircleCompactWithDividersDescriptions: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Write release notes",
        description: "Include migration steps.",
      },
      {
        label: "Review changes",
        description: "Confirm the supported versions.",
      },
      {
        label: "Publish release",
        description: "Update the documentation.",
      },
    ],
    type: "unordered",
    marker: "circle",
    density: "compact",
    dividers: true,
  },
  render: (args) => <List {...args} />,
};

export const CircleCompactWithDividersLinks: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Release notes",
        href: "#notes",
      },
      {
        label: "Review changes",
        href: "#review",
      },
      {
        label: "Publish release",
        href: "#publish",
      },
    ],
    type: "unordered",
    marker: "circle",
    density: "compact",
    dividers: true,
  },
  render: (args) => <List {...args} />,
};

export const CircleCompactWithDividersMixedContent: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Release notes",
        href: "#notes",
        description: "Include migration steps.",
      },
      {
        label: "Review changes",
      },
      {
        label: "Publish release",
        href: "#publish",
      },
    ],
    type: "unordered",
    marker: "circle",
    density: "compact",
    dividers: true,
  },
  render: (args) => <List {...args} />,
};

export const CircleCompactNoDividersLabels: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Write release notes",
      },
      {
        label: "Review changes",
      },
      {
        label: "Publish release",
      },
    ],
    type: "unordered",
    marker: "circle",
    density: "compact",
    dividers: false,
  },
  render: (args) => <List {...args} />,
};

export const CircleCompactNoDividersDescriptions: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Write release notes",
        description: "Include migration steps.",
      },
      {
        label: "Review changes",
        description: "Confirm the supported versions.",
      },
      {
        label: "Publish release",
        description: "Update the documentation.",
      },
    ],
    type: "unordered",
    marker: "circle",
    density: "compact",
    dividers: false,
  },
  render: (args) => <List {...args} />,
};

export const CircleCompactNoDividersLinks: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Release notes",
        href: "#notes",
      },
      {
        label: "Review changes",
        href: "#review",
      },
      {
        label: "Publish release",
        href: "#publish",
      },
    ],
    type: "unordered",
    marker: "circle",
    density: "compact",
    dividers: false,
  },
  render: (args) => <List {...args} />,
};

export const CircleCompactNoDividersMixedContent: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Release notes",
        href: "#notes",
        description: "Include migration steps.",
      },
      {
        label: "Review changes",
      },
      {
        label: "Publish release",
        href: "#publish",
      },
    ],
    type: "unordered",
    marker: "circle",
    density: "compact",
    dividers: false,
  },
  render: (args) => <List {...args} />,
};

export const CircleNormalWithDividersLabels: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Write release notes",
      },
      {
        label: "Review changes",
      },
      {
        label: "Publish release",
      },
    ],
    type: "unordered",
    marker: "circle",
    density: "normal",
    dividers: true,
  },
  render: (args) => <List {...args} />,
};

export const CircleNormalWithDividersDescriptions: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Write release notes",
        description: "Include migration steps.",
      },
      {
        label: "Review changes",
        description: "Confirm the supported versions.",
      },
      {
        label: "Publish release",
        description: "Update the documentation.",
      },
    ],
    type: "unordered",
    marker: "circle",
    density: "normal",
    dividers: true,
  },
  render: (args) => <List {...args} />,
};

export const CircleNormalWithDividersLinks: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Release notes",
        href: "#notes",
      },
      {
        label: "Review changes",
        href: "#review",
      },
      {
        label: "Publish release",
        href: "#publish",
      },
    ],
    type: "unordered",
    marker: "circle",
    density: "normal",
    dividers: true,
  },
  render: (args) => <List {...args} />,
};

export const CircleNormalWithDividersMixedContent: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Release notes",
        href: "#notes",
        description: "Include migration steps.",
      },
      {
        label: "Review changes",
      },
      {
        label: "Publish release",
        href: "#publish",
      },
    ],
    type: "unordered",
    marker: "circle",
    density: "normal",
    dividers: true,
  },
  render: (args) => <List {...args} />,
};

export const CircleNormalNoDividersLabels: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Write release notes",
      },
      {
        label: "Review changes",
      },
      {
        label: "Publish release",
      },
    ],
    type: "unordered",
    marker: "circle",
    density: "normal",
    dividers: false,
  },
  render: (args) => <List {...args} />,
};

export const CircleNormalNoDividersDescriptions: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Write release notes",
        description: "Include migration steps.",
      },
      {
        label: "Review changes",
        description: "Confirm the supported versions.",
      },
      {
        label: "Publish release",
        description: "Update the documentation.",
      },
    ],
    type: "unordered",
    marker: "circle",
    density: "normal",
    dividers: false,
  },
  render: (args) => <List {...args} />,
};

export const CircleNormalNoDividersLinks: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Release notes",
        href: "#notes",
      },
      {
        label: "Review changes",
        href: "#review",
      },
      {
        label: "Publish release",
        href: "#publish",
      },
    ],
    type: "unordered",
    marker: "circle",
    density: "normal",
    dividers: false,
  },
  render: (args) => <List {...args} />,
};

export const CircleNormalNoDividersMixedContent: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Release notes",
        href: "#notes",
        description: "Include migration steps.",
      },
      {
        label: "Review changes",
      },
      {
        label: "Publish release",
        href: "#publish",
      },
    ],
    type: "unordered",
    marker: "circle",
    density: "normal",
    dividers: false,
  },
  render: (args) => <List {...args} />,
};

export const CircleRelaxedWithDividersLabels: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Write release notes",
      },
      {
        label: "Review changes",
      },
      {
        label: "Publish release",
      },
    ],
    type: "unordered",
    marker: "circle",
    density: "relaxed",
    dividers: true,
  },
  render: (args) => <List {...args} />,
};

export const CircleRelaxedWithDividersDescriptions: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Write release notes",
        description: "Include migration steps.",
      },
      {
        label: "Review changes",
        description: "Confirm the supported versions.",
      },
      {
        label: "Publish release",
        description: "Update the documentation.",
      },
    ],
    type: "unordered",
    marker: "circle",
    density: "relaxed",
    dividers: true,
  },
  render: (args) => <List {...args} />,
};

export const CircleRelaxedWithDividersLinks: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Release notes",
        href: "#notes",
      },
      {
        label: "Review changes",
        href: "#review",
      },
      {
        label: "Publish release",
        href: "#publish",
      },
    ],
    type: "unordered",
    marker: "circle",
    density: "relaxed",
    dividers: true,
  },
  render: (args) => <List {...args} />,
};

export const CircleRelaxedWithDividersMixedContent: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Release notes",
        href: "#notes",
        description: "Include migration steps.",
      },
      {
        label: "Review changes",
      },
      {
        label: "Publish release",
        href: "#publish",
      },
    ],
    type: "unordered",
    marker: "circle",
    density: "relaxed",
    dividers: true,
  },
  render: (args) => <List {...args} />,
};

export const CircleRelaxedNoDividersLabels: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Write release notes",
      },
      {
        label: "Review changes",
      },
      {
        label: "Publish release",
      },
    ],
    type: "unordered",
    marker: "circle",
    density: "relaxed",
    dividers: false,
  },
  render: (args) => <List {...args} />,
};

export const CircleRelaxedNoDividersDescriptions: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Write release notes",
        description: "Include migration steps.",
      },
      {
        label: "Review changes",
        description: "Confirm the supported versions.",
      },
      {
        label: "Publish release",
        description: "Update the documentation.",
      },
    ],
    type: "unordered",
    marker: "circle",
    density: "relaxed",
    dividers: false,
  },
  render: (args) => <List {...args} />,
};

export const CircleRelaxedNoDividersLinks: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Release notes",
        href: "#notes",
      },
      {
        label: "Review changes",
        href: "#review",
      },
      {
        label: "Publish release",
        href: "#publish",
      },
    ],
    type: "unordered",
    marker: "circle",
    density: "relaxed",
    dividers: false,
  },
  render: (args) => <List {...args} />,
};

export const CircleRelaxedNoDividersMixedContent: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Release notes",
        href: "#notes",
        description: "Include migration steps.",
      },
      {
        label: "Review changes",
      },
      {
        label: "Publish release",
        href: "#publish",
      },
    ],
    type: "unordered",
    marker: "circle",
    density: "relaxed",
    dividers: false,
  },
  render: (args) => <List {...args} />,
};

export const SquareCompactWithDividersLabels: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Write release notes",
      },
      {
        label: "Review changes",
      },
      {
        label: "Publish release",
      },
    ],
    type: "unordered",
    marker: "square",
    density: "compact",
    dividers: true,
  },
  render: (args) => <List {...args} />,
};

export const SquareCompactWithDividersDescriptions: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Write release notes",
        description: "Include migration steps.",
      },
      {
        label: "Review changes",
        description: "Confirm the supported versions.",
      },
      {
        label: "Publish release",
        description: "Update the documentation.",
      },
    ],
    type: "unordered",
    marker: "square",
    density: "compact",
    dividers: true,
  },
  render: (args) => <List {...args} />,
};

export const SquareCompactWithDividersLinks: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Release notes",
        href: "#notes",
      },
      {
        label: "Review changes",
        href: "#review",
      },
      {
        label: "Publish release",
        href: "#publish",
      },
    ],
    type: "unordered",
    marker: "square",
    density: "compact",
    dividers: true,
  },
  render: (args) => <List {...args} />,
};

export const SquareCompactWithDividersMixedContent: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Release notes",
        href: "#notes",
        description: "Include migration steps.",
      },
      {
        label: "Review changes",
      },
      {
        label: "Publish release",
        href: "#publish",
      },
    ],
    type: "unordered",
    marker: "square",
    density: "compact",
    dividers: true,
  },
  render: (args) => <List {...args} />,
};

export const SquareCompactNoDividersLabels: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Write release notes",
      },
      {
        label: "Review changes",
      },
      {
        label: "Publish release",
      },
    ],
    type: "unordered",
    marker: "square",
    density: "compact",
    dividers: false,
  },
  render: (args) => <List {...args} />,
};

export const SquareCompactNoDividersDescriptions: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Write release notes",
        description: "Include migration steps.",
      },
      {
        label: "Review changes",
        description: "Confirm the supported versions.",
      },
      {
        label: "Publish release",
        description: "Update the documentation.",
      },
    ],
    type: "unordered",
    marker: "square",
    density: "compact",
    dividers: false,
  },
  render: (args) => <List {...args} />,
};

export const SquareCompactNoDividersLinks: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Release notes",
        href: "#notes",
      },
      {
        label: "Review changes",
        href: "#review",
      },
      {
        label: "Publish release",
        href: "#publish",
      },
    ],
    type: "unordered",
    marker: "square",
    density: "compact",
    dividers: false,
  },
  render: (args) => <List {...args} />,
};

export const SquareCompactNoDividersMixedContent: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Release notes",
        href: "#notes",
        description: "Include migration steps.",
      },
      {
        label: "Review changes",
      },
      {
        label: "Publish release",
        href: "#publish",
      },
    ],
    type: "unordered",
    marker: "square",
    density: "compact",
    dividers: false,
  },
  render: (args) => <List {...args} />,
};

export const SquareNormalWithDividersLabels: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Write release notes",
      },
      {
        label: "Review changes",
      },
      {
        label: "Publish release",
      },
    ],
    type: "unordered",
    marker: "square",
    density: "normal",
    dividers: true,
  },
  render: (args) => <List {...args} />,
};

export const SquareNormalWithDividersDescriptions: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Write release notes",
        description: "Include migration steps.",
      },
      {
        label: "Review changes",
        description: "Confirm the supported versions.",
      },
      {
        label: "Publish release",
        description: "Update the documentation.",
      },
    ],
    type: "unordered",
    marker: "square",
    density: "normal",
    dividers: true,
  },
  render: (args) => <List {...args} />,
};

export const SquareNormalWithDividersLinks: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Release notes",
        href: "#notes",
      },
      {
        label: "Review changes",
        href: "#review",
      },
      {
        label: "Publish release",
        href: "#publish",
      },
    ],
    type: "unordered",
    marker: "square",
    density: "normal",
    dividers: true,
  },
  render: (args) => <List {...args} />,
};

export const SquareNormalWithDividersMixedContent: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Release notes",
        href: "#notes",
        description: "Include migration steps.",
      },
      {
        label: "Review changes",
      },
      {
        label: "Publish release",
        href: "#publish",
      },
    ],
    type: "unordered",
    marker: "square",
    density: "normal",
    dividers: true,
  },
  render: (args) => <List {...args} />,
};

export const SquareNormalNoDividersLabels: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Write release notes",
      },
      {
        label: "Review changes",
      },
      {
        label: "Publish release",
      },
    ],
    type: "unordered",
    marker: "square",
    density: "normal",
    dividers: false,
  },
  render: (args) => <List {...args} />,
};

export const SquareNormalNoDividersDescriptions: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Write release notes",
        description: "Include migration steps.",
      },
      {
        label: "Review changes",
        description: "Confirm the supported versions.",
      },
      {
        label: "Publish release",
        description: "Update the documentation.",
      },
    ],
    type: "unordered",
    marker: "square",
    density: "normal",
    dividers: false,
  },
  render: (args) => <List {...args} />,
};

export const SquareNormalNoDividersLinks: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Release notes",
        href: "#notes",
      },
      {
        label: "Review changes",
        href: "#review",
      },
      {
        label: "Publish release",
        href: "#publish",
      },
    ],
    type: "unordered",
    marker: "square",
    density: "normal",
    dividers: false,
  },
  render: (args) => <List {...args} />,
};

export const SquareNormalNoDividersMixedContent: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Release notes",
        href: "#notes",
        description: "Include migration steps.",
      },
      {
        label: "Review changes",
      },
      {
        label: "Publish release",
        href: "#publish",
      },
    ],
    type: "unordered",
    marker: "square",
    density: "normal",
    dividers: false,
  },
  render: (args) => <List {...args} />,
};

export const SquareRelaxedWithDividersLabels: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Write release notes",
      },
      {
        label: "Review changes",
      },
      {
        label: "Publish release",
      },
    ],
    type: "unordered",
    marker: "square",
    density: "relaxed",
    dividers: true,
  },
  render: (args) => <List {...args} />,
};

export const SquareRelaxedWithDividersDescriptions: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Write release notes",
        description: "Include migration steps.",
      },
      {
        label: "Review changes",
        description: "Confirm the supported versions.",
      },
      {
        label: "Publish release",
        description: "Update the documentation.",
      },
    ],
    type: "unordered",
    marker: "square",
    density: "relaxed",
    dividers: true,
  },
  render: (args) => <List {...args} />,
};

export const SquareRelaxedWithDividersLinks: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Release notes",
        href: "#notes",
      },
      {
        label: "Review changes",
        href: "#review",
      },
      {
        label: "Publish release",
        href: "#publish",
      },
    ],
    type: "unordered",
    marker: "square",
    density: "relaxed",
    dividers: true,
  },
  render: (args) => <List {...args} />,
};

export const SquareRelaxedWithDividersMixedContent: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Release notes",
        href: "#notes",
        description: "Include migration steps.",
      },
      {
        label: "Review changes",
      },
      {
        label: "Publish release",
        href: "#publish",
      },
    ],
    type: "unordered",
    marker: "square",
    density: "relaxed",
    dividers: true,
  },
  render: (args) => <List {...args} />,
};

export const SquareRelaxedNoDividersLabels: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Write release notes",
      },
      {
        label: "Review changes",
      },
      {
        label: "Publish release",
      },
    ],
    type: "unordered",
    marker: "square",
    density: "relaxed",
    dividers: false,
  },
  render: (args) => <List {...args} />,
};

export const SquareRelaxedNoDividersDescriptions: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Write release notes",
        description: "Include migration steps.",
      },
      {
        label: "Review changes",
        description: "Confirm the supported versions.",
      },
      {
        label: "Publish release",
        description: "Update the documentation.",
      },
    ],
    type: "unordered",
    marker: "square",
    density: "relaxed",
    dividers: false,
  },
  render: (args) => <List {...args} />,
};

export const SquareRelaxedNoDividersLinks: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Release notes",
        href: "#notes",
      },
      {
        label: "Review changes",
        href: "#review",
      },
      {
        label: "Publish release",
        href: "#publish",
      },
    ],
    type: "unordered",
    marker: "square",
    density: "relaxed",
    dividers: false,
  },
  render: (args) => <List {...args} />,
};

export const SquareRelaxedNoDividersMixedContent: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Release notes",
        href: "#notes",
        description: "Include migration steps.",
      },
      {
        label: "Review changes",
      },
      {
        label: "Publish release",
        href: "#publish",
      },
    ],
    type: "unordered",
    marker: "square",
    density: "relaxed",
    dividers: false,
  },
  render: (args) => <List {...args} />,
};

export const DecimalFromFiveCompactWithDividersLabels: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Write release notes",
      },
      {
        label: "Review changes",
      },
      {
        label: "Publish release",
      },
    ],
    type: "ordered",
    marker: "decimal",
    start: 5,
    density: "compact",
    dividers: true,
  },
  render: (args) => <List {...args} />,
};

export const DecimalFromFiveCompactWithDividersDescriptions: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Write release notes",
        description: "Include migration steps.",
      },
      {
        label: "Review changes",
        description: "Confirm the supported versions.",
      },
      {
        label: "Publish release",
        description: "Update the documentation.",
      },
    ],
    type: "ordered",
    marker: "decimal",
    start: 5,
    density: "compact",
    dividers: true,
  },
  render: (args) => <List {...args} />,
};

export const DecimalFromFiveCompactWithDividersLinks: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Release notes",
        href: "#notes",
      },
      {
        label: "Review changes",
        href: "#review",
      },
      {
        label: "Publish release",
        href: "#publish",
      },
    ],
    type: "ordered",
    marker: "decimal",
    start: 5,
    density: "compact",
    dividers: true,
  },
  render: (args) => <List {...args} />,
};

export const DecimalFromFiveCompactWithDividersMixedContent: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Release notes",
        href: "#notes",
        description: "Include migration steps.",
      },
      {
        label: "Review changes",
      },
      {
        label: "Publish release",
        href: "#publish",
      },
    ],
    type: "ordered",
    marker: "decimal",
    start: 5,
    density: "compact",
    dividers: true,
  },
  render: (args) => <List {...args} />,
};

export const DecimalFromFiveCompactNoDividersLabels: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Write release notes",
      },
      {
        label: "Review changes",
      },
      {
        label: "Publish release",
      },
    ],
    type: "ordered",
    marker: "decimal",
    start: 5,
    density: "compact",
    dividers: false,
  },
  render: (args) => <List {...args} />,
};

export const DecimalFromFiveCompactNoDividersDescriptions: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Write release notes",
        description: "Include migration steps.",
      },
      {
        label: "Review changes",
        description: "Confirm the supported versions.",
      },
      {
        label: "Publish release",
        description: "Update the documentation.",
      },
    ],
    type: "ordered",
    marker: "decimal",
    start: 5,
    density: "compact",
    dividers: false,
  },
  render: (args) => <List {...args} />,
};

export const DecimalFromFiveCompactNoDividersLinks: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Release notes",
        href: "#notes",
      },
      {
        label: "Review changes",
        href: "#review",
      },
      {
        label: "Publish release",
        href: "#publish",
      },
    ],
    type: "ordered",
    marker: "decimal",
    start: 5,
    density: "compact",
    dividers: false,
  },
  render: (args) => <List {...args} />,
};

export const DecimalFromFiveCompactNoDividersMixedContent: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Release notes",
        href: "#notes",
        description: "Include migration steps.",
      },
      {
        label: "Review changes",
      },
      {
        label: "Publish release",
        href: "#publish",
      },
    ],
    type: "ordered",
    marker: "decimal",
    start: 5,
    density: "compact",
    dividers: false,
  },
  render: (args) => <List {...args} />,
};

export const DecimalFromFiveNormalWithDividersLabels: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Write release notes",
      },
      {
        label: "Review changes",
      },
      {
        label: "Publish release",
      },
    ],
    type: "ordered",
    marker: "decimal",
    start: 5,
    density: "normal",
    dividers: true,
  },
  render: (args) => <List {...args} />,
};

export const DecimalFromFiveNormalWithDividersDescriptions: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Write release notes",
        description: "Include migration steps.",
      },
      {
        label: "Review changes",
        description: "Confirm the supported versions.",
      },
      {
        label: "Publish release",
        description: "Update the documentation.",
      },
    ],
    type: "ordered",
    marker: "decimal",
    start: 5,
    density: "normal",
    dividers: true,
  },
  render: (args) => <List {...args} />,
};

export const DecimalFromFiveNormalWithDividersLinks: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Release notes",
        href: "#notes",
      },
      {
        label: "Review changes",
        href: "#review",
      },
      {
        label: "Publish release",
        href: "#publish",
      },
    ],
    type: "ordered",
    marker: "decimal",
    start: 5,
    density: "normal",
    dividers: true,
  },
  render: (args) => <List {...args} />,
};

export const DecimalFromFiveNormalWithDividersMixedContent: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Release notes",
        href: "#notes",
        description: "Include migration steps.",
      },
      {
        label: "Review changes",
      },
      {
        label: "Publish release",
        href: "#publish",
      },
    ],
    type: "ordered",
    marker: "decimal",
    start: 5,
    density: "normal",
    dividers: true,
  },
  render: (args) => <List {...args} />,
};

export const DecimalFromFiveNormalNoDividersLabels: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Write release notes",
      },
      {
        label: "Review changes",
      },
      {
        label: "Publish release",
      },
    ],
    type: "ordered",
    marker: "decimal",
    start: 5,
    density: "normal",
    dividers: false,
  },
  render: (args) => <List {...args} />,
};

export const DecimalFromFiveNormalNoDividersDescriptions: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Write release notes",
        description: "Include migration steps.",
      },
      {
        label: "Review changes",
        description: "Confirm the supported versions.",
      },
      {
        label: "Publish release",
        description: "Update the documentation.",
      },
    ],
    type: "ordered",
    marker: "decimal",
    start: 5,
    density: "normal",
    dividers: false,
  },
  render: (args) => <List {...args} />,
};

export const DecimalFromFiveNormalNoDividersLinks: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Release notes",
        href: "#notes",
      },
      {
        label: "Review changes",
        href: "#review",
      },
      {
        label: "Publish release",
        href: "#publish",
      },
    ],
    type: "ordered",
    marker: "decimal",
    start: 5,
    density: "normal",
    dividers: false,
  },
  render: (args) => <List {...args} />,
};

export const DecimalFromFiveNormalNoDividersMixedContent: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Release notes",
        href: "#notes",
        description: "Include migration steps.",
      },
      {
        label: "Review changes",
      },
      {
        label: "Publish release",
        href: "#publish",
      },
    ],
    type: "ordered",
    marker: "decimal",
    start: 5,
    density: "normal",
    dividers: false,
  },
  render: (args) => <List {...args} />,
};

export const DecimalFromFiveRelaxedWithDividersLabels: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Write release notes",
      },
      {
        label: "Review changes",
      },
      {
        label: "Publish release",
      },
    ],
    type: "ordered",
    marker: "decimal",
    start: 5,
    density: "relaxed",
    dividers: true,
  },
  render: (args) => <List {...args} />,
};

export const DecimalFromFiveRelaxedWithDividersDescriptions: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Write release notes",
        description: "Include migration steps.",
      },
      {
        label: "Review changes",
        description: "Confirm the supported versions.",
      },
      {
        label: "Publish release",
        description: "Update the documentation.",
      },
    ],
    type: "ordered",
    marker: "decimal",
    start: 5,
    density: "relaxed",
    dividers: true,
  },
  render: (args) => <List {...args} />,
};

export const DecimalFromFiveRelaxedWithDividersLinks: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Release notes",
        href: "#notes",
      },
      {
        label: "Review changes",
        href: "#review",
      },
      {
        label: "Publish release",
        href: "#publish",
      },
    ],
    type: "ordered",
    marker: "decimal",
    start: 5,
    density: "relaxed",
    dividers: true,
  },
  render: (args) => <List {...args} />,
};

export const DecimalFromFiveRelaxedWithDividersMixedContent: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Release notes",
        href: "#notes",
        description: "Include migration steps.",
      },
      {
        label: "Review changes",
      },
      {
        label: "Publish release",
        href: "#publish",
      },
    ],
    type: "ordered",
    marker: "decimal",
    start: 5,
    density: "relaxed",
    dividers: true,
  },
  render: (args) => <List {...args} />,
};

export const DecimalFromFiveRelaxedNoDividersLabels: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Write release notes",
      },
      {
        label: "Review changes",
      },
      {
        label: "Publish release",
      },
    ],
    type: "ordered",
    marker: "decimal",
    start: 5,
    density: "relaxed",
    dividers: false,
  },
  render: (args) => <List {...args} />,
};

export const DecimalFromFiveRelaxedNoDividersDescriptions: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Write release notes",
        description: "Include migration steps.",
      },
      {
        label: "Review changes",
        description: "Confirm the supported versions.",
      },
      {
        label: "Publish release",
        description: "Update the documentation.",
      },
    ],
    type: "ordered",
    marker: "decimal",
    start: 5,
    density: "relaxed",
    dividers: false,
  },
  render: (args) => <List {...args} />,
};

export const DecimalFromFiveRelaxedNoDividersLinks: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Release notes",
        href: "#notes",
      },
      {
        label: "Review changes",
        href: "#review",
      },
      {
        label: "Publish release",
        href: "#publish",
      },
    ],
    type: "ordered",
    marker: "decimal",
    start: 5,
    density: "relaxed",
    dividers: false,
  },
  render: (args) => <List {...args} />,
};

export const DecimalFromFiveRelaxedNoDividersMixedContent: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Release notes",
        href: "#notes",
        description: "Include migration steps.",
      },
      {
        label: "Review changes",
      },
      {
        label: "Publish release",
        href: "#publish",
      },
    ],
    type: "ordered",
    marker: "decimal",
    start: 5,
    density: "relaxed",
    dividers: false,
  },
  render: (args) => <List {...args} />,
};

export const LeadingZeroReversedCompactWithDividersLabels: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Write release notes",
      },
      {
        label: "Review changes",
      },
      {
        label: "Publish release",
      },
    ],
    type: "ordered",
    marker: "decimal-leading-zero",
    start: 9,
    reversed: true,
    density: "compact",
    dividers: true,
  },
  render: (args) => <List {...args} />,
};

export const LeadingZeroReversedCompactWithDividersDescriptions: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Write release notes",
        description: "Include migration steps.",
      },
      {
        label: "Review changes",
        description: "Confirm the supported versions.",
      },
      {
        label: "Publish release",
        description: "Update the documentation.",
      },
    ],
    type: "ordered",
    marker: "decimal-leading-zero",
    start: 9,
    reversed: true,
    density: "compact",
    dividers: true,
  },
  render: (args) => <List {...args} />,
};

export const LeadingZeroReversedCompactWithDividersLinks: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Release notes",
        href: "#notes",
      },
      {
        label: "Review changes",
        href: "#review",
      },
      {
        label: "Publish release",
        href: "#publish",
      },
    ],
    type: "ordered",
    marker: "decimal-leading-zero",
    start: 9,
    reversed: true,
    density: "compact",
    dividers: true,
  },
  render: (args) => <List {...args} />,
};

export const LeadingZeroReversedCompactWithDividersMixedContent: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Release notes",
        href: "#notes",
        description: "Include migration steps.",
      },
      {
        label: "Review changes",
      },
      {
        label: "Publish release",
        href: "#publish",
      },
    ],
    type: "ordered",
    marker: "decimal-leading-zero",
    start: 9,
    reversed: true,
    density: "compact",
    dividers: true,
  },
  render: (args) => <List {...args} />,
};

export const LeadingZeroReversedCompactNoDividersLabels: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Write release notes",
      },
      {
        label: "Review changes",
      },
      {
        label: "Publish release",
      },
    ],
    type: "ordered",
    marker: "decimal-leading-zero",
    start: 9,
    reversed: true,
    density: "compact",
    dividers: false,
  },
  render: (args) => <List {...args} />,
};

export const LeadingZeroReversedCompactNoDividersDescriptions: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Write release notes",
        description: "Include migration steps.",
      },
      {
        label: "Review changes",
        description: "Confirm the supported versions.",
      },
      {
        label: "Publish release",
        description: "Update the documentation.",
      },
    ],
    type: "ordered",
    marker: "decimal-leading-zero",
    start: 9,
    reversed: true,
    density: "compact",
    dividers: false,
  },
  render: (args) => <List {...args} />,
};

export const LeadingZeroReversedCompactNoDividersLinks: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Release notes",
        href: "#notes",
      },
      {
        label: "Review changes",
        href: "#review",
      },
      {
        label: "Publish release",
        href: "#publish",
      },
    ],
    type: "ordered",
    marker: "decimal-leading-zero",
    start: 9,
    reversed: true,
    density: "compact",
    dividers: false,
  },
  render: (args) => <List {...args} />,
};

export const LeadingZeroReversedCompactNoDividersMixedContent: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Release notes",
        href: "#notes",
        description: "Include migration steps.",
      },
      {
        label: "Review changes",
      },
      {
        label: "Publish release",
        href: "#publish",
      },
    ],
    type: "ordered",
    marker: "decimal-leading-zero",
    start: 9,
    reversed: true,
    density: "compact",
    dividers: false,
  },
  render: (args) => <List {...args} />,
};

export const LeadingZeroReversedNormalWithDividersLabels: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Write release notes",
      },
      {
        label: "Review changes",
      },
      {
        label: "Publish release",
      },
    ],
    type: "ordered",
    marker: "decimal-leading-zero",
    start: 9,
    reversed: true,
    density: "normal",
    dividers: true,
  },
  render: (args) => <List {...args} />,
};

export const LeadingZeroReversedNormalWithDividersDescriptions: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Write release notes",
        description: "Include migration steps.",
      },
      {
        label: "Review changes",
        description: "Confirm the supported versions.",
      },
      {
        label: "Publish release",
        description: "Update the documentation.",
      },
    ],
    type: "ordered",
    marker: "decimal-leading-zero",
    start: 9,
    reversed: true,
    density: "normal",
    dividers: true,
  },
  render: (args) => <List {...args} />,
};

export const LeadingZeroReversedNormalWithDividersLinks: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Release notes",
        href: "#notes",
      },
      {
        label: "Review changes",
        href: "#review",
      },
      {
        label: "Publish release",
        href: "#publish",
      },
    ],
    type: "ordered",
    marker: "decimal-leading-zero",
    start: 9,
    reversed: true,
    density: "normal",
    dividers: true,
  },
  render: (args) => <List {...args} />,
};

export const LeadingZeroReversedNormalWithDividersMixedContent: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Release notes",
        href: "#notes",
        description: "Include migration steps.",
      },
      {
        label: "Review changes",
      },
      {
        label: "Publish release",
        href: "#publish",
      },
    ],
    type: "ordered",
    marker: "decimal-leading-zero",
    start: 9,
    reversed: true,
    density: "normal",
    dividers: true,
  },
  render: (args) => <List {...args} />,
};

export const LeadingZeroReversedNormalNoDividersLabels: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Write release notes",
      },
      {
        label: "Review changes",
      },
      {
        label: "Publish release",
      },
    ],
    type: "ordered",
    marker: "decimal-leading-zero",
    start: 9,
    reversed: true,
    density: "normal",
    dividers: false,
  },
  render: (args) => <List {...args} />,
};

export const LeadingZeroReversedNormalNoDividersDescriptions: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Write release notes",
        description: "Include migration steps.",
      },
      {
        label: "Review changes",
        description: "Confirm the supported versions.",
      },
      {
        label: "Publish release",
        description: "Update the documentation.",
      },
    ],
    type: "ordered",
    marker: "decimal-leading-zero",
    start: 9,
    reversed: true,
    density: "normal",
    dividers: false,
  },
  render: (args) => <List {...args} />,
};

export const LeadingZeroReversedNormalNoDividersLinks: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Release notes",
        href: "#notes",
      },
      {
        label: "Review changes",
        href: "#review",
      },
      {
        label: "Publish release",
        href: "#publish",
      },
    ],
    type: "ordered",
    marker: "decimal-leading-zero",
    start: 9,
    reversed: true,
    density: "normal",
    dividers: false,
  },
  render: (args) => <List {...args} />,
};

export const LeadingZeroReversedNormalNoDividersMixedContent: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Release notes",
        href: "#notes",
        description: "Include migration steps.",
      },
      {
        label: "Review changes",
      },
      {
        label: "Publish release",
        href: "#publish",
      },
    ],
    type: "ordered",
    marker: "decimal-leading-zero",
    start: 9,
    reversed: true,
    density: "normal",
    dividers: false,
  },
  render: (args) => <List {...args} />,
};

export const LeadingZeroReversedRelaxedWithDividersLabels: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Write release notes",
      },
      {
        label: "Review changes",
      },
      {
        label: "Publish release",
      },
    ],
    type: "ordered",
    marker: "decimal-leading-zero",
    start: 9,
    reversed: true,
    density: "relaxed",
    dividers: true,
  },
  render: (args) => <List {...args} />,
};

export const LeadingZeroReversedRelaxedWithDividersDescriptions: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Write release notes",
        description: "Include migration steps.",
      },
      {
        label: "Review changes",
        description: "Confirm the supported versions.",
      },
      {
        label: "Publish release",
        description: "Update the documentation.",
      },
    ],
    type: "ordered",
    marker: "decimal-leading-zero",
    start: 9,
    reversed: true,
    density: "relaxed",
    dividers: true,
  },
  render: (args) => <List {...args} />,
};

export const LeadingZeroReversedRelaxedWithDividersLinks: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Release notes",
        href: "#notes",
      },
      {
        label: "Review changes",
        href: "#review",
      },
      {
        label: "Publish release",
        href: "#publish",
      },
    ],
    type: "ordered",
    marker: "decimal-leading-zero",
    start: 9,
    reversed: true,
    density: "relaxed",
    dividers: true,
  },
  render: (args) => <List {...args} />,
};

export const LeadingZeroReversedRelaxedWithDividersMixedContent: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Release notes",
        href: "#notes",
        description: "Include migration steps.",
      },
      {
        label: "Review changes",
      },
      {
        label: "Publish release",
        href: "#publish",
      },
    ],
    type: "ordered",
    marker: "decimal-leading-zero",
    start: 9,
    reversed: true,
    density: "relaxed",
    dividers: true,
  },
  render: (args) => <List {...args} />,
};

export const LeadingZeroReversedRelaxedNoDividersLabels: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Write release notes",
      },
      {
        label: "Review changes",
      },
      {
        label: "Publish release",
      },
    ],
    type: "ordered",
    marker: "decimal-leading-zero",
    start: 9,
    reversed: true,
    density: "relaxed",
    dividers: false,
  },
  render: (args) => <List {...args} />,
};

export const LeadingZeroReversedRelaxedNoDividersDescriptions: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Write release notes",
        description: "Include migration steps.",
      },
      {
        label: "Review changes",
        description: "Confirm the supported versions.",
      },
      {
        label: "Publish release",
        description: "Update the documentation.",
      },
    ],
    type: "ordered",
    marker: "decimal-leading-zero",
    start: 9,
    reversed: true,
    density: "relaxed",
    dividers: false,
  },
  render: (args) => <List {...args} />,
};

export const LeadingZeroReversedRelaxedNoDividersLinks: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Release notes",
        href: "#notes",
      },
      {
        label: "Review changes",
        href: "#review",
      },
      {
        label: "Publish release",
        href: "#publish",
      },
    ],
    type: "ordered",
    marker: "decimal-leading-zero",
    start: 9,
    reversed: true,
    density: "relaxed",
    dividers: false,
  },
  render: (args) => <List {...args} />,
};

export const LeadingZeroReversedRelaxedNoDividersMixedContent: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Release notes",
        href: "#notes",
        description: "Include migration steps.",
      },
      {
        label: "Review changes",
      },
      {
        label: "Publish release",
        href: "#publish",
      },
    ],
    type: "ordered",
    marker: "decimal-leading-zero",
    start: 9,
    reversed: true,
    density: "relaxed",
    dividers: false,
  },
  render: (args) => <List {...args} />,
};

export const AlphabeticalFromCCompactWithDividersLabels: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Write release notes",
      },
      {
        label: "Review changes",
      },
      {
        label: "Publish release",
      },
    ],
    type: "ordered",
    marker: "lower-alpha",
    start: 3,
    density: "compact",
    dividers: true,
  },
  render: (args) => <List {...args} />,
};

export const AlphabeticalFromCCompactWithDividersDescriptions: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Write release notes",
        description: "Include migration steps.",
      },
      {
        label: "Review changes",
        description: "Confirm the supported versions.",
      },
      {
        label: "Publish release",
        description: "Update the documentation.",
      },
    ],
    type: "ordered",
    marker: "lower-alpha",
    start: 3,
    density: "compact",
    dividers: true,
  },
  render: (args) => <List {...args} />,
};

export const AlphabeticalFromCCompactWithDividersLinks: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Release notes",
        href: "#notes",
      },
      {
        label: "Review changes",
        href: "#review",
      },
      {
        label: "Publish release",
        href: "#publish",
      },
    ],
    type: "ordered",
    marker: "lower-alpha",
    start: 3,
    density: "compact",
    dividers: true,
  },
  render: (args) => <List {...args} />,
};

export const AlphabeticalFromCCompactWithDividersMixedContent: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Release notes",
        href: "#notes",
        description: "Include migration steps.",
      },
      {
        label: "Review changes",
      },
      {
        label: "Publish release",
        href: "#publish",
      },
    ],
    type: "ordered",
    marker: "lower-alpha",
    start: 3,
    density: "compact",
    dividers: true,
  },
  render: (args) => <List {...args} />,
};

export const AlphabeticalFromCCompactNoDividersLabels: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Write release notes",
      },
      {
        label: "Review changes",
      },
      {
        label: "Publish release",
      },
    ],
    type: "ordered",
    marker: "lower-alpha",
    start: 3,
    density: "compact",
    dividers: false,
  },
  render: (args) => <List {...args} />,
};

export const AlphabeticalFromCCompactNoDividersDescriptions: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Write release notes",
        description: "Include migration steps.",
      },
      {
        label: "Review changes",
        description: "Confirm the supported versions.",
      },
      {
        label: "Publish release",
        description: "Update the documentation.",
      },
    ],
    type: "ordered",
    marker: "lower-alpha",
    start: 3,
    density: "compact",
    dividers: false,
  },
  render: (args) => <List {...args} />,
};

export const AlphabeticalFromCCompactNoDividersLinks: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Release notes",
        href: "#notes",
      },
      {
        label: "Review changes",
        href: "#review",
      },
      {
        label: "Publish release",
        href: "#publish",
      },
    ],
    type: "ordered",
    marker: "lower-alpha",
    start: 3,
    density: "compact",
    dividers: false,
  },
  render: (args) => <List {...args} />,
};

export const AlphabeticalFromCCompactNoDividersMixedContent: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Release notes",
        href: "#notes",
        description: "Include migration steps.",
      },
      {
        label: "Review changes",
      },
      {
        label: "Publish release",
        href: "#publish",
      },
    ],
    type: "ordered",
    marker: "lower-alpha",
    start: 3,
    density: "compact",
    dividers: false,
  },
  render: (args) => <List {...args} />,
};

export const AlphabeticalFromCNormalWithDividersLabels: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Write release notes",
      },
      {
        label: "Review changes",
      },
      {
        label: "Publish release",
      },
    ],
    type: "ordered",
    marker: "lower-alpha",
    start: 3,
    density: "normal",
    dividers: true,
  },
  render: (args) => <List {...args} />,
};

export const AlphabeticalFromCNormalWithDividersDescriptions: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Write release notes",
        description: "Include migration steps.",
      },
      {
        label: "Review changes",
        description: "Confirm the supported versions.",
      },
      {
        label: "Publish release",
        description: "Update the documentation.",
      },
    ],
    type: "ordered",
    marker: "lower-alpha",
    start: 3,
    density: "normal",
    dividers: true,
  },
  render: (args) => <List {...args} />,
};

export const AlphabeticalFromCNormalWithDividersLinks: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Release notes",
        href: "#notes",
      },
      {
        label: "Review changes",
        href: "#review",
      },
      {
        label: "Publish release",
        href: "#publish",
      },
    ],
    type: "ordered",
    marker: "lower-alpha",
    start: 3,
    density: "normal",
    dividers: true,
  },
  render: (args) => <List {...args} />,
};

export const AlphabeticalFromCNormalWithDividersMixedContent: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Release notes",
        href: "#notes",
        description: "Include migration steps.",
      },
      {
        label: "Review changes",
      },
      {
        label: "Publish release",
        href: "#publish",
      },
    ],
    type: "ordered",
    marker: "lower-alpha",
    start: 3,
    density: "normal",
    dividers: true,
  },
  render: (args) => <List {...args} />,
};

export const AlphabeticalFromCNormalNoDividersLabels: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Write release notes",
      },
      {
        label: "Review changes",
      },
      {
        label: "Publish release",
      },
    ],
    type: "ordered",
    marker: "lower-alpha",
    start: 3,
    density: "normal",
    dividers: false,
  },
  render: (args) => <List {...args} />,
};

export const AlphabeticalFromCNormalNoDividersDescriptions: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Write release notes",
        description: "Include migration steps.",
      },
      {
        label: "Review changes",
        description: "Confirm the supported versions.",
      },
      {
        label: "Publish release",
        description: "Update the documentation.",
      },
    ],
    type: "ordered",
    marker: "lower-alpha",
    start: 3,
    density: "normal",
    dividers: false,
  },
  render: (args) => <List {...args} />,
};

export const AlphabeticalFromCNormalNoDividersLinks: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Release notes",
        href: "#notes",
      },
      {
        label: "Review changes",
        href: "#review",
      },
      {
        label: "Publish release",
        href: "#publish",
      },
    ],
    type: "ordered",
    marker: "lower-alpha",
    start: 3,
    density: "normal",
    dividers: false,
  },
  render: (args) => <List {...args} />,
};

export const AlphabeticalFromCNormalNoDividersMixedContent: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Release notes",
        href: "#notes",
        description: "Include migration steps.",
      },
      {
        label: "Review changes",
      },
      {
        label: "Publish release",
        href: "#publish",
      },
    ],
    type: "ordered",
    marker: "lower-alpha",
    start: 3,
    density: "normal",
    dividers: false,
  },
  render: (args) => <List {...args} />,
};

export const AlphabeticalFromCRelaxedWithDividersLabels: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Write release notes",
      },
      {
        label: "Review changes",
      },
      {
        label: "Publish release",
      },
    ],
    type: "ordered",
    marker: "lower-alpha",
    start: 3,
    density: "relaxed",
    dividers: true,
  },
  render: (args) => <List {...args} />,
};

export const AlphabeticalFromCRelaxedWithDividersDescriptions: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Write release notes",
        description: "Include migration steps.",
      },
      {
        label: "Review changes",
        description: "Confirm the supported versions.",
      },
      {
        label: "Publish release",
        description: "Update the documentation.",
      },
    ],
    type: "ordered",
    marker: "lower-alpha",
    start: 3,
    density: "relaxed",
    dividers: true,
  },
  render: (args) => <List {...args} />,
};

export const AlphabeticalFromCRelaxedWithDividersLinks: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Release notes",
        href: "#notes",
      },
      {
        label: "Review changes",
        href: "#review",
      },
      {
        label: "Publish release",
        href: "#publish",
      },
    ],
    type: "ordered",
    marker: "lower-alpha",
    start: 3,
    density: "relaxed",
    dividers: true,
  },
  render: (args) => <List {...args} />,
};

export const AlphabeticalFromCRelaxedWithDividersMixedContent: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Release notes",
        href: "#notes",
        description: "Include migration steps.",
      },
      {
        label: "Review changes",
      },
      {
        label: "Publish release",
        href: "#publish",
      },
    ],
    type: "ordered",
    marker: "lower-alpha",
    start: 3,
    density: "relaxed",
    dividers: true,
  },
  render: (args) => <List {...args} />,
};

export const AlphabeticalFromCRelaxedNoDividersLabels: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Write release notes",
      },
      {
        label: "Review changes",
      },
      {
        label: "Publish release",
      },
    ],
    type: "ordered",
    marker: "lower-alpha",
    start: 3,
    density: "relaxed",
    dividers: false,
  },
  render: (args) => <List {...args} />,
};

export const AlphabeticalFromCRelaxedNoDividersDescriptions: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Write release notes",
        description: "Include migration steps.",
      },
      {
        label: "Review changes",
        description: "Confirm the supported versions.",
      },
      {
        label: "Publish release",
        description: "Update the documentation.",
      },
    ],
    type: "ordered",
    marker: "lower-alpha",
    start: 3,
    density: "relaxed",
    dividers: false,
  },
  render: (args) => <List {...args} />,
};

export const AlphabeticalFromCRelaxedNoDividersLinks: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Release notes",
        href: "#notes",
      },
      {
        label: "Review changes",
        href: "#review",
      },
      {
        label: "Publish release",
        href: "#publish",
      },
    ],
    type: "ordered",
    marker: "lower-alpha",
    start: 3,
    density: "relaxed",
    dividers: false,
  },
  render: (args) => <List {...args} />,
};

export const AlphabeticalFromCRelaxedNoDividersMixedContent: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Release notes",
        href: "#notes",
        description: "Include migration steps.",
      },
      {
        label: "Review changes",
      },
      {
        label: "Publish release",
        href: "#publish",
      },
    ],
    type: "ordered",
    marker: "lower-alpha",
    start: 3,
    density: "relaxed",
    dividers: false,
  },
  render: (args) => <List {...args} />,
};

export const RomanReversedCompactWithDividersLabels: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Write release notes",
      },
      {
        label: "Review changes",
      },
      {
        label: "Publish release",
      },
    ],
    type: "ordered",
    marker: "upper-roman",
    reversed: true,
    density: "compact",
    dividers: true,
  },
  render: (args) => <List {...args} />,
};

export const RomanReversedCompactWithDividersDescriptions: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Write release notes",
        description: "Include migration steps.",
      },
      {
        label: "Review changes",
        description: "Confirm the supported versions.",
      },
      {
        label: "Publish release",
        description: "Update the documentation.",
      },
    ],
    type: "ordered",
    marker: "upper-roman",
    reversed: true,
    density: "compact",
    dividers: true,
  },
  render: (args) => <List {...args} />,
};

export const RomanReversedCompactWithDividersLinks: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Release notes",
        href: "#notes",
      },
      {
        label: "Review changes",
        href: "#review",
      },
      {
        label: "Publish release",
        href: "#publish",
      },
    ],
    type: "ordered",
    marker: "upper-roman",
    reversed: true,
    density: "compact",
    dividers: true,
  },
  render: (args) => <List {...args} />,
};

export const RomanReversedCompactWithDividersMixedContent: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Release notes",
        href: "#notes",
        description: "Include migration steps.",
      },
      {
        label: "Review changes",
      },
      {
        label: "Publish release",
        href: "#publish",
      },
    ],
    type: "ordered",
    marker: "upper-roman",
    reversed: true,
    density: "compact",
    dividers: true,
  },
  render: (args) => <List {...args} />,
};

export const RomanReversedCompactNoDividersLabels: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Write release notes",
      },
      {
        label: "Review changes",
      },
      {
        label: "Publish release",
      },
    ],
    type: "ordered",
    marker: "upper-roman",
    reversed: true,
    density: "compact",
    dividers: false,
  },
  render: (args) => <List {...args} />,
};

export const RomanReversedCompactNoDividersDescriptions: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Write release notes",
        description: "Include migration steps.",
      },
      {
        label: "Review changes",
        description: "Confirm the supported versions.",
      },
      {
        label: "Publish release",
        description: "Update the documentation.",
      },
    ],
    type: "ordered",
    marker: "upper-roman",
    reversed: true,
    density: "compact",
    dividers: false,
  },
  render: (args) => <List {...args} />,
};

export const RomanReversedCompactNoDividersLinks: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Release notes",
        href: "#notes",
      },
      {
        label: "Review changes",
        href: "#review",
      },
      {
        label: "Publish release",
        href: "#publish",
      },
    ],
    type: "ordered",
    marker: "upper-roman",
    reversed: true,
    density: "compact",
    dividers: false,
  },
  render: (args) => <List {...args} />,
};

export const RomanReversedCompactNoDividersMixedContent: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Release notes",
        href: "#notes",
        description: "Include migration steps.",
      },
      {
        label: "Review changes",
      },
      {
        label: "Publish release",
        href: "#publish",
      },
    ],
    type: "ordered",
    marker: "upper-roman",
    reversed: true,
    density: "compact",
    dividers: false,
  },
  render: (args) => <List {...args} />,
};

export const RomanReversedNormalWithDividersLabels: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Write release notes",
      },
      {
        label: "Review changes",
      },
      {
        label: "Publish release",
      },
    ],
    type: "ordered",
    marker: "upper-roman",
    reversed: true,
    density: "normal",
    dividers: true,
  },
  render: (args) => <List {...args} />,
};

export const RomanReversedNormalWithDividersDescriptions: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Write release notes",
        description: "Include migration steps.",
      },
      {
        label: "Review changes",
        description: "Confirm the supported versions.",
      },
      {
        label: "Publish release",
        description: "Update the documentation.",
      },
    ],
    type: "ordered",
    marker: "upper-roman",
    reversed: true,
    density: "normal",
    dividers: true,
  },
  render: (args) => <List {...args} />,
};

export const RomanReversedNormalWithDividersLinks: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Release notes",
        href: "#notes",
      },
      {
        label: "Review changes",
        href: "#review",
      },
      {
        label: "Publish release",
        href: "#publish",
      },
    ],
    type: "ordered",
    marker: "upper-roman",
    reversed: true,
    density: "normal",
    dividers: true,
  },
  render: (args) => <List {...args} />,
};

export const RomanReversedNormalWithDividersMixedContent: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Release notes",
        href: "#notes",
        description: "Include migration steps.",
      },
      {
        label: "Review changes",
      },
      {
        label: "Publish release",
        href: "#publish",
      },
    ],
    type: "ordered",
    marker: "upper-roman",
    reversed: true,
    density: "normal",
    dividers: true,
  },
  render: (args) => <List {...args} />,
};

export const RomanReversedNormalNoDividersLabels: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Write release notes",
      },
      {
        label: "Review changes",
      },
      {
        label: "Publish release",
      },
    ],
    type: "ordered",
    marker: "upper-roman",
    reversed: true,
    density: "normal",
    dividers: false,
  },
  render: (args) => <List {...args} />,
};

export const RomanReversedNormalNoDividersDescriptions: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Write release notes",
        description: "Include migration steps.",
      },
      {
        label: "Review changes",
        description: "Confirm the supported versions.",
      },
      {
        label: "Publish release",
        description: "Update the documentation.",
      },
    ],
    type: "ordered",
    marker: "upper-roman",
    reversed: true,
    density: "normal",
    dividers: false,
  },
  render: (args) => <List {...args} />,
};

export const RomanReversedNormalNoDividersLinks: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Release notes",
        href: "#notes",
      },
      {
        label: "Review changes",
        href: "#review",
      },
      {
        label: "Publish release",
        href: "#publish",
      },
    ],
    type: "ordered",
    marker: "upper-roman",
    reversed: true,
    density: "normal",
    dividers: false,
  },
  render: (args) => <List {...args} />,
};

export const RomanReversedNormalNoDividersMixedContent: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Release notes",
        href: "#notes",
        description: "Include migration steps.",
      },
      {
        label: "Review changes",
      },
      {
        label: "Publish release",
        href: "#publish",
      },
    ],
    type: "ordered",
    marker: "upper-roman",
    reversed: true,
    density: "normal",
    dividers: false,
  },
  render: (args) => <List {...args} />,
};

export const RomanReversedRelaxedWithDividersLabels: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Write release notes",
      },
      {
        label: "Review changes",
      },
      {
        label: "Publish release",
      },
    ],
    type: "ordered",
    marker: "upper-roman",
    reversed: true,
    density: "relaxed",
    dividers: true,
  },
  render: (args) => <List {...args} />,
};

export const RomanReversedRelaxedWithDividersDescriptions: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Write release notes",
        description: "Include migration steps.",
      },
      {
        label: "Review changes",
        description: "Confirm the supported versions.",
      },
      {
        label: "Publish release",
        description: "Update the documentation.",
      },
    ],
    type: "ordered",
    marker: "upper-roman",
    reversed: true,
    density: "relaxed",
    dividers: true,
  },
  render: (args) => <List {...args} />,
};

export const RomanReversedRelaxedWithDividersLinks: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Release notes",
        href: "#notes",
      },
      {
        label: "Review changes",
        href: "#review",
      },
      {
        label: "Publish release",
        href: "#publish",
      },
    ],
    type: "ordered",
    marker: "upper-roman",
    reversed: true,
    density: "relaxed",
    dividers: true,
  },
  render: (args) => <List {...args} />,
};

export const RomanReversedRelaxedWithDividersMixedContent: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Release notes",
        href: "#notes",
        description: "Include migration steps.",
      },
      {
        label: "Review changes",
      },
      {
        label: "Publish release",
        href: "#publish",
      },
    ],
    type: "ordered",
    marker: "upper-roman",
    reversed: true,
    density: "relaxed",
    dividers: true,
  },
  render: (args) => <List {...args} />,
};

export const RomanReversedRelaxedNoDividersLabels: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Write release notes",
      },
      {
        label: "Review changes",
      },
      {
        label: "Publish release",
      },
    ],
    type: "ordered",
    marker: "upper-roman",
    reversed: true,
    density: "relaxed",
    dividers: false,
  },
  render: (args) => <List {...args} />,
};

export const RomanReversedRelaxedNoDividersDescriptions: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Write release notes",
        description: "Include migration steps.",
      },
      {
        label: "Review changes",
        description: "Confirm the supported versions.",
      },
      {
        label: "Publish release",
        description: "Update the documentation.",
      },
    ],
    type: "ordered",
    marker: "upper-roman",
    reversed: true,
    density: "relaxed",
    dividers: false,
  },
  render: (args) => <List {...args} />,
};

export const RomanReversedRelaxedNoDividersLinks: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Release notes",
        href: "#notes",
      },
      {
        label: "Review changes",
        href: "#review",
      },
      {
        label: "Publish release",
        href: "#publish",
      },
    ],
    type: "ordered",
    marker: "upper-roman",
    reversed: true,
    density: "relaxed",
    dividers: false,
  },
  render: (args) => <List {...args} />,
};

export const RomanReversedRelaxedNoDividersMixedContent: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Release notes",
        href: "#notes",
        description: "Include migration steps.",
      },
      {
        label: "Review changes",
      },
      {
        label: "Publish release",
        href: "#publish",
      },
    ],
    type: "ordered",
    marker: "upper-roman",
    reversed: true,
    density: "relaxed",
    dividers: false,
  },
  render: (args) => <List {...args} />,
};

export const PlainCompactWithDividersLabels: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Write release notes",
      },
      {
        label: "Review changes",
      },
      {
        label: "Publish release",
      },
    ],
    type: "plain",
    density: "compact",
    dividers: true,
  },
  render: (args) => <List {...args} />,
};

export const PlainCompactWithDividersDescriptions: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Write release notes",
        description: "Include migration steps.",
      },
      {
        label: "Review changes",
        description: "Confirm the supported versions.",
      },
      {
        label: "Publish release",
        description: "Update the documentation.",
      },
    ],
    type: "plain",
    density: "compact",
    dividers: true,
  },
  render: (args) => <List {...args} />,
};

export const PlainCompactWithDividersLinks: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Release notes",
        href: "#notes",
      },
      {
        label: "Review changes",
        href: "#review",
      },
      {
        label: "Publish release",
        href: "#publish",
      },
    ],
    type: "plain",
    density: "compact",
    dividers: true,
  },
  render: (args) => <List {...args} />,
};

export const PlainCompactWithDividersMixedContent: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Release notes",
        href: "#notes",
        description: "Include migration steps.",
      },
      {
        label: "Review changes",
      },
      {
        label: "Publish release",
        href: "#publish",
      },
    ],
    type: "plain",
    density: "compact",
    dividers: true,
  },
  render: (args) => <List {...args} />,
};

export const PlainCompactNoDividersLabels: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Write release notes",
      },
      {
        label: "Review changes",
      },
      {
        label: "Publish release",
      },
    ],
    type: "plain",
    density: "compact",
    dividers: false,
  },
  render: (args) => <List {...args} />,
};

export const PlainCompactNoDividersDescriptions: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Write release notes",
        description: "Include migration steps.",
      },
      {
        label: "Review changes",
        description: "Confirm the supported versions.",
      },
      {
        label: "Publish release",
        description: "Update the documentation.",
      },
    ],
    type: "plain",
    density: "compact",
    dividers: false,
  },
  render: (args) => <List {...args} />,
};

export const PlainCompactNoDividersLinks: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Release notes",
        href: "#notes",
      },
      {
        label: "Review changes",
        href: "#review",
      },
      {
        label: "Publish release",
        href: "#publish",
      },
    ],
    type: "plain",
    density: "compact",
    dividers: false,
  },
  render: (args) => <List {...args} />,
};

export const PlainCompactNoDividersMixedContent: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Release notes",
        href: "#notes",
        description: "Include migration steps.",
      },
      {
        label: "Review changes",
      },
      {
        label: "Publish release",
        href: "#publish",
      },
    ],
    type: "plain",
    density: "compact",
    dividers: false,
  },
  render: (args) => <List {...args} />,
};

export const PlainNormalWithDividersLabels: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Write release notes",
      },
      {
        label: "Review changes",
      },
      {
        label: "Publish release",
      },
    ],
    type: "plain",
    density: "normal",
    dividers: true,
  },
  render: (args) => <List {...args} />,
};

export const PlainNormalWithDividersDescriptions: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Write release notes",
        description: "Include migration steps.",
      },
      {
        label: "Review changes",
        description: "Confirm the supported versions.",
      },
      {
        label: "Publish release",
        description: "Update the documentation.",
      },
    ],
    type: "plain",
    density: "normal",
    dividers: true,
  },
  render: (args) => <List {...args} />,
};

export const PlainNormalWithDividersLinks: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Release notes",
        href: "#notes",
      },
      {
        label: "Review changes",
        href: "#review",
      },
      {
        label: "Publish release",
        href: "#publish",
      },
    ],
    type: "plain",
    density: "normal",
    dividers: true,
  },
  render: (args) => <List {...args} />,
};

export const PlainNormalWithDividersMixedContent: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Release notes",
        href: "#notes",
        description: "Include migration steps.",
      },
      {
        label: "Review changes",
      },
      {
        label: "Publish release",
        href: "#publish",
      },
    ],
    type: "plain",
    density: "normal",
    dividers: true,
  },
  render: (args) => <List {...args} />,
};

export const PlainNormalNoDividersLabels: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Write release notes",
      },
      {
        label: "Review changes",
      },
      {
        label: "Publish release",
      },
    ],
    type: "plain",
    density: "normal",
    dividers: false,
  },
  render: (args) => <List {...args} />,
};

export const PlainNormalNoDividersDescriptions: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Write release notes",
        description: "Include migration steps.",
      },
      {
        label: "Review changes",
        description: "Confirm the supported versions.",
      },
      {
        label: "Publish release",
        description: "Update the documentation.",
      },
    ],
    type: "plain",
    density: "normal",
    dividers: false,
  },
  render: (args) => <List {...args} />,
};

export const PlainNormalNoDividersLinks: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Release notes",
        href: "#notes",
      },
      {
        label: "Review changes",
        href: "#review",
      },
      {
        label: "Publish release",
        href: "#publish",
      },
    ],
    type: "plain",
    density: "normal",
    dividers: false,
  },
  render: (args) => <List {...args} />,
};

export const PlainNormalNoDividersMixedContent: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Release notes",
        href: "#notes",
        description: "Include migration steps.",
      },
      {
        label: "Review changes",
      },
      {
        label: "Publish release",
        href: "#publish",
      },
    ],
    type: "plain",
    density: "normal",
    dividers: false,
  },
  render: (args) => <List {...args} />,
};

export const PlainRelaxedWithDividersLabels: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Write release notes",
      },
      {
        label: "Review changes",
      },
      {
        label: "Publish release",
      },
    ],
    type: "plain",
    density: "relaxed",
    dividers: true,
  },
  render: (args) => <List {...args} />,
};

export const PlainRelaxedWithDividersDescriptions: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Write release notes",
        description: "Include migration steps.",
      },
      {
        label: "Review changes",
        description: "Confirm the supported versions.",
      },
      {
        label: "Publish release",
        description: "Update the documentation.",
      },
    ],
    type: "plain",
    density: "relaxed",
    dividers: true,
  },
  render: (args) => <List {...args} />,
};

export const PlainRelaxedWithDividersLinks: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Release notes",
        href: "#notes",
      },
      {
        label: "Review changes",
        href: "#review",
      },
      {
        label: "Publish release",
        href: "#publish",
      },
    ],
    type: "plain",
    density: "relaxed",
    dividers: true,
  },
  render: (args) => <List {...args} />,
};

export const PlainRelaxedWithDividersMixedContent: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Release notes",
        href: "#notes",
        description: "Include migration steps.",
      },
      {
        label: "Review changes",
      },
      {
        label: "Publish release",
        href: "#publish",
      },
    ],
    type: "plain",
    density: "relaxed",
    dividers: true,
  },
  render: (args) => <List {...args} />,
};

export const PlainRelaxedNoDividersLabels: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Write release notes",
      },
      {
        label: "Review changes",
      },
      {
        label: "Publish release",
      },
    ],
    type: "plain",
    density: "relaxed",
    dividers: false,
  },
  render: (args) => <List {...args} />,
};

export const PlainRelaxedNoDividersDescriptions: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Write release notes",
        description: "Include migration steps.",
      },
      {
        label: "Review changes",
        description: "Confirm the supported versions.",
      },
      {
        label: "Publish release",
        description: "Update the documentation.",
      },
    ],
    type: "plain",
    density: "relaxed",
    dividers: false,
  },
  render: (args) => <List {...args} />,
};

export const PlainRelaxedNoDividersLinks: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Release notes",
        href: "#notes",
      },
      {
        label: "Review changes",
        href: "#review",
      },
      {
        label: "Publish release",
        href: "#publish",
      },
    ],
    type: "plain",
    density: "relaxed",
    dividers: false,
  },
  render: (args) => <List {...args} />,
};

export const PlainRelaxedNoDividersMixedContent: Story = {
  args: {
    label: "Release checklist",
    items: [
      {
        label: "Release notes",
        href: "#notes",
        description: "Include migration steps.",
      },
      {
        label: "Review changes",
      },
      {
        label: "Publish release",
        href: "#publish",
      },
    ],
    type: "plain",
    density: "relaxed",
    dividers: false,
  },
  render: (args) => <List {...args} />,
};
