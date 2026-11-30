#!/usr/bin/env python3
"""
Build the 39.50s (1185 frames) 1920x1080 30fps clip for Installation Guide Section 2 (Install)
from `get-started-1.mp4` (1728x1080), `get-started-2.mp4` (1728x1080), and `command.mp4` (2878x1658).

Segments & 3 fade (0.35s) transitions:
- Seg 1 (0.00 -> 10.45s): Extensions search & click Install (get-started-1.mp4)
- Fade 1 @ 10.10s -> Seg 2 (10.10 -> 21.25s): Run Installer toast -> Client picker -> OK (get-started-2.mp4)
- Fade 2 @ 20.90s -> Seg 3 (20.90 -> 30.15s): Command Palette fallback -> AI Artifacts: Installer -> Picker (command.mp4)
- Fade 3 @ 29.80s -> Seg 4 (29.80 -> 39.50s): Reload Window toast -> Reload -> Ready IDE hold (get-started-2.mp4)
"""
from pathlib import Path
import subprocess
import sys

ROOT = Path(__file__).resolve().parents[2]
SRC_DIR = ROOT / "plans" / "installation-guide"
SRC_G1 = SRC_DIR / "get-started-1.mp4"
SRC_G2 = SRC_DIR / "get-started-2.mp4"
SRC_CMD = SRC_DIR / "command.mp4"
OUT = ROOT / "public" / "installation-guide" / "sec2-install_16x9.mp4"

BASE_IDE = "crop=1728:972:0:56,scale=1920:1080:flags=lanczos,fps=30,settb=1/30,format=yuv420p"
BASE_CMD = "crop=2878:1618:0:0,scale=1920:1080:flags=lanczos,fps=30,settb=1/30,format=yuv420p"


def main() -> int:
    for src in (SRC_G1, SRC_G2, SRC_CMD):
        if not src.exists():
            print(f"Missing source video: {src}", file=sys.stderr)
            return 1

    OUT.parent.mkdir(parents=True, exist_ok=True)

    filter_complex = ";".join(
        [
            (
                f"[0:v]trim=start=0.50:end=10.50,"
                f"setpts=(10.45/10.00)*(PTS-STARTPTS),"
                f"{BASE_IDE},trim=duration=10.45,setpts=PTS-STARTPTS[s1]"
            ),
            (
                f"[1:v]trim=start=35.20:end=37.20,"
                f"setpts=(4.65/2.00)*(PTS-STARTPTS),"
                f"{BASE_IDE},trim=duration=4.65,setpts=PTS-STARTPTS[s2a1]"
            ),
            (
                f"[1:v]trim=start=37.20:end=38.70,"
                f"setpts=(2.30/1.50)*(PTS-STARTPTS),"
                f"{BASE_IDE},trim=duration=2.30,setpts=PTS-STARTPTS[s2a2]"
            ),
            (
                f"[1:v]trim=start=38.70:end=46.10,"
                f"setpts=(4.20/7.40)*(PTS-STARTPTS),"
                f"{BASE_IDE},trim=duration=4.20,setpts=PTS-STARTPTS[s2b]"
            ),
            (
                "[s2a1][s2a2][s2b]concat=n=3:v=1:a=0,"
                "fps=30,settb=1/30,trim=duration=11.15,setpts=PTS-STARTPTS[s2]"
            ),
            (
                f"[2:v]trim=start=1.20:end=9.60,"
                f"setpts=(7.15/8.40)*(PTS-STARTPTS),"
                f"{BASE_CMD},trim=duration=7.15,setpts=PTS-STARTPTS[s3a]"
            ),
            (
                f"[2:v]trim=start=9.60:end=12.60,"
                f"setpts=(2.10/3.00)*(PTS-STARTPTS),"
                f"{BASE_CMD},trim=duration=2.10,setpts=PTS-STARTPTS[s3b]"
            ),
            (
                "[s3a][s3b]concat=n=2:v=1:a=0,"
                "fps=30,settb=1/30,trim=duration=9.25,setpts=PTS-STARTPTS[s3]"
            ),
            (
                f"[1:v]trim=start=48.00:end=52.60,"
                f"setpts=(5.50/4.60)*(PTS-STARTPTS),"
                f"{BASE_IDE},trim=duration=5.50,setpts=PTS-STARTPTS[s4a]"
            ),
            (
                f"[1:v]trim=start=52.60:end=56.00,"
                f"setpts=PTS-STARTPTS,"
                f"{BASE_IDE},tpad=stop_mode=clone:stop_duration=1.20,"
                "trim=duration=4.20,setpts=PTS-STARTPTS[s4b]"
            ),
            (
                "[s4a][s4b]concat=n=2:v=1:a=0,"
                "fps=30,settb=1/30,trim=duration=9.70,setpts=PTS-STARTPTS[s4]"
            ),
            "[s1][s2]xfade=transition=fade:duration=0.35:offset=10.10[v12]",
            "[v12][s3]xfade=transition=fade:duration=0.35:offset=20.90[v123]",
            (
                "[v123][s4]xfade=transition=fade:duration=0.35:offset=29.80,"
                "fps=30,trim=duration=39.50,format=yuv420p[vout]"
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
        str(SRC_G1),
        "-i",
        str(SRC_G2),
        "-i",
        str(SRC_CMD),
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
