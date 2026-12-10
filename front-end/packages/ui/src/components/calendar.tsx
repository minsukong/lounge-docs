"use client";

import { Fragment, useState, type ReactNode } from "react";
import { LoungeIcon } from "./icon";
import { cn } from "../lib/utils";

export type CalendarRange = { from: string; to?: string };

type CalendarProps = {
  value?: string;
  onChange: (date: string) => void;
  min?: string;
  max?: string;
  defaultMonth?: string;
  locale?: string;
  minimumWeeks?: 4 | 5;
  months?: 1 | 2;
  captionLayout?: "label" | "dropdown";
  range?: CalendarRange;
  disabledDates?: readonly string[];
  weekNumbers?: boolean;
  dayNote?: (date: string) => string | undefined;
  cellSize?: "default" | "large";
  /** 오늘로 표시할 날짜(YYYY-MM-DD). 서버 기준 시각을 쓸 때 전달하며, 없으면 기기 날짜를 씁니다. */
  today?: string;
  /** 이미 예약되어 선택할 수 없는 날짜. 취소선으로 표시합니다. */
  bookedDates?: readonly string[];
  /** 달력 카드 아래에 구분선과 함께 붙는 영역(빠른 선택, 시간 입력 등). */
  footer?: ReactNode;
};

function dateKey(day: Date) {
  return [day.getFullYear(), String(day.getMonth() + 1).padStart(2, "0"), String(day.getDate()).padStart(2, "0")].join("-");
}

/** 일요일 시작 주차: 1월 1일이 포함된 주를 1주차로 센다. */
function sundayWeek(sunday: Date) {
  const saturday = Date.UTC(sunday.getFullYear(), sunday.getMonth(), sunday.getDate() + 6);
  const year = new Date(saturday).getUTCFullYear();
  const jan1 = new Date(Date.UTC(year, 0, 1));
  const firstSunday = jan1.getTime() - jan1.getUTCDay() * 86400000;
  return Math.floor((saturday - firstSunday) / 604800000) + 1;
}

function monthDate(year: number, month: number) {
  return new Date(year, month, 1, 12);
}

type MonthGridProps = Pick<CalendarProps, "value" | "range" | "min" | "max" | "disabledDates" | "bookedDates" | "onChange" | "weekNumbers" | "cellSize" | "dayNote"> & {
  month: Date; locale: string; minimumWeeks: number; hideOutside: boolean; today: string;
};

function MonthGrid({ value, range, min, max, disabledDates, bookedDates, onChange, month, locale, minimumWeeks, hideOutside, weekNumbers, cellSize, dayNote, today }: MonthGridProps) {
  const year = month.getFullYear();
  const index = month.getMonth();
  const first = monthDate(year, index).getDay();
  const days = new Date(year, index + 1, 0).getDate();
  const slots = Math.max(Math.ceil((first + days) / 7), minimumWeeks) * 7;
  const weekday = new Intl.DateTimeFormat(locale, { weekday: "short" });
  return (
    <div className={cn("grid gap-y-2 text-center", weekNumbers ? "grid-cols-8" : "grid-cols-7")}>
      {weekNumbers && <span className="sr-only">주차</span>}{weekNumbers && <span aria-hidden />}
      {Array.from({ length: 7 }, (_, i) => (
        <span key={i} className="w-7 text-xs leading-normal text-muted-foreground">
          {weekday.format(new Date(2026, 1, 1 + i)).slice(0, 2)}
        </span>
      ))}
      {Array.from({ length: slots }, (_, i) => {
        const day = new Date(year, index, i - first + 1, 12);
        const key = dateKey(day);
        const outside = day.getMonth() !== index;
        const week = weekNumbers && i % 7 === 0 ? (
          <small aria-label="주차" className="self-center text-sm text-muted-foreground">{String(sundayWeek(day)).padStart(2, "0")}</small>
        ) : null;
        if (hideOutside && outside) return <Fragment key={key}>{week}<span /></Fragment>;
        const endpoint = range ? key === range.from || key === range.to : key === value;
        const within = Boolean(range?.to && key > range.from && key < range.to);
        const booked = Boolean(bookedDates?.includes(key));
        const note = !outside && dayNote ? dayNote(key) : undefined;
        return (
          <Fragment key={key}>{week}<button type="button" aria-label={key} aria-pressed={endpoint || within}
            aria-current={key === today ? "date" : undefined}
            disabled={Boolean((min && key < min) || (max && key > max) || disabledDates?.includes(key) || booked)}
            className={cn(
              "grid place-items-center rounded-lg text-sm transition-colors hover:bg-muted disabled:opacity-40",
              cellSize === "large" ? "size-12 content-center gap-0.5 leading-none" : "size-7",
              key === today && "bg-muted", outside && "text-muted-foreground",
              booked && "text-muted-foreground line-through disabled:opacity-100",
              within && "rounded-none bg-muted", endpoint && "bg-primary text-primary-foreground hover:bg-primary",
            )}
            onClick={() => onChange(key)}
          >{day.getDate()}{note && <small className="text-[0.625rem] text-muted-foreground in-aria-pressed:text-primary-foreground/70">{note}</small>}</button></Fragment>
        );
      })}
    </div>
  );
}

export function Calendar({ value, onChange, min, max, defaultMonth, locale = "ko-KR", minimumWeeks = 5,
  months = 1, captionLayout = "label", range, disabledDates, bookedDates, weekNumbers, cellSize, dayNote, today = dateKey(new Date()), footer }: CalendarProps) {
  const [start, setStart] = useState(() => {
    const initial = new Date((defaultMonth || value || range?.from || dateKey(new Date())) + "T12:00:00");
    const valid = Number.isNaN(initial.getTime()) ? new Date() : initial;
    return monthDate(valid.getFullYear(), valid.getMonth());
  });
  const year = start.getFullYear();
  const month = start.getMonth();
  const earliest = min ? Number(min.slice(0, 4)) : Math.min(year, new Date().getFullYear()) - 100;
  const latest = max ? Number(max.slice(0, 4)) : Math.max(year, new Date().getFullYear()) + 10;
  const monthName = new Intl.DateTimeFormat(locale, { month: "long" });
  const caption = new Intl.DateTimeFormat(locale, { month: "long", year: "numeric" });
  const navClass = "grid size-8 shrink-0 place-items-center rounded-sm hover:bg-muted disabled:opacity-40";
  function showMonth(nextYear: number, nextMonth: number) {
    const next = monthDate(nextYear, nextMonth);
    if (min && dateKey(new Date(nextYear, nextMonth + 1, 0)) < min) {
      setStart(monthDate(Number(min.slice(0, 4)), Number(min.slice(5, 7)) - 1));
    } else if (max && dateKey(next) > max) {
      setStart(monthDate(Number(max.slice(0, 4)), Number(max.slice(5, 7)) - 1));
    } else setStart(next);
  }
  return (
    <section aria-label="날짜 선택" className="grid w-fit max-w-full rounded-lg border bg-popover text-sm text-popover-foreground">
    <div className="flex flex-wrap items-start gap-4 p-2">
      {Array.from({ length: months }, (_, offset) => {
        const shown = monthDate(year, month + offset);
        return (
          <div key={offset} className="grid gap-4">
            <header className="grid grid-cols-[2rem_1fr_2rem] items-center">
              {offset === 0 && <button type="button" aria-label="이전 달" className={navClass}
                disabled={Boolean(min && dateKey(new Date(year, month, 0)) < min)}
                onClick={() => showMonth(year, month - 1)}><LoungeIcon name="chevron-left" size={16} aria-hidden /></button>}
              {captionLayout === "dropdown" && months === 1 ? (
                <div className="col-start-2 row-start-1 flex justify-center gap-1 font-medium">
                  <label className="relative inline-flex items-center">
                    <select aria-label="월 선택" value={month} onChange={e => showMonth(year, Number(e.target.value))}
                      className="appearance-none rounded-sm bg-transparent py-1 pe-4 ps-1">
                      {Array.from({ length: 12 }, (_, i) => <option value={i} key={i}
                        disabled={Boolean((min && dateKey(new Date(year, i + 1, 0)) < min) || (max && dateKey(monthDate(year, i)) > max))}>
                        {monthName.format(monthDate(year, i))}
                      </option>)}
                    </select>
                    <LoungeIcon name="chevron-down" size={12} aria-hidden className="pointer-events-none absolute end-0.5 text-muted-foreground" />
                  </label>
                  <label className="relative inline-flex items-center">
                    <select aria-label="연도 선택" value={year} onChange={e => showMonth(Number(e.target.value), month)}
                      className="appearance-none rounded-sm bg-transparent py-1 pe-4 ps-1">
                      {Array.from({ length: Math.max(0, latest - earliest + 1) }, (_, i) => <option key={i} value={earliest + i}>{earliest + i}</option>)}
                    </select>
                    <LoungeIcon name="chevron-down" size={12} aria-hidden className="pointer-events-none absolute end-0.5 text-muted-foreground" />
                  </label>
                </div>
              ) : <strong aria-live="polite" className="col-start-2 row-start-1 text-center font-medium">{caption.format(shown)}</strong>}
              {offset === months - 1 && <button type="button" aria-label="다음 달" className={cn(navClass, "col-start-3 row-start-1")}
                disabled={Boolean(max && dateKey(monthDate(year, month + months)) > max)}
                onClick={() => showMonth(year, month + 1)}><LoungeIcon name="chevron-right" size={16} aria-hidden /></button>}
            </header>
            <MonthGrid dayNote={dayNote} weekNumbers={weekNumbers} cellSize={cellSize} month={shown} value={value} range={range} locale={locale} minimumWeeks={minimumWeeks}
              hideOutside={false} today={today} min={min} max={max} disabledDates={disabledDates} bookedDates={bookedDates}
              onChange={date => {
                if (months === 1 && date.slice(0, 7) !== dateKey(shown).slice(0, 7)) {
                  setStart(monthDate(Number(date.slice(0, 4)), Number(date.slice(5, 7)) - 1));
                }
                onChange(date);
              }} />
          </div>
        );
      })}
    </div>
    {footer && <div className="grid gap-3 border-t border-border p-3">{footer}</div>}
    </section>
  );
}
