import { configure, takeSnapshot } from "@chromatic-com/vitest";
import { describe, expect, test, vi } from "vitest";
import { renderScenario } from "../../test-setup";
import DropDownMenu from "./DropDownMenu";

configure({ title: "src/components/DropDownMenu/DropDownMenu" });

describe("DropDownMenu", () => {
  test.for([
    { name: "Default", label: "Options", color: "#3b82f6", options: ["Option 1", "Option 2", "Option 3", "Option 4"] },
    { name: "CustomColor", label: "Actions", color: "#ef4444", options: ["Edit", "Delete", "Archive", "Share"] },
    { name: "GreenColor", label: "Choose", color: "#10b981", options: ["Accept", "Decline", "Pending", "Review"] },
    { name: "Inverted", label: "Settings", color: "#1f2937", options: ["Profile", "Preferences", "Security", "Logout"], inverted: true },
    {
      name: "ManyOptions",
      label: "Countries",
      color: "#8b5cf6",
      options: ["United States", "United Kingdom", "Canada", "Australia", "Germany", "France", "Japan", "Brazil", "India", "Mexico"],
    },
    { name: "ShortOptions", label: "Priority", color: "#f59e0b", options: ["High", "Medium", "Low"] },
    { name: "WithCallback", label: "File", color: "#3b82f6", options: ["New", "Open", "Save", "Save As", "Exit"] },
  ])("$name", async ({ name, label, color, options, inverted }) => {
    const onSelect = vi.fn();
    const dropdown = <DropDownMenu label={label} color={color} inverted={inverted} onSelect={onSelect}>{options}</DropDownMenu>;
    const screen = await renderScenario(
      inverted ? (
        <div css={{ backgroundColor: "#1f2937", padding: "32px", borderRadius: "8px", minHeight: "300px" }}>
          {dropdown}
        </div>
      ) : dropdown,
      "centered",
    );
    const trigger = screen.getByRole("button", { name: `${label} ▼` });
    await expect.element(trigger).toHaveAttribute("aria-expanded", "false");
    await takeSnapshot(`DropDownMenu - ${name}`);

    await trigger.click();
    await expect.poll(() => screen.getByRole("menuitem").elements()).toHaveLength(options.length);
    await screen.getByRole("menuitem", { name: options[0], exact: true }).click();
    expect(onSelect).toHaveBeenCalledWith(options[0]);
    await expect.element(trigger).toHaveAttribute("aria-expanded", "false");
  });

  test("Multiple", async () => {
    const screen = await renderScenario(
      <div css={{ display: "flex", gap: "16px" }}>
        <DropDownMenu label="File" color="#3b82f6">{["New", "Open", "Save"]}</DropDownMenu>
        <DropDownMenu label="Edit" color="#ef4444">{["Cut", "Copy", "Paste"]}</DropDownMenu>
        <DropDownMenu label="View" color="#10b981">{["Zoom In", "Zoom Out", "Reset"]}</DropDownMenu>
      </div>,
      "centered",
    );
    expect(screen.getByRole("button").elements()).toHaveLength(3);
    await takeSnapshot("DropDownMenu - Multiple");
  });
});
