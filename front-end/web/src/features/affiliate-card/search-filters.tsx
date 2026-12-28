"use client";

import { Alert } from "@lounge/ui/alert";
import { AgreementCheck } from "@lounge/ui/agreement-list";
import { LoungeIcon } from "@lounge/ui/icon";
import { ToggleChips } from "@lounge/ui/toggle-group";

const groups = [
  { id: "issuer", label: "카드사", selectAll: true, options: ["BC카드", "IBK기업은행", "KB국민카드", "KEB하나카드", "NH농협", "롯데카드", "모시러", "삼성카드", "신한카드", "애니모비", "우리카드", "유니온페이", "잇차", "전북은행", "현대카드"] },
  { id: "fee", label: "연회비", options: ["무료", "5만원 이하", "5~20만원", "20만원 이상"] },
  { id: "count", label: "무료 제공 횟수", options: ["5회 이하", "5~30회", "무제한", "동반자 제공"] },
  { id: "type", label: "카드 종류", options: ["신용카드", "체크카드", "발급 즉시 이용"] },
] as const;
export type CardFilterValue = Partial<Record<(typeof groups)[number]["id"], string[]>>;

/** 제휴카드 상세검색 조건. 조건마다 여러 개를 고를 수 있습니다. */
export function SearchFilters({ value, onChange }: { value: CardFilterValue; onChange: (value: CardFilterValue) => void }) {
  return (
    <div className="grid gap-5 pt-1">
      {groups.map((group) => {
        const selected = value[group.id] ?? [];
        return (
          <section key={group.id}>
            <div className="mb-2 flex items-center justify-between gap-2">
              <h3 className="text-base leading-normal font-bold">{group.label}</h3>
              {"selectAll" in group && <AgreementCheck label="전체선택" className="min-h-0 flex-none" checked={selected.length === group.options.length} onChange={(checked) => onChange({ ...value, [group.id]: checked ? [...group.options] : [] })} />}
            </div>
            <ToggleChips label={group.label} multiple value={selected} onChange={(next) => onChange({ ...value, [group.id]: next })}
              options={group.options.map((option) => ({ value: option, label: <>{group.id === "issuer" && selected.includes(option) && <LoungeIcon name="check" />}{option}</> }))} />
          </section>
        );
      })}
      <Alert variant="info">무료 혜택 및 제공 횟수는 카드사 사전고지 후 변경될 수 있습니다</Alert>
    </div>
  );
}
