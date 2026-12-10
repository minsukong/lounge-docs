import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, it, vi } from "vitest";
import { Calendar } from "../components/calendar";
import { DatePicker } from "../components/date-picker";

it("navigates to the selected month and year before choosing a day", async () => {
  const user = userEvent.setup();
  const select = vi.fn();
  render(<Calendar defaultMonth="2026-02-10" captionLayout="dropdown" onChange={select} />);
  await user.selectOptions(screen.getByLabelText("연도 선택"), "2027");
  await user.selectOptions(screen.getByLabelText("월 선택"), "4");
  await user.click(screen.getByRole("button", { name: "2027-05-13" }));
  expect(select).toHaveBeenCalledWith("2027-05-13");
});

it("submits both endpoints after selecting a range across months", async () => {
  const user = userEvent.setup();
  const change = vi.fn();
  const { container } = render(<form><DatePicker mode="range" name="arrival" endName="departure"
    defaultMonth="2026-01-01" defaultOpen onRangeChange={change} /></form>);
  await user.click(screen.getByRole("button", { name: "2026-01-25" }));
  await user.click(screen.getByRole("button", { name: "2026-02-05" }));
  expect(change).toHaveBeenLastCalledWith({ from: "2026-01-25", to: "2026-02-05" });
  expect(Object.fromEntries(new FormData(container.querySelector("form")!))).toEqual({
    arrival: "2026-01-25", departure: "2026-02-05",
  });
});

it("keeps the selected date and time as separate form values", async () => {
  const user = userEvent.setup();
  const change = vi.fn();
  const { container } = render(<form><DatePicker mode="date-time" name="date" timeName="time"
    defaultOpen defaultMonth="2026-02-01" defaultTime="10:30:00" onTimeChange={change} /></form>);
  await user.click(screen.getByRole("button", { name: "2026-02-14" }));
  fireEvent.change(screen.getByLabelText("시간"), { target: { value: "11:45:30" } });
  expect(change).toHaveBeenCalledWith("11:45:30");
  expect(Object.fromEntries(new FormData(container.querySelector("form")!))).toEqual({
    date: "2026-02-14", time: "11:45:30",
  });
});

