"""Validate local links, skill metadata, encoding and derived IA evidence."""
import argparse
import csv
import re
from pathlib import Path
from urllib.parse import unquote

from refresh_ia import FIELDS, SHEETS, extract, render_audit

ROOT = Path(__file__).resolve().parents[3]
WF = ROOT / "docs" / "workflow"

def validate(source=None):
    errors = []
    files = list(WF.glob("*.md"))
    files += list((ROOT / "work").glob("IA-WBS-변경사항-*.md"))
    files += list((WF / "skills").glob("lounge-*/SKILL.md"))
    files += [ROOT / "AGENTS.md", ROOT / "docs/AGENTS.md", ROOT / "work/AGENTS.md", WF / "skills/AGENTS.md", WF / "scripts/AGENTS.md"]
    skills = list((WF / "skills").glob("lounge-*/SKILL.md"))
    if len(skills) != 9:
        errors.append("Expected nine canonical skills")
    for canonical in skills:
        if ".clinerules/" in canonical.read_text(encoding="utf-8"):
            errors.append("Tool-specific discovery dependency in canonical skill")
    for path in files:
        text = path.read_text(encoding="utf-8-sig")
        if "\ufffd" in text:
            errors.append("Replacement character: " + str(path))
        if any(0x4e00 <= ord(char) <= 0x9fff for char in text):
            errors.append("Unexpected CJK ideograph: " + str(path))
        if any(line.rstrip() != line for line in text.splitlines()):
            errors.append("Trailing whitespace: " + str(path))
        if path.name == "SKILL.md":
            match = re.match(r"---\nname: ([a-z0-9-]+)\ndescription: ([^\n]+)\n---", text)
            if not match or match.group(1) != path.parent.name:
                errors.append("Invalid skill metadata: " + str(path))
            elif len(match.group(2)) > 1024:
                errors.append("Description too long: " + str(path))
        prose = re.sub(r"(?ms)^\x60\x60\x60.*?^\x60\x60\x60[^\n]*", "", text)
        for link in re.findall(r"\]\(([^)]+)\)", prose):
            if "://" in link or link.startswith("#") or link.startswith("mailto:"):
                continue
            relative = unquote(link.split("#")[0])
            if relative and not (path.parent / relative).exists():
                errors.append("Missing link: " + str(path) + " -> " + relative)
    with (WF / "ia-inventory.csv").open(encoding="utf-8-sig", newline="") as file:
        reader = csv.DictReader(file)
        inventory = list(reader)
        if reader.fieldnames != list(FIELDS):
            errors.append("Invalid IA inventory columns")
            return errors, len(files), len(inventory)
    keys = set()
    for row in inventory:
        key = (row["source_sheet"], row["source_row"])
        if key in keys:
            errors.append("Duplicate IA source row: " + repr(key))
        keys.add(key)
        if not row["source_row"].isdigit() or int(row["source_row"]) < 4:
            errors.append("Invalid IA source row: " + repr(key))
    if {row["source_sheet"] for row in inventory} != set(SHEETS):
        errors.append("Missing or unexpected IA worksheet")
    digests = {row["source_sha256"] for row in inventory}
    if len(digests) != 1 or not all(re.fullmatch("[0-9a-f]{64}", digest) for digest in digests):
        errors.append("Invalid or inconsistent IA source hash")
    if inventory and (WF / "ia-audit.md").read_text(encoding="utf-8") != render_audit(inventory):
        errors.append("IA audit does not match inventory")
    if source is not None and inventory != extract(source):
        errors.append("IA inventory does not match the supplied XLSX")
    return errors, len(files), len(inventory)

if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--ia", type=Path, help="Compare against the original IA workbook")
    args = parser.parse_args()
    errors, documents, rows = validate(args.ia)
    print("Markdown files checked:", documents, "| IA records:", rows)
    if errors:
        print("\n".join(sorted(set(errors))))
        raise SystemExit(1)
    print("PASS: local links, metadata, encoding, whitespace and IA derived files")
    print("IA XLSX verified" if args.ia else "IA XLSX comparison skipped (use --ia to verify)")
