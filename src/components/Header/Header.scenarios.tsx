import type { HeaderLink, HeaderProps } from "./Header";

const productLinks: HeaderLink[] = [
  { label: "Overview", href: "/overview", current: true },
  { label: "Features", href: "/features" },
  { label: "Pricing", href: "/pricing" },
];
const docsLinks: HeaderLink[] = [
  { label: "Get started", href: "/docs" },
  { label: "API reference", href: "/docs/api", current: true },
  { label: "Examples", href: "/docs/examples" },
  { label: "Changelog", href: "/docs/changelog" },
];
const shopLinks: HeaderLink[] = [
  { label: "New arrivals", href: "/collections/new" },
  { label: "Collections", href: "/collections", current: true },
  { label: "Sale", href: "/collections/sale" },
];
const newsLinks: HeaderLink[] = [
  { label: "Local", href: "/local" },
  { label: "World", href: "/world", current: true },
  { label: "Science", href: "/science" },
  { label: "Culture", href: "/culture" },
];
const dashboardLinks: HeaderLink[] = [
  { label: "Dashboard", href: "/dashboard" },
  { label: "Reports", href: "/reports", current: true },
  { label: "Settings", href: "/settings" },
];

const product = { brand: "Relay", brandHref: "/", links: productLinks };
const docs = { brand: "Relay Docs", brandHref: "/docs/home", links: docsLinks, navigationLabel: "Documentation" };
const shop = { brand: "Field Supply", brandHref: "/shop", links: shopLinks, navigationLabel: "Collections" };
const news = { brand: "The Dispatch", brandHref: "/news", links: newsLinks, navigationLabel: "Sections" };
const dashboard = { brand: "Studio", brandHref: "/studio", links: dashboardLinks, navigationLabel: "Workspace" };

const compact = { size: "compact" } as const;
const inverted = { inverted: true };
const sticky = { sticky: true };

export const headerScenarios = {
  Default: product,
  ProductCompact: { ...product, ...compact },
  ProductInverted: { ...product, ...inverted },
  ProductSticky: { ...product, ...sticky },
  ProductCompactInverted: { ...product, ...compact, ...inverted },
  ProductCompactSticky: { ...product, ...compact, ...sticky },
  ProductInvertedSticky: { ...product, ...inverted, ...sticky },
  ProductCompactInvertedSticky: { ...product, ...compact, ...inverted, ...sticky },
  Documentation: docs,
  DocumentationCompact: { ...docs, ...compact },
  DocumentationInverted: { ...docs, ...inverted },
  DocumentationSticky: { ...docs, ...sticky },
  DocumentationCompactInverted: { ...docs, ...compact, ...inverted },
  DocumentationCompactSticky: { ...docs, ...compact, ...sticky },
  DocumentationInvertedSticky: { ...docs, ...inverted, ...sticky },
  DocumentationCompactInvertedSticky: { ...docs, ...compact, ...inverted, ...sticky },
  Shop: shop,
  ShopCompact: { ...shop, ...compact },
  ShopInverted: { ...shop, ...inverted },
  ShopSticky: { ...shop, ...sticky },
  ShopCompactInverted: { ...shop, ...compact, ...inverted },
  ShopCompactSticky: { ...shop, ...compact, ...sticky },
  ShopInvertedSticky: { ...shop, ...inverted, ...sticky },
  ShopCompactInvertedSticky: { ...shop, ...compact, ...inverted, ...sticky },
  News: news,
  NewsCompact: { ...news, ...compact },
  NewsInverted: { ...news, ...inverted },
  NewsSticky: { ...news, ...sticky },
  NewsCompactInverted: { ...news, ...compact, ...inverted },
  NewsCompactSticky: { ...news, ...compact, ...sticky },
  NewsInvertedSticky: { ...news, ...inverted, ...sticky },
  NewsCompactInvertedSticky: { ...news, ...compact, ...inverted, ...sticky },
  Dashboard: dashboard,
  DashboardCompact: { ...dashboard, ...compact },
  DashboardInverted: { ...dashboard, ...inverted },
  DashboardSticky: { ...dashboard, ...sticky },
  DashboardCompactInverted: { ...dashboard, ...compact, ...inverted },
  DashboardCompactSticky: { ...dashboard, ...compact, ...sticky },
  DashboardInvertedSticky: { ...dashboard, ...inverted, ...sticky },
  DashboardCompactInvertedSticky: { ...dashboard, ...compact, ...inverted, ...sticky },
  BrandOnly: { brand: "Field Journal" },
  LinkedBrandOnly: { brand: "Relay", brandHref: "/" },
  DecorativeLogo: { ...product, logo: "◆" },
  LogoWithoutBrandLink: { brand: "Research Library", logo: "▤", links: docsLinks },
  WithActions: { ...dashboard, actions: <button type="button">Create report</button> },
  WithTwoActions: { ...shop, actions: <><a href="/account">Account</a>{" "}<a href="/cart">Cart</a></> },
  NoCurrentPage: { ...news, links: newsLinks.map((link) => ({ ...link, current: false })) },
  SingleNavigationLink: { ...docs, links: [docsLinks[0]] },
  LongBrandAndNavigation: {
    brand: "International Arts and Culture Foundation",
    brandHref: "/foundation",
    links: [{ label: "Community programs and partnerships", href: "/programs", current: true }, ...newsLinks],
  },
  ActionsWithoutNavigation: { brand: "Studio", actions: <button type="button">Sign in</button>, inverted: true },
} satisfies Record<string, HeaderProps>;
