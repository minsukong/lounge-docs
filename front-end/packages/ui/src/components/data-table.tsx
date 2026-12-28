"use client";

import { useState } from "react";
import { BackgroundHold } from "../lib/layer-state";
import { LoungeIcon } from "./icon";
import { Menu } from "@base-ui/react/menu";
import { Button } from "./button";
import { Checkbox } from "./checkbox";
import { Input } from "./input";
import { Table } from "./table";

type DataTableProps = {
  headers: string[];
  rows: string[][];
  pageSize?: number;
  filterColumn?: number;
  filterPlaceholder?: string;
  selectable?: boolean;
  allowColumnSelection?: boolean;
  labels?: {columns:string;previous:string;next:string;selection:(selected:number,total:number)=>string};
};

export function DataTable({ headers, rows, pageSize = 5, filterColumn, filterPlaceholder = "필터", selectable, allowColumnSelection, labels }: DataTableProps) {
  const [sort, setSort] = useState({ column: -1, ascending: true });
  const [page, setPage] = useState(0);
  const [query, setQuery] = useState("");
  const [hidden, setHidden] = useState<number[]>([]);
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const duplicateCounts = new Map<string, number>();
  const records = rows.map(cells => {
    const signature = JSON.stringify(cells);
    const occurrence = duplicateCounts.get(signature) || 0;
    duplicateCounts.set(signature, occurrence + 1);
    return { cells, id: signature + occurrence };
  });
  const filtered = records.filter(({ cells }) => filterColumn === undefined || (cells[filterColumn] || "").toLocaleLowerCase().includes(query.toLocaleLowerCase()));
  if (sort.column >= 0) {
    filtered.sort((a, b) => (a.cells[sort.column] || "").localeCompare(b.cells[sort.column] || "", "ko", { numeric: true }) * (sort.ascending ? 1 : -1));
  }
  const size = Number.isFinite(pageSize) ? Math.max(1, Math.floor(pageSize)) : 5;
  const pages = Math.max(1, Math.ceil(filtered.length / size));
  const current = Math.min(page, pages - 1);
  const visible = filtered.slice(current * size, (current + 1) * size);
  const columns = headers.map((name, index) => ({ name, index })).filter(({ index }) => !hidden.includes(index));
  const selectedOnPage = visible.filter(row => selected.has(row.id)).length;
  function select(ids: string[], checked: boolean) {
    setSelected(previous => {
      const next = new Set(previous);
      for (const id of ids) { if (checked) next.add(id); else next.delete(id); }
      return next;
    });
  }
  return (
    <div className="w-full max-w-[35rem] text-sm">
      {(filterColumn !== undefined || allowColumnSelection) && <div className="flex items-center justify-between gap-3 py-4">
        {filterColumn !== undefined && <Input className="max-w-xs" aria-label={filterPlaceholder} placeholder={filterPlaceholder} value={query} onChange={event => { setQuery(event.target.value); setPage(0); }} />}
        {allowColumnSelection && <Menu.Root><Menu.Trigger render={<Button variant="secondary" />} className="ms-auto">{labels?.columns ?? "표시할 열"} <LoungeIcon name="chevron-down" aria-hidden /></Menu.Trigger>
          <Menu.Portal><BackgroundHold /><Menu.Positioner align="end" sideOffset={4} className="z-50"><Menu.Popup className="tlds-popup">
            {headers.map((name, index) => <Menu.CheckboxItem className="tlds-option" key={name} checked={!hidden.includes(index)} disabled={columns.length === 1 && !hidden.includes(index)} onCheckedChange={checked => setHidden(previous => checked ? previous.filter(i => i !== index) : [...previous, index])}>{name}</Menu.CheckboxItem>)}
          </Menu.Popup></Menu.Positioner></Menu.Portal></Menu.Root>}
      </div>}
      <div className="overflow-hidden rounded-md border">
        <Table>
          <thead><tr>
            {selectable && <th className="w-10"><Checkbox aria-label="현재 페이지 전체 선택" checked={visible.length > 0 && selectedOnPage === visible.length} indeterminate={selectedOnPage > 0 && selectedOnPage < visible.length} onCheckedChange={checked => select(visible.map(row => row.id), checked)} /></th>}
            {columns.map(({ name, index }) => <th key={index} aria-sort={sort.column !== index ? "none" : sort.ascending ? "ascending" : "descending"}>
              <button className="inline-flex items-center gap-1.5 font-medium" type="button" onClick={() => { setSort({ column: index, ascending: sort.column !== index || !sort.ascending }); setPage(0); }}>
                {name}{(filterColumn === undefined || index === filterColumn) && <LoungeIcon name="arrow-down-up" aria-hidden size={14} />}
              </button>
            </th>)}
          </tr></thead>
          <tbody>{visible.map(({ id, cells }) => <tr key={id} className={selected.has(id) ? "bg-muted" : undefined}>
            {selectable && <td><Checkbox aria-label={(cells[filterColumn ?? 0] || "행") + " 선택"} checked={selected.has(id)} onCheckedChange={checked => select([id], checked)} /></td>}
            {columns.map(({ index }) => <td key={index}>{cells[index]}</td>)}
          </tr>)}</tbody>
        </Table>
        {!visible.length && <p className="p-4 text-center text-muted-foreground">결과가 없습니다.</p>}
      </div>
      <div className="flex items-center gap-2 py-4">
        <output className="me-auto text-muted-foreground">{selectable ? labels?.selection(filtered.filter(row => selected.has(row.id)).length, filtered.length) ?? `전체 ${filtered.length}개 중 ${filtered.filter(row => selected.has(row.id)).length}개 선택` : (current + 1) + " / " + pages}</output>
        <Button variant="secondary" size="sm" aria-label={labels?.previous ?? "이전"} disabled={!current} onClick={() => setPage(current - 1)}>{labels?.previous ?? "이전"}</Button>
        <Button variant="secondary" size="sm" aria-label={labels?.next ?? "다음"} disabled={current + 1 >= pages} onClick={() => setPage(current + 1)}>{labels?.next ?? "다음"}</Button>
      </div>
    </div>
  );
}
