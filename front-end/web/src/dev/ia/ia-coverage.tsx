import { useMemo, useState } from "react";
import { iaRows, iaSheets, type IaRow } from "./ia-inventory";
import { SCREEN_PREFIX, iaIdsOf, iaPendingOf, iaStoryEntries, type IaStoryEntry } from "./ia-stories";

type Filter = "all" | "linked" | "missing";

const storiesById = iaStoryEntries.reduce((map, entry) => {
  for (const id of iaIdsOf(entry.ia)) map.set(id, [...(map.get(id) ?? []), entry]);
  return map;
}, new Map<string, IaStoryEntry[]>());

const pending = iaStoryEntries.filter((entry) => iaPendingOf(entry.ia));
const unlinkedScreens = iaStoryEntries.filter((entry) => entry.title.startsWith(SCREEN_PREFIX) && entry.ia === undefined);

const percent = (part: number, total: number) => (total ? Math.round((part / total) * 1000) / 10 : 0);

/** IA 원본 행과 Storybook 화면 Story의 연결 현황. Story의 parameters.ia에서 자동으로 계산합니다. */
export function IaCoverage({ initialSheet = "TO-BE  FO_APPWEB" }: { initialSheet?: string }) {
  const [sheet, setSheet] = useState(initialSheet);
  const [filter, setFilter] = useState<Filter>("all");

  const rows = useMemo(() => iaRows.filter((row) => row.sheet === sheet), [sheet]);
  const ids = useMemo(() => [...new Set(rows.map((row) => row.id).filter(Boolean))], [rows]);
  const linkedIds = ids.filter((id) => storiesById.has(id));
  // Native만 표시된 행은 앱(Flutter) 담당이라 웹 화면 진행률에서 따로 봅니다.
  const webIds = [...new Set(rows.filter((row) => row.id && row.webview).map((row) => row.id))];
  const webLinked = webIds.filter((id) => storiesById.has(id));

  const byCategory = useMemo(() => {
    const groups = new Map<string, IaRow[]>();
    for (const row of rows) groups.set(row.category || "(분류 없음)", [...(groups.get(row.category || "(분류 없음)") ?? []), row]);
    return [...groups.entries()];
  }, [rows]);

  const visible = (row: IaRow) => {
    const linked = Boolean(row.id && storiesById.has(row.id));
    return filter === "all" || (filter === "linked" ? linked : !linked);
  };

  return (
    <div className="flex flex-col gap-6 p-6 text-sm text-foreground">
      <header className="flex flex-col gap-1">
        <h1 className="text-xl font-bold">IA 대비 화면 Story 진행률</h1>
        <p className="text-muted-foreground">
          IA 원본: docs/workflow/ia-inventory.csv. Story의 <code>parameters.ia</code>로 연결합니다. 연결은 &quot;Storybook에 화면 UI가 있음&quot;이라는 뜻이며 기획·API 연동 완료를 뜻하지 않습니다.
        </p>
      </header>

      <div className="flex flex-wrap items-center gap-3">
        <label className="flex items-center gap-2" htmlFor="ia-sheet">시트</label>
        <select id="ia-sheet" className="rounded-md border px-2 py-1" value={sheet} onChange={(event) => setSheet(event.target.value)}>
          {iaSheets.map((name) => <option key={name} value={name}>{name.replace(/\s+/g, " ")}</option>)}
        </select>
        <label className="flex items-center gap-2" htmlFor="ia-filter">보기</label>
        <select id="ia-filter" className="rounded-md border px-2 py-1" value={filter} onChange={(event) => setFilter(event.target.value as Filter)}>
          <option value="all">전체</option>
          <option value="linked">Story 있음</option>
          <option value="missing">Story 없음</option>
        </select>
      </div>

      <dl className="grid grid-cols-2 gap-3 sm:grid-cols-5">
        <Stat label="화면 ID(고유)" value={ids.length} />
        <Stat label="Story 연결" value={linkedIds.length} />
        <Stat label="전체 진행률" value={`${percent(linkedIds.length, ids.length)}%`} />
        <Stat label="Web view 화면 진행률" value={`${webLinked.length} / ${webIds.length} (${percent(webLinked.length, webIds.length)}%)`} />
        <Stat label="IA 대응 보류 Story" value={pending.length} />
      </dl>

      <section className="flex flex-col gap-2">
        <h2 className="text-base font-bold">분류별</h2>
        <table className="w-full border-collapse">
          <thead><tr className="border-b text-left"><th className="py-1 pr-3">분류</th><th className="py-1 pr-3">화면 ID</th><th className="py-1 pr-3">Story 연결</th><th className="py-1">진행률</th></tr></thead>
          <tbody>
            {byCategory.map(([category, items]) => {
              const groupIds = [...new Set(items.map((row) => row.id).filter(Boolean))];
              const done = groupIds.filter((id) => storiesById.has(id)).length;
              return (
                <tr key={category} className="border-b">
                  <td className="py-1 pr-3">{category}</td><td className="py-1 pr-3">{groupIds.length}</td><td className="py-1 pr-3">{done}</td><td className="py-1">{percent(done, groupIds.length)}%</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </section>

      <section className="flex flex-col gap-2">
        <h2 className="text-base font-bold">화면 행</h2>
        <table className="w-full border-collapse">
          <thead>
            <tr className="border-b text-left">
              <th className="py-1 pr-3">행</th><th className="py-1 pr-3">화면 ID</th><th className="py-1 pr-3">메뉴 경로</th><th className="py-1 pr-3">유형</th><th className="py-1 pr-3">구현</th><th className="py-1">Story</th>
            </tr>
          </thead>
          <tbody>
            {rows.filter(visible).map((row) => {
              const stories = row.id ? storiesById.get(row.id) ?? [] : [];
              return (
                <tr key={`${row.sheet}-${row.row}`} className="border-b align-top" data-linked={stories.length > 0}>
                  <td className="py-1 pr-3 tabular-nums">{row.row}</td>
                  <td className="py-1 pr-3 font-mono whitespace-nowrap">{row.id || "(ID 없음)"}</td>
                  <td className="py-1 pr-3">{[row.category, ...row.path].filter(Boolean).join(" > ")}</td>
                  <td className="py-1 pr-3">{row.pageType}</td>
                  <td className="py-1 pr-3 whitespace-nowrap">{[row.native && "Native", row.webview && "Web view"].filter(Boolean).join(" · ")}</td>
                  <td className="py-1">
                    {stories.length ? (
                      <ul>{stories.map((entry) => <li key={entry.title + entry.story}>{entry.title.replace(SCREEN_PREFIX, "")} / {entry.story}</li>)}</ul>
                    ) : <span className="text-muted-foreground">없음</span>}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </section>

      {(pending.length > 0 || unlinkedScreens.length > 0) && (
        <section className="flex flex-col gap-2">
          <h2 className="text-base font-bold">IA 대응 보류</h2>
          <ul className="list-disc pl-5">
            {pending.map((entry) => <li key={entry.title + entry.story}>{entry.title} / {entry.story}: {iaPendingOf(entry.ia)}</li>)}
            {unlinkedScreens.map((entry) => <li key={entry.title + entry.story}>{entry.title} / {entry.story}: 연결 없음(테스트 실패 대상)</li>)}
          </ul>
        </section>
      )}
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="flex flex-col gap-1 rounded-lg border p-3">
      <dt className="text-muted-foreground">{label}</dt>
      <dd className="text-lg font-bold tabular-nums">{value}</dd>
    </div>
  );
}
