import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";
import Accordion from "./Accordion";

const meta = {
  title: "Components/Accordion",
  component: Accordion,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  decorators: [
    (Story) => (
      <div style={{ margin: "3em" }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Accordion>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => (
    <Accordion
      {...args}
      items={[
        {
          title: "What is React?",
          content:
            "React is a JavaScript library for building user interfaces. It lets you create reusable components that manage their own state.",
        },
      ]}
    />
  ),
};

export const MultipleItems: Story = {
  render: (args) => (
    <Accordion
      {...args}
      items={[
        {
          title: "What is React?",
          content:
            "React is a JavaScript library for building user interfaces. It lets you create reusable components that manage their own state.",
        },
        {
          title: "What is Ark UI?",
          content:
            "Ark UI is a headless UI library that provides accessible and customizable components for React, Vue, and Solid applications.",
        },
        {
          title: "What is Storybook?",
          content:
            "Storybook is a tool for developing UI components in isolation. It makes building stunning UIs organized and efficient.",
        },
        {
          title: "What is TypeScript?",
          content:
            "TypeScript is a typed superset of JavaScript that compiles to plain JavaScript. It adds optional static typing to the language.",
        },
      ]}
    />
  ),
};

export const Inverted: Story = {
  args: {
    inverted: true,
  },
  render: (args) => (
    <Accordion
      {...args}
      items={[
        {
          title: "What is React?",
          content:
            "React is a JavaScript library for building user interfaces. It lets you create reusable components that manage their own state.",
        },
        {
          title: "What is Ark UI?",
          content:
            "Ark UI is a headless UI library that provides accessible and customizable components for React, Vue, and Solid applications.",
        },
        {
          title: "What is Storybook?",
          content:
            "Storybook is a tool for developing UI components in isolation. It makes building stunning UIs organized and efficient.",
        },
      ]}
    />
  ),
  parameters: {
    backgrounds: { default: "dark" },
  },
};

export const InvertedSingleItem: Story = {
  args: {
    inverted: true,
  },
  render: (args) => (
    <Accordion
      {...args}
      items={[
        {
          title: "Dark Mode Example",
          content:
            "This accordion is displayed with inverted colors suitable for dark backgrounds.",
        },
      ]}
    />
  ),
  parameters: {
    backgrounds: { default: "dark" },
  },
};

export const LongContent: Story = {
  render: (args) => (
    <Accordion
      {...args}
      items={[
        {
          title: "Getting Started with Accordion",
          content:
            "The accordion component is a vertically stacked set of interactive headings that each reveal a section of content. Users can expand and collapse these sections to show or hide information. This pattern is commonly used in FAQs, documentation, and settings panels where you want to progressively disclose information to avoid overwhelming users with too much content at once.",
        },
        {
          title: "Accessibility Features",
          content:
            "Our accordion implementation follows ARIA best practices, including proper keyboard navigation with arrow keys, home/end key support, and correct ARIA attributes for screen readers. Each accordion item has appropriate aria-expanded states and role attributes.",
        },
      ]}
    />
  ),
};

export const ManyItems: Story = {
  render: (args) => (
    <Accordion
      {...args}
      items={[
        { title: "Section 1", content: "Content for section 1" },
        { title: "Section 2", content: "Content for section 2" },
        { title: "Section 3", content: "Content for section 3" },
        { title: "Section 4", content: "Content for section 4" },
        { title: "Section 5", content: "Content for section 5" },
        { title: "Section 6", content: "Content for section 6" },
        { title: "Section 7", content: "Content for section 7" },
        { title: "Section 8", content: "Content for section 8" },
      ]}
    />
  ),
};

// Prop permutations
export const LightSingleSection: Story = {
  args: {
    items: [
      {
        title: "Shipping details",
        content: "Orders ship on weekdays.",
      },
    ],
    inverted: false,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Accordion {...args} />
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getAllByRole("button")[0];
    await expect(trigger).toHaveAttribute("aria-expanded", "true");
    await userEvent.click(trigger);
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.keyboard("{Enter}");
    await expect(trigger).toHaveAttribute("aria-expanded", "true");
  },
};

export const LightMultipleSections: Story = {
  args: {
    items: [
      {
        title: "Shipping details",
        content: "Orders ship on weekdays.",
      },
      {
        title: "Returns",
        content: "Start a return from your order history.",
      },
    ],
    inverted: false,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Accordion {...args} />
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getAllByRole("button")[1];
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
    await expect(trigger).toHaveAttribute("aria-expanded", "true");
    await userEvent.keyboard("{Enter}");
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
  },
};

export const LightLongHeading: Story = {
  args: {
    items: [
      {
        title: "How do I update a shipping address after an order has been placed?",
        content: "Open your order and contact the support team.",
      },
      {
        title: "Order status",
        content: "Check the latest tracking update.",
      },
    ],
    inverted: false,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Accordion {...args} />
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getAllByRole("button")[1];
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
    await expect(trigger).toHaveAttribute("aria-expanded", "true");
    await userEvent.keyboard("{Enter}");
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
  },
};

export const InvertedSingleSection: Story = {
  args: {
    items: [
      {
        title: "Shipping details",
        content: "Orders ship on weekdays.",
      },
    ],
    inverted: true,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Accordion {...args} />
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getAllByRole("button")[0];
    await expect(trigger).toHaveAttribute("aria-expanded", "true");
    await userEvent.click(trigger);
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.keyboard("{Enter}");
    await expect(trigger).toHaveAttribute("aria-expanded", "true");
  },
};

export const InvertedMultipleSections: Story = {
  args: {
    items: [
      {
        title: "Shipping details",
        content: "Orders ship on weekdays.",
      },
      {
        title: "Returns",
        content: "Start a return from your order history.",
      },
    ],
    inverted: true,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Accordion {...args} />
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getAllByRole("button")[1];
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
    await expect(trigger).toHaveAttribute("aria-expanded", "true");
    await userEvent.keyboard("{Enter}");
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
  },
};

export const InvertedLongHeading: Story = {
  args: {
    items: [
      {
        title: "How do I update a shipping address after an order has been placed?",
        content: "Open your order and contact the support team.",
      },
      {
        title: "Order status",
        content: "Check the latest tracking update.",
      },
    ],
    inverted: true,
  },
  render: (args) => (
    <div css={{
      boxSizing: "border-box",
      width: "min(28rem, calc(100vw - 3rem))",
      padding: 16,
      background: args.inverted ? "#1e293b" : undefined,
    }}>
      <Accordion {...args} />
    </div>
  ),
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getAllByRole("button")[1];
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(trigger);
    await expect(trigger).toHaveAttribute("aria-expanded", "true");
    await userEvent.keyboard("{Enter}");
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
  },
};
