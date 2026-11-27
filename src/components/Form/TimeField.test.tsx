import { configure, takeSnapshot } from "@chromatic-com/vitest";
import { useState, type ReactNode } from "react";
import { describe, expect, test } from "vitest";
import { renderScenario } from "../../test-setup";
import TimeField from "./TimeField";

configure({ title: "src/components/Form/TimeField" });

const render = (ui: ReactNode) => renderScenario(ui, "centered");

function ControlledExample() {
  const [value, setValue] = useState("09:00");

  return (
    <div
      css={{
        display: "flex",
        flexDirection: "column",
        gap: "16px",
        minWidth: "300px",
      }}
    >
      <TimeField
        value={value}
        onValueChange={(details) => setValue(details.value)}
      >
        Select Time
      </TimeField>
      <div css={{ fontSize: "14px", color: "#6b7280" }}>
        Current time: {value || "(empty)"}
      </div>
      <button
        onClick={() => setValue("12:00")}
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
        Set to 12:00
      </button>
    </div>
  );
}

function WithValidationExample() {
  const [value, setValue] = useState("");
  const [error, setError] = useState("");

  const handleChange = (details: {
    value: string;
    valueAsTime: { hour: number; minute: number; second?: number };
  }) => {
    setValue(details.value);

    // Validate: time must be between 9 AM and 5 PM
    if (details.valueAsTime.hour < 9 || details.valueAsTime.hour >= 17) {
      setError("Time must be between 9:00 AM and 5:00 PM");
    } else {
      setError("");
    }
  };

  return (
    <div
      css={{
        display: "flex",
        flexDirection: "column",
        gap: "8px",
        minWidth: "300px",
      }}
    >
      <TimeField
        value={value}
        onValueChange={handleChange}
        minValue="09:00"
        maxValue="17:00"
        required
        errorMessageId="time-error"
      >
        Business Hours
      </TimeField>
      {error && (
        <div
          id="time-error"
          css={{
            padding: "8px 12px",
            backgroundColor: "#fee2e2",
            color: "#991b1b",
            borderRadius: "6px",
            fontSize: "13px",
          }}
        >
          {error}
        </div>
      )}
    </div>
  );
}

function FormSubmissionExample() {
  const [submittedTime, setSubmittedTime] = useState("");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const time = formData.get("appointment-time") as string;
    setSubmittedTime(time);
  };

  return (
    <form
      onSubmit={handleSubmit}
      css={{
        display: "flex",
        flexDirection: "column",
        gap: "16px",
        padding: "24px",
        border: "1px solid #e5e7eb",
        borderRadius: "8px",
        minWidth: "350px",
      }}
    >
      <TimeField
        name="appointment-time"
        required
        minValue="08:00"
        maxValue="20:00"
      >
        Appointment Time
      </TimeField>
      <button
        type="submit"
        css={{
          padding: "10px 20px",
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
      {submittedTime && (
        <div
          css={{
            padding: "12px",
            backgroundColor: "#f3f4f6",
            borderRadius: "6px",
            fontSize: "14px",
          }}
        >
          Submitted time: <strong>{submittedTime}</strong>
        </div>
      )}
    </form>
  );
}

function ScheduleFormExample() {
  const [startTime, setStartTime] = useState("09:00");
  const [endTime, setEndTime] = useState("17:00");

  const calculateDuration = () => {
    const [startHour, startMin] = startTime.split(":").map(Number);
    const [endHour, endMin] = endTime.split(":").map(Number);
    const hours = Math.abs(endHour - startHour);
    const minutes = Math.abs(endMin - startMin);
    return { hours, minutes };
  };

  const duration = calculateDuration();

  return (
    <div
      css={{
        display: "flex",
        flexDirection: "column",
        gap: "20px",
        padding: "24px",
        backgroundColor: "#f9fafb",
        borderRadius: "12px",
        minWidth: "400px",
      }}
    >
      <h3
        css={{
          margin: 0,
          fontSize: "18px",
          fontWeight: 600,
          color: "#111827",
        }}
      >
        Schedule Your Day
      </h3>

      <TimeField
        value={startTime}
        onValueChange={(details) => setStartTime(details.value)}
        minValue="00:00"
        maxValue="23:59"
      >
        Start Time
      </TimeField>

      <TimeField
        value={endTime}
        onValueChange={(details) => setEndTime(details.value)}
        minValue="00:00"
        maxValue="23:59"
      >
        End Time
      </TimeField>

      <div
        css={{
          padding: "12px",
          backgroundColor: "#dbeafe",
          color: "#1e40af",
          borderRadius: "8px",
          fontSize: "14px",
        }}
      >
        Duration: {duration.hours} hours {duration.minutes} minutes
      </div>
    </div>
  );
}

function BusinessHoursExample() {
  const [openTime, setOpenTime] = useState("09:00");
  const [closeTime, setCloseTime] = useState("17:30");

  return (
    <div
      css={{
        display: "flex",
        flexDirection: "column",
        gap: "20px",
        padding: "32px",
        backgroundColor: "#ffffff",
        border: "1px solid #e5e7eb",
        borderRadius: "12px",
        minWidth: "400px",
      }}
    >
      <div>
        <h3
          css={{
            margin: 0,
            fontSize: "20px",
            fontWeight: 600,
            color: "#111827",
          }}
        >
          Business Hours
        </h3>
        <p css={{ margin: "4px 0 0", fontSize: "14px", color: "#6b7280" }}>
          Set your operating hours
        </p>
      </div>

      <TimeField
        value={openTime}
        onValueChange={(details) => setOpenTime(details.value)}
        minValue="06:00"
        maxValue="12:00"
      >
        Opening Time
      </TimeField>

      <TimeField
        value={closeTime}
        onValueChange={(details) => setCloseTime(details.value)}
        minValue="12:00"
        maxValue="23:59"
      >
        Closing Time
      </TimeField>

      <div
        css={{
          padding: "16px",
          backgroundColor: "#f0fdf4",
          border: "1px solid #86efac",
          borderRadius: "8px",
        }}
      >
        <div
          css={{
            fontSize: "14px",
            fontWeight: 600,
            color: "#166534",
            marginBottom: "4px",
          }}
        >
          Summary
        </div>
        <div css={{ fontSize: "13px", color: "#15803d" }}>
          Open: {openTime}
          <br />
          Close: {closeTime}
        </div>
      </div>
    </div>
  );
}

describe("TimeField", () => {
  test("Default", async () => {
    const screen = await render(
      <TimeField placeholder="Enter time">Select Time</TimeField>,
    );

    await expect.element(screen.getByText("Select Time")).toBeVisible();
    await expect.element(screen.getByPlaceholder("Enter time")).toBeVisible();

    await takeSnapshot("TimeField - Default");
  });

  test("WithMinMaxValue", async () => {
    const screen = await render(
      <TimeField value="14:30" minValue="09:00" maxValue="18:00">
        Meeting Time
      </TimeField>,
    );

    await expect.element(screen.getByText("Meeting Time")).toBeVisible();
    const input = screen.container.querySelector("input");
    expect(input).toHaveValue("14:30");
    expect(input).toHaveAttribute("min", "09:00");
    expect(input).toHaveAttribute("max", "18:00");
    await expect
      .element(screen.getByRole("button", { name: "Clear time" }))
      .toBeVisible();

    await takeSnapshot("TimeField - WithMinMaxValue");
  });

  test("CustomChildren", async () => {
    const screen = await render(
      <TimeField placeholder="Select your preferred time">
        Appointment Start Time
      </TimeField>,
    );

    await expect
      .element(screen.getByText("Appointment Start Time"))
      .toBeVisible();
    await expect
      .element(screen.getByPlaceholder("Select your preferred time"))
      .toBeVisible();

    await takeSnapshot("TimeField - CustomChildren");
  });

  test("Required", async () => {
    const screen = await render(<TimeField required>Required Time</TimeField>);

    await expect.element(screen.getByText("Required Time")).toBeVisible();
    expect(screen.container.querySelector("input")).toBeRequired();

    await takeSnapshot("TimeField - Required");
  });

  test("Disabled", async () => {
    const screen = await render(
      <TimeField value="10:30" disabled>
        Disabled Time
      </TimeField>,
    );

    const input = screen.container.querySelector("input");
    expect(input).toBeDisabled();
    expect(input).toHaveValue("10:30");
    await expect
      .element(screen.getByRole("button", { name: "Clear time" }))
      .not.toBeInTheDocument();

    await takeSnapshot("TimeField - Disabled");
  });

  test("ReadOnly", async () => {
    const screen = await render(
      <TimeField value="15:45" readOnly>
        Read-only Time
      </TimeField>,
    );

    const input = screen.container.querySelector("input");
    expect(input).toHaveAttribute("readonly");
    expect(input).toHaveValue("15:45");
    await expect
      .element(screen.getByRole("button", { name: "Clear time" }))
      .not.toBeInTheDocument();

    await takeSnapshot("TimeField - ReadOnly");
  });

  test("TwelveHourFormat", async () => {
    const screen = await render(
      <TimeField hourCycle={12} value="14:30">
        12-Hour Format
      </TimeField>,
    );

    await expect.element(screen.getByText("12-Hour Format")).toBeVisible();
    expect(screen.container.querySelector("input")).toHaveValue("14:30");

    await takeSnapshot("TimeField - TwelveHourFormat");
  });

  test("TwentyFourHourFormat", async () => {
    const screen = await render(
      <TimeField hourCycle={24} value="14:30">
        24-Hour Format
      </TimeField>,
    );

    await expect.element(screen.getByText("24-Hour Format")).toBeVisible();
    expect(screen.container.querySelector("input")).toHaveValue("14:30");

    await takeSnapshot("TimeField - TwentyFourHourFormat");
  });

  test("WithSeconds", async () => {
    const screen = await render(
      <TimeField allowSeconds value="10:30:45">
        Time with Seconds
      </TimeField>,
    );

    const input = screen.container.querySelector("input");
    expect(input).toHaveAttribute("step", "1");
    expect(input).toHaveValue("10:30:45");

    await takeSnapshot("TimeField - WithSeconds");
  });

  test("WithName", async () => {
    const screen = await render(
      <TimeField name="meeting-time">Meeting Time</TimeField>,
    );

    await expect.element(screen.getByText("Meeting Time")).toBeVisible();
    expect(screen.container.querySelector("input")).toHaveAttribute(
      "name",
      "meeting-time",
    );

    await takeSnapshot("TimeField - WithName");
  });

  test("Controlled", async () => {
    const screen = await render(<ControlledExample />);

    await expect.element(screen.getByText("Current time: 09:00")).toBeVisible();

    await takeSnapshot("TimeField - Controlled");

    await screen.getByRole("button", { name: "Set to 12:00" }).click();
    await expect.element(screen.getByText("Current time: 12:00")).toBeVisible();
    await screen.getByRole("button", { name: "Clear time" }).click();
    await expect
      .element(screen.getByText("Current time: (empty)"))
      .toBeVisible();
    expect(screen.container.querySelector("input")).toHaveValue("");
  });

  test("WithValidation", async () => {
    const screen = await render(<WithValidationExample />);

    await expect.element(screen.getByText("Business Hours")).toBeVisible();
    const input = screen.container.querySelector("input");
    expect(input).toHaveAttribute("aria-describedby", "time-error");
    expect(input).toHaveAttribute("min", "09:00");
    expect(input).toHaveAttribute("max", "17:00");
    expect(input).toBeRequired();

    await takeSnapshot("TimeField - WithValidation");
  });

  test("FormSubmission", async () => {
    const screen = await render(<FormSubmissionExample />);

    await expect
      .element(screen.getByRole("button", { name: "Submit" }))
      .toBeVisible();
    const input = screen.container.querySelector("input");
    expect(input).toHaveAttribute("name", "appointment-time");
    expect(input).toBeRequired();

    await takeSnapshot("TimeField - FormSubmission");
  });

  test("ScheduleForm", async () => {
    const screen = await render(<ScheduleFormExample />);

    await expect
      .element(screen.getByRole("heading", { name: "Schedule Your Day" }))
      .toBeVisible();
    await expect
      .element(screen.getByText("Duration: 8 hours 0 minutes"))
      .toBeVisible();

    await takeSnapshot("TimeField - ScheduleForm");
  });

  test("Variations", async () => {
    const screen = await render(
      <div
        css={{
          display: "flex",
          flexDirection: "column",
          gap: "24px",
          minWidth: "350px",
        }}
      >
        <TimeField>Default</TimeField>
        <TimeField allowSeconds>With Seconds</TimeField>
        <TimeField hourCycle={12}>12-Hour Format</TimeField>
        <TimeField required>Required</TimeField>
        <TimeField disabled value="10:30">
          Disabled
        </TimeField>
        <TimeField readOnly value="15:45">
          Read-only
        </TimeField>
      </div>,
    );

    await expect.element(screen.getByText("12-Hour Format")).toBeVisible();
    expect(
      screen.container.querySelectorAll('input[type="time"]'),
    ).toHaveLength(6);
    expect(
      screen.container.querySelector('input[step="1"]'),
    ).toBeInTheDocument();
    expect(screen.container.querySelector("input:disabled")).toHaveValue(
      "10:30",
    );
    expect(screen.container.querySelector("input[readonly]")).toHaveValue(
      "15:45",
    );

    await takeSnapshot("TimeField - Variations");
  });

  test("BusinessHours", async () => {
    const screen = await render(<BusinessHoursExample />);

    await expect
      .element(screen.getByRole("heading", { name: "Business Hours" }))
      .toBeVisible();
    await expect.element(screen.getByText(/open: 09:00/i)).toBeVisible();
    await expect.element(screen.getByText(/close: 17:30/i)).toBeVisible();

    await takeSnapshot("TimeField - BusinessHours");
  });
});
