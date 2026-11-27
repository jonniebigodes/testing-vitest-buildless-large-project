import type { Meta, StoryObj } from "@storybook/react-vite";
import Header from "./Header";
import { headerScenarios } from "./Header.scenarios";

const meta = {
  title: "Components/Header",
  component: Header,
  parameters: { layout: "fullscreen" },
  tags: ["autodocs"],
} satisfies Meta<typeof Header>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { args: headerScenarios.Default };
export const ProductCompact: Story = { args: headerScenarios.ProductCompact };
export const ProductInverted: Story = { args: headerScenarios.ProductInverted };
export const ProductSticky: Story = { args: headerScenarios.ProductSticky };
export const ProductCompactInverted: Story = { args: headerScenarios.ProductCompactInverted };
export const ProductCompactSticky: Story = { args: headerScenarios.ProductCompactSticky };
export const ProductInvertedSticky: Story = { args: headerScenarios.ProductInvertedSticky };
export const ProductCompactInvertedSticky: Story = { args: headerScenarios.ProductCompactInvertedSticky };
export const Documentation: Story = { args: headerScenarios.Documentation };
export const DocumentationCompact: Story = { args: headerScenarios.DocumentationCompact };
export const DocumentationInverted: Story = { args: headerScenarios.DocumentationInverted };
export const DocumentationSticky: Story = { args: headerScenarios.DocumentationSticky };
export const DocumentationCompactInverted: Story = { args: headerScenarios.DocumentationCompactInverted };
export const DocumentationCompactSticky: Story = { args: headerScenarios.DocumentationCompactSticky };
export const DocumentationInvertedSticky: Story = { args: headerScenarios.DocumentationInvertedSticky };
export const DocumentationCompactInvertedSticky: Story = { args: headerScenarios.DocumentationCompactInvertedSticky };
export const Shop: Story = { args: headerScenarios.Shop };
export const ShopCompact: Story = { args: headerScenarios.ShopCompact };
export const ShopInverted: Story = { args: headerScenarios.ShopInverted };
export const ShopSticky: Story = { args: headerScenarios.ShopSticky };
export const ShopCompactInverted: Story = { args: headerScenarios.ShopCompactInverted };
export const ShopCompactSticky: Story = { args: headerScenarios.ShopCompactSticky };
export const ShopInvertedSticky: Story = { args: headerScenarios.ShopInvertedSticky };
export const ShopCompactInvertedSticky: Story = { args: headerScenarios.ShopCompactInvertedSticky };
export const News: Story = { args: headerScenarios.News };
export const NewsCompact: Story = { args: headerScenarios.NewsCompact };
export const NewsInverted: Story = { args: headerScenarios.NewsInverted };
export const NewsSticky: Story = { args: headerScenarios.NewsSticky };
export const NewsCompactInverted: Story = { args: headerScenarios.NewsCompactInverted };
export const NewsCompactSticky: Story = { args: headerScenarios.NewsCompactSticky };
export const NewsInvertedSticky: Story = { args: headerScenarios.NewsInvertedSticky };
export const NewsCompactInvertedSticky: Story = { args: headerScenarios.NewsCompactInvertedSticky };
export const Dashboard: Story = { args: headerScenarios.Dashboard };
export const DashboardCompact: Story = { args: headerScenarios.DashboardCompact };
export const DashboardInverted: Story = { args: headerScenarios.DashboardInverted };
export const DashboardSticky: Story = { args: headerScenarios.DashboardSticky };
export const DashboardCompactInverted: Story = { args: headerScenarios.DashboardCompactInverted };
export const DashboardCompactSticky: Story = { args: headerScenarios.DashboardCompactSticky };
export const DashboardInvertedSticky: Story = { args: headerScenarios.DashboardInvertedSticky };
export const DashboardCompactInvertedSticky: Story = { args: headerScenarios.DashboardCompactInvertedSticky };
export const BrandOnly: Story = { args: headerScenarios.BrandOnly };
export const LinkedBrandOnly: Story = { args: headerScenarios.LinkedBrandOnly };
export const DecorativeLogo: Story = { args: headerScenarios.DecorativeLogo };
export const LogoWithoutBrandLink: Story = { args: headerScenarios.LogoWithoutBrandLink };
export const WithActions: Story = { args: headerScenarios.WithActions };
export const WithTwoActions: Story = { args: headerScenarios.WithTwoActions };
export const NoCurrentPage: Story = { args: headerScenarios.NoCurrentPage };
export const SingleNavigationLink: Story = { args: headerScenarios.SingleNavigationLink };
export const LongBrandAndNavigation: Story = { args: headerScenarios.LongBrandAndNavigation };
export const ActionsWithoutNavigation: Story = { args: headerScenarios.ActionsWithoutNavigation };
