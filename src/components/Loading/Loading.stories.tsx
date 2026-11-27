import type { Meta, StoryObj } from "@storybook/react-vite";
import Loading from "./Loading";
import { loadingScenarios } from "./Loading.scenarios";

const meta = {
  title: "Components/Loading",
  component: Loading,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
} satisfies Meta<typeof Loading>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { args: loadingScenarios.Default };
export const FilesStart: Story = { args: loadingScenarios.FilesStart };
export const FilesStill: Story = { args: loadingScenarios.FilesStill };
export const FilesSkeleton: Story = { args: loadingScenarios.FilesSkeleton };
export const FilesSkeletonStart: Story = { args: loadingScenarios.FilesSkeletonStart };
export const FilesProgress: Story = { args: loadingScenarios.FilesProgress };
export const FilesIndeterminate: Story = { args: loadingScenarios.FilesIndeterminate };
export const FilesReady: Story = { args: loadingScenarios.FilesReady };
export const ReportsSpinner: Story = { args: loadingScenarios.ReportsSpinner };
export const ReportsStart: Story = { args: loadingScenarios.ReportsStart };
export const ReportsStill: Story = { args: loadingScenarios.ReportsStill };
export const ReportsSkeleton: Story = { args: loadingScenarios.ReportsSkeleton };
export const ReportsSkeletonStart: Story = { args: loadingScenarios.ReportsSkeletonStart };
export const ReportsProgress: Story = { args: loadingScenarios.ReportsProgress };
export const ReportsIndeterminate: Story = { args: loadingScenarios.ReportsIndeterminate };
export const ReportsReady: Story = { args: loadingScenarios.ReportsReady };
export const DashboardSpinner: Story = { args: loadingScenarios.DashboardSpinner };
export const DashboardStart: Story = { args: loadingScenarios.DashboardStart };
export const DashboardStill: Story = { args: loadingScenarios.DashboardStill };
export const DashboardSkeleton: Story = { args: loadingScenarios.DashboardSkeleton };
export const DashboardSkeletonStart: Story = { args: loadingScenarios.DashboardSkeletonStart };
export const DashboardProgress: Story = { args: loadingScenarios.DashboardProgress };
export const DashboardIndeterminate: Story = { args: loadingScenarios.DashboardIndeterminate };
export const DashboardReady: Story = { args: loadingScenarios.DashboardReady };
export const ProfileSpinner: Story = { args: loadingScenarios.ProfileSpinner };
export const ProfileStart: Story = { args: loadingScenarios.ProfileStart };
export const ProfileStill: Story = { args: loadingScenarios.ProfileStill };
export const ProfileSkeleton: Story = { args: loadingScenarios.ProfileSkeleton };
export const ProfileSkeletonStart: Story = { args: loadingScenarios.ProfileSkeletonStart };
export const ProfileProgress: Story = { args: loadingScenarios.ProfileProgress };
export const ProfileIndeterminate: Story = { args: loadingScenarios.ProfileIndeterminate };
export const ProfileReady: Story = { args: loadingScenarios.ProfileReady };
export const InvoiceSpinner: Story = { args: loadingScenarios.InvoiceSpinner };
export const InvoiceStart: Story = { args: loadingScenarios.InvoiceStart };
export const InvoiceStill: Story = { args: loadingScenarios.InvoiceStill };
export const InvoiceSkeleton: Story = { args: loadingScenarios.InvoiceSkeleton };
export const InvoiceSkeletonStart: Story = { args: loadingScenarios.InvoiceSkeletonStart };
export const InvoiceProgress: Story = { args: loadingScenarios.InvoiceProgress };
export const InvoiceIndeterminate: Story = { args: loadingScenarios.InvoiceIndeterminate };
export const InvoiceReady: Story = { args: loadingScenarios.InvoiceReady };
export const ProgressZero: Story = { args: loadingScenarios.ProgressZero };
export const ProgressComplete: Story = { args: loadingScenarios.ProgressComplete };
export const ProgressAboveMaximum: Story = { args: loadingScenarios.ProgressAboveMaximum };
export const ProgressBelowMinimum: Story = { args: loadingScenarios.ProgressBelowMinimum };
export const ProgressFractional: Story = { args: loadingScenarios.ProgressFractional };
export const StaticSkeleton: Story = { args: loadingScenarios.StaticSkeleton };
export const ShortLabel: Story = { args: loadingScenarios.ShortLabel };
export const LongLabel: Story = { args: loadingScenarios.LongLabel };
export const Localized: Story = { args: loadingScenarios.Localized };
export const PendingContent: Story = { args: loadingScenarios.PendingContent };
