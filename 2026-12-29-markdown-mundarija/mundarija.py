"""Markdown sarlavhalaridan GitHub uslubidagi mundarija yaratish."""

from __future__ import annotations

import argparse
import re
import sys
from dataclasses import dataclass
from pathlib import Path


@dataclass(frozen=True)
class Heading:
    level: int
    title: str
    anchor: str


HEADING_RE = re.compile(r"^(#{1,6})\s+(.+?)\s*#*\s*$")


def slugify(title: str) -> str:
    """GitHubga o‘xshash sodda anchor yaratadi."""
    value = title.casefold().strip()
    value = re.sub(r"[`*_~]", "", value)
    value = re.sub(r"[^\w\s-]", "", value, flags=re.UNICODE)
    return re.sub(r"[-\s]+", "-", value).strip("-")


def extract_headings(markdown: str, min_level: int = 1, max_level: int = 6) -> list[Heading]:
    """Kod bloklari tashqarisidagi ATX sarlavhalarni topadi."""
    if not 1 <= min_level <= max_level <= 6:
        raise ValueError("Sarlavha darajasi 1–6 oralig‘ida bo‘lishi kerak")

    headings: list[Heading] = []
    used: dict[str, int] = {}
    in_fence = False
    for line in markdown.splitlines():
        if line.strip().startswith("```") or line.strip().startswith("~~~"):
            in_fence = not in_fence
            continue
        if in_fence:
            continue
        match = HEADING_RE.match(line)
        if not match:
            continue
        level = len(match.group(1))
        if not min_level <= level <= max_level:
            continue
        title = match.group(2).strip()
        base = slugify(title) or "sarlavha"
        count = used.get(base, 0)
        used[base] = count + 1
        anchor = base if count == 0 else f"{base}-{count}"
        headings.append(Heading(level, title, anchor))
    return headings


def build_toc(headings: list[Heading], title: str = "Mundarija") -> str:
    """Heading ro‘yxatidan Markdown mundarija qaytaradi."""
    if not headings:
        return f"## {title}\n\n_Sarlavhalar topilmadi._"
    lines = [f"## {title}", ""]
    for heading in headings:
        indent = "  " * (heading.level - headings[0].level)
        lines.append(f"{indent}- [{heading.title}](#{heading.anchor})")
    return "\n".join(lines)


def generate_toc(markdown: str, min_level: int = 1, max_level: int = 6) -> str:
    return build_toc(extract_headings(markdown, min_level, max_level))


def main() -> int:
    parser = argparse.ArgumentParser(description="Markdown uchun mundarija yaratish")
    parser.add_argument("file", nargs="?", help="Markdown fayli; berilmasa stdin o‘qiladi")
    parser.add_argument("--min-level", type=int, default=1, help="Eng kichik sarlavha darajasi")
    parser.add_argument("--max-level", type=int, default=6, help="Eng katta sarlavha darajasi")
    args = parser.parse_args()
    try:
        text = Path(args.file).read_text(encoding="utf-8") if args.file else sys.stdin.read()
        print(generate_toc(text, args.min_level, args.max_level))
    except (OSError, ValueError) as error:
        print(f"Xato: {error}", file=sys.stderr)
        return 1
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
