"""Shot / scene-cut timestamps from video using ffmpeg hard-cut detection."""

from __future__ import annotations

import re
import subprocess
from pathlib import Path

_PTS_TIME_RE = re.compile(r"pts_time:\s*([\d.]+)")


def detect_hard_cut_timestamps(
    video_path: str | Path,
    *,
    scene_threshold: float = 0.35,
    min_gap_seconds: float = 0.5,
) -> list[float]:
    """Return timestamps where ffmpeg detects a strong frame-to-frame change."""
    video = Path(video_path).expanduser().resolve()
    if not video.is_file():
        raise FileNotFoundError(f"not a file: {video}")
    if not 0.0 < scene_threshold < 1.0:
        raise ValueError("scene_threshold should be between 0 and 1")

    cmd = [
        "ffmpeg",
        "-hide_banner",
        "-nostats",
        "-i",
        str(video),
        "-vf",
        f"select='gt(scene,{scene_threshold})',showinfo",
        "-f",
        "null",
        "-",
    ]

    times: list[float] = []
    try:
        proc = subprocess.Popen(
            cmd,
            stderr=subprocess.PIPE,
            stdout=subprocess.DEVNULL,
            text=True,
            encoding="utf-8",
            errors="replace",
        )
    except FileNotFoundError as exc:
        raise RuntimeError("ffmpeg not found; install ffmpeg and add it to PATH.") from exc

    assert proc.stderr is not None
    for line in proc.stderr:
        for match in _PTS_TIME_RE.finditer(line):
            timestamp = float(match.group(1))
            if not times or (timestamp - times[-1]) >= min_gap_seconds:
                times.append(timestamp)

    proc.wait()
    if proc.returncode != 0:
        raise RuntimeError(f"ffmpeg scene detect failed (exit {proc.returncode})")
    return times


def subsample_timestamps(times: list[float], max_count: int) -> list[float]:
    """Evenly pick up to max_count items from a timestamp list."""
    if max_count < 1:
        raise ValueError("max_count must be at least 1")
    unique = sorted(set(times))
    if len(unique) <= max_count:
        return unique
    if max_count == 1:
        return [unique[len(unique) // 2]]
    step = (len(unique) - 1) / (max_count - 1)
    return [unique[min(int(round(i * step)), len(unique) - 1)] for i in range(max_count)]

