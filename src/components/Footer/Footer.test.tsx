import { configure, takeSnapshot } from "@chromatic-com/vitest";
import { describe, expect, test, vi } from "vitest";
import { renderScenario } from "../../test-setup";
import { theme } from "../../tokens/theme";
import Footer, { type FooterProps } from "./Footer";
import { footerScenarios } from "./Footer.scenarios";

configure({ title: "src/components/Footer/Footer" });

type FooterScenario = FooterProps & {
  label: string;
  name: string;
  description: string;
  pageColor?: string;
};

const scenarios: FooterScenario[] = [
  {
    name: "Default",
    color: "#1f2937",
    label: "© 2025 Company Name. All rights reserved.",
    description: "This is sample page content. Scroll down to see the footer.",
  },
  {
    name: "CustomColor",
    color: "#1e40af",
    label: "© 2025 Blue Corp. All rights reserved.",
    description: "Footer with custom blue background.",
  },
  {
    name: "GreenColor",
    color: "#047857",
    label: "© 2025 Green Solutions. All rights reserved.",
    description: "Footer with custom green background.",
  },
  {
    name: "Inverted",
    color: "#ffffff",
    label: "© 2025 Light Theme Inc. All rights reserved.",
    description: "Dark page content with inverted footer (light background).",
    pageColor: "#1f2937",
    inverted: true,
  },
  {
    name: "WithLinks",
    color: "#1f2937",
    label: "© 2025 Acme Corporation. All rights reserved.",
    description: "Footer with navigation links.",
    children: ["About Us", "Contact", "Privacy Policy", "Terms of Service", "Careers"],
  },
  {
    name: "ManyLinks",
    color: "#1f2937",
    label: "© 2025 Global Corp. All rights reserved.",
    description: "Footer with multiple navigation links.",
    children: ["Home", "About", "Services", "Products", "Blog", "Contact", "Support", "FAQ", "Privacy", "Terms"],
  },
  {
    name: "WithCallback",
    color: "#7c3aed",
    label: "© 2025 Interactive Inc. All rights reserved.",
    description: "Click on footer links to trigger callback.",
    children: ["Help Center", "Documentation", "API", "Status"],
  },
  {
    name: "InvertedWithLinks",
    color: "#ffffff",
    label: "© 2025 Modern App. All rights reserved.",
    description: "Dark theme with inverted footer and links.",
    pageColor: "#111827",
    inverted: true,
    children: ["Features", "Pricing", "Blog", "Support"],
  },
];

describe("Footer", () => {
  test.for(scenarios)("$name", async ({
    name, description, pageColor = "#f9fafb", children = [], ...props
  }) => {
    const onLinkClick = vi.fn();
    const screen = await renderScenario(
      <div css={{ minHeight: "400px", display: "flex", flexDirection: "column" }}>
        <div css={{ flex: 1, padding: "32px", backgroundColor: pageColor }}>
          <h1 css={{ color: props.inverted ? "#ffffff" : "#1f2937" }}>Page Content</h1>
          <p css={{ color: props.inverted ? "#d1d5db" : "#6b7280" }}>{description}</p>
        </div>
        <Footer {...props} onLinkClick={onLinkClick}>{children}</Footer>
      </div>,
      "fullscreen",
    );
    const footer = screen.getByRole("contentinfo");
    await expect.element(footer.getByText(props.label, { exact: true })).toBeVisible();
    for (const link of children) {
      await expect.element(footer.getByText(link, { exact: true })).toBeVisible();
    }
    await takeSnapshot(`Footer - ${name}`);

    if (name === "WithCallback") {
      await footer.getByText("Documentation", { exact: true }).click();
      expect(onLinkClick).toHaveBeenCalledExactlyOnceWith("Documentation");
    }
  });
});

const variants = Object.entries(footerScenarios)
  .map(([name, scenario]) => ({ name, ...scenario }));

test.for(variants)("$name", async ({ name, args, narrow }) => {
  const onLinkClick = vi.fn();
  const example = <Footer {...args} onLinkClick={onLinkClick} />;
  const screen = await renderScenario(
    narrow ? <div css={{ width: 360, maxWidth: "100%" }}>{example}</div> : example,
    "fullscreen",
  );
  const footer = screen.getByRole("contentinfo");
  await expect.element(footer.getByText(args.label, { exact: true })).toBeVisible();
  await expect.element(footer).toHaveStyle({
    backgroundColor: args.inverted ? theme.color.white : args.color ?? theme.color.yellow400,
    width: narrow ? "360px" : getComputedStyle(screen.container).width,
  });
  const navigation = footer.getByRole("navigation", { name: "Footer navigation" });
  if (args.children.length) {
    expect(navigation.getByRole("button").elements()).toHaveLength(args.children.length);
    for (const link of args.children) {
      await expect.element(navigation.getByRole("button", { name: link, exact: true })).toBeVisible();
    }
  } else {
    await expect.element(navigation).not.toBeInTheDocument();
  }
  await takeSnapshot(`Footer - ${name}`);

  if (args.children.length) {
    await navigation.getByRole("button", { name: args.children[0], exact: true }).click();
    expect(onLinkClick).toHaveBeenCalledExactlyOnceWith(args.children[0]);
  }
});
