import { ScrollAreaHorizontal } from "@lounge/ui/scroll-area";
import { cn } from "@lounge/ui/utils";
import { mainMenuItems, type MainMenuItem } from "./main-menu.data";

/**
 * 메인 화면 헤더 아래 메뉴 탭. 가로로 넘치면 스크롤하며, 스크롤바는 스크롤할 때만 나타납니다.
 * 가로 스크롤은 공통 ScrollAreaHorizontal(끝 흐림, PC 마우스 끌기)을 씁니다.
 * 공통 NavigationMenu와 간격·색이 달라 메인 전용으로 따로 둡니다.
 */
export function MainMenu({ current, items = mainMenuItems }: { current: string; items?: MainMenuItem[] }) {
  return (
    <nav aria-label="메인 메뉴" className="bg-background/95">
      <ScrollAreaHorizontal role={undefined} tabIndex={-1}>
        <ul className="flex w-max gap-4 px-5">
          {items.map((item) => {
            const active = item.href === current;
            return (
              <li key={item.href} className="shrink-0">
                <a
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "flex h-12 items-center border-b-3 border-transparent pt-0.75 text-base leading-normal whitespace-nowrap text-bottom-menu-foreground outline-none focus-visible:bg-primary/15",
                    active && "border-primary font-bold text-primary",
                  )}
                >
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>
      </ScrollAreaHorizontal>
    </nav>
  );
}
