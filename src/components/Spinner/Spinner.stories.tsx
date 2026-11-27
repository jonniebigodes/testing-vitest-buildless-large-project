import type { Meta, StoryObj } from "@storybook/react-vite";
import Spinner from "./Spinner";
import { spinnerScenarios } from "./Spinner.scenarios";

const meta = {
  title: "Components/Spinner",
  component: Spinner,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
  render: (args) => (
    <div css={{ padding: 16, background: args.tone === "inverse" ? "#1f2937" : "transparent" }}>
      <Spinner {...args} />
    </div>
  ),
} satisfies Meta<typeof Spinner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { args: spinnerScenarios.Default };
export const AccentMediumStill: Story = { args: spinnerScenarios.AccentMediumStill };
export const AccentMediumLabeled: Story = { args: spinnerScenarios.AccentMediumLabeled };
export const AccentSmallAnimated: Story = { args: spinnerScenarios.AccentSmallAnimated };
export const AccentSmallStill: Story = { args: spinnerScenarios.AccentSmallStill };
export const AccentSmallLabeled: Story = { args: spinnerScenarios.AccentSmallLabeled };
export const AccentLargeAnimated: Story = { args: spinnerScenarios.AccentLargeAnimated };
export const AccentLargeStill: Story = { args: spinnerScenarios.AccentLargeStill };
export const AccentLargeLabeled: Story = { args: spinnerScenarios.AccentLargeLabeled };
export const NeutralMediumAnimated: Story = { args: spinnerScenarios.NeutralMediumAnimated };
export const NeutralMediumStill: Story = { args: spinnerScenarios.NeutralMediumStill };
export const NeutralMediumLabeled: Story = { args: spinnerScenarios.NeutralMediumLabeled };
export const NeutralSmallAnimated: Story = { args: spinnerScenarios.NeutralSmallAnimated };
export const NeutralSmallStill: Story = { args: spinnerScenarios.NeutralSmallStill };
export const NeutralSmallLabeled: Story = { args: spinnerScenarios.NeutralSmallLabeled };
export const NeutralLargeAnimated: Story = { args: spinnerScenarios.NeutralLargeAnimated };
export const NeutralLargeStill: Story = { args: spinnerScenarios.NeutralLargeStill };
export const NeutralLargeLabeled: Story = { args: spinnerScenarios.NeutralLargeLabeled };
export const InverseMediumAnimated: Story = { args: spinnerScenarios.InverseMediumAnimated };
export const InverseMediumStill: Story = { args: spinnerScenarios.InverseMediumStill };
export const InverseMediumLabeled: Story = { args: spinnerScenarios.InverseMediumLabeled };
export const InverseSmallAnimated: Story = { args: spinnerScenarios.InverseSmallAnimated };
export const InverseSmallStill: Story = { args: spinnerScenarios.InverseSmallStill };
export const InverseSmallLabeled: Story = { args: spinnerScenarios.InverseSmallLabeled };
export const InverseLargeAnimated: Story = { args: spinnerScenarios.InverseLargeAnimated };
export const InverseLargeStill: Story = { args: spinnerScenarios.InverseLargeStill };
export const InverseLargeLabeled: Story = { args: spinnerScenarios.InverseLargeLabeled };
export const SuccessMediumAnimated: Story = { args: spinnerScenarios.SuccessMediumAnimated };
export const SuccessMediumStill: Story = { args: spinnerScenarios.SuccessMediumStill };
export const SuccessMediumLabeled: Story = { args: spinnerScenarios.SuccessMediumLabeled };
export const SuccessSmallAnimated: Story = { args: spinnerScenarios.SuccessSmallAnimated };
export const SuccessSmallStill: Story = { args: spinnerScenarios.SuccessSmallStill };
export const SuccessSmallLabeled: Story = { args: spinnerScenarios.SuccessSmallLabeled };
export const SuccessLargeAnimated: Story = { args: spinnerScenarios.SuccessLargeAnimated };
export const SuccessLargeStill: Story = { args: spinnerScenarios.SuccessLargeStill };
export const SuccessLargeLabeled: Story = { args: spinnerScenarios.SuccessLargeLabeled };
export const WarningMediumAnimated: Story = { args: spinnerScenarios.WarningMediumAnimated };
export const WarningMediumStill: Story = { args: spinnerScenarios.WarningMediumStill };
export const WarningMediumLabeled: Story = { args: spinnerScenarios.WarningMediumLabeled };
export const WarningSmallAnimated: Story = { args: spinnerScenarios.WarningSmallAnimated };
export const WarningSmallStill: Story = { args: spinnerScenarios.WarningSmallStill };
export const WarningSmallLabeled: Story = { args: spinnerScenarios.WarningSmallLabeled };
export const WarningLargeAnimated: Story = { args: spinnerScenarios.WarningLargeAnimated };
export const WarningLargeStill: Story = { args: spinnerScenarios.WarningLargeStill };
export const WarningLargeLabeled: Story = { args: spinnerScenarios.WarningLargeLabeled };
export const Decorative: Story = { args: spinnerScenarios.Decorative };
export const DecorativeInverse: Story = { args: spinnerScenarios.DecorativeInverse };
export const StaticLabel: Story = { args: spinnerScenarios.StaticLabel };
export const LongLabel: Story = { args: spinnerScenarios.LongLabel };
export const LocalizedLabel: Story = { args: spinnerScenarios.LocalizedLabel };
