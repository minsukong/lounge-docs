import type { ReactNode } from "react";
import { LoungeIcon } from "./icon";
import { cn } from "../lib/utils";

type AttachmentProps = {
  name: string;
  href?: string;
  status?: string;
  size?: "default" | "small" | "xs";
  actions?: ReactNode;
  media?: ReactNode;
  orientation?: "horizontal" | "vertical";
  /** pending은 아직 올리지 않은 파일(점선 테두리), error는 업로드 실패 상태입니다. */
  state?: "default" | "pending" | "error";
  onRemove?: () => void;
};

export function Attachment({ name, href, status, media, size = "default", actions, orientation = "horizontal", state = "default", onRemove }: AttachmentProps) {
  const vertical = orientation === "vertical";
  const error = state === "error";
  const remove = onRemove && (
    <button type="button" aria-label={name + " 삭제"} onClick={onRemove}
      className={cn("grid place-items-center rounded-full", vertical ? "absolute end-1 top-1 size-7 border bg-background" : "size-7 text-foreground hover:bg-muted")}>
      <LoungeIcon name="x" size={vertical ? 14 : 16} aria-hidden />
    </button>
  );
  return (
    <div className={cn("relative flex max-w-full gap-2 rounded-[1.125rem] border bg-card p-2 text-card-foreground",
      vertical ? "w-[7.5rem] flex-col" : "w-96 items-center", state === "pending" && "border-dashed", error && "border-destructive/40")}>
      {media && <div className={cn("grid shrink-0 place-items-center overflow-hidden rounded-lg [&>img]:size-full [&>img]:object-cover [&_svg]:size-4",
        error ? "bg-destructive/15 text-destructive" : "bg-muted",
        vertical ? "aspect-square w-full" : { default: "size-10", small: "size-8", xs: "size-7" }[size])}>{media}</div>}
      <div className="grid min-w-0 flex-1 gap-0.5">
        {href ? <a className="truncate text-sm font-medium hover:underline" href={href} title={name}>{name}</a> : <span title={name} className="truncate text-sm font-medium">{name}</span>}
        {status && <small className={cn("truncate text-sm", error ? "text-destructive" : "text-card-foreground")} title={status}>{status}</small>}
      </div>
      {!vertical && (actions || remove) && <div className="ms-auto flex shrink-0 items-center gap-1 [&_svg]:size-4">{actions}{remove}</div>}
      {vertical && actions && <div className="flex items-center gap-1">{actions}</div>}
      {vertical && remove}
    </div>
  );
}
