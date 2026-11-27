import { configure, takeSnapshot } from "@chromatic-com/vitest";
import { describe, expect, test } from "vitest";
import { renderScenario } from "../../test-setup";
import Accordion, { type AccordionItem } from "./Accordion";

configure({ title: "PolarizedAccordion" });

const faqs: AccordionItem[] = [
  {
    title: "What is React?",
    content: "React is a JavaScript library for building user interfaces. It lets you create reusable components that manage their own state.",
  },
  {
    title: "What is Ark UI?",
    content: "Ark UI is a headless UI library that provides accessible and customizable components for React, Vue, and Solid applications.",
  },
  {
    title: "What is Storybook?",
    content: "Storybook is a tool for developing UI components in isolation. It makes building stunning UIs organized and efficient.",
  },
  {
    title: "What is TypeScript?",
    content: "TypeScript is a typed superset of JavaScript that compiles to plain JavaScript. It adds optional static typing to the language.",
  },
];

const longContent: AccordionItem[] = [
  {
    title: "Getting Started with Accordion",
    content: "The accordion component is a vertically stacked set of interactive headings that each reveal a section of content. Users can expand and collapse these sections to show or hide information. This pattern is commonly used in FAQs, documentation, and settings panels where you want to progressively disclose information to avoid overwhelming users with too much content at once.",
  },
  {
    title: "Accessibility Features",
    content: "Our accordion implementation follows ARIA best practices, including proper keyboard navigation with arrow keys, home/end key support, and correct ARIA attributes for screen readers. Each accordion item has appropriate aria-expanded states and role attributes.",
  },
];

describe("Accordion", () => {
  test.for([
    { name: "Default", items: faqs.slice(0, 1) },
    { name: "MultipleItems", items: faqs },
    { name: "Inverted", items: faqs.slice(0, 3), inverted: true },
    {
      name: "InvertedSingleItem",
      items: [{
        title: "Dark Mode Example",
        content: "This accordion is displayed with inverted colors suitable for dark backgrounds.",
      }],
      inverted: true,
    },
    { name: "LongContent", items: longContent },
    {
      name: "ManyItems",
      items: Array.from({ length: 8 }, (_, index) => ({
        title: `Section ${index + 1}`,
        content: `Content for section ${index + 1}`,
      })),
    },
  ])("$name", async ({ name, items, inverted }) => {
    const screen = await renderScenario(
      <div style={{ margin: "3em" }}>
        <Accordion items={items} inverted={inverted} />
      </div>,
      "centered",
    );
    for (const { title } of items) {
      await expect.element(screen.getByRole("button", { name: `${title} ▼` })).toBeVisible();
    }
    await expect.element(screen.getByText(items[0].content)).toBeVisible();
    await takeSnapshot(`Accordion - ${name}`);

    if (items.length > 1) {
      const second = screen.getByRole("button", { name: `${items[1].title} ▼` });
      await expect.element(second).toHaveAttribute("aria-expanded", "false");
      await second.click();
      await expect.element(screen.getByText(items[1].content)).toBeVisible();
    }
  });
});
