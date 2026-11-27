import { configure, takeSnapshot } from "@chromatic-com/vitest";
import type { ReactNode } from "react";
import { describe, expect, test } from "vitest";
import { renderScenario } from "../../test-setup";
import AspectRatio from "./AspectRatio";

configure({ title: "src/components/AspectRatio/AspectRatio" });

const fill = { width: "100%", height: "100%" };
const centered = { ...fill, display: "flex", alignItems: "center", justifyContent: "center" };
const landscape = "https://images.unsplash.com/photo-1506905925346-21bda4d32df4";

function renderFrame(content: ReactNode) {
  return renderScenario(<div css={{ width: "600px", maxWidth: "100%" }}>{content}</div>, "centered");
}

describe("AspectRatio", () => {
  test.for([
    { name: "Default", src: landscape, alt: "Landscape", fit: "cover" },
    { name: "WithImage", src: "https://images.unsplash.com/photo-1469474968028-56623f02e42e", alt: "Nature", fit: "cover" },
    { name: "WithImageContain", src: landscape, alt: "Landscape", fit: "contain" },
  ] as const)("$name", async ({ name, src, alt, fit }) => {
    const screen = await renderFrame(
      <AspectRatio ratio={16 / 9}>
        <img src={src} alt={alt} css={{ ...fill, objectFit: fit, background: fit === "contain" ? "#f0f0f0" : undefined }} />
      </AspectRatio>,
    );
    await expect.element(screen.getByRole("img", { name: alt })).toHaveStyle({ objectFit: fit });
    await takeSnapshot(`AspectRatio - ${name}`);
  });

  test.for([
    { name: "Ratio16x9", label: "16:9", ratio: 16 / 9, start: "#667eea", end: "#764ba2" },
    { name: "Ratio4x3", label: "4:3", ratio: 4 / 3, start: "#f093fb", end: "#f5576c" },
    { name: "Ratio1x1", label: "1:1", ratio: 1, start: "#4facfe", end: "#00f2fe" },
    { name: "Ratio21x9", label: "21:9", ratio: 21 / 9, start: "#fa709a", end: "#fee140" },
    { name: "Ratio9x16", label: "9:16", ratio: 9 / 16, start: "#a8edea", end: "#fed6e3", color: "#333" },
  ])("$name", async ({ name, label, ratio, start, end, color = "white" }) => {
    const screen = await renderFrame(
      <AspectRatio ratio={ratio}>
        <div css={{ ...centered, background: `linear-gradient(135deg, ${start} 0%, ${end} 100%)`, color, fontSize: "24px", fontWeight: "bold" }}>
          {label}
        </div>
      </AspectRatio>,
    );
    const labelElement = screen.getByText(label, { exact: true });
    await expect.element(labelElement).toBeVisible();
    const { width, height } = labelElement.element().getBoundingClientRect();
    expect(width / height).toBeCloseTo(ratio, 2);
    await takeSnapshot(`AspectRatio - ${name}`);
  });

  test("WithText", async () => {
    const screen = await renderFrame(
      <AspectRatio ratio={16 / 9}>
        <div css={{ ...centered, flexDirection: "column", background: "#1f2937", color: "white", padding: "20px", textAlign: "center" }}>
          <h2 css={{ margin: "0 0 16px 0", fontSize: "28px" }}>Aspect Ratio Container</h2>
          <p css={{ margin: 0, fontSize: "16px", opacity: 0.8 }}>
            This content maintains a 16:9 aspect ratio regardless of the container width.
          </p>
        </div>
      </AspectRatio>,
    );
    await expect.element(screen.getByRole("heading", { name: "Aspect Ratio Container" })).toBeVisible();
    await takeSnapshot("AspectRatio - WithText");
  });

  test("WithVideo", async () => {
    const screen = await renderFrame(
      <AspectRatio ratio={16 / 9}>
        <video controls css={{ ...fill, objectFit: "cover" }} poster="https://images.unsplash.com/photo-1517694712202-14dd9538aa97">
          <source src="https://www.w3schools.com/html/mov_bbb.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
      </AspectRatio>,
    );
    expect(screen.container.querySelector("video")).toHaveAttribute("controls");
    await takeSnapshot("AspectRatio - WithVideo");
  });

  test("Responsive", async () => {
    const screen = await renderScenario(
      <div css={{ width: "100%", maxWidth: "800px" }}>
        <div css={{ width: "600px", maxWidth: "100%" }}>
          <AspectRatio ratio={16 / 9}>
            <div css={{
              ...centered,
              background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
              color: "white",
              fontSize: "clamp(16px, 4vw, 24px)",
              fontWeight: "bold",
              padding: "20px",
              textAlign: "center",
            }}>
              Resize the window to see the responsive behavior
            </div>
          </AspectRatio>
        </div>
      </div>,
      "centered",
    );
    await expect.element(screen.getByText("Resize the window to see the responsive behavior")).toBeVisible();
    await takeSnapshot("AspectRatio - Responsive");
  });

  test("MultipleRatios", async () => {
    const tiles = [
      { ratio: 1, label: "1:1", color: "#ef4444" },
      { ratio: 4 / 3, label: "4:3", color: "#f59e0b" },
      { ratio: 16 / 9, label: "16:9", color: "#10b981" },
      { ratio: 21 / 9, label: "21:9", color: "#3b82f6" },
    ];
    const screen = await renderFrame(
      <div css={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "16px", width: "100%", maxWidth: "800px" }}>
        {tiles.map(({ ratio, label, color }) => (
          <AspectRatio key={label} ratio={ratio}>
            <div css={{ ...centered, background: color, color: "white", fontWeight: "bold" }}>{label}</div>
          </AspectRatio>
        ))}
      </div>,
    );
    for (const { label } of tiles) {
      await expect.element(screen.getByText(label, { exact: true })).toBeVisible();
    }
    await takeSnapshot("AspectRatio - MultipleRatios");
  });
});
