"use client";

import { useState } from "react";
import { Button } from "@lounge/ui/button";
import { DatePicker } from "@lounge/ui/date-picker";
import { DrawerSheet } from "@lounge/ui/drawer";

const presets = [
  { label: "1개월", months: 1 },
  { label: "3개월", months: 3 },
  { label: "6개월", months: 6 },
  { label: "1년", months: 12 },
] as const;
export type Period = { start: string; end: string };

function monthsBefore(date: string, months: number) {
  const [year, month, day] = date.split("-").map(Number);
  const target = new Date(Date.UTC(year, month - 1 - months, 1));
  const last = new Date(Date.UTC(target.getUTCFullYear(), target.getUTCMonth() + 1, 0)).getUTCDate();
  target.setUTCDate(Math.min(day, last));
  return target.toISOString().slice(0, 10);
}

/** 조회 기간 시트(C-2, C-4). 포인트 말고도 주문·이용권 내역처럼 기간을 고르는 목록에서 함께 씁니다. 날짜는 YYYY-MM-DD입니다. */
export function PeriodSheet({ open, today, value, onClose, onApply }: {
  open: boolean;
  /** 고를 수 있는 마지막 날(오늘) */
  today: string;
  value: Period;
  onClose: () => void;
  onApply?: (value: Period) => void;
}) {
  const [period, setPeriod] = useState(value);
  const reversed = period.start > period.end;
  const invalid = reversed || !period.start || !period.end || period.end > today;
  return (
    <DrawerSheet open={open} onClose={onClose} title="조회 기간" footer={<Button size="lg" disabled={invalid} onClick={() => onApply?.(period)}>적용하기</Button>}>
      <div role="group" aria-label="기간 바로 고르기" className="flex gap-2">
        {presets.map(({ label, months }) => {
          const active = period.end === today && period.start === monthsBefore(today, months);
          return <Button key={label} variant={active ? "default" : "secondary"} aria-pressed={active} className="min-w-0 flex-1 px-1" onClick={() => setPeriod({ start: monthsBefore(today, months), end: today })}>{label}</Button>;
        })}
      </div>
      <div className="mt-2 grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-2">
        <DatePicker appearance="field" aria-label="시작일" value={period.start} max={today} aria-invalid={reversed || undefined} onChange={(event) => setPeriod((current) => ({ ...current, start: event.target.value }))} />
        <span aria-hidden className="text-muted-foreground">–</span>
        <DatePicker appearance="field" aria-label="종료일" value={period.end} max={today} aria-invalid={reversed || undefined} onChange={(event) => setPeriod((current) => ({ ...current, end: event.target.value }))} />
      </div>
      <p role={reversed ? "alert" : undefined} className={reversed ? "mt-2 text-xs leading-normal text-destructive" : "mt-2 text-xs leading-normal text-muted-foreground"}>{reversed ? "시작일은 종료일보다 늦을 수 없어요." : "미래 날짜는 선택할 수 없어요."}</p>
    </DrawerSheet>
  );
}
