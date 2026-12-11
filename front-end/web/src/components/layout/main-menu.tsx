import { ScrollArea } from "@lounge/ui/scroll-area";
import { cn } from "@lounge/ui/utils";
import { mainMenuItems, type MainMenuItem } from "./main-menu.data";

/**
 * 메인 화면 헤더 아래 메뉴 탭. 가로로 넘치면 스크롤하며, 스크롤바는 스크롤할 때만 나타납니다.
 * 오른쪽에 더 볼 탭이 남아 있으면 끝을 흐리게 처리하고, PC에서는 마우스로 끌어 넘길 수 있습니다.
 * 공통 NavigationMenu와 간격·색이 달라 메인 전용으로 따로 둡니다.
 */
export function MainMenu({ current, items = mainMenuItems }: { current: string; items?: MainMenuItem[] }) {
  return (
    <nav aria-label="메인 메뉴" className="bg-background/95">
      <ScrollArea
        scrollbars="horizontal"
        dragScroll
        role={undefined}
        tabIndex={-1}
        className="max-h-none rounded-none border-0 bg-transparent after:pointer-events-none after:absolute after:inset-y-0 after:right-0 after:w-10 after:bg-linear-to-l after:from-background after:to-transparent after:opacity-0 after:transition-opacity data-has-overflow-x:data-overflow-x-end:after:opacity-100"
        viewportClassName="p-0"
      >
        <ul className="flex w-max gap-4 px-5">
          {items.map((item) => {
            const active = item.href === current;
            return (
              <li key={item.href} className="shrink-0">
                <a
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "flex h-12 items-center border-b-3 border-transparent pt-0.75 text-base leading-normal whitespace-nowrap text-muted-foreground outline-none focus-visible:bg-primary/15",
                    active && "border-primary font-bold text-primary",
                  )}
                >
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>
      </ScrollArea>
    </nav>
  );
}
