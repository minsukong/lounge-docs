"use client";

import { useId } from "react";
import { cn } from "../lib/utils";
import { Checkbox } from "./checkbox";

export type AgreementItem = { id: string; label: string; required?: boolean };

/** 체크박스 + 글자 한 줄. 줄 전체가 눌립니다. */
export function AgreementCheck({ label, checked, onChange, className }: {
  label: React.ReactNode;
  checked: boolean;
  onChange?: (checked: boolean) => void;
  className?: string;
}) {
  const id = useId();
  return (
    <label htmlFor={id} className={cn("flex min-h-11 min-w-0 flex-1 cursor-pointer items-center gap-2 text-sm leading-normal", className)}>
      <Checkbox id={id} checked={checked} onCheckedChange={onChange} />
      <span className="min-w-0">{label}</span>
    </label>
  );
}

/** 약관 동의 묶음: 전체 동의 + 구분선으로 나뉜 항목 + 오른쪽 '보기'. 필수·선택 표시는 required로 붙습니다. */
export function AgreementList({ items, value, onChange, onView, allLabel = "전체 동의", className }: {
  items: AgreementItem[];
  /** 동의한 항목 id */
  value: string[];
  onChange?: (value: string[]) => void;
  /** 넣으면 항목마다 '보기' 버튼이 붙습니다. */
  onView?: (id: string) => void;
  /** null이면 전체 동의 줄을 뺍니다. */
  allLabel?: string | null;
  className?: string;
}) {
  const all = items.every(({ id }) => value.includes(id));
  return (
    <div className={className}>
      {allLabel !== null && <AgreementCheck label={allLabel} checked={all} onChange={(checked) => onChange?.(checked ? items.map(({ id }) => id) : [])} />}
      <ul className="divide-y border-y">
        {items.map(({ id, label, required = true }) => (
          <li key={id} className={cn("flex items-center gap-2", allLabel !== null && "pl-4")}>
            <AgreementCheck label={`[${required ? "필수" : "선택"}] ${label}`} checked={value.includes(id)}
              onChange={(checked) => onChange?.(checked ? [...value, id] : value.filter((item) => item !== id))} />
            {onView && <button type="button" aria-label={label + " 보기"} onClick={() => onView(id)} className="shrink-0 rounded-sm px-2 py-1.5 text-sm font-medium underline underline-offset-4 outline-none focus-visible:ring-2 focus-visible:ring-ring">보기</button>}
          </li>
        ))}
      </ul>
    </div>
  );
}
