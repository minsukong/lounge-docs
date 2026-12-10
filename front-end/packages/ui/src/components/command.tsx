"use client";

import { useState, type ReactNode } from "react";
import { LoungeIcon } from "./icon";
import { cn } from "../lib/utils";

export type CommandAction = { label: string; run: () => void; group?: string; shortcut?: string; icon?: ReactNode };

export function Command({ actions, placeholder = "명령 검색", groupLabel }: { actions: CommandAction[]; placeholder?: string; groupLabel?: string }) {
  const [query, setQuery] = useState("");
  const matches = actions.filter(action => action.label.toLocaleLowerCase().includes(query.toLocaleLowerCase()));
  const groups: [string | undefined, CommandAction[]][] = [];
  for (const action of matches) {
    const last = groups.at(-1);
    if (last && last[0] === action.group) last[1].push(action);
    else groups.push([action.group, [action]]);
  }
  return (
    <div className="grid w-full max-w-96 gap-1 rounded-xl border bg-popover p-1 text-sm text-popover-foreground">
      <label className="mx-1 mt-1 flex h-10 items-center gap-2 rounded-sm bg-muted/50 px-2.5 text-muted-foreground">
        <LoungeIcon name="search" aria-hidden size={16} /><input className="min-w-0 flex-1 bg-transparent text-foreground outline-none placeholder:text-muted-foreground" aria-label={placeholder} placeholder={placeholder} value={query}
          onChange={e => setQuery(e.target.value)} onKeyDown={e => { if (e.key === "Enter" && !e.nativeEvent.isComposing) matches[0]?.run(); if (e.key === "ArrowDown") { e.preventDefault(); e.currentTarget.closest("label")?.nextElementSibling?.querySelector("button")?.focus(); } }} />
      </label>
      <div className="grid max-h-72 overflow-y-auto p-1">
        {groups.map(([group, items], index) => <div key={group ?? index} role="group" aria-label={group ?? groupLabel}
          className={cn("grid", index > 0 && "-mx-1 mt-1 border-t border-border px-1 pt-1")}>
          {(group ?? groupLabel) && <span className="px-2 py-1.5 text-xs font-medium text-muted-foreground">{group ?? groupLabel}</span>}
          {items.map(action => <button key={action.label} type="button" onClick={action.run}
            className="flex items-center gap-2 rounded-lg px-2 py-1.5 text-start hover:bg-muted focus-visible:bg-muted [&_svg]:size-4 [&_svg]:shrink-0">
            {action.icon}<span className="flex-1">{action.label}</span>
            {action.shortcut && <kbd className="text-xs text-muted-foreground">{action.shortcut}</kbd>}
          </button>)}
        </div>)}
        {!matches.length && <p role="status" className="px-2 py-4">검색 결과가 없습니다.</p>}
      </div>
    </div>
  );
}
