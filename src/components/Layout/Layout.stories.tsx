import type { Meta, StoryObj } from "@storybook/react-vite";
import Layout from "./Layout";
import { layoutScenarios } from "./Layout.scenarios";

const meta = {
  title: "Components/Layout",
  component: Layout,
  parameters: { layout: "fullscreen" },
  tags: ["autodocs"],
} satisfies Meta<typeof Layout>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { args: layoutScenarios.Default };
export const DashboardStandardDark: Story = { args: layoutScenarios.DashboardStandardDark };
export const DashboardNarrow: Story = { args: layoutScenarios.DashboardNarrow };
export const DashboardNarrowDark: Story = { args: layoutScenarios.DashboardNarrowDark };
export const DashboardFull: Story = { args: layoutScenarios.DashboardFull };
export const DashboardFullDark: Story = { args: layoutScenarios.DashboardFullDark };
export const DashboardSticky: Story = { args: layoutScenarios.DashboardSticky };
export const DashboardCompact: Story = { args: layoutScenarios.DashboardCompact };
export const DashboardLabeled: Story = { args: layoutScenarios.DashboardLabeled };
export const DashboardCustomSkip: Story = { args: layoutScenarios.DashboardCustomSkip };
export const ShopStandard: Story = { args: layoutScenarios.ShopStandard };
export const ShopStandardDark: Story = { args: layoutScenarios.ShopStandardDark };
export const ShopNarrow: Story = { args: layoutScenarios.ShopNarrow };
export const ShopNarrowDark: Story = { args: layoutScenarios.ShopNarrowDark };
export const ShopFull: Story = { args: layoutScenarios.ShopFull };
export const ShopFullDark: Story = { args: layoutScenarios.ShopFullDark };
export const ShopSticky: Story = { args: layoutScenarios.ShopSticky };
export const ShopCompact: Story = { args: layoutScenarios.ShopCompact };
export const ShopLabeled: Story = { args: layoutScenarios.ShopLabeled };
export const ShopCustomSkip: Story = { args: layoutScenarios.ShopCustomSkip };
export const DocsStandard: Story = { args: layoutScenarios.DocsStandard };
export const DocsStandardDark: Story = { args: layoutScenarios.DocsStandardDark };
export const DocsNarrow: Story = { args: layoutScenarios.DocsNarrow };
export const DocsNarrowDark: Story = { args: layoutScenarios.DocsNarrowDark };
export const DocsFull: Story = { args: layoutScenarios.DocsFull };
export const DocsFullDark: Story = { args: layoutScenarios.DocsFullDark };
export const DocsSticky: Story = { args: layoutScenarios.DocsSticky };
export const DocsCompact: Story = { args: layoutScenarios.DocsCompact };
export const DocsLabeled: Story = { args: layoutScenarios.DocsLabeled };
export const DocsCustomSkip: Story = { args: layoutScenarios.DocsCustomSkip };
export const NewsStandard: Story = { args: layoutScenarios.NewsStandard };
export const NewsStandardDark: Story = { args: layoutScenarios.NewsStandardDark };
export const NewsNarrow: Story = { args: layoutScenarios.NewsNarrow };
export const NewsNarrowDark: Story = { args: layoutScenarios.NewsNarrowDark };
export const NewsFull: Story = { args: layoutScenarios.NewsFull };
export const NewsFullDark: Story = { args: layoutScenarios.NewsFullDark };
export const NewsSticky: Story = { args: layoutScenarios.NewsSticky };
export const NewsCompact: Story = { args: layoutScenarios.NewsCompact };
export const NewsLabeled: Story = { args: layoutScenarios.NewsLabeled };
export const NewsCustomSkip: Story = { args: layoutScenarios.NewsCustomSkip };
export const AccountStandard: Story = { args: layoutScenarios.AccountStandard };
export const AccountStandardDark: Story = { args: layoutScenarios.AccountStandardDark };
export const AccountNarrow: Story = { args: layoutScenarios.AccountNarrow };
export const AccountNarrowDark: Story = { args: layoutScenarios.AccountNarrowDark };
export const AccountFull: Story = { args: layoutScenarios.AccountFull };
export const AccountFullDark: Story = { args: layoutScenarios.AccountFullDark };
export const AccountSticky: Story = { args: layoutScenarios.AccountSticky };
export const AccountCompact: Story = { args: layoutScenarios.AccountCompact };
export const AccountLabeled: Story = { args: layoutScenarios.AccountLabeled };
export const AccountCustomSkip: Story = { args: layoutScenarios.AccountCustomSkip };
