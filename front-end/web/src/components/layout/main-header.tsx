import { Header, HeaderAction, HeaderTextAction } from "@lounge/ui/header";
import { MainMenu } from "./main-menu";
import type { MainMenuItem } from "./main-menu.data";

/**
 * 메인 화면 고정 헤더: 브랜드 헤더 + 메뉴 탭. 버튼 동작과 이동 경로는 TBD입니다.
 * - 로그인: 검색 · 알림 · 장바구니 · 보유 이용권(QR) (Figma Header Type=Main)
 * - 비로그인: 주문조회 · 검색 · 장바구니 (Figma Header Type=Guest Order Lookup)
 *   앱 틀 폭 768px(태블릿) 이상은 폭이 넉넉해 알림 · 로그인(내 정보)을 더 보여 줍니다(Figma Tablet 7213-26768).
 */
export function MainHeader({ currentMenu, menuItems, signedIn = true, ticketCount = 0, unread = false }: {
  currentMenu: string;
  /** 메뉴 탭 목록. 기본은 시안의 메뉴입니다. */
  menuItems?: MainMenuItem[];
  /** 로그인 여부. 비로그인이면 주문조회 버튼이 나옵니다. */
  signedIn?: boolean;
  ticketCount?: number;
  unread?: boolean;
}) {
  const bell = (className?: string) => (
    <HeaderAction icon="bell" unread={unread} label={unread ? "새 알림" : "알림"} className={className} />
  );
  return (
    <>
      <Header variant={signedIn ? "main" : "guest"} title="THE LOUNGE" action={signedIn ? <>
        <HeaderAction icon="search" label="검색" />
        {bell()}
        <HeaderAction icon="cart" label="장바구니" />
        <HeaderAction icon="qr" label={ticketCount ? `보유 이용권 ${ticketCount}개` : "보유 이용권"} count={ticketCount} />
      </> : <>
        <HeaderTextAction>주문조회</HeaderTextAction>
        <HeaderAction icon="search" label="검색" />
        <HeaderAction icon="cart" label="장바구니" />
        {bell("hidden @min-[48rem]:grid")}
        <HeaderAction icon="account" label="로그인" className="hidden @min-[48rem]:grid" />
      </>} />
      <MainMenu current={currentMenu} items={menuItems} />
    </>
  );
}
