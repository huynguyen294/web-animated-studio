#!/usr/bin/env python3
"""
Build the 50.80s (1524 frames) 1920x1080 30fps Quick Start clip for Installation Guide Section 3
from `emhKVZGtEf.mp4` (2320x1656, 30fps, 446.93s) synced to `en/sec3.mp3` (50.21s)
at natural real-time speed (~0.8x-1.35x) with 1 uniform 16:9 crop (no zoom, fade cuts only).

Segments:
- s1 (0.00 -> 10.50s): Chat prompt ("Create an artifact for me to review.")
- s2 (10.15 -> 15.95s): Auto-open Round 1 beside chat
- s3 (15.65 -> 20.70s): Calm scroll Mermaid diagram, Backoff table, and code
- s4 (20.35 -> 25.15s): Leave inline comment #1
- s5 (24.80 -> 29.35s): Round 1 top showing "General feedback" button
- s6 (29.00 -> 34.55s): Comment #2 + Click Review (2)
- s7 (34.20 -> 43.65s): Chat ack + Round 2 update in place
- s8 (43.30 -> 47.85s): Click Proceed + Artifact approved + Agent reviews plan
- s9 (47.50 -> 50.80s): retry.js code & 7/7 tests passed + clean end hold
"""
from pathlib import Path
import subprocess
import sys

ROOT = Path(__file__).resolve().parents[2]
SRC = ROOT / "plans" / "emhKVZGtEf.mp4"
OUT = ROOT / "public" / "installation-guide" / "sec3-quickstart_16x9.mp4"

BASE_16X9 = "crop=2320:1305:0:0,scale=1920:1080:flags=lanczos,fps=30,settb=1/30,format=yuv420p"


def main() -> int:
    if not SRC.exists():
        print(f"Missing source video: {SRC}", file=sys.stderr)
        return 1

    OUT.parent.mkdir(parents=True, exist_ok=True)

    filter_complex = ";".join(
        [
            (
                f"[0:v]trim=start=15.50:end=15.70,setpts=PTS-STARTPTS,"
                f"{BASE_16X9},tpad=stop_mode=clone:stop_duration=4.20,"
                f"trim=duration=4.20,setpts=PTS-STARTPTS[s1a]"
            ),
            (
                f"[0:v]trim=start=15.70:end=19.80,setpts=(6.30/4.10)*(PTS-STARTPTS),"
                f"{BASE_16X9},trim=duration=6.30,setpts=PTS-STARTPTS[s1b]"
            ),
            (
                "[s1a][s1b]concat=n=2:v=1:a=0,"
                "fps=30,settb=1/30,trim=duration=10.50,setpts=PTS-STARTPTS[s1]"
            ),
            (
                f"[0:v]trim=start=28.90:end=35.00,setpts=(5.80/6.10)*(PTS-STARTPTS),"
                f"{BASE_16X9},trim=duration=5.80,setpts=PTS-STARTPTS[s2]"
            ),
            (
                f"[0:v]trim=start=50.20:end=57.00,setpts=(5.05/6.80)*(PTS-STARTPTS),"
                f"{BASE_16X9},trim=duration=5.05,setpts=PTS-STARTPTS[s3]"
            ),
            (
                f"[0:v]trim=start=74.60:end=78.60,setpts=(4.80/4.00)*(PTS-STARTPTS),"
                f"{BASE_16X9},trim=duration=4.80,setpts=PTS-STARTPTS[s4]"
            ),
            (
                f"[0:v]trim=start=31.00:end=35.40,setpts=(4.55/4.40)*(PTS-STARTPTS),"
                f"{BASE_16X9},trim=duration=4.55,setpts=PTS-STARTPTS[s5]"
            ),
            (
                f"[0:v]trim=start=92.50:end=99.60,setpts=(5.55/7.10)*(PTS-STARTPTS),"
                f"{BASE_16X9},trim=duration=5.55,setpts=PTS-STARTPTS[s6]"
            ),
            (
                f"[0:v]trim=start=113.00:end=124.20,setpts=(9.45/11.20)*(PTS-STARTPTS),"
                f"{BASE_16X9},trim=duration=9.45,setpts=PTS-STARTPTS[s7]"
            ),
            (
                f"[0:v]trim=start=267.80:end=268.60,setpts=(1.55/0.80)*(PTS-STARTPTS),"
                f"{BASE_16X9},trim=duration=1.55,setpts=PTS-STARTPTS[s8a]"
            ),
            (
                f"[0:v]trim=start=268.60:end=274.20,setpts=(3.00/5.60)*(PTS-STARTPTS),"
                f"{BASE_16X9},trim=duration=3.00,setpts=PTS-STARTPTS[s8b]"
            ),
            (
                "[s8a][s8b]concat=n=2:v=1:a=0,"
                "fps=30,settb=1/30,trim=duration=4.55,setpts=PTS-STARTPTS[s8]"
            ),
            (
                f"[0:v]trim=start=303.20:end=305.80,setpts=PTS-STARTPTS,"
                f"{BASE_16X9},tpad=stop_mode=clone:stop_duration=1.00,"
                f"trim=duration=3.30,setpts=PTS-STARTPTS[s9]"
            ),
            "[s1][s2]xfade=transition=fade:duration=0.35:offset=10.15[v12]",
            "[v12][s3]xfade=transition=fade:duration=0.30:offset=15.65[v123]",
            "[v123][s4]xfade=transition=fade:duration=0.35:offset=20.35[v1234]",
            "[v1234][s5]xfade=transition=fade:duration=0.35:offset=24.80[v12345]",
            "[v12345][s6]xfade=transition=fade:duration=0.35:offset=29.00[v123456]",
            "[v123456][s7]xfade=transition=fade:duration=0.35:offset=34.20[v1234567]",
            "[v1234567][s8]xfade=transition=fade:duration=0.35:offset=43.30[v12345678]",
            (
                "[v12345678][s9]xfade=transition=fade:duration=0.35:offset=47.50,"
                "fps=30,trim=duration=50.80,format=yuv420p[vout]"
            ),
        ]
    )

    cmd = [
        "ffmpeg",
        "-hide_banner",
        "-loglevel",
        "warning",
        "-y",
        "-i",
        str(SRC),
        "-filter_complex",
        filter_complex,
        "-map",
        "[vout]",
        "-an",
        "-c:v",
        "libx264",
        "-profile:v",
        "high",
        "-crf",
        "16",
        "-preset",
        "medium",
        "-pix_fmt",
        "yuv420p",
        "-colorspace",
        "bt709",
        "-color_primaries",
        "bt709",
        "-color_trc",
        "bt709",
        "-movflags",
        "+faststart",
        str(OUT),
    ]

    subprocess.run(cmd, check=True)
    print(f"Rendered: {OUT}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
