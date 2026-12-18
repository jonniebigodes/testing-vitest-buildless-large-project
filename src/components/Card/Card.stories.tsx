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

// Prop permutations
export const OutlinedCompactVerticalLightLinkedHeading: Story = {
  args: {
    title: "Workspace access",
    description: "Review invitations and permissions.",
    variant: "outlined",
    density: "compact",
    orientation: "vertical",
    inverted: false,
    href: "#access",
    headingLevel: 4,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Card {...args} />
    </div>
  ),
};

export const OutlinedCompactVerticalLightEyebrowAndFooter: Story = {
  args: {
    title: "Workspace access",
    description: "Review invitations and permissions.",
    variant: "outlined",
    density: "compact",
    orientation: "vertical",
    inverted: false,
    eyebrow: "Administration",
    footer: "Updated today",
    headingLevel: 2,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Card {...args} />
    </div>
  ),
};

export const OutlinedCompactVerticalLightBodyAndFooter: Story = {
  args: {
    title: "Workspace access",
    description: "Review invitations and permissions.",
    variant: "outlined",
    density: "compact",
    orientation: "vertical",
    inverted: false,
    children: "Two pending invitations",
    footer: "Members only",
    headingLevel: 4,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Card {...args} />
    </div>
  ),
};

export const OutlinedCompactVerticalLightLinkedComplete: Story = {
  args: {
    title: "Workspace access",
    description: "Review invitations and permissions.",
    variant: "outlined",
    density: "compact",
    orientation: "vertical",
    inverted: false,
    href: "#access",
    eyebrow: "Administration",
    children: "Two pending invitations",
    footer: "Updated today",
    headingLevel: 3,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Card {...args} />
    </div>
  ),
};

export const OutlinedCompactVerticalLightTitleOnly: Story = {
  args: {
    title: "Workspace access",
    description: undefined,
    variant: "outlined",
    density: "compact",
    orientation: "vertical",
    inverted: false,
    headingLevel: 4,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Card {...args} />
    </div>
  ),
};

export const OutlinedCompactVerticalInvertedLinkedHeading: Story = {
  args: {
    title: "Workspace access",
    description: "Review invitations and permissions.",
    variant: "outlined",
    density: "compact",
    orientation: "vertical",
    inverted: true,
    href: "#access",
    headingLevel: 4,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Card {...args} />
    </div>
  ),
};

export const OutlinedCompactVerticalInvertedEyebrowAndFooter: Story = {
  args: {
    title: "Workspace access",
    description: "Review invitations and permissions.",
    variant: "outlined",
    density: "compact",
    orientation: "vertical",
    inverted: true,
    eyebrow: "Administration",
    footer: "Updated today",
    headingLevel: 2,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Card {...args} />
    </div>
  ),
};

export const OutlinedCompactVerticalInvertedBodyAndFooter: Story = {
  args: {
    title: "Workspace access",
    description: "Review invitations and permissions.",
    variant: "outlined",
    density: "compact",
    orientation: "vertical",
    inverted: true,
    children: "Two pending invitations",
    footer: "Members only",
    headingLevel: 4,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Card {...args} />
    </div>
  ),
};

export const OutlinedCompactVerticalInvertedLinkedComplete: Story = {
  args: {
    title: "Workspace access",
    description: "Review invitations and permissions.",
    variant: "outlined",
    density: "compact",
    orientation: "vertical",
    inverted: true,
    href: "#access",
    eyebrow: "Administration",
    children: "Two pending invitations",
    footer: "Updated today",
    headingLevel: 3,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Card {...args} />
    </div>
  ),
};

export const OutlinedCompactVerticalInvertedTitleOnly: Story = {
  args: {
    title: "Workspace access",
    description: undefined,
    variant: "outlined",
    density: "compact",
    orientation: "vertical",
    inverted: true,
    headingLevel: 4,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Card {...args} />
    </div>
  ),
};

export const OutlinedCompactHorizontalLightLinkedHeading: Story = {
  args: {
    title: "Workspace access",
    description: "Review invitations and permissions.",
    variant: "outlined",
    density: "compact",
    orientation: "horizontal",
    inverted: false,
    href: "#access",
    headingLevel: 4,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Card {...args} />
    </div>
  ),
};

export const OutlinedCompactHorizontalLightEyebrowAndFooter: Story = {
  args: {
    title: "Workspace access",
    description: "Review invitations and permissions.",
    variant: "outlined",
    density: "compact",
    orientation: "horizontal",
    inverted: false,
    eyebrow: "Administration",
    footer: "Updated today",
    headingLevel: 2,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Card {...args} />
    </div>
  ),
};

export const OutlinedCompactHorizontalLightBodyAndFooter: Story = {
  args: {
    title: "Workspace access",
    description: "Review invitations and permissions.",
    variant: "outlined",
    density: "compact",
    orientation: "horizontal",
    inverted: false,
    children: "Two pending invitations",
    footer: "Members only",
    headingLevel: 4,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Card {...args} />
    </div>
  ),
};

export const OutlinedCompactHorizontalLightLinkedComplete: Story = {
  args: {
    title: "Workspace access",
    description: "Review invitations and permissions.",
    variant: "outlined",
    density: "compact",
    orientation: "horizontal",
    inverted: false,
    href: "#access",
    eyebrow: "Administration",
    children: "Two pending invitations",
    footer: "Updated today",
    headingLevel: 3,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Card {...args} />
    </div>
  ),
};

export const OutlinedCompactHorizontalLightTitleOnly: Story = {
  args: {
    title: "Workspace access",
    description: undefined,
    variant: "outlined",
    density: "compact",
    orientation: "horizontal",
    inverted: false,
    headingLevel: 4,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Card {...args} />
    </div>
  ),
};

export const OutlinedCompactHorizontalInvertedLinkedHeading: Story = {
  args: {
    title: "Workspace access",
    description: "Review invitations and permissions.",
    variant: "outlined",
    density: "compact",
    orientation: "horizontal",
    inverted: true,
    href: "#access",
    headingLevel: 4,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Card {...args} />
    </div>
  ),
};

export const OutlinedCompactHorizontalInvertedEyebrowAndFooter: Story = {
  args: {
    title: "Workspace access",
    description: "Review invitations and permissions.",
    variant: "outlined",
    density: "compact",
    orientation: "horizontal",
    inverted: true,
    eyebrow: "Administration",
    footer: "Updated today",
    headingLevel: 2,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Card {...args} />
    </div>
  ),
};

export const OutlinedCompactHorizontalInvertedBodyAndFooter: Story = {
  args: {
    title: "Workspace access",
    description: "Review invitations and permissions.",
    variant: "outlined",
    density: "compact",
    orientation: "horizontal",
    inverted: true,
    children: "Two pending invitations",
    footer: "Members only",
    headingLevel: 4,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Card {...args} />
    </div>
  ),
};

export const OutlinedCompactHorizontalInvertedLinkedComplete: Story = {
  args: {
    title: "Workspace access",
    description: "Review invitations and permissions.",
    variant: "outlined",
    density: "compact",
    orientation: "horizontal",
    inverted: true,
    href: "#access",
    eyebrow: "Administration",
    children: "Two pending invitations",
    footer: "Updated today",
    headingLevel: 3,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Card {...args} />
    </div>
  ),
};

export const OutlinedCompactHorizontalInvertedTitleOnly: Story = {
  args: {
    title: "Workspace access",
    description: undefined,
    variant: "outlined",
    density: "compact",
    orientation: "horizontal",
    inverted: true,
    headingLevel: 4,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Card {...args} />
    </div>
  ),
};

export const OutlinedComfortableVerticalLightLinkedHeading: Story = {
  args: {
    title: "Workspace access",
    description: "Review invitations and permissions.",
    variant: "outlined",
    density: "comfortable",
    orientation: "vertical",
    inverted: false,
    href: "#access",
    headingLevel: 4,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Card {...args} />
    </div>
  ),
};

export const OutlinedComfortableVerticalLightEyebrowAndFooter: Story = {
  args: {
    title: "Workspace access",
    description: "Review invitations and permissions.",
    variant: "outlined",
    density: "comfortable",
    orientation: "vertical",
    inverted: false,
    eyebrow: "Administration",
    footer: "Updated today",
    headingLevel: 2,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Card {...args} />
    </div>
  ),
};

export const OutlinedComfortableVerticalLightBodyAndFooter: Story = {
  args: {
    title: "Workspace access",
    description: "Review invitations and permissions.",
    variant: "outlined",
    density: "comfortable",
    orientation: "vertical",
    inverted: false,
    children: "Two pending invitations",
    footer: "Members only",
    headingLevel: 4,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Card {...args} />
    </div>
  ),
};

export const OutlinedComfortableVerticalLightLinkedComplete: Story = {
  args: {
    title: "Workspace access",
    description: "Review invitations and permissions.",
    variant: "outlined",
    density: "comfortable",
    orientation: "vertical",
    inverted: false,
    href: "#access",
    eyebrow: "Administration",
    children: "Two pending invitations",
    footer: "Updated today",
    headingLevel: 3,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Card {...args} />
    </div>
  ),
};

export const OutlinedComfortableVerticalLightTitleOnly: Story = {
  args: {
    title: "Workspace access",
    description: undefined,
    variant: "outlined",
    density: "comfortable",
    orientation: "vertical",
    inverted: false,
    headingLevel: 4,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Card {...args} />
    </div>
  ),
};

export const OutlinedComfortableVerticalInvertedLinkedHeading: Story = {
  args: {
    title: "Workspace access",
    description: "Review invitations and permissions.",
    variant: "outlined",
    density: "comfortable",
    orientation: "vertical",
    inverted: true,
    href: "#access",
    headingLevel: 4,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Card {...args} />
    </div>
  ),
};

export const OutlinedComfortableVerticalInvertedEyebrowAndFooter: Story = {
  args: {
    title: "Workspace access",
    description: "Review invitations and permissions.",
    variant: "outlined",
    density: "comfortable",
    orientation: "vertical",
    inverted: true,
    eyebrow: "Administration",
    footer: "Updated today",
    headingLevel: 2,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Card {...args} />
    </div>
  ),
};

export const OutlinedComfortableVerticalInvertedBodyAndFooter: Story = {
  args: {
    title: "Workspace access",
    description: "Review invitations and permissions.",
    variant: "outlined",
    density: "comfortable",
    orientation: "vertical",
    inverted: true,
    children: "Two pending invitations",
    footer: "Members only",
    headingLevel: 4,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Card {...args} />
    </div>
  ),
};

export const OutlinedComfortableVerticalInvertedLinkedComplete: Story = {
  args: {
    title: "Workspace access",
    description: "Review invitations and permissions.",
    variant: "outlined",
    density: "comfortable",
    orientation: "vertical",
    inverted: true,
    href: "#access",
    eyebrow: "Administration",
    children: "Two pending invitations",
    footer: "Updated today",
    headingLevel: 3,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Card {...args} />
    </div>
  ),
};

export const OutlinedComfortableVerticalInvertedTitleOnly: Story = {
  args: {
    title: "Workspace access",
    description: undefined,
    variant: "outlined",
    density: "comfortable",
    orientation: "vertical",
    inverted: true,
    headingLevel: 4,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Card {...args} />
    </div>
  ),
};

export const OutlinedComfortableHorizontalLightLinkedHeading: Story = {
  args: {
    title: "Workspace access",
    description: "Review invitations and permissions.",
    variant: "outlined",
    density: "comfortable",
    orientation: "horizontal",
    inverted: false,
    href: "#access",
    headingLevel: 4,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Card {...args} />
    </div>
  ),
};

export const OutlinedComfortableHorizontalLightEyebrowAndFooter: Story = {
  args: {
    title: "Workspace access",
    description: "Review invitations and permissions.",
    variant: "outlined",
    density: "comfortable",
    orientation: "horizontal",
    inverted: false,
    eyebrow: "Administration",
    footer: "Updated today",
    headingLevel: 2,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Card {...args} />
    </div>
  ),
};

export const OutlinedComfortableHorizontalLightBodyAndFooter: Story = {
  args: {
    title: "Workspace access",
    description: "Review invitations and permissions.",
    variant: "outlined",
    density: "comfortable",
    orientation: "horizontal",
    inverted: false,
    children: "Two pending invitations",
    footer: "Members only",
    headingLevel: 4,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Card {...args} />
    </div>
  ),
};

export const OutlinedComfortableHorizontalLightLinkedComplete: Story = {
  args: {
    title: "Workspace access",
    description: "Review invitations and permissions.",
    variant: "outlined",
    density: "comfortable",
    orientation: "horizontal",
    inverted: false,
    href: "#access",
    eyebrow: "Administration",
    children: "Two pending invitations",
    footer: "Updated today",
    headingLevel: 3,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Card {...args} />
    </div>
  ),
};

export const OutlinedComfortableHorizontalLightTitleOnly: Story = {
  args: {
    title: "Workspace access",
    description: undefined,
    variant: "outlined",
    density: "comfortable",
    orientation: "horizontal",
    inverted: false,
    headingLevel: 4,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Card {...args} />
    </div>
  ),
};

export const OutlinedComfortableHorizontalInvertedLinkedHeading: Story = {
  args: {
    title: "Workspace access",
    description: "Review invitations and permissions.",
    variant: "outlined",
    density: "comfortable",
    orientation: "horizontal",
    inverted: true,
    href: "#access",
    headingLevel: 4,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Card {...args} />
    </div>
  ),
};

export const OutlinedComfortableHorizontalInvertedEyebrowAndFooter: Story = {
  args: {
    title: "Workspace access",
    description: "Review invitations and permissions.",
    variant: "outlined",
    density: "comfortable",
    orientation: "horizontal",
    inverted: true,
    eyebrow: "Administration",
    footer: "Updated today",
    headingLevel: 2,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Card {...args} />
    </div>
  ),
};

export const OutlinedComfortableHorizontalInvertedBodyAndFooter: Story = {
  args: {
    title: "Workspace access",
    description: "Review invitations and permissions.",
    variant: "outlined",
    density: "comfortable",
    orientation: "horizontal",
    inverted: true,
    children: "Two pending invitations",
    footer: "Members only",
    headingLevel: 4,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Card {...args} />
    </div>
  ),
};

export const OutlinedComfortableHorizontalInvertedLinkedComplete: Story = {
  args: {
    title: "Workspace access",
    description: "Review invitations and permissions.",
    variant: "outlined",
    density: "comfortable",
    orientation: "horizontal",
    inverted: true,
    href: "#access",
    eyebrow: "Administration",
    children: "Two pending invitations",
    footer: "Updated today",
    headingLevel: 3,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Card {...args} />
    </div>
  ),
};

export const OutlinedComfortableHorizontalInvertedTitleOnly: Story = {
  args: {
    title: "Workspace access",
    description: undefined,
    variant: "outlined",
    density: "comfortable",
    orientation: "horizontal",
    inverted: true,
    headingLevel: 4,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Card {...args} />
    </div>
  ),
};

export const OutlinedSpaciousVerticalLightLinkedHeading: Story = {
  args: {
    title: "Workspace access",
    description: "Review invitations and permissions.",
    variant: "outlined",
    density: "spacious",
    orientation: "vertical",
    inverted: false,
    href: "#access",
    headingLevel: 4,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Card {...args} />
    </div>
  ),
};

export const OutlinedSpaciousVerticalLightEyebrowAndFooter: Story = {
  args: {
    title: "Workspace access",
    description: "Review invitations and permissions.",
    variant: "outlined",
    density: "spacious",
    orientation: "vertical",
    inverted: false,
    eyebrow: "Administration",
    footer: "Updated today",
    headingLevel: 2,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Card {...args} />
    </div>
  ),
};

export const OutlinedSpaciousVerticalLightBodyAndFooter: Story = {
  args: {
    title: "Workspace access",
    description: "Review invitations and permissions.",
    variant: "outlined",
    density: "spacious",
    orientation: "vertical",
    inverted: false,
    children: "Two pending invitations",
    footer: "Members only",
    headingLevel: 4,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Card {...args} />
    </div>
  ),
};

export const OutlinedSpaciousVerticalLightLinkedComplete: Story = {
  args: {
    title: "Workspace access",
    description: "Review invitations and permissions.",
    variant: "outlined",
    density: "spacious",
    orientation: "vertical",
    inverted: false,
    href: "#access",
    eyebrow: "Administration",
    children: "Two pending invitations",
    footer: "Updated today",
    headingLevel: 3,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Card {...args} />
    </div>
  ),
};

export const OutlinedSpaciousVerticalLightTitleOnly: Story = {
  args: {
    title: "Workspace access",
    description: undefined,
    variant: "outlined",
    density: "spacious",
    orientation: "vertical",
    inverted: false,
    headingLevel: 4,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Card {...args} />
    </div>
  ),
};

export const OutlinedSpaciousVerticalInvertedLinkedHeading: Story = {
  args: {
    title: "Workspace access",
    description: "Review invitations and permissions.",
    variant: "outlined",
    density: "spacious",
    orientation: "vertical",
    inverted: true,
    href: "#access",
    headingLevel: 4,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Card {...args} />
    </div>
  ),
};

export const OutlinedSpaciousVerticalInvertedEyebrowAndFooter: Story = {
  args: {
    title: "Workspace access",
    description: "Review invitations and permissions.",
    variant: "outlined",
    density: "spacious",
    orientation: "vertical",
    inverted: true,
    eyebrow: "Administration",
    footer: "Updated today",
    headingLevel: 2,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Card {...args} />
    </div>
  ),
};

export const OutlinedSpaciousVerticalInvertedBodyAndFooter: Story = {
  args: {
    title: "Workspace access",
    description: "Review invitations and permissions.",
    variant: "outlined",
    density: "spacious",
    orientation: "vertical",
    inverted: true,
    children: "Two pending invitations",
    footer: "Members only",
    headingLevel: 4,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Card {...args} />
    </div>
  ),
};

export const OutlinedSpaciousVerticalInvertedLinkedComplete: Story = {
  args: {
    title: "Workspace access",
    description: "Review invitations and permissions.",
    variant: "outlined",
    density: "spacious",
    orientation: "vertical",
    inverted: true,
    href: "#access",
    eyebrow: "Administration",
    children: "Two pending invitations",
    footer: "Updated today",
    headingLevel: 3,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Card {...args} />
    </div>
  ),
};

export const OutlinedSpaciousVerticalInvertedTitleOnly: Story = {
  args: {
    title: "Workspace access",
    description: undefined,
    variant: "outlined",
    density: "spacious",
    orientation: "vertical",
    inverted: true,
    headingLevel: 4,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Card {...args} />
    </div>
  ),
};

export const OutlinedSpaciousHorizontalLightLinkedHeading: Story = {
  args: {
    title: "Workspace access",
    description: "Review invitations and permissions.",
    variant: "outlined",
    density: "spacious",
    orientation: "horizontal",
    inverted: false,
    href: "#access",
    headingLevel: 4,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Card {...args} />
    </div>
  ),
};

export const OutlinedSpaciousHorizontalLightEyebrowAndFooter: Story = {
  args: {
    title: "Workspace access",
    description: "Review invitations and permissions.",
    variant: "outlined",
    density: "spacious",
    orientation: "horizontal",
    inverted: false,
    eyebrow: "Administration",
    footer: "Updated today",
    headingLevel: 2,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Card {...args} />
    </div>
  ),
};

export const OutlinedSpaciousHorizontalLightBodyAndFooter: Story = {
  args: {
    title: "Workspace access",
    description: "Review invitations and permissions.",
    variant: "outlined",
    density: "spacious",
    orientation: "horizontal",
    inverted: false,
    children: "Two pending invitations",
    footer: "Members only",
    headingLevel: 4,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Card {...args} />
    </div>
  ),
};

export const OutlinedSpaciousHorizontalLightLinkedComplete: Story = {
  args: {
    title: "Workspace access",
    description: "Review invitations and permissions.",
    variant: "outlined",
    density: "spacious",
    orientation: "horizontal",
    inverted: false,
    href: "#access",
    eyebrow: "Administration",
    children: "Two pending invitations",
    footer: "Updated today",
    headingLevel: 3,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Card {...args} />
    </div>
  ),
};

export const OutlinedSpaciousHorizontalLightTitleOnly: Story = {
  args: {
    title: "Workspace access",
    description: undefined,
    variant: "outlined",
    density: "spacious",
    orientation: "horizontal",
    inverted: false,
    headingLevel: 4,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Card {...args} />
    </div>
  ),
};

export const OutlinedSpaciousHorizontalInvertedLinkedHeading: Story = {
  args: {
    title: "Workspace access",
    description: "Review invitations and permissions.",
    variant: "outlined",
    density: "spacious",
    orientation: "horizontal",
    inverted: true,
    href: "#access",
    headingLevel: 4,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Card {...args} />
    </div>
  ),
};

export const OutlinedSpaciousHorizontalInvertedEyebrowAndFooter: Story = {
  args: {
    title: "Workspace access",
    description: "Review invitations and permissions.",
    variant: "outlined",
    density: "spacious",
    orientation: "horizontal",
    inverted: true,
    eyebrow: "Administration",
    footer: "Updated today",
    headingLevel: 2,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Card {...args} />
    </div>
  ),
};

export const OutlinedSpaciousHorizontalInvertedBodyAndFooter: Story = {
  args: {
    title: "Workspace access",
    description: "Review invitations and permissions.",
    variant: "outlined",
    density: "spacious",
    orientation: "horizontal",
    inverted: true,
    children: "Two pending invitations",
    footer: "Members only",
    headingLevel: 4,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Card {...args} />
    </div>
  ),
};

export const OutlinedSpaciousHorizontalInvertedLinkedComplete: Story = {
  args: {
    title: "Workspace access",
    description: "Review invitations and permissions.",
    variant: "outlined",
    density: "spacious",
    orientation: "horizontal",
    inverted: true,
    href: "#access",
    eyebrow: "Administration",
    children: "Two pending invitations",
    footer: "Updated today",
    headingLevel: 3,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Card {...args} />
    </div>
  ),
};

export const OutlinedSpaciousHorizontalInvertedTitleOnly: Story = {
  args: {
    title: "Workspace access",
    description: undefined,
    variant: "outlined",
    density: "spacious",
    orientation: "horizontal",
    inverted: true,
    headingLevel: 4,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Card {...args} />
    </div>
  ),
};

export const ElevatedCompactVerticalLightLinkedHeading: Story = {
  args: {
    title: "Workspace access",
    description: "Review invitations and permissions.",
    variant: "elevated",
    density: "compact",
    orientation: "vertical",
    inverted: false,
    href: "#access",
    headingLevel: 4,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Card {...args} />
    </div>
  ),
};

export const ElevatedCompactVerticalLightEyebrowAndFooter: Story = {
  args: {
    title: "Workspace access",
    description: "Review invitations and permissions.",
    variant: "elevated",
    density: "compact",
    orientation: "vertical",
    inverted: false,
    eyebrow: "Administration",
    footer: "Updated today",
    headingLevel: 2,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Card {...args} />
    </div>
  ),
};

export const ElevatedCompactVerticalLightBodyAndFooter: Story = {
  args: {
    title: "Workspace access",
    description: "Review invitations and permissions.",
    variant: "elevated",
    density: "compact",
    orientation: "vertical",
    inverted: false,
    children: "Two pending invitations",
    footer: "Members only",
    headingLevel: 4,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Card {...args} />
    </div>
  ),
};

export const ElevatedCompactVerticalLightLinkedComplete: Story = {
  args: {
    title: "Workspace access",
    description: "Review invitations and permissions.",
    variant: "elevated",
    density: "compact",
    orientation: "vertical",
    inverted: false,
    href: "#access",
    eyebrow: "Administration",
    children: "Two pending invitations",
    footer: "Updated today",
    headingLevel: 3,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Card {...args} />
    </div>
  ),
};

export const ElevatedCompactVerticalLightTitleOnly: Story = {
  args: {
    title: "Workspace access",
    description: undefined,
    variant: "elevated",
    density: "compact",
    orientation: "vertical",
    inverted: false,
    headingLevel: 4,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Card {...args} />
    </div>
  ),
};

export const ElevatedCompactVerticalInvertedLinkedHeading: Story = {
  args: {
    title: "Workspace access",
    description: "Review invitations and permissions.",
    variant: "elevated",
    density: "compact",
    orientation: "vertical",
    inverted: true,
    href: "#access",
    headingLevel: 4,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Card {...args} />
    </div>
  ),
};

export const ElevatedCompactVerticalInvertedEyebrowAndFooter: Story = {
  args: {
    title: "Workspace access",
    description: "Review invitations and permissions.",
    variant: "elevated",
    density: "compact",
    orientation: "vertical",
    inverted: true,
    eyebrow: "Administration",
    footer: "Updated today",
    headingLevel: 2,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Card {...args} />
    </div>
  ),
};

export const ElevatedCompactVerticalInvertedBodyAndFooter: Story = {
  args: {
    title: "Workspace access",
    description: "Review invitations and permissions.",
    variant: "elevated",
    density: "compact",
    orientation: "vertical",
    inverted: true,
    children: "Two pending invitations",
    footer: "Members only",
    headingLevel: 4,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Card {...args} />
    </div>
  ),
};

export const ElevatedCompactVerticalInvertedLinkedComplete: Story = {
  args: {
    title: "Workspace access",
    description: "Review invitations and permissions.",
    variant: "elevated",
    density: "compact",
    orientation: "vertical",
    inverted: true,
    href: "#access",
    eyebrow: "Administration",
    children: "Two pending invitations",
    footer: "Updated today",
    headingLevel: 3,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Card {...args} />
    </div>
  ),
};

export const ElevatedCompactVerticalInvertedTitleOnly: Story = {
  args: {
    title: "Workspace access",
    description: undefined,
    variant: "elevated",
    density: "compact",
    orientation: "vertical",
    inverted: true,
    headingLevel: 4,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Card {...args} />
    </div>
  ),
};

export const ElevatedCompactHorizontalLightLinkedHeading: Story = {
  args: {
    title: "Workspace access",
    description: "Review invitations and permissions.",
    variant: "elevated",
    density: "compact",
    orientation: "horizontal",
    inverted: false,
    href: "#access",
    headingLevel: 4,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Card {...args} />
    </div>
  ),
};

export const ElevatedCompactHorizontalLightEyebrowAndFooter: Story = {
  args: {
    title: "Workspace access",
    description: "Review invitations and permissions.",
    variant: "elevated",
    density: "compact",
    orientation: "horizontal",
    inverted: false,
    eyebrow: "Administration",
    footer: "Updated today",
    headingLevel: 2,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Card {...args} />
    </div>
  ),
};

export const ElevatedCompactHorizontalLightBodyAndFooter: Story = {
  args: {
    title: "Workspace access",
    description: "Review invitations and permissions.",
    variant: "elevated",
    density: "compact",
    orientation: "horizontal",
    inverted: false,
    children: "Two pending invitations",
    footer: "Members only",
    headingLevel: 4,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Card {...args} />
    </div>
  ),
};

export const ElevatedCompactHorizontalLightLinkedComplete: Story = {
  args: {
    title: "Workspace access",
    description: "Review invitations and permissions.",
    variant: "elevated",
    density: "compact",
    orientation: "horizontal",
    inverted: false,
    href: "#access",
    eyebrow: "Administration",
    children: "Two pending invitations",
    footer: "Updated today",
    headingLevel: 3,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Card {...args} />
    </div>
  ),
};

export const ElevatedCompactHorizontalLightTitleOnly: Story = {
  args: {
    title: "Workspace access",
    description: undefined,
    variant: "elevated",
    density: "compact",
    orientation: "horizontal",
    inverted: false,
    headingLevel: 4,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Card {...args} />
    </div>
  ),
};

export const ElevatedCompactHorizontalInvertedLinkedHeading: Story = {
  args: {
    title: "Workspace access",
    description: "Review invitations and permissions.",
    variant: "elevated",
    density: "compact",
    orientation: "horizontal",
    inverted: true,
    href: "#access",
    headingLevel: 4,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Card {...args} />
    </div>
  ),
};

export const ElevatedCompactHorizontalInvertedEyebrowAndFooter: Story = {
  args: {
    title: "Workspace access",
    description: "Review invitations and permissions.",
    variant: "elevated",
    density: "compact",
    orientation: "horizontal",
    inverted: true,
    eyebrow: "Administration",
    footer: "Updated today",
    headingLevel: 2,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Card {...args} />
    </div>
  ),
};

export const ElevatedCompactHorizontalInvertedBodyAndFooter: Story = {
  args: {
    title: "Workspace access",
    description: "Review invitations and permissions.",
    variant: "elevated",
    density: "compact",
    orientation: "horizontal",
    inverted: true,
    children: "Two pending invitations",
    footer: "Members only",
    headingLevel: 4,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Card {...args} />
    </div>
  ),
};

export const ElevatedCompactHorizontalInvertedLinkedComplete: Story = {
  args: {
    title: "Workspace access",
    description: "Review invitations and permissions.",
    variant: "elevated",
    density: "compact",
    orientation: "horizontal",
    inverted: true,
    href: "#access",
    eyebrow: "Administration",
    children: "Two pending invitations",
    footer: "Updated today",
    headingLevel: 3,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Card {...args} />
    </div>
  ),
};

export const ElevatedCompactHorizontalInvertedTitleOnly: Story = {
  args: {
    title: "Workspace access",
    description: undefined,
    variant: "elevated",
    density: "compact",
    orientation: "horizontal",
    inverted: true,
    headingLevel: 4,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Card {...args} />
    </div>
  ),
};

export const ElevatedComfortableVerticalLightLinkedHeading: Story = {
  args: {
    title: "Workspace access",
    description: "Review invitations and permissions.",
    variant: "elevated",
    density: "comfortable",
    orientation: "vertical",
    inverted: false,
    href: "#access",
    headingLevel: 4,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Card {...args} />
    </div>
  ),
};

export const ElevatedComfortableVerticalLightEyebrowAndFooter: Story = {
  args: {
    title: "Workspace access",
    description: "Review invitations and permissions.",
    variant: "elevated",
    density: "comfortable",
    orientation: "vertical",
    inverted: false,
    eyebrow: "Administration",
    footer: "Updated today",
    headingLevel: 2,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Card {...args} />
    </div>
  ),
};

export const ElevatedComfortableVerticalLightBodyAndFooter: Story = {
  args: {
    title: "Workspace access",
    description: "Review invitations and permissions.",
    variant: "elevated",
    density: "comfortable",
    orientation: "vertical",
    inverted: false,
    children: "Two pending invitations",
    footer: "Members only",
    headingLevel: 4,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Card {...args} />
    </div>
  ),
};

export const ElevatedComfortableVerticalLightLinkedComplete: Story = {
  args: {
    title: "Workspace access",
    description: "Review invitations and permissions.",
    variant: "elevated",
    density: "comfortable",
    orientation: "vertical",
    inverted: false,
    href: "#access",
    eyebrow: "Administration",
    children: "Two pending invitations",
    footer: "Updated today",
    headingLevel: 3,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Card {...args} />
    </div>
  ),
};

export const ElevatedComfortableVerticalLightTitleOnly: Story = {
  args: {
    title: "Workspace access",
    description: undefined,
    variant: "elevated",
    density: "comfortable",
    orientation: "vertical",
    inverted: false,
    headingLevel: 4,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Card {...args} />
    </div>
  ),
};

export const ElevatedComfortableVerticalInvertedLinkedHeading: Story = {
  args: {
    title: "Workspace access",
    description: "Review invitations and permissions.",
    variant: "elevated",
    density: "comfortable",
    orientation: "vertical",
    inverted: true,
    href: "#access",
    headingLevel: 4,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Card {...args} />
    </div>
  ),
};

export const ElevatedComfortableVerticalInvertedEyebrowAndFooter: Story = {
  args: {
    title: "Workspace access",
    description: "Review invitations and permissions.",
    variant: "elevated",
    density: "comfortable",
    orientation: "vertical",
    inverted: true,
    eyebrow: "Administration",
    footer: "Updated today",
    headingLevel: 2,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Card {...args} />
    </div>
  ),
};

export const ElevatedComfortableVerticalInvertedBodyAndFooter: Story = {
  args: {
    title: "Workspace access",
    description: "Review invitations and permissions.",
    variant: "elevated",
    density: "comfortable",
    orientation: "vertical",
    inverted: true,
    children: "Two pending invitations",
    footer: "Members only",
    headingLevel: 4,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Card {...args} />
    </div>
  ),
};

export const ElevatedComfortableVerticalInvertedLinkedComplete: Story = {
  args: {
    title: "Workspace access",
    description: "Review invitations and permissions.",
    variant: "elevated",
    density: "comfortable",
    orientation: "vertical",
    inverted: true,
    href: "#access",
    eyebrow: "Administration",
    children: "Two pending invitations",
    footer: "Updated today",
    headingLevel: 3,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Card {...args} />
    </div>
  ),
};

export const ElevatedComfortableVerticalInvertedTitleOnly: Story = {
  args: {
    title: "Workspace access",
    description: undefined,
    variant: "elevated",
    density: "comfortable",
    orientation: "vertical",
    inverted: true,
    headingLevel: 4,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Card {...args} />
    </div>
  ),
};

export const ElevatedComfortableHorizontalLightLinkedHeading: Story = {
  args: {
    title: "Workspace access",
    description: "Review invitations and permissions.",
    variant: "elevated",
    density: "comfortable",
    orientation: "horizontal",
    inverted: false,
    href: "#access",
    headingLevel: 4,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Card {...args} />
    </div>
  ),
};

export const ElevatedComfortableHorizontalLightEyebrowAndFooter: Story = {
  args: {
    title: "Workspace access",
    description: "Review invitations and permissions.",
    variant: "elevated",
    density: "comfortable",
    orientation: "horizontal",
    inverted: false,
    eyebrow: "Administration",
    footer: "Updated today",
    headingLevel: 2,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Card {...args} />
    </div>
  ),
};

export const ElevatedComfortableHorizontalLightBodyAndFooter: Story = {
  args: {
    title: "Workspace access",
    description: "Review invitations and permissions.",
    variant: "elevated",
    density: "comfortable",
    orientation: "horizontal",
    inverted: false,
    children: "Two pending invitations",
    footer: "Members only",
    headingLevel: 4,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Card {...args} />
    </div>
  ),
};

export const ElevatedComfortableHorizontalLightLinkedComplete: Story = {
  args: {
    title: "Workspace access",
    description: "Review invitations and permissions.",
    variant: "elevated",
    density: "comfortable",
    orientation: "horizontal",
    inverted: false,
    href: "#access",
    eyebrow: "Administration",
    children: "Two pending invitations",
    footer: "Updated today",
    headingLevel: 3,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Card {...args} />
    </div>
  ),
};

export const ElevatedComfortableHorizontalLightTitleOnly: Story = {
  args: {
    title: "Workspace access",
    description: undefined,
    variant: "elevated",
    density: "comfortable",
    orientation: "horizontal",
    inverted: false,
    headingLevel: 4,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Card {...args} />
    </div>
  ),
};

export const ElevatedComfortableHorizontalInvertedLinkedHeading: Story = {
  args: {
    title: "Workspace access",
    description: "Review invitations and permissions.",
    variant: "elevated",
    density: "comfortable",
    orientation: "horizontal",
    inverted: true,
    href: "#access",
    headingLevel: 4,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Card {...args} />
    </div>
  ),
};

export const ElevatedComfortableHorizontalInvertedEyebrowAndFooter: Story = {
  args: {
    title: "Workspace access",
    description: "Review invitations and permissions.",
    variant: "elevated",
    density: "comfortable",
    orientation: "horizontal",
    inverted: true,
    eyebrow: "Administration",
    footer: "Updated today",
    headingLevel: 2,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Card {...args} />
    </div>
  ),
};

export const ElevatedComfortableHorizontalInvertedBodyAndFooter: Story = {
  args: {
    title: "Workspace access",
    description: "Review invitations and permissions.",
    variant: "elevated",
    density: "comfortable",
    orientation: "horizontal",
    inverted: true,
    children: "Two pending invitations",
    footer: "Members only",
    headingLevel: 4,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Card {...args} />
    </div>
  ),
};

export const ElevatedComfortableHorizontalInvertedLinkedComplete: Story = {
  args: {
    title: "Workspace access",
    description: "Review invitations and permissions.",
    variant: "elevated",
    density: "comfortable",
    orientation: "horizontal",
    inverted: true,
    href: "#access",
    eyebrow: "Administration",
    children: "Two pending invitations",
    footer: "Updated today",
    headingLevel: 3,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Card {...args} />
    </div>
  ),
};

export const ElevatedComfortableHorizontalInvertedTitleOnly: Story = {
  args: {
    title: "Workspace access",
    description: undefined,
    variant: "elevated",
    density: "comfortable",
    orientation: "horizontal",
    inverted: true,
    headingLevel: 4,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Card {...args} />
    </div>
  ),
};

export const ElevatedSpaciousVerticalLightLinkedHeading: Story = {
  args: {
    title: "Workspace access",
    description: "Review invitations and permissions.",
    variant: "elevated",
    density: "spacious",
    orientation: "vertical",
    inverted: false,
    href: "#access",
    headingLevel: 4,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Card {...args} />
    </div>
  ),
};

export const ElevatedSpaciousVerticalLightEyebrowAndFooter: Story = {
  args: {
    title: "Workspace access",
    description: "Review invitations and permissions.",
    variant: "elevated",
    density: "spacious",
    orientation: "vertical",
    inverted: false,
    eyebrow: "Administration",
    footer: "Updated today",
    headingLevel: 2,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Card {...args} />
    </div>
  ),
};

export const ElevatedSpaciousVerticalLightBodyAndFooter: Story = {
  args: {
    title: "Workspace access",
    description: "Review invitations and permissions.",
    variant: "elevated",
    density: "spacious",
    orientation: "vertical",
    inverted: false,
    children: "Two pending invitations",
    footer: "Members only",
    headingLevel: 4,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Card {...args} />
    </div>
  ),
};

export const ElevatedSpaciousVerticalLightLinkedComplete: Story = {
  args: {
    title: "Workspace access",
    description: "Review invitations and permissions.",
    variant: "elevated",
    density: "spacious",
    orientation: "vertical",
    inverted: false,
    href: "#access",
    eyebrow: "Administration",
    children: "Two pending invitations",
    footer: "Updated today",
    headingLevel: 3,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Card {...args} />
    </div>
  ),
};

export const ElevatedSpaciousVerticalLightTitleOnly: Story = {
  args: {
    title: "Workspace access",
    description: undefined,
    variant: "elevated",
    density: "spacious",
    orientation: "vertical",
    inverted: false,
    headingLevel: 4,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Card {...args} />
    </div>
  ),
};

export const ElevatedSpaciousVerticalInvertedLinkedHeading: Story = {
  args: {
    title: "Workspace access",
    description: "Review invitations and permissions.",
    variant: "elevated",
    density: "spacious",
    orientation: "vertical",
    inverted: true,
    href: "#access",
    headingLevel: 4,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Card {...args} />
    </div>
  ),
};

export const ElevatedSpaciousVerticalInvertedEyebrowAndFooter: Story = {
  args: {
    title: "Workspace access",
    description: "Review invitations and permissions.",
    variant: "elevated",
    density: "spacious",
    orientation: "vertical",
    inverted: true,
    eyebrow: "Administration",
    footer: "Updated today",
    headingLevel: 2,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Card {...args} />
    </div>
  ),
};

export const ElevatedSpaciousVerticalInvertedBodyAndFooter: Story = {
  args: {
    title: "Workspace access",
    description: "Review invitations and permissions.",
    variant: "elevated",
    density: "spacious",
    orientation: "vertical",
    inverted: true,
    children: "Two pending invitations",
    footer: "Members only",
    headingLevel: 4,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Card {...args} />
    </div>
  ),
};

export const ElevatedSpaciousVerticalInvertedLinkedComplete: Story = {
  args: {
    title: "Workspace access",
    description: "Review invitations and permissions.",
    variant: "elevated",
    density: "spacious",
    orientation: "vertical",
    inverted: true,
    href: "#access",
    eyebrow: "Administration",
    children: "Two pending invitations",
    footer: "Updated today",
    headingLevel: 3,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Card {...args} />
    </div>
  ),
};

export const ElevatedSpaciousVerticalInvertedTitleOnly: Story = {
  args: {
    title: "Workspace access",
    description: undefined,
    variant: "elevated",
    density: "spacious",
    orientation: "vertical",
    inverted: true,
    headingLevel: 4,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Card {...args} />
    </div>
  ),
};

export const ElevatedSpaciousHorizontalLightLinkedHeading: Story = {
  args: {
    title: "Workspace access",
    description: "Review invitations and permissions.",
    variant: "elevated",
    density: "spacious",
    orientation: "horizontal",
    inverted: false,
    href: "#access",
    headingLevel: 4,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Card {...args} />
    </div>
  ),
};

export const ElevatedSpaciousHorizontalLightEyebrowAndFooter: Story = {
  args: {
    title: "Workspace access",
    description: "Review invitations and permissions.",
    variant: "elevated",
    density: "spacious",
    orientation: "horizontal",
    inverted: false,
    eyebrow: "Administration",
    footer: "Updated today",
    headingLevel: 2,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Card {...args} />
    </div>
  ),
};

export const ElevatedSpaciousHorizontalLightBodyAndFooter: Story = {
  args: {
    title: "Workspace access",
    description: "Review invitations and permissions.",
    variant: "elevated",
    density: "spacious",
    orientation: "horizontal",
    inverted: false,
    children: "Two pending invitations",
    footer: "Members only",
    headingLevel: 4,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Card {...args} />
    </div>
  ),
};

export const ElevatedSpaciousHorizontalLightLinkedComplete: Story = {
  args: {
    title: "Workspace access",
    description: "Review invitations and permissions.",
    variant: "elevated",
    density: "spacious",
    orientation: "horizontal",
    inverted: false,
    href: "#access",
    eyebrow: "Administration",
    children: "Two pending invitations",
    footer: "Updated today",
    headingLevel: 3,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Card {...args} />
    </div>
  ),
};

export const ElevatedSpaciousHorizontalLightTitleOnly: Story = {
  args: {
    title: "Workspace access",
    description: undefined,
    variant: "elevated",
    density: "spacious",
    orientation: "horizontal",
    inverted: false,
    headingLevel: 4,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Card {...args} />
    </div>
  ),
};

export const ElevatedSpaciousHorizontalInvertedLinkedHeading: Story = {
  args: {
    title: "Workspace access",
    description: "Review invitations and permissions.",
    variant: "elevated",
    density: "spacious",
    orientation: "horizontal",
    inverted: true,
    href: "#access",
    headingLevel: 4,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Card {...args} />
    </div>
  ),
};

export const ElevatedSpaciousHorizontalInvertedEyebrowAndFooter: Story = {
  args: {
    title: "Workspace access",
    description: "Review invitations and permissions.",
    variant: "elevated",
    density: "spacious",
    orientation: "horizontal",
    inverted: true,
    eyebrow: "Administration",
    footer: "Updated today",
    headingLevel: 2,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Card {...args} />
    </div>
  ),
};

export const ElevatedSpaciousHorizontalInvertedBodyAndFooter: Story = {
  args: {
    title: "Workspace access",
    description: "Review invitations and permissions.",
    variant: "elevated",
    density: "spacious",
    orientation: "horizontal",
    inverted: true,
    children: "Two pending invitations",
    footer: "Members only",
    headingLevel: 4,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Card {...args} />
    </div>
  ),
};

export const ElevatedSpaciousHorizontalInvertedLinkedComplete: Story = {
  args: {
    title: "Workspace access",
    description: "Review invitations and permissions.",
    variant: "elevated",
    density: "spacious",
    orientation: "horizontal",
    inverted: true,
    href: "#access",
    eyebrow: "Administration",
    children: "Two pending invitations",
    footer: "Updated today",
    headingLevel: 3,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Card {...args} />
    </div>
  ),
};

export const ElevatedSpaciousHorizontalInvertedTitleOnly: Story = {
  args: {
    title: "Workspace access",
    description: undefined,
    variant: "elevated",
    density: "spacious",
    orientation: "horizontal",
    inverted: true,
    headingLevel: 4,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Card {...args} />
    </div>
  ),
};

export const FilledCompactVerticalLightLinkedHeading: Story = {
  args: {
    title: "Workspace access",
    description: "Review invitations and permissions.",
    variant: "filled",
    density: "compact",
    orientation: "vertical",
    inverted: false,
    href: "#access",
    headingLevel: 4,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Card {...args} />
    </div>
  ),
};

export const FilledCompactVerticalLightEyebrowAndFooter: Story = {
  args: {
    title: "Workspace access",
    description: "Review invitations and permissions.",
    variant: "filled",
    density: "compact",
    orientation: "vertical",
    inverted: false,
    eyebrow: "Administration",
    footer: "Updated today",
    headingLevel: 2,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Card {...args} />
    </div>
  ),
};

export const FilledCompactVerticalLightBodyAndFooter: Story = {
  args: {
    title: "Workspace access",
    description: "Review invitations and permissions.",
    variant: "filled",
    density: "compact",
    orientation: "vertical",
    inverted: false,
    children: "Two pending invitations",
    footer: "Members only",
    headingLevel: 4,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Card {...args} />
    </div>
  ),
};

export const FilledCompactVerticalLightLinkedComplete: Story = {
  args: {
    title: "Workspace access",
    description: "Review invitations and permissions.",
    variant: "filled",
    density: "compact",
    orientation: "vertical",
    inverted: false,
    href: "#access",
    eyebrow: "Administration",
    children: "Two pending invitations",
    footer: "Updated today",
    headingLevel: 3,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Card {...args} />
    </div>
  ),
};

export const FilledCompactVerticalLightTitleOnly: Story = {
  args: {
    title: "Workspace access",
    description: undefined,
    variant: "filled",
    density: "compact",
    orientation: "vertical",
    inverted: false,
    headingLevel: 4,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Card {...args} />
    </div>
  ),
};

export const FilledCompactVerticalInvertedLinkedHeading: Story = {
  args: {
    title: "Workspace access",
    description: "Review invitations and permissions.",
    variant: "filled",
    density: "compact",
    orientation: "vertical",
    inverted: true,
    href: "#access",
    headingLevel: 4,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Card {...args} />
    </div>
  ),
};

export const FilledCompactVerticalInvertedEyebrowAndFooter: Story = {
  args: {
    title: "Workspace access",
    description: "Review invitations and permissions.",
    variant: "filled",
    density: "compact",
    orientation: "vertical",
    inverted: true,
    eyebrow: "Administration",
    footer: "Updated today",
    headingLevel: 2,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Card {...args} />
    </div>
  ),
};

export const FilledCompactVerticalInvertedBodyAndFooter: Story = {
  args: {
    title: "Workspace access",
    description: "Review invitations and permissions.",
    variant: "filled",
    density: "compact",
    orientation: "vertical",
    inverted: true,
    children: "Two pending invitations",
    footer: "Members only",
    headingLevel: 4,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Card {...args} />
    </div>
  ),
};

export const FilledCompactVerticalInvertedLinkedComplete: Story = {
  args: {
    title: "Workspace access",
    description: "Review invitations and permissions.",
    variant: "filled",
    density: "compact",
    orientation: "vertical",
    inverted: true,
    href: "#access",
    eyebrow: "Administration",
    children: "Two pending invitations",
    footer: "Updated today",
    headingLevel: 3,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Card {...args} />
    </div>
  ),
};

export const FilledCompactVerticalInvertedTitleOnly: Story = {
  args: {
    title: "Workspace access",
    description: undefined,
    variant: "filled",
    density: "compact",
    orientation: "vertical",
    inverted: true,
    headingLevel: 4,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Card {...args} />
    </div>
  ),
};

export const FilledCompactHorizontalLightLinkedHeading: Story = {
  args: {
    title: "Workspace access",
    description: "Review invitations and permissions.",
    variant: "filled",
    density: "compact",
    orientation: "horizontal",
    inverted: false,
    href: "#access",
    headingLevel: 4,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Card {...args} />
    </div>
  ),
};

export const FilledCompactHorizontalLightEyebrowAndFooter: Story = {
  args: {
    title: "Workspace access",
    description: "Review invitations and permissions.",
    variant: "filled",
    density: "compact",
    orientation: "horizontal",
    inverted: false,
    eyebrow: "Administration",
    footer: "Updated today",
    headingLevel: 2,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Card {...args} />
    </div>
  ),
};

export const FilledCompactHorizontalLightBodyAndFooter: Story = {
  args: {
    title: "Workspace access",
    description: "Review invitations and permissions.",
    variant: "filled",
    density: "compact",
    orientation: "horizontal",
    inverted: false,
    children: "Two pending invitations",
    footer: "Members only",
    headingLevel: 4,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Card {...args} />
    </div>
  ),
};

export const FilledCompactHorizontalLightLinkedComplete: Story = {
  args: {
    title: "Workspace access",
    description: "Review invitations and permissions.",
    variant: "filled",
    density: "compact",
    orientation: "horizontal",
    inverted: false,
    href: "#access",
    eyebrow: "Administration",
    children: "Two pending invitations",
    footer: "Updated today",
    headingLevel: 3,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Card {...args} />
    </div>
  ),
};

export const FilledCompactHorizontalLightTitleOnly: Story = {
  args: {
    title: "Workspace access",
    description: undefined,
    variant: "filled",
    density: "compact",
    orientation: "horizontal",
    inverted: false,
    headingLevel: 4,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Card {...args} />
    </div>
  ),
};

export const FilledCompactHorizontalInvertedLinkedHeading: Story = {
  args: {
    title: "Workspace access",
    description: "Review invitations and permissions.",
    variant: "filled",
    density: "compact",
    orientation: "horizontal",
    inverted: true,
    href: "#access",
    headingLevel: 4,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Card {...args} />
    </div>
  ),
};

export const FilledCompactHorizontalInvertedEyebrowAndFooter: Story = {
  args: {
    title: "Workspace access",
    description: "Review invitations and permissions.",
    variant: "filled",
    density: "compact",
    orientation: "horizontal",
    inverted: true,
    eyebrow: "Administration",
    footer: "Updated today",
    headingLevel: 2,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Card {...args} />
    </div>
  ),
};

export const FilledCompactHorizontalInvertedBodyAndFooter: Story = {
  args: {
    title: "Workspace access",
    description: "Review invitations and permissions.",
    variant: "filled",
    density: "compact",
    orientation: "horizontal",
    inverted: true,
    children: "Two pending invitations",
    footer: "Members only",
    headingLevel: 4,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Card {...args} />
    </div>
  ),
};

export const FilledCompactHorizontalInvertedLinkedComplete: Story = {
  args: {
    title: "Workspace access",
    description: "Review invitations and permissions.",
    variant: "filled",
    density: "compact",
    orientation: "horizontal",
    inverted: true,
    href: "#access",
    eyebrow: "Administration",
    children: "Two pending invitations",
    footer: "Updated today",
    headingLevel: 3,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Card {...args} />
    </div>
  ),
};

export const FilledCompactHorizontalInvertedTitleOnly: Story = {
  args: {
    title: "Workspace access",
    description: undefined,
    variant: "filled",
    density: "compact",
    orientation: "horizontal",
    inverted: true,
    headingLevel: 4,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Card {...args} />
    </div>
  ),
};

export const FilledComfortableVerticalLightLinkedHeading: Story = {
  args: {
    title: "Workspace access",
    description: "Review invitations and permissions.",
    variant: "filled",
    density: "comfortable",
    orientation: "vertical",
    inverted: false,
    href: "#access",
    headingLevel: 4,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Card {...args} />
    </div>
  ),
};

export const FilledComfortableVerticalLightEyebrowAndFooter: Story = {
  args: {
    title: "Workspace access",
    description: "Review invitations and permissions.",
    variant: "filled",
    density: "comfortable",
    orientation: "vertical",
    inverted: false,
    eyebrow: "Administration",
    footer: "Updated today",
    headingLevel: 2,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Card {...args} />
    </div>
  ),
};

export const FilledComfortableVerticalLightBodyAndFooter: Story = {
  args: {
    title: "Workspace access",
    description: "Review invitations and permissions.",
    variant: "filled",
    density: "comfortable",
    orientation: "vertical",
    inverted: false,
    children: "Two pending invitations",
    footer: "Members only",
    headingLevel: 4,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Card {...args} />
    </div>
  ),
};

export const FilledComfortableVerticalLightLinkedComplete: Story = {
  args: {
    title: "Workspace access",
    description: "Review invitations and permissions.",
    variant: "filled",
    density: "comfortable",
    orientation: "vertical",
    inverted: false,
    href: "#access",
    eyebrow: "Administration",
    children: "Two pending invitations",
    footer: "Updated today",
    headingLevel: 3,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Card {...args} />
    </div>
  ),
};

export const FilledComfortableVerticalLightTitleOnly: Story = {
  args: {
    title: "Workspace access",
    description: undefined,
    variant: "filled",
    density: "comfortable",
    orientation: "vertical",
    inverted: false,
    headingLevel: 4,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Card {...args} />
    </div>
  ),
};

export const FilledComfortableVerticalInvertedLinkedHeading: Story = {
  args: {
    title: "Workspace access",
    description: "Review invitations and permissions.",
    variant: "filled",
    density: "comfortable",
    orientation: "vertical",
    inverted: true,
    href: "#access",
    headingLevel: 4,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Card {...args} />
    </div>
  ),
};

export const FilledComfortableVerticalInvertedEyebrowAndFooter: Story = {
  args: {
    title: "Workspace access",
    description: "Review invitations and permissions.",
    variant: "filled",
    density: "comfortable",
    orientation: "vertical",
    inverted: true,
    eyebrow: "Administration",
    footer: "Updated today",
    headingLevel: 2,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Card {...args} />
    </div>
  ),
};

export const FilledComfortableVerticalInvertedBodyAndFooter: Story = {
  args: {
    title: "Workspace access",
    description: "Review invitations and permissions.",
    variant: "filled",
    density: "comfortable",
    orientation: "vertical",
    inverted: true,
    children: "Two pending invitations",
    footer: "Members only",
    headingLevel: 4,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Card {...args} />
    </div>
  ),
};

export const FilledComfortableVerticalInvertedLinkedComplete: Story = {
  args: {
    title: "Workspace access",
    description: "Review invitations and permissions.",
    variant: "filled",
    density: "comfortable",
    orientation: "vertical",
    inverted: true,
    href: "#access",
    eyebrow: "Administration",
    children: "Two pending invitations",
    footer: "Updated today",
    headingLevel: 3,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Card {...args} />
    </div>
  ),
};

export const FilledComfortableVerticalInvertedTitleOnly: Story = {
  args: {
    title: "Workspace access",
    description: undefined,
    variant: "filled",
    density: "comfortable",
    orientation: "vertical",
    inverted: true,
    headingLevel: 4,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Card {...args} />
    </div>
  ),
};

export const FilledComfortableHorizontalLightLinkedHeading: Story = {
  args: {
    title: "Workspace access",
    description: "Review invitations and permissions.",
    variant: "filled",
    density: "comfortable",
    orientation: "horizontal",
    inverted: false,
    href: "#access",
    headingLevel: 4,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Card {...args} />
    </div>
  ),
};

export const FilledComfortableHorizontalLightEyebrowAndFooter: Story = {
  args: {
    title: "Workspace access",
    description: "Review invitations and permissions.",
    variant: "filled",
    density: "comfortable",
    orientation: "horizontal",
    inverted: false,
    eyebrow: "Administration",
    footer: "Updated today",
    headingLevel: 2,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Card {...args} />
    </div>
  ),
};

export const FilledComfortableHorizontalLightBodyAndFooter: Story = {
  args: {
    title: "Workspace access",
    description: "Review invitations and permissions.",
    variant: "filled",
    density: "comfortable",
    orientation: "horizontal",
    inverted: false,
    children: "Two pending invitations",
    footer: "Members only",
    headingLevel: 4,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Card {...args} />
    </div>
  ),
};

export const FilledComfortableHorizontalLightLinkedComplete: Story = {
  args: {
    title: "Workspace access",
    description: "Review invitations and permissions.",
    variant: "filled",
    density: "comfortable",
    orientation: "horizontal",
    inverted: false,
    href: "#access",
    eyebrow: "Administration",
    children: "Two pending invitations",
    footer: "Updated today",
    headingLevel: 3,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Card {...args} />
    </div>
  ),
};

export const FilledComfortableHorizontalLightTitleOnly: Story = {
  args: {
    title: "Workspace access",
    description: undefined,
    variant: "filled",
    density: "comfortable",
    orientation: "horizontal",
    inverted: false,
    headingLevel: 4,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Card {...args} />
    </div>
  ),
};

export const FilledComfortableHorizontalInvertedLinkedHeading: Story = {
  args: {
    title: "Workspace access",
    description: "Review invitations and permissions.",
    variant: "filled",
    density: "comfortable",
    orientation: "horizontal",
    inverted: true,
    href: "#access",
    headingLevel: 4,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Card {...args} />
    </div>
  ),
};

export const FilledComfortableHorizontalInvertedEyebrowAndFooter: Story = {
  args: {
    title: "Workspace access",
    description: "Review invitations and permissions.",
    variant: "filled",
    density: "comfortable",
    orientation: "horizontal",
    inverted: true,
    eyebrow: "Administration",
    footer: "Updated today",
    headingLevel: 2,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Card {...args} />
    </div>
  ),
};

export const FilledComfortableHorizontalInvertedBodyAndFooter: Story = {
  args: {
    title: "Workspace access",
    description: "Review invitations and permissions.",
    variant: "filled",
    density: "comfortable",
    orientation: "horizontal",
    inverted: true,
    children: "Two pending invitations",
    footer: "Members only",
    headingLevel: 4,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Card {...args} />
    </div>
  ),
};

export const FilledComfortableHorizontalInvertedLinkedComplete: Story = {
  args: {
    title: "Workspace access",
    description: "Review invitations and permissions.",
    variant: "filled",
    density: "comfortable",
    orientation: "horizontal",
    inverted: true,
    href: "#access",
    eyebrow: "Administration",
    children: "Two pending invitations",
    footer: "Updated today",
    headingLevel: 3,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Card {...args} />
    </div>
  ),
};

export const FilledComfortableHorizontalInvertedTitleOnly: Story = {
  args: {
    title: "Workspace access",
    description: undefined,
    variant: "filled",
    density: "comfortable",
    orientation: "horizontal",
    inverted: true,
    headingLevel: 4,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Card {...args} />
    </div>
  ),
};

export const FilledSpaciousVerticalLightLinkedHeading: Story = {
  args: {
    title: "Workspace access",
    description: "Review invitations and permissions.",
    variant: "filled",
    density: "spacious",
    orientation: "vertical",
    inverted: false,
    href: "#access",
    headingLevel: 4,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Card {...args} />
    </div>
  ),
};

export const FilledSpaciousVerticalLightEyebrowAndFooter: Story = {
  args: {
    title: "Workspace access",
    description: "Review invitations and permissions.",
    variant: "filled",
    density: "spacious",
    orientation: "vertical",
    inverted: false,
    eyebrow: "Administration",
    footer: "Updated today",
    headingLevel: 2,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Card {...args} />
    </div>
  ),
};

export const FilledSpaciousVerticalLightBodyAndFooter: Story = {
  args: {
    title: "Workspace access",
    description: "Review invitations and permissions.",
    variant: "filled",
    density: "spacious",
    orientation: "vertical",
    inverted: false,
    children: "Two pending invitations",
    footer: "Members only",
    headingLevel: 4,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Card {...args} />
    </div>
  ),
};

export const FilledSpaciousVerticalLightLinkedComplete: Story = {
  args: {
    title: "Workspace access",
    description: "Review invitations and permissions.",
    variant: "filled",
    density: "spacious",
    orientation: "vertical",
    inverted: false,
    href: "#access",
    eyebrow: "Administration",
    children: "Two pending invitations",
    footer: "Updated today",
    headingLevel: 3,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Card {...args} />
    </div>
  ),
};

export const FilledSpaciousVerticalLightTitleOnly: Story = {
  args: {
    title: "Workspace access",
    description: undefined,
    variant: "filled",
    density: "spacious",
    orientation: "vertical",
    inverted: false,
    headingLevel: 4,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Card {...args} />
    </div>
  ),
};

export const FilledSpaciousVerticalInvertedLinkedHeading: Story = {
  args: {
    title: "Workspace access",
    description: "Review invitations and permissions.",
    variant: "filled",
    density: "spacious",
    orientation: "vertical",
    inverted: true,
    href: "#access",
    headingLevel: 4,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Card {...args} />
    </div>
  ),
};

export const FilledSpaciousVerticalInvertedEyebrowAndFooter: Story = {
  args: {
    title: "Workspace access",
    description: "Review invitations and permissions.",
    variant: "filled",
    density: "spacious",
    orientation: "vertical",
    inverted: true,
    eyebrow: "Administration",
    footer: "Updated today",
    headingLevel: 2,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Card {...args} />
    </div>
  ),
};

export const FilledSpaciousVerticalInvertedBodyAndFooter: Story = {
  args: {
    title: "Workspace access",
    description: "Review invitations and permissions.",
    variant: "filled",
    density: "spacious",
    orientation: "vertical",
    inverted: true,
    children: "Two pending invitations",
    footer: "Members only",
    headingLevel: 4,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Card {...args} />
    </div>
  ),
};

export const FilledSpaciousVerticalInvertedLinkedComplete: Story = {
  args: {
    title: "Workspace access",
    description: "Review invitations and permissions.",
    variant: "filled",
    density: "spacious",
    orientation: "vertical",
    inverted: true,
    href: "#access",
    eyebrow: "Administration",
    children: "Two pending invitations",
    footer: "Updated today",
    headingLevel: 3,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Card {...args} />
    </div>
  ),
};

export const FilledSpaciousVerticalInvertedTitleOnly: Story = {
  args: {
    title: "Workspace access",
    description: undefined,
    variant: "filled",
    density: "spacious",
    orientation: "vertical",
    inverted: true,
    headingLevel: 4,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Card {...args} />
    </div>
  ),
};

export const FilledSpaciousHorizontalLightLinkedHeading: Story = {
  args: {
    title: "Workspace access",
    description: "Review invitations and permissions.",
    variant: "filled",
    density: "spacious",
    orientation: "horizontal",
    inverted: false,
    href: "#access",
    headingLevel: 4,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Card {...args} />
    </div>
  ),
};

export const FilledSpaciousHorizontalLightEyebrowAndFooter: Story = {
  args: {
    title: "Workspace access",
    description: "Review invitations and permissions.",
    variant: "filled",
    density: "spacious",
    orientation: "horizontal",
    inverted: false,
    eyebrow: "Administration",
    footer: "Updated today",
    headingLevel: 2,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Card {...args} />
    </div>
  ),
};

export const FilledSpaciousHorizontalLightBodyAndFooter: Story = {
  args: {
    title: "Workspace access",
    description: "Review invitations and permissions.",
    variant: "filled",
    density: "spacious",
    orientation: "horizontal",
    inverted: false,
    children: "Two pending invitations",
    footer: "Members only",
    headingLevel: 4,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Card {...args} />
    </div>
  ),
};

export const FilledSpaciousHorizontalLightLinkedComplete: Story = {
  args: {
    title: "Workspace access",
    description: "Review invitations and permissions.",
    variant: "filled",
    density: "spacious",
    orientation: "horizontal",
    inverted: false,
    href: "#access",
    eyebrow: "Administration",
    children: "Two pending invitations",
    footer: "Updated today",
    headingLevel: 3,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Card {...args} />
    </div>
  ),
};

export const FilledSpaciousHorizontalLightTitleOnly: Story = {
  args: {
    title: "Workspace access",
    description: undefined,
    variant: "filled",
    density: "spacious",
    orientation: "horizontal",
    inverted: false,
    headingLevel: 4,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Card {...args} />
    </div>
  ),
};

export const FilledSpaciousHorizontalInvertedLinkedHeading: Story = {
  args: {
    title: "Workspace access",
    description: "Review invitations and permissions.",
    variant: "filled",
    density: "spacious",
    orientation: "horizontal",
    inverted: true,
    href: "#access",
    headingLevel: 4,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Card {...args} />
    </div>
  ),
};

export const FilledSpaciousHorizontalInvertedEyebrowAndFooter: Story = {
  args: {
    title: "Workspace access",
    description: "Review invitations and permissions.",
    variant: "filled",
    density: "spacious",
    orientation: "horizontal",
    inverted: true,
    eyebrow: "Administration",
    footer: "Updated today",
    headingLevel: 2,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Card {...args} />
    </div>
  ),
};

export const FilledSpaciousHorizontalInvertedBodyAndFooter: Story = {
  args: {
    title: "Workspace access",
    description: "Review invitations and permissions.",
    variant: "filled",
    density: "spacious",
    orientation: "horizontal",
    inverted: true,
    children: "Two pending invitations",
    footer: "Members only",
    headingLevel: 4,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Card {...args} />
    </div>
  ),
};

export const FilledSpaciousHorizontalInvertedLinkedComplete: Story = {
  args: {
    title: "Workspace access",
    description: "Review invitations and permissions.",
    variant: "filled",
    density: "spacious",
    orientation: "horizontal",
    inverted: true,
    href: "#access",
    eyebrow: "Administration",
    children: "Two pending invitations",
    footer: "Updated today",
    headingLevel: 3,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Card {...args} />
    </div>
  ),
};

export const FilledSpaciousHorizontalInvertedTitleOnly: Story = {
  args: {
    title: "Workspace access",
    description: undefined,
    variant: "filled",
    density: "spacious",
    orientation: "horizontal",
    inverted: true,
    headingLevel: 4,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Card {...args} />
    </div>
  ),
};
