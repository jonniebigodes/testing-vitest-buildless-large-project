import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";
import Footer from "./Footer";
import { footerScenarios } from "./Footer.scenarios";

const meta = {
  title: "Components/Footer",
  component: Footer,
  parameters: {
    layout: "fullscreen",
  },
  tags: ["autodocs"],
  argTypes: {
    color: {
      control: "color",
      description: "Background color of the footer",
    },
    label: {
      control: "text",
      description: "Label text displayed in the footer",
    },
    children: {
      control: "object",
      description: "Array of link labels to populate the footer",
    },
    inverted: {
      control: "boolean",
      description: "Renders the footer in inverted colors",
    },
    onLinkClick: {
      description: "Callback when a link is clicked",
    },
  },
  args: {
    onLinkClick: fn(),
  },
} satisfies Meta<typeof Footer>;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * Default footer with dark background and copyright text
 */
export const Default: Story = {
  args: {
    color: "#1f2937",
    label: "© 2025 Company Name. All rights reserved.",
    children: [],
    inverted: false,
  },
  render: (args) => (
    <div
      css={{ minHeight: "400px", display: "flex", flexDirection: "column" }}
    >
      <div css={{ flex: 1, padding: "32px", backgroundColor: "#f9fafb" }}>
        <h1 css={{ color: "#1f2937" }}>Page Content</h1>
        <p css={{ color: "#6b7280" }}>
          This is sample page content. Scroll down to see the footer.
        </p>
      </div>
      <Footer {...args} />
    </div>
  ),
};

/**
 * Footer with custom blue color
 */
export const CustomColor: Story = {
  args: {
    color: "#1e40af",
    label: "© 2025 Blue Corp. All rights reserved.",
    children: [],
    inverted: false,
  },
  render: (args) => (
    <div
      css={{ minHeight: "400px", display: "flex", flexDirection: "column" }}
    >
      <div css={{ flex: 1, padding: "32px", backgroundColor: "#f9fafb" }}>
        <h1 css={{ color: "#1f2937" }}>Page Content</h1>
        <p css={{ color: "#6b7280" }}>
          Footer with custom blue background.
        </p>
      </div>
      <Footer {...args} />
    </div>
  ),
};

/**
 * Footer with custom green color
 */
export const GreenColor: Story = {
  args: {
    color: "#047857",
    label: "© 2025 Green Solutions. All rights reserved.",
    children: [],
    inverted: false,
  },
  render: (args) => (
    <div
      css={{ minHeight: "400px", display: "flex", flexDirection: "column" }}
    >
      <div css={{ flex: 1, padding: "32px", backgroundColor: "#f9fafb" }}>
        <h1 css={{ color: "#1f2937" }}>Page Content</h1>
        <p css={{ color: "#6b7280" }}>
          Footer with custom green background.
        </p>
      </div>
      <Footer {...args} />
    </div>
  ),
};

/**
 * Footer with inverted colors (light background)
 */
export const Inverted: Story = {
  args: {
    color: "#ffffff",
    label: "© 2025 Light Theme Inc. All rights reserved.",
    children: [],
    inverted: true,
  },
  render: (args) => (
    <div
      css={{ minHeight: "400px", display: "flex", flexDirection: "column" }}
    >
      <div css={{ flex: 1, padding: "32px", backgroundColor: "#1f2937" }}>
        <h1 css={{ color: "#ffffff" }}>Page Content</h1>
        <p css={{ color: "#d1d5db" }}>
          Dark page content with inverted footer (light background).
        </p>
      </div>
      <Footer {...args} />
    </div>
  ),
};

/**
 * Footer with links populated
 */
export const WithLinks: Story = {
  args: {
    color: "#1f2937",
    label: "© 2025 Acme Corporation. All rights reserved.",
    children: [
      "About Us",
      "Contact",
      "Privacy Policy",
      "Terms of Service",
      "Careers",
    ],
    inverted: false,
  },
  render: (args) => (
    <div
      css={{ minHeight: "400px", display: "flex", flexDirection: "column" }}
    >
      <div css={{ flex: 1, padding: "32px", backgroundColor: "#f9fafb" }}>
        <h1 css={{ color: "#1f2937" }}>Page Content</h1>
        <p css={{ color: "#6b7280" }}>
          Footer with navigation links.
        </p>
      </div>
      <Footer {...args} />
    </div>
  ),
};

/**
 * Footer with many links
 */
export const ManyLinks: Story = {
  args: {
    color: "#1f2937",
    label: "© 2025 Global Corp. All rights reserved.",
    children: [
      "Home",
      "About",
      "Services",
      "Products",
      "Blog",
      "Contact",
      "Support",
      "FAQ",
      "Privacy",
      "Terms",
    ],
    inverted: false,
  },
  render: (args) => (
    <div
      css={{ minHeight: "400px", display: "flex", flexDirection: "column" }}
    >
      <div css={{ flex: 1, padding: "32px", backgroundColor: "#f9fafb" }}>
        <h1 css={{ color: "#1f2937" }}>Page Content</h1>
        <p css={{ color: "#6b7280" }}>
          Footer with multiple navigation links.
        </p>
      </div>
      <Footer {...args} />
    </div>
  ),
};

/**
 * Footer with links and custom callback
 */
export const WithCallback: Story = {
  args: {
    color: "#7c3aed",
    label: "© 2025 Interactive Inc. All rights reserved.",
    children: ["Help Center", "Documentation", "API", "Status"],
    inverted: false,
    onLinkClick: fn((link) => {
      alert(`Clicked: ${link}`);
    }),
  },
  render: (args) => (
    <div
      css={{ minHeight: "400px", display: "flex", flexDirection: "column" }}
    >
      <div css={{ flex: 1, padding: "32px", backgroundColor: "#f9fafb" }}>
        <h1 css={{ color: "#1f2937" }}>Page Content</h1>
        <p css={{ color: "#6b7280" }}>
          Click on footer links to trigger callback.
        </p>
      </div>
      <Footer {...args} />
    </div>
  ),
};

/**
 * Inverted footer with links
 */
export const InvertedWithLinks: Story = {
  args: {
    color: "#ffffff",
    label: "© 2025 Modern App. All rights reserved.",
    children: ["Features", "Pricing", "Blog", "Support"],
    inverted: true,
  },
  render: (args) => (
    <div
      css={{ minHeight: "400px", display: "flex", flexDirection: "column" }}
    >
      <div
        css={{
          flex: 1,
          padding: "32px",
          backgroundColor: "#111827",
        }}
      >
        <h1 css={{ color: "#ffffff" }}>Page Content</h1>
        <p css={{ color: "#d1d5db" }}>
          Dark theme with inverted footer and links.
        </p>
      </div>
      <Footer {...args} />
    </div>
  ),
};

const narrow: Story["render"] = (args) => (
  <div css={{ width: 360, maxWidth: "100%" }}>
    <Footer {...args} />
  </div>
);

export const AgencyStandard: Story = { args: footerScenarios.AgencyStandard.args };
export const AgencyInverted: Story = { args: footerScenarios.AgencyInverted.args };
export const AgencySlate: Story = { args: footerScenarios.AgencySlate.args };
export const AgencyBlue: Story = { args: footerScenarios.AgencyBlue.args };
export const AgencyNarrow: Story = { args: footerScenarios.AgencyNarrow.args, render: narrow };
export const AgencyGreen: Story = { args: footerScenarios.AgencyGreen.args };
export const LibraryStandard: Story = { args: footerScenarios.LibraryStandard.args };
export const LibraryInverted: Story = { args: footerScenarios.LibraryInverted.args };
export const LibrarySlate: Story = { args: footerScenarios.LibrarySlate.args };
export const LibraryBlue: Story = { args: footerScenarios.LibraryBlue.args };
export const LibraryNarrow: Story = { args: footerScenarios.LibraryNarrow.args, render: narrow };
export const LibraryGreen: Story = { args: footerScenarios.LibraryGreen.args };
export const BusinessStandard: Story = { args: footerScenarios.BusinessStandard.args };
export const BusinessInverted: Story = { args: footerScenarios.BusinessInverted.args };
export const BusinessSlate: Story = { args: footerScenarios.BusinessSlate.args };
export const BusinessBlue: Story = { args: footerScenarios.BusinessBlue.args };
export const BusinessNarrow: Story = { args: footerScenarios.BusinessNarrow.args, render: narrow };
export const BusinessGreen: Story = { args: footerScenarios.BusinessGreen.args };
export const EditorialStandard: Story = { args: footerScenarios.EditorialStandard.args };
export const EditorialInverted: Story = { args: footerScenarios.EditorialInverted.args };
export const EditorialSlate: Story = { args: footerScenarios.EditorialSlate.args };
export const EditorialBlue: Story = { args: footerScenarios.EditorialBlue.args };
export const EditorialNarrow: Story = { args: footerScenarios.EditorialNarrow.args, render: narrow };
export const EditorialGreen: Story = { args: footerScenarios.EditorialGreen.args };
export const ResearchStandard: Story = { args: footerScenarios.ResearchStandard.args };
export const ResearchInverted: Story = { args: footerScenarios.ResearchInverted.args };
export const ResearchSlate: Story = { args: footerScenarios.ResearchSlate.args };
export const ResearchBlue: Story = { args: footerScenarios.ResearchBlue.args };
export const ResearchNarrow: Story = { args: footerScenarios.ResearchNarrow.args, render: narrow };
export const ResearchGreen: Story = { args: footerScenarios.ResearchGreen.args };
export const StudioStandard: Story = { args: footerScenarios.StudioStandard.args };
export const StudioInverted: Story = { args: footerScenarios.StudioInverted.args };
export const StudioSlate: Story = { args: footerScenarios.StudioSlate.args };
export const StudioBlue: Story = { args: footerScenarios.StudioBlue.args };
export const StudioNarrow: Story = { args: footerScenarios.StudioNarrow.args, render: narrow };
export const StudioGreen: Story = { args: footerScenarios.StudioGreen.args };
export const MarketplaceStandard: Story = { args: footerScenarios.MarketplaceStandard.args };
export const MarketplaceInverted: Story = { args: footerScenarios.MarketplaceInverted.args };
export const MarketplaceSlate: Story = { args: footerScenarios.MarketplaceSlate.args };
export const MarketplaceBlue: Story = { args: footerScenarios.MarketplaceBlue.args };
export const MarketplaceNarrow: Story = { args: footerScenarios.MarketplaceNarrow.args, render: narrow };
export const MarketplaceGreen: Story = { args: footerScenarios.MarketplaceGreen.args };
