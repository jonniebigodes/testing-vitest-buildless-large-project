import type { Meta, StoryObj } from "@storybook/react-vite";
import Tooltip from "./Tooltip";
import { tooltipDescriptionId, tooltipScenarios } from "./Tooltip.scenarios";

const meta = {
  title: "Components/Tooltip",
  component: Tooltip,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
} satisfies Meta<typeof Tooltip>;

export default meta;
type Story = StoryObj<typeof meta>;

const focus: NonNullable<Story["play"]> = ({ canvas }) => {
  canvas.getByRole("button").focus();
};
const hover: NonNullable<Story["play"]> = async ({ canvas, userEvent }) => {
  await userEvent.hover(canvas.getByRole("button"));
};
const dismiss: NonNullable<Story["play"]> = async ({ userEvent }) => {
  await userEvent.keyboard("{Escape}");
};

export const Default: Story = { args: tooltipScenarios.Default.props };
export const TopDarkFocus: Story = { args: tooltipScenarios.TopDarkFocus.props, play: focus };
export const TopDarkHover: Story = { args: tooltipScenarios.TopDarkHover.props, play: hover };
export const TopDarkDismiss: Story = { args: tooltipScenarios.TopDarkDismiss.props, play: dismiss };
export const TopDarkControlled: Story = { args: tooltipScenarios.TopDarkControlled.props };
export const TopLightOpen: Story = { args: tooltipScenarios.TopLightOpen.props };
export const TopLightFocus: Story = { args: tooltipScenarios.TopLightFocus.props, play: focus };
export const TopLightHover: Story = { args: tooltipScenarios.TopLightHover.props, play: hover };
export const TopLightDismiss: Story = { args: tooltipScenarios.TopLightDismiss.props, play: dismiss };
export const TopLightControlled: Story = { args: tooltipScenarios.TopLightControlled.props };
export const RightDarkOpen: Story = { args: tooltipScenarios.RightDarkOpen.props };
export const RightDarkFocus: Story = { args: tooltipScenarios.RightDarkFocus.props, play: focus };
export const RightDarkHover: Story = { args: tooltipScenarios.RightDarkHover.props, play: hover };
export const RightDarkDismiss: Story = { args: tooltipScenarios.RightDarkDismiss.props, play: dismiss };
export const RightDarkControlled: Story = { args: tooltipScenarios.RightDarkControlled.props };
export const RightLightOpen: Story = { args: tooltipScenarios.RightLightOpen.props };
export const RightLightFocus: Story = { args: tooltipScenarios.RightLightFocus.props, play: focus };
export const RightLightHover: Story = { args: tooltipScenarios.RightLightHover.props, play: hover };
export const RightLightDismiss: Story = { args: tooltipScenarios.RightLightDismiss.props, play: dismiss };
export const RightLightControlled: Story = { args: tooltipScenarios.RightLightControlled.props };
export const BottomDarkOpen: Story = { args: tooltipScenarios.BottomDarkOpen.props };
export const BottomDarkFocus: Story = { args: tooltipScenarios.BottomDarkFocus.props, play: focus };
export const BottomDarkHover: Story = { args: tooltipScenarios.BottomDarkHover.props, play: hover };
export const BottomDarkDismiss: Story = { args: tooltipScenarios.BottomDarkDismiss.props, play: dismiss };
export const BottomDarkControlled: Story = { args: tooltipScenarios.BottomDarkControlled.props };
export const BottomLightOpen: Story = { args: tooltipScenarios.BottomLightOpen.props };
export const BottomLightFocus: Story = { args: tooltipScenarios.BottomLightFocus.props, play: focus };
export const BottomLightHover: Story = { args: tooltipScenarios.BottomLightHover.props, play: hover };
export const BottomLightDismiss: Story = { args: tooltipScenarios.BottomLightDismiss.props, play: dismiss };
export const BottomLightControlled: Story = { args: tooltipScenarios.BottomLightControlled.props };
export const LeftDarkOpen: Story = { args: tooltipScenarios.LeftDarkOpen.props };
export const LeftDarkFocus: Story = { args: tooltipScenarios.LeftDarkFocus.props, play: focus };
export const LeftDarkHover: Story = { args: tooltipScenarios.LeftDarkHover.props, play: hover };
export const LeftDarkDismiss: Story = { args: tooltipScenarios.LeftDarkDismiss.props, play: dismiss };
export const LeftDarkControlled: Story = { args: tooltipScenarios.LeftDarkControlled.props };
export const LeftLightOpen: Story = { args: tooltipScenarios.LeftLightOpen.props };
export const LeftLightFocus: Story = { args: tooltipScenarios.LeftLightFocus.props, play: focus };
export const LeftLightHover: Story = { args: tooltipScenarios.LeftLightHover.props, play: hover };
export const LeftLightDismiss: Story = { args: tooltipScenarios.LeftLightDismiss.props, play: dismiss };
export const LeftLightControlled: Story = { args: tooltipScenarios.LeftLightControlled.props };
export const IconTrigger: Story = { args: tooltipScenarios.IconTrigger.props };
export const LinkTrigger: Story = { args: tooltipScenarios.LinkTrigger.props };
export const InlineMarkup: Story = { args: tooltipScenarios.InlineMarkup.props };
export const LongDescription: Story = { args: tooltipScenarios.LongDescription.props };
export const Disabled: Story = { args: tooltipScenarios.Disabled.props };
export const DisabledOpen: Story = { args: tooltipScenarios.DisabledOpen.props };
export const ExistingDescription: Story = { args: tooltipScenarios.ExistingDescription.props,
  render: (args) => (
    <>
      <span id={tooltipDescriptionId} hidden>{tooltipScenarios.ExistingDescription.additionalDescription}</span>
      <Tooltip {...args} />
    </>
  ),
};
export const BlurCloses: Story = { args: tooltipScenarios.BlurCloses.props };
export const PointerLeaveCloses: Story = { args: tooltipScenarios.PointerLeaveCloses.props };
export const ControlledClosed: Story = { args: tooltipScenarios.ControlledClosed.props };
