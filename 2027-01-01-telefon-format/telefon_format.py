"""Telefon raqamlarini yagona ko‘rinishga keltiruvchi kichik CLI."""

from __future__ import annotations

import argparse
import re
import sys


UZBEKISTAN_CODE = "998"


def digits_only(value: str) -> str:
    if not isinstance(value, str):
        raise TypeError("Telefon raqami satr bo‘lishi kerak")
    return re.sub(r"\D", "", value)


def normalize_phone(value: str, country_code: str = UZBEKISTAN_CODE) -> str:
    """Raqamni +998 90 123 45 67 ko‘rinishiga keltiradi."""
    digits = digits_only(value)
    if digits.startswith("00"):
        digits = digits[2:]
    if len(digits) == 9:
        digits = country_code + digits
    elif digits.startswith("8") and len(digits) == 10:
        digits = country_code + digits[1:]
    if len(digits) != 12 or not digits.startswith(country_code):
        raise ValueError("O‘zbekiston raqami 9 xonali yoki +998 bilan 12 xonali bo‘lishi kerak")
    return f"+{digits[:3]} {digits[3:5]} {digits[5:8]} {digits[8:10]} {digits[10:]}"


def is_valid_phone(value: str) -> bool:
    try:
        normalize_phone(value)
    except (TypeError, ValueError):
        return False
    return True


def clean_lines(text: str) -> tuple[list[str], list[str]]:
    valid, invalid = [], []
    for line in text.splitlines():
        if not line.strip():
            continue
        try:
            valid.append(normalize_phone(line))
        except (TypeError, ValueError):
            invalid.append(line.strip())
    return valid, invalid


def main() -> int:
    parser = argparse.ArgumentParser(description="Telefon raqamlarini tozalash")
    parser.add_argument("numbers", nargs="*", help="Tekshiriladigan raqamlar")
    args = parser.parse_args()
    text = "\n".join(args.numbers) if args.numbers else sys.stdin.read()
    valid, invalid = clean_lines(text)
    for number in valid:
        print(number)
    if invalid:
        print(f"Xato raqamlar: {len(invalid)}", file=sys.stderr)
        return 1
    if not valid:
        print("Raqam topilmadi", file=sys.stderr)
        return 1
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
