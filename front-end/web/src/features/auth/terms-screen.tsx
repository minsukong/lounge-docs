"use client";

import { useState } from "react";
import { Button } from "@lounge/ui/button";
import { cn } from "@lounge/ui/utils";
import { LoungeIcon } from "@lounge/ui/icon";
import { AuthCheck } from "./auth-fields";
import { AuthActions, AuthHeading } from "./auth-layout";
import { AuthSheet } from "./auth-sheet";
import type { AuthActionHandler, AuthView, TermId } from "./auth.types";

const terms = [
  { id: "service", label: "서비스 이용동의", required: true },
  { id: "privacy", label: "개인정보 활용동의", required: true },
  { id: "third-party", label: "개인정보 제3자 제공 동의", required: true },
  { id: "overseas", label: "개인정보 해외 제3자 제공 동의", required: true },
  { id: "email", label: "이메일 수신 동의", required: false },
  { id: "sms", label: "문자/LMS 수신동의", required: false },
  { id: "push", label: "앱 푸시 수신 동의", required: false },
  { id: "marketing", label: "마케팅 정보 수신동의", required: false },
] as const;

export function TermsScreen({ view, onAction }: {
  view: Extract<AuthView, { screen: "terms" }>;
  onAction: AuthActionHandler;
}) {
  const [accepted, setAccepted] = useState<TermId[]>(view.accepted ?? []);
  const [detailsOpen, setDetailsOpen] = useState(Boolean(view.detail));
  const [focusedTerm, setFocusedTerm] = useState<TermId | undefined>(view.detail ?? view.highlightedTerm);
  const allChecked = terms.every(({ id }) => accepted.includes(id));
  const requiredChecked = terms.every(({ id, required }) => !required || accepted.includes(id));
  const document = terms.find(({ id }) => id === focusedTerm);

  function updateTerm(id: TermId, checked: boolean) {
    setAccepted((current) => checked ? [...current, id] : current.filter((term) => term !== id));
  }

  return (
    <div className="flex flex-1 flex-col pt-5">
      <AuthHeading>더 라운지 약관에 동의해주세요.</AuthHeading>
      <div className="mt-9">
        <AuthCheck className="min-h-10 items-center px-5 font-bold" label="전체 동의" checked={allChecked} onChange={(checked) => setAccepted(checked ? terms.map(({ id }) => id) : [])} />
        {/* Figma E-7: 항목 사이 선 없이 위아래 실선, 동의 전 글자는 회색, 상세를 본 항목은 연보라 배경. */}
        <ul className="border-y border-border">
          {terms.map(({ id, required, label }) => (
            <li key={id} className={cn("flex min-h-10 items-center justify-between gap-2 pr-2 pl-5", focusedTerm === id && "bg-primary-hover")}>
              <AuthCheck
                className={cn(!accepted.includes(id) && focusedTerm !== id && "text-muted-foreground")}
                label={(required ? "[필수] " : "[선택] ") + label} checked={accepted.includes(id)} onChange={(checked) => updateTerm(id, checked)}
              />
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className={cn("size-8", focusedTerm !== id && "text-muted-foreground")}
                aria-label={label + " 상세 보기"}
                onClick={() => { setFocusedTerm(id); setDetailsOpen(true); }}
              >
                <LoungeIcon name="plus" className="size-4" aria-hidden />
              </Button>
            </li>
          ))}
        </ul>
      </div>
      <AuthActions>
        <Button type="button" size="lg" disabled={!requiredChecked} onClick={() => onAction({ type: "accept-terms", member: view.member, terms: accepted })}>다음</Button>
      </AuthActions>
      <AuthSheet
        open={detailsOpen}
        title={document ? (document.required ? "[필수] " : "[선택] ") + document.label : "약관 상세"}
        description={document && view.effectiveDates?.[document.id] ? "시행일 " + view.effectiveDates[document.id] : undefined}
        fullHeight onDismiss={() => setDetailsOpen(false)}
      >
        <div className="min-h-0 flex-1 overflow-auto text-sm whitespace-pre-line">
          {document && view.documents?.[document.id]}
        </div>
        <AuthActions>
          <Button type="button" size="lg" onClick={() => setDetailsOpen(false)}>확인</Button>
        </AuthActions>
      </AuthSheet>
    </div>
  );
}
