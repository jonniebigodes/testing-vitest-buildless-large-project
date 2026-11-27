import { configure, takeSnapshot } from "@chromatic-com/vitest";
import { describe, expect, test, vi } from "vitest";
import { userEvent } from "vitest/browser";
import { renderScenario } from "../../test-setup";
import Pagination, { type PaginationProps } from "./Pagination";
import { scenarios } from "./scenarios";

configure({ title: "src/components/Pagination/Pagination" });

const cases = Object.entries<PaginationProps>(scenarios).map(
  ([name, props]) => ({ name, props }),
);
const totalOverrides: Record<string, number> = {
  NoPages: 1,
  NegativePageCount: 1,
  RoundedPageCount: 4,
};
const initialOverrides: Record<string, number> = {
  BelowPageRange: 1,
  AbovePageRange: 5,
  RoundedPage: 4,
};
const gapCounts: Record<string, number> = {
  FirstOfMany: 1,
  LastOfMany: 1,
  MiddleOfMany: 2,
  AllNumbersVisible: 0,
  ZeroSiblingsSingleGap: 0,
};

describe("Pagination", () => {
  test.for(cases)("$name", async ({ name, props }) => {
    const onPageChange = vi.fn();
    const screen = await renderScenario(
      <Pagination {...props} onPageChange={onPageChange} />,
      "centered",
    );
    const navigation = screen.getByRole("navigation", {
      name: props.label ?? "Pagination",
      exact: true,
    });
    const last = totalOverrides[name] ?? props.totalPages;
    const current =
      initialOverrides[name] ?? props.page ?? props.defaultPage ?? 1;
    const getPage = (page: number) =>
      navigation.getByRole("button", { name: `Page ${page}`, exact: true });
    const previous = navigation.getByRole("button", {
      name: "Previous page",
      exact: true,
    });
    const next = navigation.getByRole("button", {
      name: "Next page",
      exact: true,
    });
    const firstPage = navigation.getByRole("button", {
      name: "First page",
      exact: true,
    });
    const lastPage = navigation.getByRole("button", {
      name: "Last page",
      exact: true,
    });

    async function expectCurrent(expected: number) {
      if (props.compact) {
        await expect
          .element(
            navigation.getByText(`Page ${expected} of ${last}`, {
              exact: true,
            }),
          )
          .toBeVisible();
      } else {
        await expect
          .element(getPage(expected))
          .toHaveAttribute("aria-current", "page");
      }
    }

    await expectCurrent(current);
    await expect.element(previous).toHaveProperty("disabled", current === 1);
    await expect.element(next).toHaveProperty("disabled", current === last);
    if (props.showFirstLast) {
      await expect.element(firstPage).toHaveProperty("disabled", current === 1);
      await expect
        .element(lastPage)
        .toHaveProperty("disabled", current === last);
    }
    if (!props.compact) {
      await expect.element(getPage(1)).toBeVisible();
      await expect.element(getPage(last)).toBeVisible();
      const gapCount = gapCounts[name];
      if (gapCount !== undefined)
        await expect
          .element(navigation.getByText("…", { exact: true }))
          .toHaveLength(gapCount);
    } else {
      await expect.element(getPage(current)).not.toBeInTheDocument();
    }
    await takeSnapshot(`Pagination - ${name}`);

    if (last === 1) return;
    if (name === "CurrentPageNoChange") {
      await getPage(current).click();
      expect(onPageChange).not.toHaveBeenCalled();
      return;
    }

    let requested: number;
    if (name === "NumberedJump") {
      await getPage(last).click();
      requested = last;
    } else if (name === "FirstPageJump") {
      await firstPage.click();
      requested = 1;
    } else if (name === "LastPageJump") {
      await lastPage.click();
      requested = last;
    } else if (name === "KeyboardActivation") {
      next.element().focus();
      await userEvent.keyboard("{Enter}");
      requested = current + 1;
    } else if (current < last) {
      await next.click();
      requested = current + 1;
    } else {
      await previous.click();
      requested = current - 1;
    }
    expect(onPageChange).toHaveBeenCalledExactlyOnceWith(requested);
    await expectCurrent(props.page === undefined ? requested : current);
  });
});
