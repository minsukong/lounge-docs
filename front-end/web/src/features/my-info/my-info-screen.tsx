import { Button } from "@lounge/ui/button";
import { ItemList, ItemRow } from "@lounge/ui/item";
import { SubHeaderActions, SubLayout } from "../../components/layout/sub-layout";

export type MyInfoMenu = "login-methods" | "profile" | "password" | "notification" | "app-lock" | "withdraw" | "terms" | "privacy";
const settings: { id: MyInfoMenu; label: string }[] = [
  { id: "login-methods", label: "간편 로그인 연결" },
  { id: "profile", label: "회원정보 변경" },
  { id: "password", label: "비밀번호 변경" },
  { id: "notification", label: "정보 수신 설정" },
  { id: "app-lock", label: "앱 잠금 설정" },
];

/** 내정보 관리(D-1~D-3). SNS로 가입한 회원은 비밀번호가 없어 '비밀번호 변경'을 뺍니다. */
export function MyInfoScreen({ socialOnly = false, onBack, onSelect, onLogout, className }: {
  socialOnly?: boolean;
  onBack?: () => void;
  onSelect?: (menu: MyInfoMenu) => void;
  onLogout?: () => void;
  className?: string;
}) {
  const row = (id: MyInfoMenu, label: string) => <ItemRow key={id} label={label} onClick={() => onSelect?.(id)} />;
  return (
    <SubLayout className={className} title="내정보 관리" onBack={onBack ?? (() => {})} action={<SubHeaderActions />}>
      <ItemList title="개인설정">{settings.filter(({ id }) => !(socialOnly && id === "password")).map(({ id, label }) => row(id, label))}</ItemList>
      <Button variant="secondary" className="mt-4 w-full" onClick={onLogout}>로그아웃</Button>
      <ItemList className="mt-9 border-b">{row("withdraw", "회원 탈퇴하기")}</ItemList>
      <ItemList>{row("terms", "이용약관")}{row("privacy", "개인정보 취급방침")}</ItemList>
    </SubLayout>
  );
}
