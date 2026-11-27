import type { Meta, StoryObj } from "@storybook/react-vite";
import Pill from "./Pill";
import { scenarios } from "./Pill.scenarios";

const meta = {
  title: "Components/Pill",
  component: Pill,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
} satisfies Meta<typeof Pill>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { args: scenarios.Default };
export const NeutralSoft: Story = { args: scenarios.NeutralSoft };
export const NeutralSolid: Story = { args: scenarios.NeutralSolid };
export const NeutralOutline: Story = { args: scenarios.NeutralOutline };
export const InfoSoft: Story = { args: scenarios.InfoSoft };
export const InfoSolid: Story = { args: scenarios.InfoSolid };
export const InfoOutline: Story = { args: scenarios.InfoOutline };
export const SuccessSoft: Story = { args: scenarios.SuccessSoft };
export const SuccessSolid: Story = { args: scenarios.SuccessSolid };
export const SuccessOutline: Story = { args: scenarios.SuccessOutline };
export const WarningSoft: Story = { args: scenarios.WarningSoft };
export const WarningSolid: Story = { args: scenarios.WarningSolid };
export const WarningOutline: Story = { args: scenarios.WarningOutline };
export const DangerSoft: Story = { args: scenarios.DangerSoft };
export const DangerSolid: Story = { args: scenarios.DangerSolid };
export const DangerOutline: Story = { args: scenarios.DangerOutline };
export const AccentSoft: Story = { args: scenarios.AccentSoft };
export const AccentSolid: Story = { args: scenarios.AccentSolid };
export const AccentOutline: Story = { args: scenarios.AccentOutline };
export const Small: Story = { args: scenarios.Small };
export const Large: Story = { args: scenarios.Large };
export const SmallSolid: Story = { args: scenarios.SmallSolid };
export const LargeOutline: Story = { args: scenarios.LargeOutline };
export const SmallOutline: Story = { args: scenarios.SmallOutline };
export const LargeSolid: Story = { args: scenarios.LargeSolid };
export const NeutralDot: Story = { args: scenarios.NeutralDot };
export const InfoDot: Story = { args: scenarios.InfoDot };
export const SuccessDot: Story = { args: scenarios.SuccessDot };
export const WarningDot: Story = { args: scenarios.WarningDot };
export const DangerDot: Story = { args: scenarios.DangerDot };
export const AccentDot: Story = { args: scenarios.AccentDot };
export const DotOnSolid: Story = { args: scenarios.DotOnSolid };
export const DotOnOutline: Story = { args: scenarios.DotOnOutline };
export const SmallDot: Story = { args: scenarios.SmallDot };
export const LargeDot: Story = { args: scenarios.LargeDot };
export const Dismissible: Story = { args: scenarios.Dismissible };
export const DismissibleInfo: Story = { args: scenarios.DismissibleInfo };
export const DismissibleSolid: Story = { args: scenarios.DismissibleSolid };
export const DismissibleOutline: Story = { args: scenarios.DismissibleOutline };
export const DismissibleWithDot: Story = { args: scenarios.DismissibleWithDot };
export const DismissibleSmall: Story = { args: scenarios.DismissibleSmall };
export const DismissibleLarge: Story = { args: scenarios.DismissibleLarge };
export const CustomDismissLabel: Story = { args: scenarios.CustomDismissLabel };
export const DisabledDismissal: Story = { args: scenarios.DisabledDismissal };
export const DisabledSolidDismissal: Story = { args: scenarios.DisabledSolidDismissal };
export const DisabledDismissalWithDot: Story = { args: scenarios.DisabledDismissalWithDot };
export const LongLabel: Story = { args: scenarios.LongLabel };
export const NonLatinLabel: Story = { args: scenarios.NonLatinLabel };
export const RightToLeftLabel: Story = { args: scenarios.RightToLeftLabel };
export const SymbolsInLabel: Story = { args: scenarios.SymbolsInLabel };
