"""Build the documentation inventory from the TO-BE sheets of the FO IA workbook."""
import argparse
import csv
import hashlib
import io
import posixpath
import re
from collections import Counter
from pathlib import Path
from xml.etree import ElementTree as ET
from zipfile import ZipFile

WORKFLOW = Path(__file__).resolve().parents[1]
APP = "TO-BE  FO_APPWEB"
SHEETS = (APP, "TO-BE  FO_판매채널", "TO-BE  PO-PO-K", "TO-BE  OO", "TO-BE  OO_K")
FIELDS = (
    "source_sheet", "source_row", "source_no", "screen_id", "category",
    "depth_1", "depth_2", "depth_3", "depth_4", "page_type",
    "native", "webview", "api", "app", "pc", "mo", "app_view",
    "description", "planner", "review", "screen_design", "design", "fe", "be", "plan_date", "note",
    "source_sha256",
)
# FO APP/WEB 시트의 기획·디자인·개발 진행 열(3행 머리글 기준). W·X열(두 번째 B/E·APP)은 의미가 확인되지 않아 읽지 않습니다.
APP_PROGRESS = {"M": "기능 설명", "P": "기획 담당", "Q": "리뷰", "R": "화면설계", "S": "디자인",
                "T": "F/E", "U": "B/E", "Y": "설계예정일", "Z": "비고"}
SCREEN_ID = re.compile(r"[A-Z]{2}-[A-Z]{3}-[A-Z][0-9]{6}")
SHEET_NS = "{http://schemas.openxmlformats.org/spreadsheetml/2006/main}"
REL_ID = "{http://schemas.openxmlformats.org/officeDocument/2006/relationships}id"


def text_cells(root):
    return "".join(node.text or "" for node in root.iter(SHEET_NS + "t"))


def read_cells(row, shared):
    values = {}
    for cell in row.iterfind(SHEET_NS + "c"):
        column = cell.attrib["r"].rstrip("0123456789")
        if len(column) != 1:
            continue
        value = cell.findtext(SHEET_NS + "v", "")
        data_type = cell.get("t")
        if data_type == "s":
            value = shared[int(value)]
        elif data_type == "inlineStr":
            value = text_cells(cell)
        values[column] = "\n".join(line.rstrip() for line in value.strip().splitlines())
    return values


def extract(source):
    original = source.read_bytes()
    digest = hashlib.sha256(original).hexdigest()
    records = []
    with ZipFile(io.BytesIO(original)) as archive:
        workbook = ET.fromstring(archive.read("xl/workbook.xml"))
        relationships = ET.fromstring(archive.read("xl/_rels/workbook.xml.rels"))
        targets = {item.attrib["Id"]: item.attrib["Target"] for item in relationships}
        sheets = {sheet.attrib["name"]: targets[sheet.attrib[REL_ID]]
                  for sheet in workbook.iter(SHEET_NS + "sheet")}
        shared = []
        if "xl/sharedStrings.xml" in archive.namelist():
            shared = [text_cells(item) for item in ET.fromstring(archive.read("xl/sharedStrings.xml"))]
        for name in SHEETS:
            target = sheets[name]
            path = target.lstrip("/") if target.startswith("/") else posixpath.normpath("xl/" + target)
            sheet = ET.fromstring(archive.read(path))
            rows = sheet.findall(f"{SHEET_NS}sheetData/{SHEET_NS}row")
            headers = {row.attrib["r"]: read_cells(row, shared) for row in rows[:3]}
            header_number = "3" if name == APP else "2"
            header = headers.get(header_number, {})
            if header.get("G") != "화면 ID" or header.get("H") != "Page Type":
                raise ValueError(f"{name}: 화면 ID 및 Page Type 열을 확인하세요.")
            view_columns = "IJ" if name == APP else "LM"
            expected = ("Native", "Web view") if name == APP else ("APP view", "Web view")
            if tuple(header.get(column) for column in view_columns) != expected:
                raise ValueError(f"{name}: 구현 표시 열을 확인하세요.")
            if name == APP and any(header.get(column) != label for column, label in APP_PROGRESS.items()):
                raise ValueError(f"{name}: 진행 열(M·P~U·Y·Z) 머리글을 확인하세요.")
            for row in rows:
                number = row.attrib["r"]
                if int(number) < 4:
                    continue
                cells = read_cells(row, shared)
                if not any(cells.get(column) for column in "ABCDEFG"):
                    continue
                values = [cells.get(column, "") for column in "AGBCDEFH"]
                if name == APP:
                    flags = [cells.get(column, "") for column in "IJK"] + ["", "", "", ""]
                    flags += [cells.get(column, "") for column in APP_PROGRESS]
                else:
                    flags = ["", cells.get("M", ""), ""]
                    flags += [cells.get(column, "") for column in "IJKL"]
                    flags += [""] * len(APP_PROGRESS)
                records.append(dict(zip(FIELDS, (name, number, *values, *flags, digest), strict=True)))
    return records


def render_inventory(records):
    output = io.StringIO(newline="")
    writer = csv.DictWriter(output, fieldnames=FIELDS, lineterminator="\n")
    writer.writeheader()
    writer.writerows(records)
    return output.getvalue()


def item_name(row):
    name = " / ".join(row[f"depth_{level}"] for level in range(1, 5) if row[f"depth_{level}"])
    if not name:
        name = row["category"] or "이름 셀 공백"
    return name.replace("\n", " ").replace("|", r"\|")


def render_audit(records):
    out = [
        "# IA 시트·원본 행 대조", "",
        "기준 파일과 적용 방법은 [IA·WBS 기준](ia-baseline.md)을 확인합니다.",
        "TO-BE 5개 시트에서 A:G에 값이 있는 데이터 행을 추출합니다. AS-IS·매핑 시트와 하단 합계 행은 집계에서 제외합니다.",
        "행 수는 공백 ID·중복 ID·레이어 등 원본 항목을 포함합니다. 화면 구현 건수와 WBS 작업량은 카드별로 산정합니다.", "",
        "| TO-BE 시트 | 원본 행 수 | 규격 ID가 있는 행 | 고유 ID | 공백·비규격 ID 행 |",
        "| --- | ---: | ---: | ---: | ---: |",
    ]
    valid = [row for row in records if SCREEN_ID.fullmatch(row["screen_id"])]
    for sheet in SHEETS:
        sheet_rows = [row for row in records if row["source_sheet"] == sheet]
        ids = {row["screen_id"] for row in valid if row["source_sheet"] == sheet}
        id_rows = sum(row["source_sheet"] == sheet for row in valid)
        out.append(f"| `{sheet}` | {len(sheet_rows)} | {id_rows} | {len(ids)} | {len(sheet_rows) - id_rows} |")
    out += ["", "## FO APP/WEB의 구현 표시", "",
            "I열 Native와 J열 Web view에서 `ㅇ`와 영문 `o`를 표시로 셉니다. 두 열이 모두 표시된 행도 보존합니다.",
            "표시는 원본 행의 속성입니다. 실행 채널·구현 분담·Bridge 책임과 취소선 여부는 기획 및 계약과 대조합니다.", "",
            "| Native만 | Web view만 | 둘 다 | 표시 공백 |", "| ---: | ---: | ---: | ---: |"]
    app = [row for row in records if row["source_sheet"] == APP]
    marks = {"ㅇ", "o", "O"}
    view = Counter((row["native"] in marks, row["webview"] in marks) for row in app)
    out.append("| " + " | ".join(str(view[key]) for key in [(True, False), (False, True),
                                                            (True, True), (False, False)]) + " |")
    out += ["", "### Native 표시 행", "", "| 원본 행 | 화면 ID | 해당 행의 메뉴 | Web view 표시 |",
            "| ---: | --- | --- | --- |"]
    for row in app:
        if row["native"] in marks:
            out.append(f"| {row['source_row']} | {row['screen_id'] or '공백'} | {item_name(row)} | {row['webview'] or '공백'} |")
    out += ["", "## 공백·비규격 ID", "", "| 시트 | 원본 행 | 화면 ID 셀 | 해당 행의 메뉴 |",
            "| --- | ---: | --- | --- |"]
    for row in records:
        if not SCREEN_ID.fullmatch(row["screen_id"]):
            out.append(f"| `{row['source_sheet']}` | {row['source_row']} | {row['screen_id'] or '공백'} | {item_name(row)} |")
    out += ["", "## 중복 ID", "", "| ID | 원본 위치 |", "| --- | --- |"]
    counts = Counter(row["screen_id"] for row in valid)
    for identifier in sorted(key for key, count in counts.items() if count > 1):
        locations = [f"`{row['source_sheet']}` {row['source_row']}행"
                     for row in valid if row["screen_id"] == identifier]
        out.append(f"| `{identifier}` | {', '.join(locations)} |")
    out += ["", "## 원본 해시", "", f"- IA XLSX SHA-256 `{records[0]['source_sha256']}`", ""]
    return "\n".join(out)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("source", type=Path, help="Drive에서 내려받은 FO IA .xlsx")
    args = parser.parse_args()
    rows = extract(args.source)
    if not rows or {row["source_sheet"] for row in rows} != set(SHEETS):
        parser.error("TO-BE 5개 시트와 데이터 행을 확인하세요.")
    inventory = render_inventory(rows)
    audit = render_audit(rows)
    (WORKFLOW / "ia-inventory.csv").write_text(inventory, encoding="utf-8-sig", newline="")
    (WORKFLOW / "ia-audit.md").write_text(audit, encoding="utf-8", newline="")
    print(f"IA inventory refreshed: {len(rows)} source rows")
