import { configure, takeSnapshot } from "@chromatic-com/vitest";
import { describe, expect, test } from "vitest";
import { renderScenario } from "../../test-setup";
import Divider from "./Divider";

configure({ title: "PolarizedDivider" });

describe("Divider", () => {
  test.for([
    { name: "Default", color: "#d1d5db", inverted: false },
    { name: "CustomColor", color: "#ef4444", inverted: false },
    { name: "BlueColor", color: "#3b82f6", inverted: false },
    { name: "Inverted", color: "#ffffff", inverted: true },
  ])("$name", async ({ name, color, inverted }) => {
    const textColor = inverted ? "#ffffff" : "#374151";
    const screen = await renderScenario(
      <div css={{ width: "400px" }}>
        <p css={{ margin: "0 0 16px 0", color: textColor, paddingTop: inverted ? "16px" : undefined }}>
          Content above the divider
        </p>
        <Divider color={color} inverted={inverted} />
        <p css={{ margin: "16px 0 0 0", color: textColor, paddingBottom: inverted ? "16px" : undefined }}>
          Content below the divider
        </p>
      </div>,
      "centered",
    );
    await expect.element(screen.getByRole("separator")).toHaveStyle({ backgroundColor: color });
    await takeSnapshot(`Divider - ${name}`);
  });

  test("ThickGreen", async () => {
    const screen = await renderScenario(
      <div css={{ width: "400px" }}>
        <div css={{ height: "2px", backgroundColor: "#10b981", margin: "16px 0" }}>
          <Divider color="#10b981" />
        </div>
      </div>,
      "centered",
    );
    await expect.element(screen.getByRole("separator")).toHaveStyle({ backgroundColor: "#10b981" });
    await takeSnapshot("Divider - ThickGreen");
  });

  test("MultipleColors", async () => {
    const colors = ["#ef4444", "#3b82f6", "#10b981"];
    const screen = await renderScenario(
      <div css={{ width: "400px" }}>
        <h3 css={{ color: "#374151", margin: "0 0 8px 0" }}>Section 1</h3>
        {colors.map((color, index) => (
          <div key={color} css={{ display: "contents" }}>
            <Divider color={color} />
            <h3 css={{ color: "#374151", margin: "0 0 8px 0" }}>Section {index + 2}</h3>
          </div>
        ))}
      </div>,
      "centered",
    );
    const separators = screen.getByRole("separator");
    expect(separators.elements()).toHaveLength(colors.length);
    for (const [index, color] of colors.entries()) {
      await expect.element(separators.nth(index)).toHaveStyle({ backgroundColor: color });
    }
    await takeSnapshot("Divider - MultipleColors");
  });
});
