/// <reference types="vite/client" />
/**
 * IA 원본(docs/workflow/ia-inventory.csv)의 화면 행을 읽습니다.
 * CSV는 refresh_ia.py가 IA XLSX에서 만든 파생 목록이며 직접 고치지 않습니다.
 */
import inventoryCsv from "../../../../../docs/workflow/ia-inventory.csv?raw";

export type IaRow = {
  sheet: string;
  row: number;
  no: string;
  id: string;
  category: string;
  path: string[];
  pageType: string;
  native: boolean;
  webview: boolean;
};

/**
 * Story `parameters.ia`에 넣는 값입니다.
 * - 화면 ID 배열: 이 Story가 보여 주는 IA 화면
 * - `{ pending: "이유" }`: IA 화면 ID에 아직 대응시키지 못한 화면(IA에 없음·대응 확인 필요 등)
 */
export type IaParameter = string[] | { pending: string };

const marked = (value: string) => /^[ㅇoO]$/.test(value.trim());

function parseCsv(text: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let field = "";
  let quoted = false;
  const source = text.replace(/^﻿/, "");
  for (let i = 0; i < source.length; i += 1) {
    const char = source[i];
    if (quoted) {
      if (char === '"' && source[i + 1] === '"') { field += '"'; i += 1; }
      else if (char === '"') quoted = false;
      else field += char;
    } else if (char === '"') quoted = true;
    else if (char === ",") { row.push(field); field = ""; }
    else if (char === "\n" || char === "\r") {
      if (char === "\r" && source[i + 1] === "\n") i += 1;
      row.push(field); rows.push(row); row = []; field = "";
    } else field += char;
  }
  if (field || row.length) { row.push(field); rows.push(row); }
  return rows.filter((cells) => cells.some(Boolean));
}

function readInventory(text: string): IaRow[] {
  const [header, ...body] = parseCsv(text);
  const col = (name: string) => header.indexOf(name);
  const index = {
    sheet: col("source_sheet"), row: col("source_row"), no: col("source_no"), id: col("screen_id"),
    category: col("category"), pageType: col("page_type"), native: col("native"), webview: col("webview"),
    depths: ["depth_1", "depth_2", "depth_3", "depth_4"].map(col),
  };
  // 원본은 병합 셀이라 분류·상위 메뉴가 첫 행에만 있습니다. 같은 시트 안에서 아래로 채워 경로를 만듭니다.
  let sheet = "";
  let category = "";
  let parents: string[] = [];
  return body.map((cells) => {
    if (cells[index.sheet] !== sheet) { sheet = cells[index.sheet]; category = ""; parents = []; }
    if (cells[index.category]) category = cells[index.category];
    const depths = index.depths.map((i) => (cells[i] ?? "").replace(/\s+/g, " ").trim());
    const deepest = depths.reduce((last, value, i) => (value ? i : last), -1);
    depths.forEach((value, i) => { if (value) parents[i] = value; });
    parents = parents.slice(0, deepest + 1);
    return {
      sheet,
      row: Number(cells[index.row]),
      no: cells[index.no] ?? "",
      id: (cells[index.id] ?? "").trim(),
      category,
      path: parents.filter(Boolean),
      pageType: cells[index.pageType] ?? "",
      native: marked(cells[index.native] ?? ""),
      webview: marked(cells[index.webview] ?? ""),
    };
  });
}

export const iaRows = readInventory(inventoryCsv);
export const iaIds = new Set(iaRows.map((row) => row.id).filter(Boolean));
export const iaSheets = [...new Set(iaRows.map((row) => row.sheet))];
