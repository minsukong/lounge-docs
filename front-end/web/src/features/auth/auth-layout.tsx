"use client";

import type { KeyboardEvent, ReactNode } from "react";
import { useId, useRef } from "react";
import { Button } from "@lounge/ui/button";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogTitle } from "@lounge/ui/dialog";
import { cn } from "@lounge/ui/utils";
import { LoungeIcon } from "@lounge/ui/icon";
import type { AuthNotice } from "./auth.types";

export function AuthLayout({ title, onBack, children }: {
  title: string;
  onBack: () => void;
  children: ReactNode;
}) {
  const titleId = useId();
  return (
    <section aria-labelledby={titleId} className="mx-auto flex min-h-0 w-full max-w-md flex-1 flex-col bg-background px-5">
      <header className="flex h-12 shrink-0 items-center gap-2.5">
        <Button type="button" variant="ghost" size="icon" className="-ml-2 gap-0" aria-label="뒤로 가기" onClick={onBack}>
          <LoungeIcon name="chevron-left" className="size-5" aria-hidden />
        </Button>
        <h1 id={titleId} className="text-lg leading-tight font-bold">{title}</h1>
      </header>
      {children}
    </section>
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

export function AuthTabs<T extends string>({ label, options, value, onChange, children }: {
  label: string;
  options: readonly Control<T>[];
  value: T;
  onChange: (option: T) => void;
  children: ReactNode;
}) {
  const id = useId();
  const refs = useRef<(HTMLButtonElement | null)[]>([]);

  function moveFocus(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const offset = event.key === "ArrowLeft" ? -1 : event.key === "ArrowRight" ? 1 : 0;
    if (!offset && event.key !== "Home" && event.key !== "End") return;
    event.preventDefault();
    const length = options.length;
    const next = event.key === "Home" ? 0 : event.key === "End" ? length - 1 : (index + offset + length) % length;
    onChange(options[next].value);
    refs.current[next]?.focus();
  }

  const active = options.findIndex((option) => option.value === value);
  return (
    <>
      <div role="tablist" aria-label={label} className="flex shrink-0">
        {options.map((option, index) => (
          <button
            key={option.value}
            ref={(node) => { refs.current[index] = node; }}
            id={id + "-tab-" + index}
            type="button"
            role="tab"
            aria-selected={active === index}
            aria-controls={id + "-panel"}
            tabIndex={active === index ? 0 : -1}
            onKeyDown={(event) => moveFocus(event, index)}
            onClick={() => onChange(option.value)}
            className="h-10 min-w-0 flex-1 basis-5 border-b-2 border-transparent text-sm font-medium text-muted-foreground focus-visible:outline-2 focus-visible:outline-ring aria-selected:basis-0 aria-selected:border-foreground/50 aria-selected:text-foreground"
          >
            {option.label}
          </button>
        ))}
      </div>
      <div id={id + "-panel"} role="tabpanel" aria-labelledby={id + "-tab-" + active} className="flex flex-1 flex-col">
        {children}
      </div>
    </>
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
