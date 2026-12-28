import type { ReactNode } from "react";
import { Header, HeaderAction } from "@lounge/ui/header";
import { LoungeIcon } from "@lounge/ui/icon";
import { cn } from "@lounge/ui/utils";
import { AppLayout } from "./app-layout";

/**
 * 하위 화면 공통 틀: 뒤로 가기(또는 닫기) 헤더 + 본문 + 아래 고정 버튼.
 * 제휴카드·내 카드·내 정보 화면이 함께 씁니다. 하단 메뉴가 있는 화면은 AppLayout을 바로 씁니다.
 * - onClose를 넣으면 오른쪽 X 버튼 헤더, onBack을 넣으면 왼쪽 뒤로 가기 헤더가 됩니다. 둘 다 없으면 헤더를 뺍니다(처리 중 화면).
 * - notice는 버튼 바로 위에 띄우는 스낵바 자리입니다. 본문을 밀지 않습니다.
 */
export function SubLayout({ title, hideTitle = false, onBack, onClose, action, footer, notice, topButton = false, bodyClassName, flush = false, divided = false, className, children }: {
  title: string;
  /** 제목을 화면에서 숨깁니다(닫기만 있는 비밀번호 화면 등). */
  hideTitle?: boolean;
  onBack?: () => void;
  onClose?: () => void;
  /** 헤더 오른쪽 버튼 */
  action?: ReactNode;
  /** 아래 고정 버튼. 여러 개면 같은 폭으로 나눕니다. */
  footer?: ReactNode;
  notice?: ReactNode;
  topButton?: boolean;
  bodyClassName?: string;
  /** 배경색 구역을 화면 끝까지 채우는 본문은 좌우·위아래 여백을 뺍니다. */
  flush?: boolean;
  /** 헤더 아래 구분선(약관 상세 등) */
  divided?: boolean;
  className?: string;
  children: ReactNode;
}) {
  const header = (onBack || onClose) && (
    <div className={cn(divided && "border-b")}>
      <Header
        title={title}
        hideTitle={hideTitle}
        leading={onBack && (
          <button type="button" aria-label="뒤로 가기" onClick={onBack} className="-me-1 grid size-6 place-items-center rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-ring">
            <LoungeIcon name="chevron-left" />
          </button>
        )}
        action={onClose ? (
          <button type="button" aria-label="닫기" onClick={onClose} className="grid size-6 place-items-center rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-ring">
            <LoungeIcon name="x" />
          </button>
        ) : action}
      />
    </div>
  );
  return (
    <AppLayout
      className={className}
      topButton={topButton}
      header={header || <h1 className="sr-only">{title}</h1>}
      footer={(footer || notice) && (
        <div className="relative pb-[env(safe-area-inset-bottom)]">
          {notice && <div className="absolute inset-x-0 bottom-full z-30 px-(--fluid-gutter) pb-3">{notice}</div>}
          {footer && <div className="flex gap-2 bg-inherit px-(--fluid-gutter) pt-2 pb-5 [&>*]:min-w-0 [&>*]:flex-1">{footer}</div>}
        </div>
      )}
    >
      <div className={cn("flex min-h-full flex-col [--bleed-inset:var(--fluid-gutter)]", !flush && "overflow-x-clip px-(--fluid-gutter) pt-5 pb-12", bodyClassName)}>
        {children}
      </div>
    </AppLayout>
  );
}

/** 하위 화면 헤더 오른쪽 기본 버튼: 검색 · 알림. 이동 경로는 TBD입니다. */
export function SubHeaderActions({ unread = true }: { unread?: boolean }) {
  return <><HeaderAction icon="search" label="검색" /><HeaderAction icon="bell" label={unread ? "새 알림" : "알림"} unread={unread} /></>;
}

/** 본문 첫머리 안내: 굵은 제목 + 설명. size="lg"는 20px 제목(입력 화면). */
export function ScreenHeading({ title, description, size = "default", align = "start", className }: {
  title: ReactNode;
  description?: ReactNode;
  size?: "default" | "lg";
  align?: "start" | "center";
  className?: string;
}) {
  return (
    <div className={cn("leading-normal", align === "center" && "text-center", className)}>
      <h2 className={cn("font-bold break-keep", size === "lg" ? "text-xl" : "text-lg")}>{title}</h2>
      {description && <p className="mt-1 text-sm break-keep text-bottom-menu-foreground">{description}</p>}
    </div>
  );
}
