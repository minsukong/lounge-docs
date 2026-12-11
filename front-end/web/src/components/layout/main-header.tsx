import { Header, HeaderAction } from "@lounge/ui/header";
import { MainMenu } from "./main-menu";
import type { MainMenuItem } from "./main-menu.data";

/** 메인 화면 고정 헤더: 브랜드 헤더 + 메뉴 탭. 버튼 동작과 이동 경로는 TBD입니다. */
export function MainHeader({ currentMenu, menuItems, ticketCount = 0, unread = false }: {
  currentMenu: string;
  /** 메뉴 탭 목록. 기본은 시안의 메뉴입니다. */
  menuItems?: MainMenuItem[];
  ticketCount?: number;
  unread?: boolean;
}) {
  return (
    <>
      <Header variant="main" title="THE LOUNGE" action={<>
        <HeaderAction icon="qr" label={ticketCount ? `보유 이용권 ${ticketCount}개` : "보유 이용권"} count={ticketCount} />
        <HeaderAction icon="search" label="검색" />
        <HeaderAction icon="bell" unread={unread} label={unread ? "새 알림" : "알림"} />
      </>} />
      <MainMenu current={currentMenu} items={menuItems} />
    </>
  );
}
