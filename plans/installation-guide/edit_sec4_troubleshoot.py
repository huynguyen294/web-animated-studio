#!/usr/bin/env python3
"""
Build the 56.60s (1698 frames) 1920x1080 30fps Bonus Troubleshoot clip for Installation Guide Section 4
from `troubleshoot.mp4` (2866x1656, 30fps, 101.87s) synced to `en/sec4.mp3` (56.03s).

Completely removes 70.0s-89.9s (unrelated IDE code, chat window, and Explorer address dropdown).
Uses two clean crops:
- BASE_IDE: 2866:1612 scaled to 1920x1080
- BASE_EXPLORER: native 1:1 1920:1080 top-left crop for crisp Explorer path & skill folder names
"""
from pathlib import Path
import subprocess
import sys

ROOT = Path(__file__).resolve().parents[2]
SRC = ROOT / "plans" / "installation-guide" / "troubleshoot.mp4"
OUT = ROOT / "public" / "installation-guide" / "sec4-troubleshoot_16x9.mp4"

BASE_IDE = "crop=2866:1612:0:0,scale=1920:1080:flags=lanczos,fps=30,settb=1/30,format=yuv420p"
BASE_EXPLORER = "crop=1920:1080:0:0,fps=30,settb=1/30,format=yuv420p"


def main() -> int:
    if not SRC.exists():
        print(f"Missing source video: {SRC}", file=sys.stderr)
        return 1

    OUT.parent.mkdir(parents=True, exist_ok=True)

    filter_complex = ";".join(
        [
            (
                f"[0:v]trim=start=0.00:end=0.20,setpts=PTS-STARTPTS,"
                f"{BASE_IDE},tpad=stop_mode=clone:stop_duration=6.35,"
                "trim=duration=6.35,setpts=PTS-STARTPTS[s0]"
            ),
            (
                f"[0:v]trim=start=0.80:end=4.00,setpts=(3.10/3.20)*(PTS-STARTPTS),"
                f"{BASE_IDE},trim=duration=3.10,setpts=PTS-STARTPTS[s1a]"
            ),
            (
                f"[0:v]trim=start=11.40:end=15.80,setpts=(6.10/4.40)*(PTS-STARTPTS),"
                f"{BASE_IDE},trim=duration=6.10,setpts=PTS-STARTPTS[s1b]"
            ),
            (
                "[s1a][s1b]concat=n=2:v=1:a=0,"
                "fps=30,settb=1/30,trim=duration=9.20,setpts=PTS-STARTPTS[s1]"
            ),
            (
                f"[0:v]trim=start=17.60:end=20.60,setpts=(1.40/3.00)*(PTS-STARTPTS),"
                f"{BASE_IDE},trim=duration=1.40,setpts=PTS-STARTPTS[s2a]"
            ),
            (
                f"[0:v]trim=start=22.50:end=26.20,setpts=(2.65/3.70)*(PTS-STARTPTS),"
                f"{BASE_IDE},trim=duration=2.65,setpts=PTS-STARTPTS[s2b]"
            ),
            (
                f"[0:v]trim=start=29.80:end=34.50,setpts=(2.95/4.70)*(PTS-STARTPTS),"
                f"{BASE_IDE},trim=duration=2.95,setpts=PTS-STARTPTS[s2c]"
            ),
            (
                "[s2a][s2b][s2c]concat=n=3:v=1:a=0,"
                "fps=30,settb=1/30,trim=duration=7.00,setpts=PTS-STARTPTS[s2]"
            ),
            (
                f"[0:v]trim=start=37.50:end=44.50,setpts=(6.70/7.00)*(PTS-STARTPTS),"
                f"{BASE_IDE},trim=duration=6.70,setpts=PTS-STARTPTS[s3]"
            ),
            (
                f"[0:v]trim=start=45.20:end=51.00,setpts=(5.30/5.80)*(PTS-STARTPTS),"
                f"{BASE_IDE},trim=duration=5.30,setpts=PTS-STARTPTS[s4]"
            ),
            (
                f"[0:v]trim=start=59.80:end=64.60,setpts=(3.00/4.80)*(PTS-STARTPTS),"
                f"{BASE_IDE},trim=duration=3.00,setpts=PTS-STARTPTS[s5]"
            ),
            (
                f"[0:v]trim=start=90.00:end=93.40,setpts=(5.80/3.40)*(PTS-STARTPTS),"
                f"{BASE_EXPLORER},trim=duration=5.80,setpts=PTS-STARTPTS[s6a]"
            ),
            (
                f"[0:v]trim=start=93.40:end=98.80,setpts=(8.20/5.40)*(PTS-STARTPTS),"
                f"{BASE_EXPLORER},trim=duration=8.20,setpts=PTS-STARTPTS[s6b]"
            ),
            (
                f"[0:v]trim=start=98.80:end=101.50,setpts=PTS-STARTPTS,"
                f"{BASE_EXPLORER},tpad=stop_mode=clone:stop_duration=4.80,"
                "trim=duration=7.15,setpts=PTS-STARTPTS[s6c]"
            ),
            (
                "[s6a][s6b][s6c]concat=n=3:v=1:a=0,"
                "fps=30,settb=1/30,trim=duration=21.15,setpts=PTS-STARTPTS[s6]"
            ),
            "[s0][s1]xfade=transition=fade:duration=0.35:offset=6.00[v01]",
            "[v01][s2]xfade=transition=fade:duration=0.35:offset=14.85[v012]",
            "[v012][s3]xfade=transition=fade:duration=0.35:offset=21.50[v0123]",
            "[v0123][s4]xfade=transition=fade:duration=0.35:offset=27.85[v01234]",
            "[v01234][s5]xfade=transition=fade:duration=0.35:offset=32.80[v012345]",
            (
                "[v012345][s6]xfade=transition=fade:duration=0.35:offset=35.45,"
                "fps=30,trim=duration=56.60,format=yuv420p[vout]"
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
