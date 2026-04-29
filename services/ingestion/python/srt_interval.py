"""Parse SRT files and pull cue text overlapping a time range."""

from __future__ import annotations

import re
from pathlib import Path

_TS = re.compile(
    r"^(\d{2}):(\d{2}):(\d{2})[,.](\d{3})\s*-->\s*(\d{2}):(\d{2}):(\d{2})[,.](\d{3})"
)


def _to_sec(h: str, m: str, s: str, ms: str) -> float:
    return int(h) * 3600 + int(m) * 60 + int(s) + int(ms) / 1000.0


def parse_srt_cues(path: str | Path) -> list[tuple[float, float, str]]:
    """Return list of (start_sec, end_sec, text) for each cue."""
    lines = Path(path).read_text(encoding="utf-8", errors="replace").splitlines()
    cues: list[tuple[float, float, str]] = []
    i = 0
    while i < len(lines):
        line = lines[i].strip()
        if not line:
            i += 1
            continue
        if line.isdigit():
            i += 1
            if i >= len(lines):
                break
            match = _TS.match(lines[i].strip())
            if not match:
                i += 1
                continue
            start = _to_sec(match.group(1), match.group(2), match.group(3), match.group(4))
            end = _to_sec(match.group(5), match.group(6), match.group(7), match.group(8))
            i += 1
            text_lines: list[str] = []
            while i < len(lines) and lines[i].strip():
                text_lines.append(lines[i])
                i += 1
            cues.append((start, end, "\n".join(text_lines).strip()))
        i += 1
    return cues


def srt_text_for_interval(cues: list[tuple[float, float, str]], interval_start: float, interval_end: float) -> str:
    """Concatenate cue bodies whose time range overlaps [interval_start, interval_end)."""
    parts = [text for start, end, text in cues if end > interval_start and start < interval_end and text]
    return "\n".join(parts).strip()

