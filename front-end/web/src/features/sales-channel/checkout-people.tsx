"use client";

import { useId, useState } from "react";
import { LoungeIcon } from "@lounge/ui/icon";
import { RadioGroup } from "@lounge/ui/radio-group";
import { Textarea } from "@lounge/ui/textarea";
import { ToggleChips } from "@lounge/ui/toggle-group";
import { AuthField } from "../auth/auth-fields";
import { SalesCard } from "./sales-layout";

/** 비회원 구매자 정보. 선물하기는 조회용 비밀번호를 받고, 구매는 휴대폰·이메일을 모두 받습니다. */
export function BuyerCard({ purpose }: { purpose: "gift" | "buy" }) {
  const gift = purpose === "gift";
  return (
    <SalesCard title="구매자 정보">
      <div className="grid gap-4">
        <AuthField label="이름" requiredMark autoComplete="name" placeholder="홍길순" />
        {gift ? (
          <>
            <AuthField label="휴대폰 번호 또는 이메일 주소" requiredMark placeholder="휴대폰 번호 또는 이메일 주소를 입력해주세요." />
            <AuthField label="비밀번호" requiredMark password type="password" autoComplete="new-password" maxLength={20} placeholder="비밀번호를 입력해주세요." help="주문 조회 시 사용할 비밀번호를 입력해주세요. (4~20자)" />
          </>
        ) : (
          <>
            <AuthField label="휴대폰 번호" requiredMark type="tel" autoComplete="tel" placeholder="휴대폰 번호를 입력해주세요." />
            <AuthField label="이메일 주소" requiredMark type="email" autoComplete="email" placeholder="이메일 주소를 입력해주세요." />
          </>
        )}
        <p className="text-xs leading-normal break-keep">{gift ? "선물발송 및 결제내역 확인을 위해 정확한 정보를 입력해주세요." : "결제내역, 이용권 발송을 위해 정확한 정보를 입력해주세요."}</p>
      </div>
    </SalesCard>
  );
}

/** 보내는 사람. 회원은 이름이 채워진 채 고칠 수 없습니다. */
export function SenderCard({ memberName }: { memberName?: string }) {
  return <SalesCard title="보내는 사람"><AuthField label="이름" requiredMark autoComplete="name" placeholder="이름을 입력해주세요." {...(memberName ? { value: memberName, readOnly: true } : {})} /></SalesCard>;
}

export type RecipientChannel = "kakao" | "phone" | "email";
const channels: { value: RecipientChannel; label: string }[] = [{ value: "kakao", label: "카카오톡" }, { value: "phone", label: "휴대폰" }, { value: "email", label: "이메일" }];
const messages = ["설렘 가득한 여행, 좋은 추억 만드세요!", "생일을 진심으로 축하드려요!", "진심을 담아 감사의 마음을 전합니다.", "직접 입력"];
const messageLimit = 400;
// 기획의 'byte' 기준(EUC-KR 추정: 한글 2, 영문·숫자 1)은 확인이 필요합니다(TBD).
const byteLength = (text: string) => [...text].reduce((sum, letter) => sum + (letter.charCodeAt(0) > 127 ? 2 : 1), 0);

/** 받는 사람 + 메시지. 카카오톡 친구 선택은 회원만 쓸 수 있고, 연동 규격은 TBD입니다. */
export function RecipientCard({ member, defaultChannel, onPickFriend }: { member: boolean; defaultChannel?: RecipientChannel; onPickFriend?: () => void }) {
  const id = useId();
  const options = member ? channels : channels.slice(1);
  const [channel, setChannel] = useState<string>(defaultChannel ?? options[0].value);
  const [message, setMessage] = useState(messages[3]);
  const [text, setText] = useState("");
  return (
    <SalesCard title="받는 사람">
      <ToggleChips label="받는 방법" fill size="sm" value={[channel]} onChange={([next]) => next && setChannel(next)} options={options} chipClassName="rounded-md border-transparent text-sm font-normal text-muted-foreground" />
      <div className="mt-4 grid gap-4">
        {channel === "kakao" && <button type="button" onClick={onPickFriend} className="-mb-2 ml-auto flex items-center gap-1 rounded-sm text-sm leading-normal outline-none focus-visible:ring-2 focus-visible:ring-ring"><LoungeIcon name="plus" size={14} /><span className="underline underline-offset-4">카카오톡 친구 선택</span></button>}
        <AuthField label="이름" requiredMark placeholder="받으시는 분의 이름을 입력하세요." />
        {channel === "phone" && <AuthField key="phone" label="휴대폰 번호" requiredMark type="tel" placeholder="휴대폰 번호를 입력하세요." />}
        {channel === "email" && <AuthField key="email" label="이메일 주소" requiredMark type="email" placeholder="이메일 주소를 입력하세요." />}
        <div>
          <p aria-hidden className="mb-2 text-sm leading-normal font-medium">보내는 메시지 <span className="text-destructive">*</span></p>
          <RadioGroup label="보내는 메시지" hideLabel options={messages} value={message} onChange={setMessage} />
          {message === messages[3] && (
            <>
              <Textarea aria-label="메시지 직접 입력" aria-describedby={id} placeholder="보낼 메시지를 입력해주세요." value={text} onChange={(event) => { if (byteLength(event.currentTarget.value) <= messageLimit) setText(event.currentTarget.value); }} className="mt-2 min-h-34 rounded-sm" />
              <p id={id} className="mt-2 text-right text-xs leading-normal text-muted-foreground">최대 {messageLimit}byte까지 입력 가능합니다.</p>
            </>
          )}
        </div>
      </div>
    </SalesCard>
  );
}
