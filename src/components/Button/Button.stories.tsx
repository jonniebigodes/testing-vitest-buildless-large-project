import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn } from "storybook/test";
import Button from "./Button";

const meta = {
  title: "Components/Button",
  component: Button,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    backgroundColor: {
      control: "color",
      description: "Background color of the button",
    },
    size: {
      control: "select",
      options: ["small", "medium", "large"],
      description: "Size of the button",
    },
    label: {
      control: "text",
      description: "Label text displayed on the button",
    },
    onClick: {
      description: "Click event handler",
    },
  },
  args: {
    onClick: fn(),
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * Default button with medium size and blue background
 */
export const Default: Story = {
  args: {
    label: "Click me",
    backgroundColor: "#3b82f6",
    size: "medium",
  },
};

/**
 * Button with custom red background color
 */
export const CustomBackgroundColor: Story = {
  args: {
    label: "Red Button",
    backgroundColor: "#ef4444",
    size: "medium",
  },
};

/**
 * Button with custom green background color
 */
export const GreenButton: Story = {
  args: {
    label: "Green Button",
    backgroundColor: "#10b981",
    size: "medium",
  },
};

/**
 * Small sized button
 */
export const Small: Story = {
  args: {
    label: "Small Button",
    backgroundColor: "#3b82f6",
    size: "small",
  },
};

/**
 * Medium sized button (default)
 */
export const Medium: Story = {
  args: {
    label: "Medium Button",
    backgroundColor: "#3b82f6",
    size: "medium",
  },
};

/**
 * Large sized button
 */
export const Large: Story = {
  args: {
    label: "Large Button",
    backgroundColor: "#3b82f6",
    size: "large",
  },
};

/**
 * Button showcasing all sizes side by side
 */
export const AllSizes: Story = {
  render: () => (
    <div css={{ display: "flex", gap: "16px", alignItems: "center" }}>
      <Button label="Small" size="small" backgroundColor="#3b82f6" />
      <Button label="Medium" size="medium" backgroundColor="#3b82f6" />
      <Button label="Large" size="large" backgroundColor="#3b82f6" />
    </div>
  ),
};

/**
 * Button with click handler
 */
export const WithClickHandler: Story = {
  args: {
    label: "Click to Alert",
    backgroundColor: "#8b5cf6",
    size: "medium",
    onClick: fn(() => alert("Button clicked!")),
  },
};

// Prop permutations
export const SmallNavyShortLabel: Story = {
  args: {
    label: "Save",
    size: "small",
    backgroundColor: "#163455",
    onClick: fn(),
  },
  render: (args) => <Button {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await userEvent.click(button);
    await userEvent.keyboard("{Enter}");
    await expect(args.onClick).toHaveBeenCalledTimes(2);
  },
};

export const SmallNavyLongLabel: Story = {
  args: {
    label: "Save and notify everyone on this project",
    size: "small",
    backgroundColor: "#163455",
    onClick: fn(),
  },
  render: (args) => <Button {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await userEvent.click(button);
    await userEvent.keyboard("{Enter}");
    await expect(args.onClick).toHaveBeenCalledTimes(2);
  },
};

export const SmallNavyArabicLabel: Story = {
  args: {
    label: "حفظ التغييرات",
    size: "small",
    backgroundColor: "#163455",
    onClick: fn(),
  },
  render: (args) => <Button {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await userEvent.click(button);
    await userEvent.keyboard("{Enter}");
    await expect(args.onClick).toHaveBeenCalledTimes(2);
  },
};

export const SmallBurgundyShortLabel: Story = {
  args: {
    label: "Save",
    size: "small",
    backgroundColor: "#8a2942",
    onClick: fn(),
  },
  render: (args) => <Button {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await userEvent.click(button);
    await userEvent.keyboard("{Enter}");
    await expect(args.onClick).toHaveBeenCalledTimes(2);
  },
};

export const SmallBurgundyLongLabel: Story = {
  args: {
    label: "Save and notify everyone on this project",
    size: "small",
    backgroundColor: "#8a2942",
    onClick: fn(),
  },
  render: (args) => <Button {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await userEvent.click(button);
    await userEvent.keyboard("{Enter}");
    await expect(args.onClick).toHaveBeenCalledTimes(2);
  },
};

export const SmallBurgundyArabicLabel: Story = {
  args: {
    label: "حفظ التغييرات",
    size: "small",
    backgroundColor: "#8a2942",
    onClick: fn(),
  },
  render: (args) => <Button {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await userEvent.click(button);
    await userEvent.keyboard("{Enter}");
    await expect(args.onClick).toHaveBeenCalledTimes(2);
  },
};

export const SmallForestShortLabel: Story = {
  args: {
    label: "Save",
    size: "small",
    backgroundColor: "#196447",
    onClick: fn(),
  },
  render: (args) => <Button {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await userEvent.click(button);
    await userEvent.keyboard("{Enter}");
    await expect(args.onClick).toHaveBeenCalledTimes(2);
  },
};

export const SmallForestLongLabel: Story = {
  args: {
    label: "Save and notify everyone on this project",
    size: "small",
    backgroundColor: "#196447",
    onClick: fn(),
  },
  render: (args) => <Button {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await userEvent.click(button);
    await userEvent.keyboard("{Enter}");
    await expect(args.onClick).toHaveBeenCalledTimes(2);
  },
};

export const SmallForestArabicLabel: Story = {
  args: {
    label: "حفظ التغييرات",
    size: "small",
    backgroundColor: "#196447",
    onClick: fn(),
  },
  render: (args) => <Button {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await userEvent.click(button);
    await userEvent.keyboard("{Enter}");
    await expect(args.onClick).toHaveBeenCalledTimes(2);
  },
};

export const SmallVioletShortLabel: Story = {
  args: {
    label: "Save",
    size: "small",
    backgroundColor: "#653bb3",
    onClick: fn(),
  },
  render: (args) => <Button {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await userEvent.click(button);
    await userEvent.keyboard("{Enter}");
    await expect(args.onClick).toHaveBeenCalledTimes(2);
  },
};

export const SmallVioletLongLabel: Story = {
  args: {
    label: "Save and notify everyone on this project",
    size: "small",
    backgroundColor: "#653bb3",
    onClick: fn(),
  },
  render: (args) => <Button {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await userEvent.click(button);
    await userEvent.keyboard("{Enter}");
    await expect(args.onClick).toHaveBeenCalledTimes(2);
  },
};

export const SmallVioletArabicLabel: Story = {
  args: {
    label: "حفظ التغييرات",
    size: "small",
    backgroundColor: "#653bb3",
    onClick: fn(),
  },
  render: (args) => <Button {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await userEvent.click(button);
    await userEvent.keyboard("{Enter}");
    await expect(args.onClick).toHaveBeenCalledTimes(2);
  },
};

export const MediumNavyShortLabel: Story = {
  args: {
    label: "Save",
    size: "medium",
    backgroundColor: "#163455",
    onClick: fn(),
  },
  render: (args) => <Button {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await userEvent.click(button);
    await userEvent.keyboard("{Enter}");
    await expect(args.onClick).toHaveBeenCalledTimes(2);
  },
};

export const MediumNavyLongLabel: Story = {
  args: {
    label: "Save and notify everyone on this project",
    size: "medium",
    backgroundColor: "#163455",
    onClick: fn(),
  },
  render: (args) => <Button {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await userEvent.click(button);
    await userEvent.keyboard("{Enter}");
    await expect(args.onClick).toHaveBeenCalledTimes(2);
  },
};

export const MediumNavyArabicLabel: Story = {
  args: {
    label: "حفظ التغييرات",
    size: "medium",
    backgroundColor: "#163455",
    onClick: fn(),
  },
  render: (args) => <Button {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await userEvent.click(button);
    await userEvent.keyboard("{Enter}");
    await expect(args.onClick).toHaveBeenCalledTimes(2);
  },
};

export const MediumBurgundyShortLabel: Story = {
  args: {
    label: "Save",
    size: "medium",
    backgroundColor: "#8a2942",
    onClick: fn(),
  },
  render: (args) => <Button {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await userEvent.click(button);
    await userEvent.keyboard("{Enter}");
    await expect(args.onClick).toHaveBeenCalledTimes(2);
  },
};

export const MediumBurgundyLongLabel: Story = {
  args: {
    label: "Save and notify everyone on this project",
    size: "medium",
    backgroundColor: "#8a2942",
    onClick: fn(),
  },
  render: (args) => <Button {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await userEvent.click(button);
    await userEvent.keyboard("{Enter}");
    await expect(args.onClick).toHaveBeenCalledTimes(2);
  },
};

export const MediumBurgundyArabicLabel: Story = {
  args: {
    label: "حفظ التغييرات",
    size: "medium",
    backgroundColor: "#8a2942",
    onClick: fn(),
  },
  render: (args) => <Button {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await userEvent.click(button);
    await userEvent.keyboard("{Enter}");
    await expect(args.onClick).toHaveBeenCalledTimes(2);
  },
};

export const MediumForestShortLabel: Story = {
  args: {
    label: "Save",
    size: "medium",
    backgroundColor: "#196447",
    onClick: fn(),
  },
  render: (args) => <Button {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await userEvent.click(button);
    await userEvent.keyboard("{Enter}");
    await expect(args.onClick).toHaveBeenCalledTimes(2);
  },
};

export const MediumForestLongLabel: Story = {
  args: {
    label: "Save and notify everyone on this project",
    size: "medium",
    backgroundColor: "#196447",
    onClick: fn(),
  },
  render: (args) => <Button {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await userEvent.click(button);
    await userEvent.keyboard("{Enter}");
    await expect(args.onClick).toHaveBeenCalledTimes(2);
  },
};

export const MediumForestArabicLabel: Story = {
  args: {
    label: "حفظ التغييرات",
    size: "medium",
    backgroundColor: "#196447",
    onClick: fn(),
  },
  render: (args) => <Button {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await userEvent.click(button);
    await userEvent.keyboard("{Enter}");
    await expect(args.onClick).toHaveBeenCalledTimes(2);
  },
};

export const MediumVioletShortLabel: Story = {
  args: {
    label: "Save",
    size: "medium",
    backgroundColor: "#653bb3",
    onClick: fn(),
  },
  render: (args) => <Button {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await userEvent.click(button);
    await userEvent.keyboard("{Enter}");
    await expect(args.onClick).toHaveBeenCalledTimes(2);
  },
};

export const MediumVioletLongLabel: Story = {
  args: {
    label: "Save and notify everyone on this project",
    size: "medium",
    backgroundColor: "#653bb3",
    onClick: fn(),
  },
  render: (args) => <Button {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await userEvent.click(button);
    await userEvent.keyboard("{Enter}");
    await expect(args.onClick).toHaveBeenCalledTimes(2);
  },
};

export const MediumVioletArabicLabel: Story = {
  args: {
    label: "حفظ التغييرات",
    size: "medium",
    backgroundColor: "#653bb3",
    onClick: fn(),
  },
  render: (args) => <Button {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await userEvent.click(button);
    await userEvent.keyboard("{Enter}");
    await expect(args.onClick).toHaveBeenCalledTimes(2);
  },
};

export const LargeNavyShortLabel: Story = {
  args: {
    label: "Save",
    size: "large",
    backgroundColor: "#163455",
    onClick: fn(),
  },
  render: (args) => <Button {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await userEvent.click(button);
    await userEvent.keyboard("{Enter}");
    await expect(args.onClick).toHaveBeenCalledTimes(2);
  },
};

export const LargeNavyLongLabel: Story = {
  args: {
    label: "Save and notify everyone on this project",
    size: "large",
    backgroundColor: "#163455",
    onClick: fn(),
  },
  render: (args) => <Button {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await userEvent.click(button);
    await userEvent.keyboard("{Enter}");
    await expect(args.onClick).toHaveBeenCalledTimes(2);
  },
};

export const LargeNavyArabicLabel: Story = {
  args: {
    label: "حفظ التغييرات",
    size: "large",
    backgroundColor: "#163455",
    onClick: fn(),
  },
  render: (args) => <Button {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await userEvent.click(button);
    await userEvent.keyboard("{Enter}");
    await expect(args.onClick).toHaveBeenCalledTimes(2);
  },
};

export const LargeBurgundyShortLabel: Story = {
  args: {
    label: "Save",
    size: "large",
    backgroundColor: "#8a2942",
    onClick: fn(),
  },
  render: (args) => <Button {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await userEvent.click(button);
    await userEvent.keyboard("{Enter}");
    await expect(args.onClick).toHaveBeenCalledTimes(2);
  },
};

export const LargeBurgundyLongLabel: Story = {
  args: {
    label: "Save and notify everyone on this project",
    size: "large",
    backgroundColor: "#8a2942",
    onClick: fn(),
  },
  render: (args) => <Button {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await userEvent.click(button);
    await userEvent.keyboard("{Enter}");
    await expect(args.onClick).toHaveBeenCalledTimes(2);
  },
};

export const LargeBurgundyArabicLabel: Story = {
  args: {
    label: "حفظ التغييرات",
    size: "large",
    backgroundColor: "#8a2942",
    onClick: fn(),
  },
  render: (args) => <Button {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await userEvent.click(button);
    await userEvent.keyboard("{Enter}");
    await expect(args.onClick).toHaveBeenCalledTimes(2);
  },
};

export const LargeForestShortLabel: Story = {
  args: {
    label: "Save",
    size: "large",
    backgroundColor: "#196447",
    onClick: fn(),
  },
  render: (args) => <Button {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await userEvent.click(button);
    await userEvent.keyboard("{Enter}");
    await expect(args.onClick).toHaveBeenCalledTimes(2);
  },
};

export const LargeForestLongLabel: Story = {
  args: {
    label: "Save and notify everyone on this project",
    size: "large",
    backgroundColor: "#196447",
    onClick: fn(),
  },
  render: (args) => <Button {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await userEvent.click(button);
    await userEvent.keyboard("{Enter}");
    await expect(args.onClick).toHaveBeenCalledTimes(2);
  },
};

export const LargeForestArabicLabel: Story = {
  args: {
    label: "حفظ التغييرات",
    size: "large",
    backgroundColor: "#196447",
    onClick: fn(),
  },
  render: (args) => <Button {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await userEvent.click(button);
    await userEvent.keyboard("{Enter}");
    await expect(args.onClick).toHaveBeenCalledTimes(2);
  },
};

export const LargeVioletShortLabel: Story = {
  args: {
    label: "Save",
    size: "large",
    backgroundColor: "#653bb3",
    onClick: fn(),
  },
  render: (args) => <Button {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await userEvent.click(button);
    await userEvent.keyboard("{Enter}");
    await expect(args.onClick).toHaveBeenCalledTimes(2);
  },
};

export const LargeVioletLongLabel: Story = {
  args: {
    label: "Save and notify everyone on this project",
    size: "large",
    backgroundColor: "#653bb3",
    onClick: fn(),
  },
  render: (args) => <Button {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await userEvent.click(button);
    await userEvent.keyboard("{Enter}");
    await expect(args.onClick).toHaveBeenCalledTimes(2);
  },
};

export const LargeVioletArabicLabel: Story = {
  args: {
    label: "حفظ التغييرات",
    size: "large",
    backgroundColor: "#653bb3",
    onClick: fn(),
  },
  render: (args) => <Button {...args} />,
  play: async ({ args, canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: args.label });
    await userEvent.click(button);
    await userEvent.keyboard("{Enter}");
    await expect(args.onClick).toHaveBeenCalledTimes(2);
  },
};
