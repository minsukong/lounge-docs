import { ScreenHeading, SubHeaderActions, SubLayout } from "../../components/layout/sub-layout";
import type { IdentityMethod } from "../auth/auth.types";
import { IdentityOptions } from "../auth/identity-screen";

/** 회원정보 변경의 본인확인 수단 선택(F-3). 수단 목록은 회원가입과 같은 것을 씁니다. */
export function MyIdentityScreen({ onBack, onSelect, className }: { onBack?: () => void; onSelect?: (method: IdentityMethod) => void; className?: string }) {
  return (
    <SubLayout className={className} title="회원정보 변경" onBack={onBack ?? (() => {})} action={<SubHeaderActions />} bodyClassName="gap-9">
      <ScreenHeading title="본인확인을 진행해주세요." description="본인확인은 최초 1회에 한합니다." />
      <IdentityOptions onSelect={(method) => onSelect?.(method)} />
    </SubLayout>
  );
}
