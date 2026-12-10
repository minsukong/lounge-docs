"use client";

import { ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight } from "lucide-react";

export function Pagination({ page, pages, onChange, iconsOnly }: {
  page: number;
  pages: number;
  iconsOnly?: boolean;
  onChange: (page: number) => void;
}) {
  if (iconsOnly) return <nav aria-label="페이지" className="flex gap-1">
    <button type="button" aria-label="첫 페이지" disabled={page <= 1} onClick={() => onChange(1)}><ChevronsLeft size={16} /></button>
    <button type="button" aria-label="이전 페이지" disabled={page <= 1} onClick={() => onChange(page - 1)}><ChevronLeft size={16} /></button>
    <button type="button" aria-label="다음 페이지" disabled={page >= pages} onClick={() => onChange(page + 1)}><ChevronRight size={16} /></button>
    <button type="button" aria-label="마지막 페이지" disabled={page >= pages} onClick={() => onChange(pages)}><ChevronsRight size={16} /></button>
  </nav>;
  return <nav aria-label="페이지" className="flex flex-wrap gap-0.5">
    {Array.from({ length: pages }, (_, i) => <button type="button" key={i} aria-label={`${i + 1}페이지`} aria-current={page === i + 1 ? "page" : undefined}
      className="inline-flex h-10 min-w-8 items-center justify-center rounded-sm border border-transparent px-2.5 text-base font-medium transition-colors hover:bg-accent focus-visible:ring-2 aria-[current=page]:border-primary aria-[current=page]:bg-background aria-[current=page]:text-primary"
      onClick={() => onChange(i + 1)}>{i + 1}</button>)}
  </nav>;
}
