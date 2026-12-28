import { AffiliateCardLogo, affiliateCardIssuers, type AffiliateCardIssuer } from "@lounge/ui/affiliate-card";
import { DrawerSheet } from "@lounge/ui/drawer";
import { LoungeIcon, type LoungeIconName } from "@lounge/ui/icon";

export type RegisterMethod = "scan" | "manual";
const methods: { id: RegisterMethod; icon: LoungeIconName; title: string; text: string; recommended?: boolean }[] = [
  { id: "scan", icon: "camera", title: "카드 스캔", text: "카메라로 카드번호·유효기간을 자동 인식", recommended: true },
  { id: "manual", icon: "pen-line", title: "카드번호 직접 입력", text: "카드번호 16자리와 유효기간을 직접 입력" },
];

/** 카드 정보 입력 방법 고르기(C-1) */
export function MethodSheet({ open, issuer, onClose, onSelect }: { open: boolean; issuer: AffiliateCardIssuer; onClose: () => void; onSelect?: (method: RegisterMethod) => void }) {
  const name = affiliateCardIssuers.find(({ id }) => id === issuer)?.name;
  return (
    <DrawerSheet open={open} onClose={onClose} leading={<AffiliateCardLogo issuer={issuer} boxed />} title={name} description={`본인 명의 ${name} 제휴카드만 등록할 수 있어요`}>
      <h3 className="mb-2 text-lg leading-normal font-bold">카드 정보를 어떻게 입력할까요?</h3>
      <ul className="grid gap-2">
        {methods.map(({ id, icon, title, text, recommended }) => (
          <li key={id}>
            <button type="button" onClick={() => onSelect?.(id)} className="pressable flex min-h-[5.3125rem] w-full items-center gap-4 rounded-md border bg-card p-3 text-left outline-none focus-visible:ring-(length:--focus-ring-width) focus-visible:ring-(--focus-ring-color)">
              <span aria-hidden className="grid size-14 shrink-0 place-items-center rounded-sm bg-sidebar"><LoungeIcon name={icon} strokeWidth={1.5} /></span>
              <span className="min-w-0 leading-normal">
                <span className="flex flex-wrap items-center gap-1 text-base font-medium">
                  {title}
                  {recommended && <span className="inline-flex h-5 items-center rounded-full bg-primary px-2 text-[0.6875rem] text-primary-foreground">추천</span>}
                </span>
                <span className="block text-xs break-keep">{text}</span>
              </span>
            </button>
          </li>
        ))}
      </ul>
    </DrawerSheet>
  );
}
