import type { FooterProps } from "./Footer";

const contexts = {
  Agency: ["Groundwork",["About","Careers","Contact"]],
  Library: ["City Library",["Accessibility","Opening hours","Borrowing"]],
  Business: ["Atlas Systems",["Support"]],
  Editorial: ["Daily Ledger",["News","Culture","Science","Privacy","Terms","Advertise","Contact"]],
  Research: ["Data Commons",["API docs","Data license","Downloads"]],
  Studio: ["North Studio",[]],
  Marketplace: ["Market Yard",["Sellers","Orders","Shipping","Refunds","Help"]],
} satisfies Record<string, [string, string[]]>;

function example(
  context: keyof typeof contexts,
  variant: "standard" | "inverted" | "slate" | "blue" | "narrow" | "green",
) {
  const [brand, actions] = contexts[context];
  const colors = { standard: undefined, inverted: undefined, slate: "#1e293b", blue: "#1e40af", narrow: undefined, green: "#065f46" };
  return {
    args: {
      label: `© 2025 ${brand}`,
      children: actions,
      inverted: variant === "inverted",
      ...(colors[variant] ? { color: colors[variant] } : {}),
    } satisfies FooterProps,
    narrow: variant === "narrow",
  };
}

export const footerScenarios = {
  AgencyStandard: example("Agency", "standard"),
  AgencyInverted: example("Agency", "inverted"),
  AgencySlate: example("Agency", "slate"),
  AgencyBlue: example("Agency", "blue"),
  AgencyNarrow: example("Agency", "narrow"),
  AgencyGreen: example("Agency", "green"),
  LibraryStandard: example("Library", "standard"),
  LibraryInverted: example("Library", "inverted"),
  LibrarySlate: example("Library", "slate"),
  LibraryBlue: example("Library", "blue"),
  LibraryNarrow: example("Library", "narrow"),
  LibraryGreen: example("Library", "green"),
  BusinessStandard: example("Business", "standard"),
  BusinessInverted: example("Business", "inverted"),
  BusinessSlate: example("Business", "slate"),
  BusinessBlue: example("Business", "blue"),
  BusinessNarrow: example("Business", "narrow"),
  BusinessGreen: example("Business", "green"),
  EditorialStandard: example("Editorial", "standard"),
  EditorialInverted: example("Editorial", "inverted"),
  EditorialSlate: example("Editorial", "slate"),
  EditorialBlue: example("Editorial", "blue"),
  EditorialNarrow: example("Editorial", "narrow"),
  EditorialGreen: example("Editorial", "green"),
  ResearchStandard: example("Research", "standard"),
  ResearchInverted: example("Research", "inverted"),
  ResearchSlate: example("Research", "slate"),
  ResearchBlue: example("Research", "blue"),
  ResearchNarrow: example("Research", "narrow"),
  ResearchGreen: example("Research", "green"),
  StudioStandard: example("Studio", "standard"),
  StudioInverted: example("Studio", "inverted"),
  StudioSlate: example("Studio", "slate"),
  StudioBlue: example("Studio", "blue"),
  StudioNarrow: example("Studio", "narrow"),
  StudioGreen: example("Studio", "green"),
  MarketplaceStandard: example("Marketplace", "standard"),
  MarketplaceInverted: example("Marketplace", "inverted"),
  MarketplaceSlate: example("Marketplace", "slate"),
  MarketplaceBlue: example("Marketplace", "blue"),
  MarketplaceNarrow: example("Marketplace", "narrow"),
  MarketplaceGreen: example("Marketplace", "green"),
};
