"use client";

import type { ReactNode } from "react";
import { useRef } from "react";
import { Button } from "@lounge/ui/button";
import { Header } from "@lounge/ui/header";
import { Tabs } from "@lounge/ui/tabs";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogTitle } from "@lounge/ui/dialog";
import { cn } from "@lounge/ui/utils";
import { LoungeIcon } from "@lounge/ui/icon";
import type { AuthNotice } from "./auth.types";

export function AuthLayout({ title, onBack, children }: {
  title: string;
  onBack: () => void;
  children: ReactNode;
}) {
  return (
    <div className="mx-auto flex min-h-0 w-full max-w-md flex-1 flex-col bg-background">
      {/* 공통 Header(서브 페이지형, 화면 제목 h1)를 그대로 쓰고 본문은 main으로 둔다. 본문 안내 제목은 AuthHeading(h2). */}
      <div className="shrink-0">
        <Header title={title} leading={
          <button type="button" aria-label="뒤로 가기" onClick={onBack} className="-me-1 grid size-6 place-items-center rounded-sm focus-visible:ring-2">
            <LoungeIcon name="chevron-left" className="size-6" aria-hidden />
          </button>
        } />
      </div>
      <main id="main-content" data-motion="screen-enter" className="flex min-h-0 flex-1 flex-col px-5">{children}</main>
    </div>
  );
}

export function AuthHeading({ children, className }: { children: ReactNode; className?: string }) {
  return <h2 className={cn("text-center text-xl leading-tight font-bold text-balance", className)}>{children}</h2>;
}

export function AuthDivider({ children }: { children: ReactNode }) {
  return (
    <div className="flex w-full items-center gap-2 text-center text-sm text-muted-foreground">
      <span className="h-px flex-1 bg-border" aria-hidden />
      {children}
      <span className="h-px flex-1 bg-border" aria-hidden />
    </div>
  );
}

export function PasswordLoginOption({ onClick }: { onClick: () => void }) {
  return (
    <div className="flex flex-col gap-2">
      <AuthDivider>다른 방법 로그인</AuthDivider>
      <Button type="button" variant="outline" onClick={onClick}>일반 (아이디) 로그인</Button>
    </div>
  );
}

export function AuthTextButton({ children, onClick }: { children: ReactNode; onClick: () => void }) {
  return (
    <Button type="button" variant="link" className="mx-auto" onClick={onClick}>
      {children}
      <LoungeIcon name="chevron-right" className="size-4" aria-hidden />
    </Button>
  );
}

type Control<T extends string> = { value: T; label: string };

// 공통 Tabs(밑줄형, 폭 채움)를 쓴다. 선택된 탭의 패널에만 화면 내용을 그린다.
export function AuthTabs<T extends string>({ label, options, value, onChange, children }: {
  label: string;
  options: readonly Control<T>[];
  value: T;
  onChange: (option: T) => void;
  children: ReactNode;
}) {
  return (
    <Tabs
      label={label}
      fill
      value={value}
      onValueChange={(next) => onChange(next as T)}
      className="flex flex-1 flex-col gap-0"
      panelClassName="flex flex-1 flex-col text-base"
      items={options.map((option) => ({ label: option.label, value: option.value, content: option.value === value ? children : null }))}
    />
  );
}

export function AuthActions({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn("mt-auto flex items-center gap-2 pt-7 pb-5 [&>*]:min-w-0 [&>*]:flex-1", className)}>
      {children}
    </div>
  );
}

export function AuthAlert({ open, notice, onDismiss, onConfirm }: {
  open: boolean;
  notice: AuthNotice;
  onDismiss: () => void;
  onConfirm: () => void;
}) {
  const title = useRef<HTMLHeadingElement>(null);
  const confirmAfterClose = useRef<(() => void) | null>(null);

  return (
    <Dialog
      open={open}
      onOpenChange={(nextOpen) => { if (!nextOpen) onDismiss(); }}
      onOpenChangeComplete={(nextOpen) => {
        if (nextOpen) return;
        const confirm = confirmAfterClose.current;
        confirmAfterClose.current = null;
        confirm?.();
      }}
    >
      <DialogContent
        showCloseButton={notice.closable ?? false}
        initialFocus={title}
        overlayClassName="bg-black/30 supports-backdrop-filter:backdrop-blur-sm"
        className="max-w-[min(20.9375rem,calc(100%-2.5rem))] gap-0 p-0 sm:max-w-[20.9375rem]"
        role="alertdialog"
      >
        <div className="flex flex-col gap-2 p-4">
          <DialogTitle ref={title} tabIndex={-1} className="leading-normal outline-none">{notice.title ?? "알림"}</DialogTitle>
          <DialogDescription className="whitespace-pre-line">{notice.message}</DialogDescription>
        </div>
        <div className="flex gap-2 border-t border-border bg-muted/30 p-4 [&>*]:flex-1">
          {notice.cancelLabel && <DialogClose render={<Button variant="secondary" />}>{notice.cancelLabel}</DialogClose>}
          <DialogClose render={<Button />} onClick={() => { confirmAfterClose.current = onConfirm; }}>
            {notice.confirmLabel ?? "확인"}
          </DialogClose>
        </div>
      </DialogContent>
    </Dialog>
  );
}
