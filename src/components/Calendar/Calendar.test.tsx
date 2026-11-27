import { describe, expect, test, vi } from "vitest";
import { useState } from "react";
import { CalendarDate } from "@internationalized/date";
import { configure, takeSnapshot } from "@chromatic-com/vitest";
import { renderScenario } from "../../test-setup";
import Calendar, { type DateValue } from "./Calendar";

configure({ title: "src/components/Calendar/Calendar" });

function ControlledExample() {
  const [value, setValue] = useState<DateValue[]>([
    new CalendarDate(2024, 1, 15),
  ]);

  return (
    <div css={{ display: "flex", flexDirection: "column", gap: "16px" }}>
      <Calendar
        value={value}
        onValueChange={(details) => setValue(details.value)}
      >
        Select a date
      </Calendar>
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
      <Calendar
        type="multiple"
        value={value}
        onValueChange={(details) => setValue(details.value)}
      >
        Select multiple dates
      </Calendar>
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

function BookingCalendarExample() {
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

      <Calendar
        value={value}
        onValueChange={(details) => setValue(details.value)}
        isDateUnavailable={isDateUnavailable}
        minValue={new CalendarDate(2024, 1, 1)}
        maxValue={new CalendarDate(2024, 1, 31)}
      />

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

function EventCalendarExample() {
  const [value, setValue] = useState<DateValue[]>([
    new CalendarDate(2024, 1, 5),
    new CalendarDate(2024, 1, 12),
    new CalendarDate(2024, 1, 19),
    new CalendarDate(2024, 1, 26),
  ]);

  return (
    <div
      css={{
        display: "flex",
        flexDirection: "column",
        gap: "16px",
        padding: "24px",
        backgroundColor: "#ffffff",
        border: "1px solid #e5e7eb",
        borderRadius: "12px",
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
          Team Meeting Days
        </h3>
        <p css={{ margin: "4px 0 0", fontSize: "14px", color: "#6b7280" }}>
          Every Friday in January
        </p>
      </div>

      <Calendar
        type="multiple"
        value={value}
        onValueChange={(details) => setValue(details.value)}
        maxDays={5}
        placeholder={new CalendarDate(2024, 1, 1)}
      />

      <div css={{ fontSize: "13px", color: "#6b7280" }}>
        {value.length} meeting{value.length !== 1 ? "s" : ""} scheduled
      </div>
    </div>
  );
}

function BirthdayCalendarExample({ currentYear }: { currentYear: number }) {
  const [value, setValue] = useState<DateValue[]>([]);

  return (
    <div
      css={{
        display: "flex",
        flexDirection: "column",
        gap: "16px",
        padding: "24px",
        backgroundColor: "#fef3c7",
        borderRadius: "12px",
      }}
    >
      <div>
        <h3
          css={{
            margin: 0,
            fontSize: "18px",
            fontWeight: 600,
            color: "#92400e",
          }}
        >
          🎂 Select Your Birthday
        </h3>
        <p css={{ margin: "4px 0 0", fontSize: "14px", color: "#78350f" }}>
          We'll send you a special gift!
        </p>
      </div>

      <Calendar
        value={value}
        onValueChange={(details) => setValue(details.value)}
        maxValue={new CalendarDate(currentYear - 13, 12, 31)}
        placeholder={new CalendarDate(currentYear - 25, 1, 1)}
      />

      {value.length > 0 && (
        <div
          css={{
            padding: "12px",
            backgroundColor: "#fef9c3",
            color: "#713f12",
            borderRadius: "8px",
            fontSize: "14px",
            border: "1px solid #fde047",
          }}
        >
          Birthday: {value[0].year}-{value[0].month.toString().padStart(2, "0")}
          -{value[0].day.toString().padStart(2, "0")}
        </div>
      )}
    </div>
  );
}

describe("Calendar", () => {
  test("Default", async () => {
    const screen = await renderScenario(
      <Calendar>Select a date</Calendar>,
      "centered",
    );
    await expect
      .element(screen.getByText("Select a date", { exact: true }))
      .toBeVisible();
    await expect
      .element(screen.getByRole("columnheader", { name: "Sun", exact: true }))
      .toBeVisible();
    await expect
      .element(
        screen
          .getByRole("grid")
          .getByRole("button", { name: "15", exact: true }),
      )
      .toBeVisible();
    await takeSnapshot("Calendar - Default");
  });

  test("WithMinMaxValue", async () => {
    const screen = await renderScenario(
      <Calendar
        value={[new CalendarDate(2024, 6, 15)]}
        minValue={new CalendarDate(2024, 6, 1)}
        maxValue={new CalendarDate(2024, 6, 30)}
      >
        Choose a date in range
      </Calendar>,
      "centered",
    );
    await expect
      .element(screen.getByText("Choose a date in range", { exact: true }))
      .toBeVisible();
    await expect
      .element(screen.getByRole("button", { name: "June 2024", exact: true }))
      .toBeVisible();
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
    await takeSnapshot("Calendar - WithMinMaxValue");
  });

  test("CustomChildren", async () => {
    const screen = await renderScenario(
      <Calendar>Book an Appointment</Calendar>,
      "centered",
    );
    await expect
      .element(screen.getByText("Book an Appointment", { exact: true }))
      .toBeVisible();
    await expect.element(screen.getByRole("grid")).toBeVisible();
    await takeSnapshot("Calendar - CustomChildren");
  });

  test("MultipleSelection", async () => {
    const screen = await renderScenario(
      <Calendar
        type="multiple"
        value={[
          new CalendarDate(2024, 1, 15),
          new CalendarDate(2024, 1, 20),
          new CalendarDate(2024, 1, 25),
        ]}
      >
        Select multiple dates
      </Calendar>,
      "centered",
    );
    await expect
      .element(screen.getByText("Select multiple dates", { exact: true }))
      .toBeVisible();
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
          .getByRole("button", { name: "20", exact: true }),
      )
      .toHaveAttribute("aria-selected", "true");
    await expect
      .element(
        screen
          .getByRole("grid")
          .getByRole("button", { name: "25", exact: true }),
      )
      .toHaveAttribute("aria-selected", "true");
    await takeSnapshot("Calendar - MultipleSelection");
  });

  test("Disabled", async () => {
    const screen = await renderScenario(
      <Calendar disabled value={[new CalendarDate(2024, 1, 15)]}>
        Disabled Calendar
      </Calendar>,
      "centered",
    );
    await expect
      .element(screen.getByText("Disabled Calendar", { exact: true }))
      .toBeVisible();
    await expect
      .element(screen.getByRole("button", { name: "Next month", exact: true }))
      .toBeDisabled();
    await expect
      .element(
        screen
          .getByRole("grid")
          .getByRole("button", { name: "15", exact: true }),
      )
      .toBeDisabled();
    await takeSnapshot("Calendar - Disabled");
  });

  test("ReadOnly", async () => {
    const screen = await renderScenario(
      <Calendar readOnly value={[new CalendarDate(2024, 1, 15)]}>
        Read-only Calendar
      </Calendar>,
      "centered",
    );
    await expect
      .element(screen.getByText("Read-only Calendar", { exact: true }))
      .toBeVisible();
    await expect
      .element(
        screen
          .getByRole("grid")
          .getByRole("button", { name: "15", exact: true }),
      )
      .toBeDisabled();
    await expect
      .element(screen.getByRole("button", { name: "Next month", exact: true }))
      .toBeEnabled();
    await takeSnapshot("Calendar - ReadOnly");
  });

  test("WeekStartsMonday", async () => {
    const screen = await renderScenario(
      <Calendar weekStartsOn={1}>Week starts on Monday</Calendar>,
      "centered",
    );
    await expect
      .element(screen.getByText("Week starts on Monday", { exact: true }))
      .toBeVisible();
    await expect
      .element(screen.getByRole("columnheader").first())
      .toHaveTextContent("Mon");
    await takeSnapshot("Calendar - WeekStartsMonday");
  });

  test("FixedWeeks", async () => {
    const screen = await renderScenario(
      <Calendar fixedWeeks>Fixed 6 Weeks</Calendar>,
      "centered",
    );
    await expect
      .element(screen.getByText("Fixed 6 Weeks", { exact: true }))
      .toBeVisible();
    await expect
      .element(screen.getByRole("grid").getByRole("row"))
      .toHaveLength(7);
    await takeSnapshot("Calendar - FixedWeeks");
  });

  test("NarrowWeekdays", async () => {
    const screen = await renderScenario(
      <Calendar weekdayFormat="narrow">Narrow Weekday Format</Calendar>,
      "centered",
    );
    await expect
      .element(screen.getByText("Narrow Weekday Format", { exact: true }))
      .toBeVisible();
    await expect
      .element(screen.getByRole("columnheader").first())
      .toHaveTextContent(/^S$/);
    await takeSnapshot("Calendar - NarrowWeekdays");
  });

  test("LongWeekdays", async () => {
    const screen = await renderScenario(
      <Calendar weekdayFormat="long">Long Weekday Format</Calendar>,
      "centered",
    );
    await expect
      .element(screen.getByText("Long Weekday Format", { exact: true }))
      .toBeVisible();
    await expect
      .element(screen.getByRole("columnheader").first())
      .toHaveTextContent("Sunday");
    await takeSnapshot("Calendar - LongWeekdays");
  });

  test("DisableDaysOutsideMonth", async () => {
    const screen = await renderScenario(
      <Calendar disableDaysOutsideMonth>Days Outside Month Disabled</Calendar>,
      "centered",
    );
    await expect
      .element(screen.getByText("Days Outside Month Disabled", { exact: true }))
      .toBeVisible();
    await expect
      .element(
        screen
          .getByRole("grid")
          .getByRole("button", { name: "15", exact: true }),
      )
      .toBeEnabled();
    await takeSnapshot("Calendar - DisableDaysOutsideMonth");

    const now = new Date();
    const firstDay = new Date(now.getFullYear(), now.getMonth(), 1);
    const lastDay = new Date(now.getFullYear(), now.getMonth() + 1, 0);
    const outsideDays = firstDay.getDay() + 6 - lastDay.getDay();
    expect(
      screen.container.querySelectorAll("button[aria-disabled=true]"),
    ).toHaveLength(outsideDays);
  });

  test("MaxDaysLimit", async () => {
    const onValueChange = vi.fn();
    const screen = await renderScenario(
      <Calendar type="multiple" maxDays={3} onValueChange={onValueChange}>
        Max 3 Days Selection
      </Calendar>,
      "centered",
    );
    await expect
      .element(screen.getByText("Max 3 Days Selection", { exact: true }))
      .toBeVisible();
    await expect.element(screen.getByRole("grid")).toBeVisible();
    await takeSnapshot("Calendar - MaxDaysLimit");

    await screen
      .getByRole("grid")
      .getByRole("button", { name: "15", exact: true })
      .click();
    expect(onValueChange).toHaveBeenCalledWith(
      expect.objectContaining({
        value: [expect.objectContaining({ day: 15 })],
      }),
    );
  });

  test("CustomDisabledDates", async () => {
    const screen = await renderScenario(
      <Calendar
        isDateDisabled={(date: DateValue) => {
          // Disable weekends (Saturday and Sunday)
          const d = new Date(date.year, date.month - 1, date.day);
          return d.getDay() === 0 || d.getDay() === 6;
        }}
      >
        Weekends Disabled
      </Calendar>,
      "centered",
    );
    await expect
      .element(screen.getByText("Weekends Disabled", { exact: true }))
      .toBeVisible();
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
    await takeSnapshot("Calendar - CustomDisabledDates");
  });

  test("Controlled", async () => {
    const screen = await renderScenario(<ControlledExample />, "centered");
    await expect
      .element(screen.getByText("Selected: 2024-01-15", { exact: true }))
      .toBeVisible();
    await takeSnapshot("Calendar - Controlled");

    await screen
      .getByRole("button", { name: "Set to January 1, 2024", exact: true })
      .click();
    await expect
      .element(screen.getByText("Selected: 2024-01-01", { exact: true }))
      .toBeVisible();
  });

  test("MultipleControlled", async () => {
    const screen = await renderScenario(
      <MultipleControlledExample />,
      "centered",
    );
    await expect
      .element(screen.getByText("Selected dates (0): None", { exact: true }))
      .toBeVisible();
    await takeSnapshot("Calendar - MultipleControlled");

    await screen
      .getByRole("grid")
      .getByRole("button", { name: "15", exact: true })
      .click();
    await expect.element(screen.getByRole("listitem")).toBeVisible();
    await expect
      .element(
        screen
          .getByRole("grid")
          .getByRole("button", { name: "15", exact: true }),
      )
      .toHaveAttribute("aria-selected", "true");
  });

  test("BookingCalendar", async () => {
    const screen = await renderScenario(<BookingCalendarExample />, "centered");
    await expect
      .element(
        screen.getByRole("heading", {
          name: "Book Your Appointment",
          exact: true,
        }),
      )
      .toBeVisible();
    await expect.element(screen.getByRole("grid")).toBeVisible();
    await takeSnapshot("Calendar - BookingCalendar");
  });

  test("EventCalendar", async () => {
    const screen = await renderScenario(<EventCalendarExample />, "centered");
    await expect
      .element(
        screen.getByRole("heading", { name: "Team Meeting Days", exact: true }),
      )
      .toBeVisible();
    await expect
      .element(screen.getByText("4 meetings scheduled", { exact: true }))
      .toBeVisible();
    await takeSnapshot("Calendar - EventCalendar");

    await screen
      .getByRole("grid")
      .getByRole("button", { name: "15", exact: true })
      .click();
    await expect
      .element(screen.getByText("5 meetings scheduled", { exact: true }))
      .toBeVisible();
    await screen
      .getByRole("grid")
      .getByRole("button", { name: "16", exact: true })
      .click();
    await expect
      .element(screen.getByText("5 meetings scheduled", { exact: true }))
      .toBeVisible();
  });

  test("DifferentLocales", async () => {
    const screen = await renderScenario(
      <div css={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
        <Calendar locale="en-US">English (US)</Calendar>
        <Calendar locale="es-ES">Español</Calendar>
        <Calendar locale="fr-FR">Français</Calendar>
        <Calendar locale="de-DE">Deutsch</Calendar>
      </div>,
      "centered",
    );
    await expect
      .element(screen.getByText("English (US)", { exact: true }))
      .toBeVisible();
    await expect
      .element(screen.getByText("Español", { exact: true }))
      .toBeVisible();
    await expect
      .element(screen.getByText("Français", { exact: true }))
      .toBeVisible();
    await expect
      .element(screen.getByText("Deutsch", { exact: true }))
      .toBeVisible();
    await expect.element(screen.getByRole("grid")).toHaveLength(4);
    await takeSnapshot("Calendar - DifferentLocales");
  });

  test("ShortMonthFormat", async () => {
    const screen = await renderScenario(
      <Calendar monthFormat="short">Short Month Format</Calendar>,
      "centered",
    );
    await expect
      .element(screen.getByText("Short Month Format", { exact: true }))
      .toBeVisible();
    const month = new Intl.DateTimeFormat("en-US", {
      month: "short",
      year: "numeric",
    }).format(new Date());
    await expect
      .element(screen.getByRole("button", { name: month, exact: true }))
      .toBeVisible();
    await takeSnapshot("Calendar - ShortMonthFormat");
  });

  test("LongMonthFormat", async () => {
    const screen = await renderScenario(
      <Calendar monthFormat="long">Long Month Format</Calendar>,
      "centered",
    );
    await expect
      .element(screen.getByText("Long Month Format", { exact: true }))
      .toBeVisible();
    const month = new Intl.DateTimeFormat("en-US", {
      month: "long",
      year: "numeric",
    }).format(new Date());
    await expect
      .element(screen.getByRole("button", { name: month, exact: true }))
      .toBeVisible();
    await takeSnapshot("Calendar - LongMonthFormat");
  });

  test("BirthdayCalendar", async () => {
    const screen = await renderScenario(
      <BirthdayCalendarExample currentYear={new Date().getFullYear()} />,
      "centered",
    );
    await expect
      .element(
        screen.getByRole("heading", {
          name: "🎂 Select Your Birthday",
          exact: true,
        }),
      )
      .toBeVisible();
    await takeSnapshot("Calendar - BirthdayCalendar");

    await screen
      .getByRole("grid")
      .getByRole("button", { name: "15", exact: true })
      .click();
    await expect
      .element(screen.getByText(/^Birthday: .*?-01-15$/))
      .toBeVisible();
  });

  test("Variations", async () => {
    const screen = await renderScenario(
      <div css={{ display: "flex", flexDirection: "column", gap: "32px" }}>
        <Calendar>Default</Calendar>
        <Calendar fixedWeeks>Fixed Weeks</Calendar>
        <Calendar weekStartsOn={1}>Week Starts Monday</Calendar>
        <Calendar type="multiple" maxDays={5}>
          Multiple Selection
        </Calendar>
        <Calendar weekdayFormat="narrow">Narrow Weekdays</Calendar>
      </div>,
      "centered",
    );
    await expect.element(screen.getByRole("grid")).toHaveLength(5);
    await expect
      .element(screen.getByText("Fixed Weeks", { exact: true }))
      .toBeVisible();
    await expect
      .element(screen.getByText("Week Starts Monday", { exact: true }))
      .toBeVisible();
    await expect
      .element(screen.getByText("Multiple Selection", { exact: true }))
      .toBeVisible();
    await expect
      .element(screen.getByText("Narrow Weekdays", { exact: true }))
      .toBeVisible();
    await takeSnapshot("Calendar - Variations");
  });
});
