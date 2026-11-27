import type { BreadcrumbProps } from "./Breadcrumb";

export const scenarios = {
  Default: {
    items: [
      { label: "Home", href: "/" },
      { label: "Docs", href: "/docs" },
      { label: "Getting started" },
    ],
  },
  SingleCurrentPage: { items: [{ label: "Overview" }] },
  SingleCurrentLink: { items: [{ label: "Dashboard", href: "/dashboard" }] },
  TwoLevels: { items: [{ label: "Home", href: "/" }, { label: "Support" }] },
  FourLevels: {
    items: [
      { label: "Home", href: "/" },
      { label: "Workspaces", href: "/workspaces" },
      { label: "Design team", href: "/workspaces/design" },
      { label: "Projects" },
    ],
  },
  FiveLevels: {
    items: [
      { label: "Home", href: "/" },
      { label: "Shop", href: "/shop" },
      { label: "Clothing", href: "/shop/clothing" },
      { label: "Jackets", href: "/shop/clothing/jackets" },
      { label: "Rain jackets" },
    ],
  },
  SixLevels: {
    items: [
      { label: "Home", href: "/" },
      { label: "Help center", href: "/help" },
      { label: "Workspace", href: "/help/workspace" },
      { label: "Security", href: "/help/security" },
      { label: "Single sign-on", href: "/help/sso" },
      { label: "Troubleshooting" },
    ],
  },
  MixedAncestorLinks: {
    items: [
      { label: "Home", href: "/" },
      { label: "Archived projects" },
      { label: "2025", href: "/archive/2025" },
      { label: "Templates" },
    ],
  },
  PlainTextPath: {
    items: [{ label: "Earth" }, { label: "Europe" }, { label: "Portugal" }, { label: "Lisbon" }],
  },
  CurrentPageLink: {
    items: [
      { label: "Home", href: "/" },
      { label: "Account", href: "/account" },
      { label: "Profile", href: "/account/profile" },
    ],
  },
  RelativeLink: { items: [{ label: "Library", href: "./library" }, { label: "Reading list" }] },
  FragmentLink: { items: [{ label: "Guide", href: "#guide" }, { label: "Chapter 3" }] },
  QueryStringLink: {
    items: [
      { label: "Home", href: "/" },
      { label: "Search results", href: "/search?q=paper&sort=date" },
      { label: "Project Notes" },
    ],
  },
  EncodedLink: {
    items: [
      { label: "Home", href: "/" },
      { label: "São Paulo", href: "/cities/S%C3%A3o%20Paulo" },
      { label: "Neighborhood guides" },
    ],
  },
  ExternalAncestor: {
    items: [
      { label: "Reference", href: "https://example.com/reference" },
      { label: "Integration guide" },
    ],
  },
  RepeatedAncestorLabels: {
    items: [
      { label: "Overview", href: "/" },
      { label: "Overview", href: "/workspace" },
      { label: "Data export" },
    ],
  },
  RepeatedCurrentLabel: {
    items: [
      { label: "Home", href: "/" },
      { label: "Reports", href: "/reports" },
      { label: "Reports" },
    ],
  },
  NamedNavigation: {
    items: [
      { label: "Home", href: "/" },
      { label: "Account", href: "/account" },
      { label: "Billing" },
    ],
    label: "Account location",
  },
  NamedFilePath: {
    items: [
      { label: "Files", href: "/files" },
      { label: "Shared", href: "/files/shared" },
      { label: "Release notes" },
    ],
    label: "File location",
  },
  SlashSeparator: {
    items: [
      { label: "Home", href: "/" },
      { label: "Docs", href: "/docs" },
      { label: "Getting started" },
    ],
    separator: "slash",
  },
  SlashDeepPath: {
    items: [
      { label: "Home", href: "/" },
      { label: "Workspaces", href: "/workspaces" },
      { label: "Design team", href: "/workspaces/design" },
      { label: "Projects" },
    ],
    separator: "slash",
  },
  SlashSingleItem: { items: [{ label: "System status" }], separator: "slash" },
  SlashCurrentLink: {
    items: [
      { label: "Home", href: "/" },
      { label: "Archive", href: "/archive" },
      { label: "March", href: "/archive/march" },
    ],
    separator: "slash",
  },
  DotSeparator: {
    items: [
      { label: "Home", href: "/" },
      { label: "Docs", href: "/docs" },
      { label: "Getting started" },
    ],
    separator: "dot",
  },
  DotDeepPath: {
    items: [
      { label: "Home", href: "/" },
      { label: "Workspaces", href: "/workspaces" },
      { label: "Design team", href: "/workspaces/design" },
      { label: "Projects" },
    ],
    separator: "dot",
  },
  DotCurrentPageLink: {
    items: [
      { label: "Home", href: "/" },
      { label: "Patio furniture", href: "/shop/patio" },
      { label: "Accessories", href: "/shop/patio/accessories" },
    ],
    separator: "dot",
  },
  DotPlainText: {
    items: [
      { label: "Engineering" },
      { label: "Quality assurance" },
      { label: "Vitest reports" },
    ],
    separator: "dot",
  },
  Small: {
    items: [
      { label: "Home", href: "/" },
      { label: "Docs", href: "/docs" },
      { label: "Getting started" },
    ],
    size: "small",
  },
  SmallSlash: {
    items: [
      { label: "Home", href: "/" },
      { label: "Account", href: "/account" },
      { label: "Billing" },
    ],
    size: "small",
    separator: "slash",
  },
  SmallDot: {
    items: [
      { label: "Home", href: "/" },
      { label: "Workspaces", href: "/workspaces" },
      { label: "Design team", href: "/workspaces/design" },
      { label: "Projects" },
    ],
    size: "small",
    separator: "dot",
  },
  Large: {
    items: [
      { label: "Home", href: "/" },
      { label: "Docs", href: "/docs" },
      { label: "Getting started" },
    ],
    size: "large",
  },
  LargeSlash: {
    items: [
      { label: "Home", href: "/" },
      { label: "Account", href: "/account" },
      { label: "Billing" },
    ],
    size: "large",
    separator: "slash",
  },
  LargeDot: {
    items: [
      { label: "Home", href: "/" },
      { label: "Workspaces", href: "/workspaces" },
      { label: "Design team", href: "/workspaces/design" },
      { label: "Projects" },
    ],
    size: "large",
    separator: "dot",
  },
  LongCurrentPage: {
    items: [
      { label: "Home", href: "/" },
      { label: "Reports", href: "/reports" },
      {
        label: "Quarterly accessibility and browser compatibility report for the design system",
      },
    ],
  },
  LongAncestor: {
    items: [
      { label: "Home", href: "/" },
      {
        label: "Shared reference material for the product design and research working group",
        href: "/references",
      },
      { label: "Research templates" },
    ],
  },
  LongUnbrokenLabel: {
    items: [
      { label: "Home", href: "/" },
      { label: "Files", href: "/files" },
      { label: "customer_workspace_accessibility_review_summary_2026_final_export.pdf" },
    ],
  },
  WrapLongPath: {
    items: [
      { label: "Home", href: "/" },
      { label: "Operations team collaboration space", href: "/operations" },
      {
        label: "Infrastructure management and operational reviews",
        href: "/operations/reviews",
      },
      { label: "Review guide" },
    ],
  },
  NoWrapLongPath: {
    items: [
      { label: "Home", href: "/" },
      { label: "Operations team collaboration space", href: "/operations" },
      {
        label: "Infrastructure management and operational reviews",
        href: "/operations/reviews",
      },
      { label: "Review guide" },
    ],
    wrap: false,
  },
  NoWrapShortPath: {
    items: [
      { label: "Home", href: "/" },
      { label: "Account", href: "/account" },
      { label: "Billing" },
    ],
    wrap: false,
  },
  NoWrapSlash: {
    items: [
      { label: "Home", href: "/" },
      { label: "Workspaces", href: "/workspaces" },
      { label: "Design team", href: "/workspaces/design" },
      { label: "Projects" },
    ],
    wrap: false,
    separator: "slash",
  },
  NoWrapDot: {
    items: [
      { label: "Home", href: "/" },
      { label: "Workspaces", href: "/workspaces" },
      { label: "Design team", href: "/workspaces/design" },
      { label: "Projects" },
    ],
    wrap: false,
    separator: "dot",
  },
  JapanesePath: {
    items: [
      { label: "ホーム", href: "/ja" },
      { label: "製品", href: "/ja/products" },
      { label: "仕様" },
    ],
    label: "現在の場所",
  },
  FrenchPath: {
    items: [
      { label: "Accueil", href: "/fr" },
      { label: "Bibliothèque", href: "/fr/library" },
      { label: "Éléments récemment consultés" },
    ],
    separator: "slash",
    label: "Fil d’Ariane",
  },
  ArabicRTL: {
    items: [
      { label: "الرئيسية", href: "/ar" },
      { label: "الحساب", href: "/ar/account" },
      { label: "الإعدادات" },
    ],
    dir: "rtl",
    label: "مسار التنقل",
  },
  ArabicRTLSlash: {
    items: [
      { label: "الرئيسية", href: "/ar" },
      { label: "الفواتير", href: "/ar/billing" },
      { label: "الفاتورة الأخيرة" },
    ],
    dir: "rtl",
    separator: "slash",
    label: "مسار التنقل",
  },
  HebrewRTLDot: {
    items: [
      { label: "בית", href: "/he" },
      { label: "מסמכים", href: "/he/documents" },
      { label: "קבצים אחרונים" },
    ],
    dir: "rtl",
    separator: "dot",
    label: "נתיב ניווט",
  },
  RTLCurrentLink: {
    items: [{ label: "בית", href: "/he" }, { label: "פרופיל", href: "/he/profile" }],
    dir: "rtl",
    label: "נתיב ניווט",
  },
  RTLNoWrap: {
    items: [
      { label: "الرئيسية", href: "/ar" },
      { label: "الوثائق", href: "/ar/docs" },
      { label: "الدليل" },
    ],
    dir: "rtl",
    wrap: false,
  },
  ForcedLTR: {
    items: [
      { label: "Home", href: "/" },
      { label: "Docs", href: "/docs" },
      { label: "Getting started" },
    ],
    dir: "ltr",
  },
  SymbolsAndNumbers: {
    items: [
      { label: "Home", href: "/" },
      { label: "R&D", href: "/research" },
      { label: "2026 Q4", href: "/research/2026-q4" },
      { label: "Desktop + Mobile" },
    ],
  },
} satisfies Record<string, BreadcrumbProps>;
