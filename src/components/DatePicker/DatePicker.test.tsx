import { describe, expect, test } from "vitest";
import { useState } from "react";
import { CalendarDate } from "@internationalized/date";
import { configure, takeSnapshot } from "@chromatic-com/vitest";
import { renderScenario } from "../../test-setup";
import DatePicker, { type DateValue } from "./DatePicker";

configure({ title: "src/components/DatePicker/DatePicker" });

function ControlledExample() {
  const [value, setValue] = useState<DateValue[]>([
    new CalendarDate(2024, 1, 15),
  ]);
  const [open, setOpen] = useState(false);

  return (
    <div css={{ display: "flex", flexDirection: "column", gap: "16px" }}>
      <DatePicker
        value={value}
        onValueChange={(details) => setValue(details.value)}
        open={open}
        onOpenChange={(details) => setOpen(details.open)}
      >
        Select a date
      </DatePicker>
      <div
        css={{
          fontSize: "14px",
          color: "#6b7280",
          padding: "12px",
          backgroundColor: "#f3f4f6",
          borderRadius: "8px",
        }}
      >
        Selected:{" "}
        {value.length > 0
          ? `${value[0].year}-${value[0].month.toString().padStart(2, "0")}-${value[0].day.toString().padStart(2, "0")}`
          : "None"}
        <br />
        Open: {open ? "Yes" : "No"}
      </div>
      <button
        onClick={() => setValue([new CalendarDate(2024, 1, 1)])}
        css={{
          padding: "8px 16px",
          backgroundColor: "#3b82f6",
          color: "white",
          border: "none",
          borderRadius: "6px",
          cursor: "pointer",
          fontSize: "14px",
        }}
      >
        Set to January 1, 2024
      </button>
    </div>
  );
}

function MultipleControlledExample() {
  const [value, setValue] = useState<DateValue[]>([]);

  return (
    <div css={{ display: "flex", flexDirection: "column", gap: "16px" }}>
      <DatePicker
        type="multiple"
        value={value}
        onValueChange={(details) => setValue(details.value)}
      >
        Select multiple dates
      </DatePicker>
      <div
        css={{
          fontSize: "14px",
          color: "#6b7280",
          padding: "12px",
          backgroundColor: "#f3f4f6",
          borderRadius: "8px",
        }}
      >
        Selected dates ({value.length}):
        {value.length > 0 ? (
          <ul css={{ margin: "8px 0 0", paddingLeft: "20px" }}>
            {value.map((date, idx) => (
              <li key={idx}>
                {date.year}-{date.month.toString().padStart(2, "0")}-
                {date.day.toString().padStart(2, "0")}
              </li>
            ))}
          </ul>
        ) : (
          " None"
        )}
      </div>
    </div>
  );
}

function BookingDatePickerExample() {
  const [value, setValue] = useState<DateValue[]>([]);
  const [unavailableDates] = useState<DateValue[]>([
    new CalendarDate(2024, 1, 10),
    new CalendarDate(2024, 1, 11),
    new CalendarDate(2024, 1, 24),
  ]);

  const isDateUnavailable = (date: DateValue) => {
    return unavailableDates.some(
      (d) =>
        d.year === date.year && d.month === date.month && d.day === date.day,
    );
  };

  return (
    <div
      css={{
        display: "flex",
        flexDirection: "column",
        gap: "16px",
        padding: "24px",
        backgroundColor: "#f9fafb",
        borderRadius: "12px",
        maxWidth: "400px",
      }}
    >
      <div>
        <h3
          css={{
            margin: 0,
            fontSize: "18px",
            fontWeight: 600,
            color: "#111827",
          }}
        >
          Book Your Appointment
        </h3>
        <p css={{ margin: "4px 0 0", fontSize: "14px", color: "#6b7280" }}>
          Select an available date
        </p>
      </div>

      <DatePicker
        value={value}
        onValueChange={(details) => setValue(details.value)}
        isDateUnavailable={isDateUnavailable}
        minValue={new CalendarDate(2024, 1, 1)}
        maxValue={new CalendarDate(2024, 1, 31)}
        closeOnDateSelect
      >
        Appointment Date
      </DatePicker>

      {value.length > 0 && (
        <div
          css={{
            padding: "12px",
            backgroundColor: "#d1fae5",
            color: "#065f46",
            borderRadius: "8px",
            fontSize: "14px",
          }}
        >
          ✓ Appointment booked for: {value[0].year}-
          {value[0].month.toString().padStart(2, "0")}-
          {value[0].day.toString().padStart(2, "0")}
        </div>
      )}
    </div>
  );
}

function FormIntegrationExample() {
  const [value, setValue] = useState<DateValue[]>([]);
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (value.length === 0) {
      setErrorMessage("Please select a date");
    } else {
      setErrorMessage("");

      console.log(
        `Form submitted with date: ${value[0].year}-${value[0].month}-${value[0].day}`,
      );
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      css={{
        display: "flex",
        flexDirection: "column",
        gap: "16px",
        padding: "24px",
        backgroundColor: "#ffffff",
        border: "1px solid #e5e7eb",
        borderRadius: "12px",
        maxWidth: "400px",
      }}
    >
      <DatePicker
        value={value}
        onValueChange={(details) => {
          setValue(details.value);
          if (details.value.length > 0) {
            setErrorMessage("");
          }
        }}
        required
        name="appointmentDate"
        errorMessageId={errorMessage ? "date-error" : undefined}
      >
        Select Date *
      </DatePicker>

      {errorMessage && (
        <div
          id="date-error"
          css={{
            padding: "8px 12px",
            backgroundColor: "#fef2f2",
            color: "#dc2626",
            borderRadius: "6px",
            fontSize: "14px",
            border: "1px solid #fecaca",
          }}
        >
          {errorMessage}
        </div>
      )}

      <button
        type="submit"
        css={{
          padding: "10px 16px",
          backgroundColor: "#3b82f6",
          color: "white",
          border: "none",
          borderRadius: "6px",
          cursor: "pointer",
          fontSize: "14px",
          fontWeight: 500,
        }}
      >
        Submit
      </button>
    </form>
  );
}

describe("DatePicker", () => {
  test("Default", async () => {
    const screen = await renderScenario(
      <DatePicker>Select a date</DatePicker>,
      "centered",
    );
    await expect
      .element(screen.getByText("Select a date", { exact: true }))
      .toBeVisible();
    await expect.element(screen.getByRole("textbox")).toBeVisible();
    await expect
      .element(screen.getByRole("button", { name: "Clear", exact: true }))
      .toBeVisible();
    await expect
      .element(screen.getByRole("button", { name: "📅", exact: true }))
      .toHaveAttribute("aria-expanded", "false");
    await takeSnapshot("DatePicker - Default");

    await screen.getByRole("button", { name: "📅", exact: true }).click();
    await expect
      .element(screen.getByRole("columnheader", { name: "Sun", exact: true }))
      .toBeVisible();
  });

  test("WithMinMaxValue", async () => {
    const screen = await renderScenario(
      <DatePicker
        value={[new CalendarDate(2024, 6, 15)]}
        minValue={new CalendarDate(2024, 6, 1)}
        maxValue={new CalendarDate(2024, 6, 30)}
      >
        Choose a date in range
      </DatePicker>,
      "centered",
    );
    await expect
      .element(screen.getByText("Choose a date in range", { exact: true }))
      .toBeVisible();
    await expect.element(screen.getByRole("textbox")).toHaveValue("6/15/2024");
    await takeSnapshot("DatePicker - WithMinMaxValue");

    await screen.getByRole("button", { name: "📅", exact: true }).click();
    await expect
      .element(
        screen
          .getByRole("grid")
          .getByRole("button", { name: "15", exact: true }),
      )
      .toHaveAttribute("aria-selected", "true");
    await expect
      .element(
        screen
          .getByRole("grid")
          .getByRole("button", { name: "31", exact: true }),
      )
      .toBeDisabled();
  });

  test("CustomChildren", async () => {
    const screen = await renderScenario(
      <DatePicker>Book an Appointment</DatePicker>,
      "centered",
    );
    await expect
      .element(screen.getByText("Book an Appointment", { exact: true }))
      .toBeVisible();
    await expect
      .element(
        screen.getByRole("textbox", {
          name: "Book an Appointment",
          exact: true,
        }),
      )
      .toBeVisible();
    await takeSnapshot("DatePicker - CustomChildren");
  });

  test("MultipleSelection", async () => {
    const screen = await renderScenario(
      <DatePicker
        type="multiple"
        value={[
          new CalendarDate(2024, 1, 15),
          new CalendarDate(2024, 1, 20),
          new CalendarDate(2024, 1, 25),
        ]}
      >
        Select multiple dates
      </DatePicker>,
      "centered",
    );
    await expect
      .element(screen.getByText("Select multiple dates", { exact: true }))
      .toBeVisible();
    await expect
      .element(screen.getByRole("textbox"))
      .toHaveValue("1/15/2024, 1/20/2024, 1/25/2024");
    await takeSnapshot("DatePicker - MultipleSelection");
  });

  test("CloseOnSelect", async () => {
    const screen = await renderScenario(
      <DatePicker closeOnDateSelect>Close on select</DatePicker>,
      "centered",
    );
    await expect
      .element(screen.getByText("Close on select", { exact: true }))
      .toBeVisible();
    await expect
      .element(screen.getByRole("button", { name: "📅", exact: true }))
      .toHaveAttribute("aria-expanded", "false");
    await takeSnapshot("DatePicker - CloseOnSelect");

    await screen.getByRole("button", { name: "📅", exact: true }).click();
    await screen
      .getByRole("grid")
      .getByRole("button", { name: "15", exact: true })
      .click();
    await expect
      .element(screen.getByRole("button", { name: "📅", exact: true }))
      .toHaveAttribute("aria-expanded", "false");
  });

  test("Required", async () => {
    const screen = await renderScenario(
      <DatePicker required>Required Date *</DatePicker>,
      "centered",
    );
    await expect
      .element(screen.getByText("Required Date *", { exact: true }))
      .toBeVisible();
    await expect.element(screen.getByRole("textbox")).toBeRequired();
    await takeSnapshot("DatePicker - Required");
  });

  test("Disabled", async () => {
    const screen = await renderScenario(
      <DatePicker disabled value={[new CalendarDate(2024, 1, 15)]}>
        Disabled Date Picker
      </DatePicker>,
      "centered",
    );
    await expect
      .element(screen.getByText("Disabled Date Picker", { exact: true }))
      .toBeVisible();
    await expect.element(screen.getByRole("textbox")).toBeDisabled();
    await expect
      .element(screen.getByRole("button", { name: "📅", exact: true }))
      .toBeDisabled();
    await takeSnapshot("DatePicker - Disabled");
  });

  test("ReadOnly", async () => {
    const screen = await renderScenario(
      <DatePicker readOnly value={[new CalendarDate(2024, 1, 15)]}>
        Read-only Date Picker
      </DatePicker>,
      "centered",
    );
    await expect
      .element(screen.getByText("Read-only Date Picker", { exact: true }))
      .toBeVisible();
    await expect.element(screen.getByRole("textbox")).toHaveValue("1/15/2024");
    await takeSnapshot("DatePicker - ReadOnly");

    await screen.getByRole("button", { name: "📅", exact: true }).click();
    await expect
      .element(
        screen
          .getByRole("grid")
          .getByRole("button", { name: "15", exact: true }),
      )
      .toBeDisabled();
  });

  test("WeekStartsMonday", async () => {
    const screen = await renderScenario(
      <DatePicker weekStartsOn={1}>Week starts on Monday</DatePicker>,
      "centered",
    );
    await expect
      .element(screen.getByText("Week starts on Monday", { exact: true }))
      .toBeVisible();
    await takeSnapshot("DatePicker - WeekStartsMonday");

    await screen.getByRole("button", { name: "📅", exact: true }).click();
    await expect
      .element(screen.getByRole("columnheader").first())
      .toHaveTextContent("Mon");
  });

  test("FixedWeeks", async () => {
    const screen = await renderScenario(
      <DatePicker fixedWeeks>Fixed 6 Weeks</DatePicker>,
      "centered",
    );
    await expect
      .element(screen.getByText("Fixed 6 Weeks", { exact: true }))
      .toBeVisible();
    await takeSnapshot("DatePicker - FixedWeeks");

    await screen.getByRole("button", { name: "📅", exact: true }).click();
    await expect
      .element(screen.getByRole("grid").getByRole("row"))
      .toHaveLength(7);
  });

  test("NarrowWeekdays", async () => {
    const screen = await renderScenario(
      <DatePicker weekdayFormat="narrow">Narrow Weekday Format</DatePicker>,
      "centered",
    );
    await expect
      .element(screen.getByText("Narrow Weekday Format", { exact: true }))
      .toBeVisible();
    await takeSnapshot("DatePicker - NarrowWeekdays");

    await screen.getByRole("button", { name: "📅", exact: true }).click();
    await expect
      .element(screen.getByRole("columnheader").first())
      .toHaveTextContent(/^S$/);
  });

  test("LongWeekdays", async () => {
    const screen = await renderScenario(
      <DatePicker weekdayFormat="long">Long Weekday Format</DatePicker>,
      "centered",
    );
    await expect
      .element(screen.getByText("Long Weekday Format", { exact: true }))
      .toBeVisible();
    await takeSnapshot("DatePicker - LongWeekdays");

    await screen.getByRole("button", { name: "📅", exact: true }).click();
    await expect
      .element(screen.getByRole("columnheader").first())
      .toHaveTextContent("Sunday");
  });

  test("DisableDaysOutsideMonth", async () => {
    const screen = await renderScenario(
      <DatePicker disableDaysOutsideMonth>
        Days Outside Month Disabled
      </DatePicker>,
      "centered",
    );
    await expect
      .element(screen.getByText("Days Outside Month Disabled", { exact: true }))
      .toBeVisible();
    await takeSnapshot("DatePicker - DisableDaysOutsideMonth");

    await screen.getByRole("button", { name: "📅", exact: true }).click();
    const now = new Date();
    const firstDay = new Date(now.getFullYear(), now.getMonth(), 1);
    const lastDay = new Date(now.getFullYear(), now.getMonth() + 1, 0);
    const outsideDays = firstDay.getDay() + 6 - lastDay.getDay();
    expect(
      screen.container.querySelectorAll("button[aria-disabled=true]"),
    ).toHaveLength(outsideDays);
  });

  test("MultipleMonths", async () => {
    const screen = await renderScenario(
      <DatePicker numberOfMonths={2}>Multiple Months</DatePicker>,
      "centered",
    );
    await expect
      .element(screen.getByText("Multiple Months", { exact: true }))
      .toBeVisible();
    await takeSnapshot("DatePicker - MultipleMonths");

    await screen.getByRole("button", { name: "📅", exact: true }).click();
    await expect.element(screen.getByRole("dialog")).toBeVisible();
    await expect
      .element(screen.getByRole("button", { name: "Next month", exact: true }))
      .toBeVisible();
  });

  test("CustomDisabledDates", async () => {
    const screen = await renderScenario(
      <DatePicker
        isDateDisabled={(date: DateValue) => {
          // Disable weekends (Saturday and Sunday)
          const d = new Date(date.year, date.month - 1, date.day);
          return d.getDay() === 0 || d.getDay() === 6;
        }}
      >
        Weekends Disabled
      </DatePicker>,
      "centered",
    );
    await expect
      .element(screen.getByText("Weekends Disabled", { exact: true }))
      .toBeVisible();
    await takeSnapshot("DatePicker - CustomDisabledDates");

    await screen.getByRole("button", { name: "📅", exact: true }).click();
    await expect
      .element(
        screen
          .getByRole("grid")
          .getByRole("row")
          .nth(1)
          .getByRole("button")
          .first(),
      )
      .toBeDisabled();
    await expect
      .element(
        screen
          .getByRole("grid")
          .getByRole("row")
          .nth(1)
          .getByRole("button")
          .nth(1),
      )
      .toBeEnabled();
  });

  test("PreventDeselect", async () => {
    const screen = await renderScenario(
      <DatePicker preventDeselect value={[new CalendarDate(2024, 1, 15)]}>
        Prevent Deselect
      </DatePicker>,
      "centered",
    );
    await expect
      .element(screen.getByText("Prevent Deselect", { exact: true }))
      .toBeVisible();
    await expect.element(screen.getByRole("textbox")).toHaveValue("1/15/2024");
    await takeSnapshot("DatePicker - PreventDeselect");

    await screen.getByRole("button", { name: "📅", exact: true }).click();
    await screen
      .getByRole("grid")
      .getByRole("button", { name: "15", exact: true })
      .click();
    await expect.element(screen.getByRole("textbox")).toHaveValue("1/15/2024");
  });

  test("Controlled", async () => {
    const screen = await renderScenario(<ControlledExample />, "centered");
    await expect
      .element(screen.getByText(/Selected: 2024-01-15/))
      .toBeVisible();
    await takeSnapshot("DatePicker - Controlled");

    await screen
      .getByRole("button", { name: "Set to January 1, 2024", exact: true })
      .click();
    await expect.element(screen.getByRole("textbox")).toHaveValue("1/1/2024");
    await screen.getByRole("button", { name: "📅", exact: true }).click();
    await expect.element(screen.getByText(/Open: Yes/)).toBeVisible();
  });

  test("MultipleControlled", async () => {
    const screen = await renderScenario(
      <MultipleControlledExample />,
      "centered",
    );
    await expect
      .element(screen.getByText("Selected dates (0): None", { exact: true }))
      .toBeVisible();
    await takeSnapshot("DatePicker - MultipleControlled");

    await screen.getByRole("button", { name: "📅", exact: true }).click();
    await screen
      .getByRole("grid")
      .getByRole("button", { name: "15", exact: true })
      .click();
    await expect.element(screen.getByRole("listitem")).toBeVisible();
    await expect.element(screen.getByRole("textbox")).not.toHaveValue("");
  });

  test("BookingDatePicker", async () => {
    const screen = await renderScenario(
      <BookingDatePickerExample />,
      "centered",
    );
    await expect
      .element(
        screen.getByRole("heading", {
          name: "Book Your Appointment",
          exact: true,
        }),
      )
      .toBeVisible();
    await expect
      .element(
        screen.getByRole("textbox", { name: "Appointment Date", exact: true }),
      )
      .toBeVisible();
    await takeSnapshot("DatePicker - BookingDatePicker");
  });

  test("FormIntegration", async () => {
    const screen = await renderScenario(<FormIntegrationExample />, "centered");
    await expect
      .element(
        screen.getByRole("textbox", { name: "Select Date *", exact: true }),
      )
      .toBeRequired();
    await expect
      .element(screen.getByRole("button", { name: "Submit", exact: true }))
      .toBeVisible();
    await takeSnapshot("DatePicker - FormIntegration");
  });

  test("DifferentLocales", async () => {
    const screen = await renderScenario(
      <div css={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
        <DatePicker locale="en-US">English (US)</DatePicker>
        <DatePicker locale="es-ES">Español</DatePicker>
        <DatePicker locale="fr-FR">Français</DatePicker>
        <DatePicker locale="de-DE">Deutsch</DatePicker>
      </div>,
      "centered",
    );
    await expect
      .element(
        screen.getByRole("textbox", { name: "English (US)", exact: true }),
      )
      .toBeVisible();
    await expect
      .element(screen.getByRole("textbox", { name: "Español", exact: true }))
      .toBeVisible();
    await expect
      .element(screen.getByRole("textbox", { name: "Français", exact: true }))
      .toBeVisible();
    await expect
      .element(screen.getByRole("textbox", { name: "Deutsch", exact: true }))
      .toBeVisible();
    await takeSnapshot("DatePicker - DifferentLocales");
  });

  test("Variations", async () => {
    const screen = await renderScenario(
      <div css={{ display: "flex", flexDirection: "column", gap: "32px" }}>
        <DatePicker>Default</DatePicker>
        <DatePicker fixedWeeks>Fixed Weeks</DatePicker>
        <DatePicker weekStartsOn={1}>Week Starts Monday</DatePicker>
        <DatePicker type="multiple">Multiple Selection</DatePicker>
        <DatePicker closeOnDateSelect>Close on Select</DatePicker>
        <DatePicker weekdayFormat="narrow">Narrow Weekdays</DatePicker>
      </div>,
      "centered",
    );
    await expect.element(screen.getByRole("textbox")).toHaveLength(6);
    await expect
      .element(
        screen.getByRole("textbox", { name: "Narrow Weekdays", exact: true }),
      )
      .toBeVisible();
    await takeSnapshot("DatePicker - Variations");
  });
});
