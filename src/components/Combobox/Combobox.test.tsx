import { describe, expect, test, vi } from "vitest";
import { useState, type ReactNode } from "react";
import { configure, takeSnapshot } from "@chromatic-com/vitest";
import { renderScenario } from "../../test-setup";
import Combobox from "./Combobox";

configure({ title: "PolarizedCombobox" });

function renderExample(ui: ReactNode) {
  return renderScenario(
    <div css={{ width: "400px", maxWidth: "100%" }}>{ui}</div>,
    "centered",
  );
}

function WithChangeHandlerExample() {
  const [message, setMessage] = useState("");
  const items = ["React", "Vue", "Svelte", "Angular", "Solid"];

  return (
    <div css={{ display: "flex", flexDirection: "column", gap: "16px" }}>
      <Combobox
        label="Select a framework"
        placeholder="Choose a framework..."
        items={items}
        onValueChange={(details) => {
          setMessage(
            `Selected: ${details.value.length > 0 ? details.value.join(", ") : "None"}`,
          );
        }}
      />
      {message && (
        <div
          css={{
            padding: "12px",
            backgroundColor: "#e0f2fe",
            color: "#0c4a6e",
            borderRadius: "4px",
            fontSize: "14px",
          }}
        >
          {message}
        </div>
      )}
    </div>
  );
}

function WithOpenChangeHandlerExample() {
  const [isOpen, setIsOpen] = useState(false);
  const items = ["React", "Vue", "Svelte", "Angular", "Solid"];

  return (
    <div css={{ display: "flex", flexDirection: "column", gap: "16px" }}>
      <Combobox
        label="Select a framework"
        placeholder="Choose a framework..."
        items={items}
        open={isOpen}
        onOpenChange={(details) => setIsOpen(details.open)}
      />
      <div
        css={{
          padding: "12px",
          backgroundColor: "#f3f4f6",
          borderRadius: "6px",
          fontSize: "14px",
        }}
      >
        <strong>Dropdown state:</strong> {isOpen ? "Open" : "Closed"}
      </div>
    </div>
  );
}

describe("Combobox", () => {
  test("Default", async () => {
    const onValueChange = vi.fn();
    const screen = await renderExample(
      <Combobox
        label="Select a framework"
        placeholder="Choose a framework..."
        items={["React", "Vue", "Svelte", "Angular", "Solid"]}
        onValueChange={onValueChange}
      />,
    );
    await expect
      .element(screen.getByText("Select a framework", { exact: true }))
      .toBeVisible();
    await expect
      .element(screen.getByRole("combobox"))
      .toHaveAttribute("placeholder", "Choose a framework...");
    await takeSnapshot("Combobox - Default");

    await screen.getByRole("combobox").fill("Vue");
    await expect
      .element(screen.getByRole("option", { name: /^Vue\b/ }))
      .toBeVisible();
    await expect
      .element(screen.getByRole("option", { name: /^React\b/ }))
      .not.toBeInTheDocument();
    await screen.getByRole("option", { name: "Vue", exact: true }).click();
    await expect.element(screen.getByRole("combobox")).toHaveValue("Vue");
    expect(onValueChange).toHaveBeenCalledWith(
      expect.objectContaining({ value: ["Vue"] }),
    );
  });

  test("WithManyItems", async () => {
    const screen = await renderExample(
      <Combobox
        label="Select a country"
        placeholder="Search countries..."
        items={[
          "United States",
          "United Kingdom",
          "Canada",
          "Australia",
          "Germany",
          "France",
          "Italy",
          "Spain",
          "Netherlands",
          "Belgium",
          "Switzerland",
          "Sweden",
          "Norway",
          "Denmark",
          "Finland",
          "Poland",
          "Portugal",
          "Austria",
          "Ireland",
          "Greece",
        ]}
      />,
    );
    await expect
      .element(screen.getByText("Select a country", { exact: true }))
      .toBeVisible();
    await expect
      .element(screen.getByRole("combobox"))
      .toHaveAttribute("placeholder", "Search countries...");
    await takeSnapshot("Combobox - WithManyItems");

    await screen.getByRole("button", { name: "Toggle", exact: true }).click();
    await expect.element(screen.getByRole("option")).toHaveLength(20);
    await expect
      .element(screen.getByRole("option", { name: "Greece", exact: true }))
      .toBeVisible();
  });

  test("Open", async () => {
    const screen = await renderExample(
      <Combobox
        label="Select a framework"
        placeholder="Choose a framework..."
        items={["React", "Vue", "Svelte", "Angular", "Solid"]}
        open
      />,
    );
    await expect
      .element(screen.getByText("Select a framework", { exact: true }))
      .toBeVisible();
    await expect
      .element(screen.getByRole("combobox"))
      .toHaveAttribute("aria-expanded", "true");
    await expect.element(screen.getByRole("option")).toHaveLength(5);
    await expect
      .element(screen.getByRole("combobox"))
      .toHaveAttribute("placeholder", "Choose a framework...");
    await takeSnapshot("Combobox - Open");
  });

  test("Disabled", async () => {
    const screen = await renderExample(
      <Combobox
        label="Select a framework"
        placeholder="This combobox is disabled"
        items={["React", "Vue", "Svelte", "Angular", "Solid"]}
        disabled
      />,
    );
    await expect
      .element(screen.getByText("Select a framework", { exact: true }))
      .toBeVisible();
    await expect.element(screen.getByRole("combobox")).toBeDisabled();
    await expect
      .element(screen.getByRole("button", { name: "Toggle", exact: true }))
      .toBeDisabled();
    await expect
      .element(screen.getByRole("combobox"))
      .toHaveAttribute("placeholder", "This combobox is disabled");
    await takeSnapshot("Combobox - Disabled");
  });

  test("Required", async () => {
    const screen = await renderExample(
      <Combobox
        label="Select a framework (required)"
        placeholder="Choose a framework..."
        items={["React", "Vue", "Svelte", "Angular", "Solid"]}
        required
        name="framework"
      />,
    );
    await expect
      .element(
        screen.getByText("Select a framework (required)", { exact: true }),
      )
      .toBeVisible();
    await expect.element(screen.getByRole("combobox")).toBeRequired();
    await expect
      .element(screen.getByRole("combobox"))
      .toHaveAttribute("name", "framework");
    await expect
      .element(screen.getByRole("combobox"))
      .toHaveAttribute("placeholder", "Choose a framework...");
    await takeSnapshot("Combobox - Required");
  });

  test("WithFormName", async () => {
    const screen = await renderExample(
      <Combobox
        label="Favorite programming language"
        placeholder="Select..."
        items={[
          "JavaScript",
          "TypeScript",
          "Python",
          "Java",
          "C#",
          "Go",
          "Rust",
        ]}
        name="programming-language"
      />,
    );
    await expect
      .element(
        screen.getByText("Favorite programming language", { exact: true }),
      )
      .toBeVisible();
    await expect
      .element(screen.getByRole("combobox"))
      .toHaveAttribute("name", "programming-language");
    await expect
      .element(screen.getByRole("combobox"))
      .toHaveAttribute("placeholder", "Select...");
    await takeSnapshot("Combobox - WithFormName");
  });

  test("Multiple", async () => {
    const screen = await renderExample(
      <Combobox
        label="Select frameworks (multiple)"
        placeholder="Choose frameworks..."
        items={["React", "Vue", "Svelte", "Angular", "Solid", "Preact", "Lit"]}
        type="multiple"
      />,
    );
    await expect
      .element(
        screen.getByText("Select frameworks (multiple)", { exact: true }),
      )
      .toBeVisible();
    await expect
      .element(screen.getByRole("combobox"))
      .toHaveAttribute("placeholder", "Choose frameworks...");
    await takeSnapshot("Combobox - Multiple");

    await screen.getByRole("button", { name: "Toggle", exact: true }).click();
    const vue = screen.getByRole("option", { name: /^Vue\b/ });
    const react = screen.getByRole("option", { name: /^React\b/ });
    await vue.click();
    await expect.element(vue).toHaveAttribute("aria-selected", "true");
    await react.click();
    await expect.element(react).toHaveAttribute("aria-selected", "true");
    await expect.element(vue).toHaveAttribute("aria-selected", "true");
  });

  test("WithoutLabel", async () => {
    const screen = await renderExample(
      <Combobox
        placeholder="Search..."
        items={["Option 1", "Option 2", "Option 3", "Option 4"]}
      />,
    );
    await expect
      .element(screen.getByRole("combobox"))
      .toHaveAttribute("placeholder", "Search...");
    await takeSnapshot("Combobox - WithoutLabel");
  });

  test("WithChangeHandler", async () => {
    const screen = await renderExample(<WithChangeHandlerExample />);
    await expect
      .element(screen.getByText("Select a framework", { exact: true }))
      .toBeVisible();
    await takeSnapshot("Combobox - WithChangeHandler");

    await screen.getByRole("button", { name: "Toggle", exact: true }).click();
    await screen.getByRole("option", { name: "Vue", exact: true }).click();
    await expect
      .element(screen.getByText("Selected: Vue", { exact: true }))
      .toBeVisible();
  });

  test("WithOpenChangeHandler", async () => {
    const screen = await renderExample(<WithOpenChangeHandlerExample />);
    await expect
      .element(screen.getByText("Dropdown state: Closed", { exact: true }))
      .toBeVisible();
    await takeSnapshot("Combobox - WithOpenChangeHandler");

    await screen.getByRole("button", { name: "Toggle", exact: true }).click();
    await expect
      .element(screen.getByText("Dropdown state: Open", { exact: true }))
      .toBeVisible();
    await expect.element(screen.getByRole("listbox")).toBeVisible();
  });

  test("InForm", async () => {
    const screen = await renderExample(
      <form
        onSubmit={(e) => {
          e.preventDefault();
          const formData = new FormData(e.currentTarget);
          const data = Object.fromEntries(formData);
          alert(JSON.stringify(data, null, 2));
        }}
        css={{
          display: "flex",
          flexDirection: "column",
          gap: "16px",
          padding: "20px",
          border: "1px solid #e5e7eb",
          borderRadius: "8px",
        }}
      >
        <h3 css={{ margin: "0 0 8px 0", fontSize: "16px" }}>
          Developer Survey
        </h3>
        <Combobox
          label="Primary Framework"
          placeholder="Select framework..."
          items={["React", "Vue", "Svelte", "Angular", "Solid"]}
          name="framework"
          required
        />
        <Combobox
          label="Experience Level"
          placeholder="Select level..."
          items={["Beginner", "Intermediate", "Advanced", "Expert"]}
          name="experience"
          required
        />
        <Combobox
          label="Favorite Tool"
          placeholder="Select tool..."
          items={["VSCode", "WebStorm", "Sublime", "Vim", "Emacs"]}
          name="tool"
        />
        <button
          type="submit"
          css={{
            padding: "10px 16px",
            backgroundColor: "#3b82f6",
            color: "white",
            border: "none",
            borderRadius: "4px",
            cursor: "pointer",
            fontSize: "14px",
            fontWeight: "500",
          }}
        >
          Submit Survey
        </button>
      </form>,
    );
    await expect
      .element(
        screen.getByRole("heading", { name: "Developer Survey", exact: true }),
      )
      .toBeVisible();
    await expect.element(screen.getByRole("combobox")).toHaveLength(3);
    await expect
      .element(
        screen.getByRole("button", { name: "Submit Survey", exact: true }),
      )
      .toBeVisible();
    await expect
      .element(screen.getByPlaceholder("Select framework..."))
      .toHaveAttribute("name", "framework");
    await takeSnapshot("Combobox - InForm");
  });

  test("CustomWidth", async () => {
    const screen = await renderExample(
      <div css={{ width: "600px" }}>
        <Combobox
          label="Select a framework"
          placeholder="Choose a framework..."
          items={["React", "Vue", "Svelte", "Angular", "Solid"]}
        />
      </div>,
    );
    await expect
      .element(screen.getByRole("combobox"))
      .toHaveAttribute("placeholder", "Choose a framework...");
    await takeSnapshot("Combobox - CustomWidth");
  });

  test("SmallWidth", async () => {
    const screen = await renderExample(
      <div css={{ width: "200px" }}>
        <Combobox
          label="Size"
          placeholder="Select..."
          items={["XS", "S", "M", "L", "XL", "XXL"]}
        />
      </div>,
    );
    await expect
      .element(screen.getByText("Size", { exact: true }))
      .toBeVisible();
    await takeSnapshot("Combobox - SmallWidth");

    await screen.getByRole("button", { name: "Toggle", exact: true }).click();
    await expect
      .element(screen.getByRole("option", { name: "XXL", exact: true }))
      .toBeVisible();
  });

  test("Categories", async () => {
    const screen = await renderExample(
      <Combobox
        label="Select a category"
        placeholder="Choose a category..."
        items={[
          "Technology",
          "Science",
          "Health",
          "Business",
          "Entertainment",
          "Sports",
          "Politics",
          "Education",
          "Travel",
          "Food",
        ]}
      />,
    );
    await expect
      .element(screen.getByText("Select a category", { exact: true }))
      .toBeVisible();
    await expect
      .element(screen.getByRole("combobox"))
      .toHaveAttribute("placeholder", "Choose a category...");
    await takeSnapshot("Combobox - Categories");

    await screen.getByRole("button", { name: "Toggle", exact: true }).click();
    await expect
      .element(screen.getByRole("option", { name: "Technology", exact: true }))
      .toBeVisible();
  });

  test("ProgrammingLanguages", async () => {
    const screen = await renderExample(
      <Combobox
        label="Favorite programming language"
        placeholder="Select a language..."
        items={[
          "JavaScript",
          "TypeScript",
          "Python",
          "Java",
          "C#",
          "C++",
          "Go",
          "Rust",
          "Ruby",
          "PHP",
          "Swift",
          "Kotlin",
        ]}
      />,
    );
    await expect
      .element(
        screen.getByText("Favorite programming language", { exact: true }),
      )
      .toBeVisible();
    await expect
      .element(screen.getByRole("combobox"))
      .toHaveAttribute("placeholder", "Select a language...");
    await takeSnapshot("Combobox - ProgrammingLanguages");

    await screen.getByRole("button", { name: "Toggle", exact: true }).click();
    await expect
      .element(screen.getByRole("option", { name: "Kotlin", exact: true }))
      .toBeVisible();
  });
});
