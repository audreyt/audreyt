#!/usr/bin/env python3
"""Subset local OFL Monaspace Argon fonts to self-hosted WOFF2 + src/fonts/*.woff2.b64."""

from __future__ import annotations

import base64
import subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
FONT_SRC_DIR = Path.home() / "Library" / "Fonts"
OUT_FONTS = ROOT / "fonts"
OUT_B64 = ROOT / "src" / "fonts"

UNICODES = (
    "U+0020-007E,U+00A0-00FF,U+2013-2014,U+2018-201D,"
    "U+2022,U+2026,U+2190-2199,U+2212,U+25B6,U+25CF,U+25D0"
)
FEATURES = "tnum,lnum,zero,calt,liga"

TARGETS = [
    ("MonaspaceArgonNF-Regular.otf", "monaspace-argon-400.woff2"),
    ("MonaspaceArgonNF-Medium.otf", "monaspace-argon-500.woff2"),
]


def main() -> None:
    OUT_FONTS.mkdir(parents=True, exist_ok=True)
    OUT_B64.mkdir(parents=True, exist_ok=True)

    for src_name, out_name in TARGETS:
        src_path = FONT_SRC_DIR / src_name
        if not src_path.exists():
            raise FileNotFoundError(f"Missing source font: {src_path}")
        out_path = OUT_FONTS / out_name
        subprocess.run(
            [
                "pyftsubset",
                str(src_path),
                f"--output-file={out_path}",
                f"--unicodes={UNICODES}",
                f"--layout-features={FEATURES}",
                "--flavor=woff2",
                "--no-hinting",
                "--desubroutinize",
            ],
            check=True,
        )
        raw = out_path.read_bytes()
        b64_path = OUT_B64 / f"{out_name}.b64"
        b64_path.write_text(base64.b64encode(raw).decode("ascii") + "\n", encoding="ascii")
        print(f"wrote {out_path.relative_to(ROOT)} ({len(raw):,} B) + {b64_path.relative_to(ROOT)}")


if __name__ == "__main__":
    main()
