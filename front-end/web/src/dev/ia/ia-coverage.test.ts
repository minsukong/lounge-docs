import { describe, expect, it } from "vitest";
import { iaIds, iaRows } from "./ia-inventory";
import { SCREEN_PREFIX, iaIdsOf, iaPendingOf, iaStoryEntries } from "./ia-stories";

const label = (entry: { title: string; story: string }) => `${entry.title} / ${entry.story}`;

describe("IA 원본 목록", () => {
  it("읽은 행이 있고 화면 ID 형식이 맞다", () => {
    expect(iaRows.length).toBeGreaterThan(0);
    for (const id of iaIds) expect(id).toMatch(/^[A-Z]{2}(-[A-Z]{2,4})?-[A-Z]{1,3}\d{6}$/);
  });
});

const screens = iaStoryEntries.filter((entry) => entry.title.startsWith(SCREEN_PREFIX));
const linked = iaStoryEntries.filter((entry) => entry.ia !== undefined);

describe("Story의 IA 연결", () => {
  it("Screens Story가 있다", () => expect(screens.length).toBeGreaterThan(0));

  // 화면 Story는 IA 화면 ID 또는 대응 보류 이유를 가져야 합니다(빠짐 방지).
  it.each(screens.map((entry) => ({ ...entry, name: label(entry) })))("$name 에 IA 연결이 있다", ({ ia }) => {
    const ok = iaIdsOf(ia).length > 0 || Boolean(iaPendingOf(ia)?.trim());
    expect(ok, "parameters.ia에 IA 화면 ID 배열이나 { pending: \"이유\" }를 넣어 주세요").toBe(true);
  });

  // 적은 ID는 IA 원본(docs/workflow/ia-inventory.csv)에 있어야 합니다(오타·폐기 ID 방지).
  it.each(linked.map((entry) => ({ ...entry, name: label(entry) })))("$name 의 IA ID가 원본에 있다", ({ ia }) => {
    const unknown = iaIdsOf(ia).filter((id) => !iaIds.has(id));
    expect(unknown, "IA 원본에 없는 화면 ID").toEqual([]);
  });
});
