import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";
import Pagination from "./Pagination";
import { scenarios } from "./scenarios";

const meta = {
  title: "Components/Pagination",
  component: Pagination,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
  args: { onPageChange: fn() },
} satisfies Meta<typeof Pagination>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { args: scenarios.Default };
export const SinglePage: Story = { args: scenarios.SinglePage };
export const SinglePageWithBoundaries: Story = {
  args: scenarios.SinglePageWithBoundaries,
};
export const NoPages: Story = { args: scenarios.NoPages };
export const NegativePageCount: Story = { args: scenarios.NegativePageCount };
export const RoundedPageCount: Story = { args: scenarios.RoundedPageCount };
export const TwoPagesFirst: Story = { args: scenarios.TwoPagesFirst };
export const TwoPagesLast: Story = { args: scenarios.TwoPagesLast };
export const ThreePagesMiddle: Story = { args: scenarios.ThreePagesMiddle };
export const FourPagesMiddle: Story = { args: scenarios.FourPagesMiddle };
export const FirstOfMany: Story = { args: scenarios.FirstOfMany };
export const NearStart: Story = { args: scenarios.NearStart };
export const NearEnd: Story = { args: scenarios.NearEnd };
export const LastOfMany: Story = { args: scenarios.LastOfMany };
export const MiddleOfMany: Story = { args: scenarios.MiddleOfMany };
export const ThousandsOfPages: Story = { args: scenarios.ThousandsOfPages };
export const ZeroSiblingsStart: Story = { args: scenarios.ZeroSiblingsStart };
export const ZeroSiblingsMiddle: Story = { args: scenarios.ZeroSiblingsMiddle };
export const ZeroSiblingsEnd: Story = { args: scenarios.ZeroSiblingsEnd };
export const ZeroSiblingsSingleGap: Story = {
  args: scenarios.ZeroSiblingsSingleGap,
};
export const TwoSiblingsStart: Story = { args: scenarios.TwoSiblingsStart };
export const TwoSiblingsMiddle: Story = { args: scenarios.TwoSiblingsMiddle };
export const TwoSiblingsEnd: Story = { args: scenarios.TwoSiblingsEnd };
export const ThreeSiblingsStart: Story = { args: scenarios.ThreeSiblingsStart };
export const ThreeSiblingsMiddle: Story = {
  args: scenarios.ThreeSiblingsMiddle,
};
export const ThreeSiblingsEnd: Story = { args: scenarios.ThreeSiblingsEnd };
export const AllNumbersVisible: Story = { args: scenarios.AllNumbersVisible };
export const BoundarySingleGapFilled: Story = {
  args: scenarios.BoundarySingleGapFilled,
};
export const FirstLastControls: Story = { args: scenarios.FirstLastControls };
export const FirstLastMiddle: Story = { args: scenarios.FirstLastMiddle };
export const FirstLastEnd: Story = { args: scenarios.FirstLastEnd };
export const CompactSinglePage: Story = { args: scenarios.CompactSinglePage };
export const CompactStart: Story = { args: scenarios.CompactStart };
export const CompactMiddle: Story = { args: scenarios.CompactMiddle };
export const CompactEnd: Story = { args: scenarios.CompactEnd };
export const CompactFirstLast: Story = { args: scenarios.CompactFirstLast };
export const CompactLargeTotal: Story = { args: scenarios.CompactLargeTotal };
export const ControlledStart: Story = { args: scenarios.ControlledStart };
export const ControlledMiddle: Story = { args: scenarios.ControlledMiddle };
export const ControlledEnd: Story = { args: scenarios.ControlledEnd };
export const ControlledOverridesDefault: Story = {
  args: scenarios.ControlledOverridesDefault,
};
export const CompactControlled: Story = { args: scenarios.CompactControlled };
export const BelowPageRange: Story = { args: scenarios.BelowPageRange };
export const AbovePageRange: Story = { args: scenarios.AbovePageRange };
export const RoundedPage: Story = { args: scenarios.RoundedPage };
export const NumberedJump: Story = { args: scenarios.NumberedJump };
export const CurrentPageNoChange: Story = {
  args: scenarios.CurrentPageNoChange,
};
export const KeyboardActivation: Story = { args: scenarios.KeyboardActivation };
export const LastPageJump: Story = { args: scenarios.LastPageJump };
export const FirstPageJump: Story = { args: scenarios.FirstPageJump };
