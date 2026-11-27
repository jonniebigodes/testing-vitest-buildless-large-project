import { configure, takeSnapshot } from "@chromatic-com/vitest";
import { describe, expect, test, vi } from "vitest";
import { renderScenario } from "../../test-setup";
import { Avatar, type AvatarProps } from "./Avatar";

configure({ title: "src/components/Avatar/Avatar" });

const avatarUrl = "https://i.pravatar.cc/300";
const circle = { borderRadius: "50%", overflow: "hidden" };
const scenarios: (AvatarProps & { name: string })[] = [
  { name: "Default", src: avatarUrl, alt: "John Doe", fallback: "JD" },
  {
    name: "WithFallback",
    src: "https://invalid-url-that-will-fail.com/avatar.jpg",
    alt: "Jane Smith",
    fallback: "JS",
  },
  { name: "SingleLetter", alt: "Alice", fallback: "A" },
  { name: "ThreeLetters", alt: "Bob Anderson Brown", fallback: "BAB" },
  {
    name: "CustomStyled",
    src: `${avatarUrl}?img=3`,
    alt: "Sarah Johnson",
    fallback: "SJ",
    rootProps: { style: { ...circle, width: "100px", height: "100px", border: "3px solid #4F46E5" } },
  },
  { name: "WithStatusCallback", src: `${avatarUrl}?img=4`, alt: "Michael Chen", fallback: "MC" },
  {
    name: "Small",
    src: `${avatarUrl}?img=5`,
    alt: "Emma Wilson",
    fallback: "EW",
    rootProps: { style: { ...circle, width: "32px", height: "32px", fontSize: "12px" } },
  },
  {
    name: "Large",
    src: `${avatarUrl}?img=6`,
    alt: "David Miller",
    fallback: "DM",
    rootProps: { style: { ...circle, width: "150px", height: "150px", fontSize: "48px" } },
  },
];

describe("Avatar", () => {
  test.for(scenarios)("$name", async ({ name, ...props }) => {
    const onStatusChange = vi.fn();
    const screen = await renderScenario(<Avatar {...props} onStatusChange={onStatusChange} />, "centered");

    const avatar = screen.container.firstElementChild;
    expect(avatar).toHaveStyle({ borderRadius: "50%" });
    if (props.rootProps?.style) {
      const { width, height } = props.rootProps.style;
      expect(avatar).toHaveStyle({ width: String(width), height: String(height) });
    }
    if (props.src) {
      const image = screen.container.querySelector("img");
      expect(image).toHaveAttribute("src", props.src);
      expect(image).toHaveAttribute("alt", props.alt);
      expect(onStatusChange).toHaveBeenCalledWith({ status: "loading" });
      if (name === "WithFallback") {
        image?.dispatchEvent(new Event("error"));
        await expect.element(screen.getByText(props.fallback)).toBeVisible();
        expect(onStatusChange).toHaveBeenCalledWith({ status: "error" });
      }
    } else {
      await expect.element(screen.getByText(props.fallback)).toBeVisible();
    }
    await takeSnapshot(`Avatar - ${name}`);
  });

  test("AvatarGroup", async () => {
    const screen = await renderScenario(
      <div css={{ display: "flex", gap: "8px", flexDirection: "column" }}>
        <h1>Built with Ark UI</h1>
        <div css={{ display: "flex", gap: "8px" }}>
          {[1, 2, 3].map((index) => (
            <Avatar key={index} alt="Avatar Group" fallback="AG" />
          ))}
        </div>
      </div>,
      "centered",
    );
    expect(screen.getByText("AG", { exact: true }).elements()).toHaveLength(3);
    await takeSnapshot("Avatar - AvatarGroup");
  });

  test("OverlappingAvatars", async () => {
    const borders = ["red", "pink", "blue", "magenta", "green", "#22c55e",
      "#a855f7", "#06b6d4", "#f59e0b", "black", "purple", "cyan"];
    const screen = await renderScenario(
      <div css={{ display: "flex", flexDirection: "column" }}>
        <h1>Overlapping Avatars built with Ark UI</h1>
        <div css={{ display: "grid", gridTemplateRows: "repeat(4, 50px)", gridAutoFlow: "column", gap: "0px" }}>
          {borders.map((color, index) => (
            <Avatar
              key={color}
              alt={`User ${index + 1}`}
              fallback={`U${index + 1}`}
              rootProps={{ style: {
                ...circle,
                width: "50px",
                height: "50px",
                border: `2px solid ${color}`,
                boxSizing: "border-box",
              } }}
            />
          ))}
        </div>
      </div>,
      "centered",
    );
    expect(screen.getByText(/^U\d+$/).elements()).toHaveLength(12);
    await takeSnapshot("Avatar - OverlappingAvatars");
  });
});
