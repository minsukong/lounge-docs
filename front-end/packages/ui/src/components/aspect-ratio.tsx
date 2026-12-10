"use client";

import type * as React from "react";
export function AspectRatio({
  ratio = 16 / 9,
  children,
}: {
  ratio?: number;
  children: React.ReactNode;
}) {
  return (
    <div
      className="grid overflow-hidden rounded-lg bg-[#d9d9d9] [&>img]:size-full [&>img]:object-cover"
      style={{ aspectRatio: ratio }}
    >
      {children}
    </div>
  );
}
