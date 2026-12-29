"""Rewrite the IA v0.8 progress block in progress.md from ia-inventory.csv and Storybook `parameters.ia`.

Story 파일의 `ia: [...]`, `ia: { pending: ... }`, `screenParameters(노드, 이름, ia)`를 읽어 화면 ID별 Story 수를 셉니다.
ia 자리에는 값을 바로 쓰거나 같은 파일의 `const ia = [...]` 같은 상수 이름을 쓸 수 있습니다.
progress.md의 `<!-- ia-progress:start -->`와 `<!-- ia-progress:end -->` 사이만 다시 씁니다.
"""
import argparse
import csv
import json
import re
from collections import OrderedDict
from pathlib import Path

WORKFLOW = Path(__file__).resolve().parents[1]
REPO = WORKFLOW.parents[1]
INVENTORY = WORKFLOW / "ia-inventory.csv"
PROGRESS = WORKFLOW / "progress.md"
STORIES = REPO / "front-end" / "web" / "src"
APP = "TO-BE  FO_APPWEB"
START, END = "<!-- ia-progress:start -->", "<!-- ia-progress:end -->"

TITLE = re.compile(r'^\s*title:\s*"([^"]+)"', re.M)
TEXT = r'"(?:[^"\\]|\\.)*"'
VALUE = rf'(\[[^\]]*\]|\{{\s*"?pending"?:\s*{TEXT}[^}}]*\}}|[A-Za-z_]\w*)'
STORY_IA = re.compile(rf'\bia:\s*{VALUE}|\bscreenParameters\(\s*{TEXT},\s*{TEXT},\s*{VALUE}')
SHORTHAND = re.compile(r"[{,]\s*(ia)\s*[,}]")
CONSTANT = re.compile(rf"\b([A-Za-z_]\w*)\s*=\s*{VALUE}\s*[,;]")
PENDING = re.compile(rf'"?pending"?:\s*({TEXT})')
STORY = re.compile(r"^export const \w+\s*:\s*Story\b", re.M)


def marked(value):
    return value.strip() in {"ㅇ", "o", "O"}


def read_rows():
    rows, sheet, category, parents = [], None, "", []
    with INVENTORY.open(encoding="utf-8-sig", newline="") as handle:
        for item in csv.DictReader(handle):
            if item["source_sheet"] != sheet:
                sheet, category, parents = item["source_sheet"], "", []
            category = item["category"] or category
            depths = [" ".join(item[f"depth_{i}"].split()) for i in range(1, 5)]
            deepest = max((i for i, value in enumerate(depths) if value), default=-1)
            parents = (parents + [""] * 4)[:4]
            for i, value in enumerate(depths):
                if value:
                    parents[i] = value
            parents = parents[: deepest + 1]
            rows.append({
                "sheet": sheet, "row": item["source_row"], "id": item["screen_id"].strip(), "category": category,
                "path": " > ".join(p for p in parents if p), "type": item["page_type"],
                "native": marked(item["native"]), "webview": marked(item["webview"]),
            })
    return rows


def read_ia(block, constants):
    """block에 적힌 IA 연결을 (화면 ID 목록, 보류 이유)로 돌려줍니다. 적은 것이 없으면 (None, None)입니다."""
    found = [m.group(1) or m.group(2) for m in STORY_IA.finditer(block)] or [m.group(1) for m in SHORTHAND.finditer(block)]
    if not found:
        return None, None
    values = [constants.get(value, value) for value in found]
    for value in values:
        if value[0] not in "[{":
            raise ValueError(f"ia에 쓴 상수 {value}의 값을 같은 파일에서 찾지 못했습니다.")
        reason = PENDING.search(value) if value[0] == "{" else None
        if reason:
            return [], json.loads(reason.group(1))
    return [i for value in values for i in re.findall(r'"([^"]+)"', value)], None


def read_story_links():
    counts, pending = {}, []
    for path in sorted(STORIES.rglob("*.stories.tsx")):
        text = path.read_text(encoding="utf-8")
        title = (TITLE.search(text) or [None, path.name])[1]
        meta_end = text.find("export default")
        if meta_end <= 0:
            continue
        constants = {m.group(1): m.group(2) for m in CONSTANT.finditer(text) if m.group(2)[0] in "[{"}
        try:
            meta = read_ia(text[:meta_end], constants)
            for block in STORY.split(text[meta_end:])[1:]:
                ids, reason = read_ia(block, constants)
                if ids is None:
                    ids, reason = meta
                if reason:
                    name = re.search(r'name:\s*"([^"]+)"', block)
                    pending.append((f"{title} / {name.group(1)}" if name else title, reason))
                for screen_id in ids or []:
                    counts[screen_id] = counts.get(screen_id, 0) + 1
        except ValueError as error:
            raise SystemExit(f"{path.relative_to(REPO)}: {error}") from error
    return counts, pending


def fe_state(row, counts):
    if row["id"] and counts.get(row["id"]):
        return f"Story {counts[row['id']]}"
    if row["native"] and not row["webview"]:
        return "Native"
    return "—"


def build(rows, counts, pending):
    app = [r for r in rows if r["sheet"] == APP]
    groups = OrderedDict()
    for row in app:
        groups.setdefault(row["category"] or "(분류 없음)", []).append(row)
    ids = {r["id"] for r in app if r["id"]}
    web_ids = {r["id"] for r in app if r["id"] and r["webview"]}
    done = {i for i in ids if counts.get(i)}
    out = [START, "", "_`python docs/workflow/scripts/ia_progress.py`로 생성합니다. 직접 고치지 말고 Story의 `parameters.ia`를 고친 뒤 다시 실행합니다._", ""]
    out.append(f"`{APP}` 원본 {len(app)}행, 고유 화면 ID {len(ids)}개 중 Story 연결 {len(done)}개. Web view 표시 화면은 {len(web_ids)}개 중 {len(done & web_ids)}개입니다.")
    out += ["", "| 분류 | 원본 행 | 고유 화면 ID | Story 연결 |", "| --- | ---: | ---: | ---: |"]
    for category, items in groups.items():
        gid = {r["id"] for r in items if r["id"]}
        out.append(f"| {category} | {len(items)} | {len(gid)} | {len(gid & done)} |")
    for category, items in groups.items():
        out += ["", f"### {category}", "", "| 행 | 화면 ID | 메뉴 경로 | 유형 | 구현 표시 | FE 상태 |", "| ---: | --- | --- | --- | --- | --- |"]
        for r in items:
            marks = " · ".join(x for x, ok in (("Native", r["native"]), ("Web view", r["webview"])) if ok) or "공백"
            path = r["path"].replace("|", "/")
            out.append(f"| {r['row']} | {r['id'] or '(ID 없음)'} | {path} | {r['type'] or '-'} | {marks} | {fe_state(r, counts)} |")
    if pending:
        out += ["", "### IA 대응 보류 Story", ""]
        out += [f"- {title}: {reason}" for title, reason in pending]
    others = OrderedDict()
    for r in rows:
        if r["sheet"] != APP:
            others.setdefault(r["sheet"], []).append(r)
    out += ["", "### 다른 TO-BE 시트", "", "| 시트 | 원본 행 | 고유 화면 ID | Story 연결 | 비고 |", "| --- | ---: | ---: | ---: | --- |"]
    notes = {"TO-BE  PO-PO-K": "WBS `2.4.1.2` 비고에 따라 우리 FE 범위·실적에서 제외", "TO-BE  FO_판매채널": "DEC-006", "TO-BE  OO": "DEC-007", "TO-BE  OO_K": "DEC-007"}
    for sheet, items in others.items():
        gid = {r["id"] for r in items if r["id"]}
        out.append(f"| `{sheet}` | {len(items)} | {len(gid)} | {len({i for i in gid if counts.get(i)})} | {notes.get(sheet, '')} |")
    out += ["", END]
    return "\n".join(out)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true", help="쓰지 않고 progress.md가 최신인지만 확인")
    args = parser.parse_args()
    raw = PROGRESS.read_bytes().decode("utf-8")
    newline = "\r\n" if "\r\n" in raw else "\n"
    text = raw.replace("\r\n", "\n")
    if START not in text or END not in text:
        raise SystemExit(f"{PROGRESS.name}에 {START} / {END} 표시가 없습니다.")
    counts, pending = read_story_links()
    block = build(read_rows(), counts, pending)
    head, rest = text.split(START, 1)
    tail = rest.split(END, 1)[1]
    updated = head + block + tail
    if args.check:
        if updated != text:
            raise SystemExit("progress.md의 IA 진행 표가 최신이 아닙니다. ia_progress.py를 실행하세요.")
        print("progress.md IA 진행 표 최신")
        return
    PROGRESS.write_bytes(updated.replace("\n", newline).encode("utf-8"))
    print(f"progress.md 갱신: Story 연결 화면 ID {len(counts)}개, 보류 {len(pending)}개")


if __name__ == "__main__":
    main()
