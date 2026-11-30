#!/usr/bin/env python3
"""
Build the 37.00s (1110 frames) 1920x1080 30fps intro clip for Installation Guide Section 1
from raw screen capture `open-vsx-home.mp4` (2488x1506, 30fps, 42.23s).

Shots:
- Seg 1 (0.00 -> 8.20s): Homepage Header + 8.3K downloads
- Seg 2 (7.75 -> 22.10s, 0.45s fade): Static clean README description + 7 AI clients
- Seg 3 (21.70 -> 23.85s, 0.40s fade): Live smooth scroll down README to GIF 1
- Seg 4 (23.45 -> 30.05s, 0.40s fade): GIF 1 ("Create an artifact") fresh loop
- Seg 5 (29.65 -> 37.00s, 0.40s smoothup): GIF 2 ("Leave inline feedback") fresh loop + hold
"""
from pathlib import Path
import subprocess
import sys

ROOT = Path(__file__).resolve().parents[2]
SRC = ROOT / "plans" / "installation-guide" / "open-vsx-home.mp4"
OUT = ROOT / "public" / "installation-guide" / "sec1-intro_16x9.mp4"


def main() -> int:
    if not SRC.exists():
        print(f"Missing source video: {SRC}", file=sys.stderr)
        return 1

    OUT.parent.mkdir(parents=True, exist_ok=True)

    filter_complex = ";".join(
        [
            (
                "[0:v]trim=start=0.40:end=7.80,"
                "setpts=(8.20/7.40)*(PTS-STARTPTS),"
                "crop=2440:1372:24:120,"
                "scale=1920:1080:flags=lanczos,"
                "fps=30,settb=1/30,format=yuv420p,"
                "trim=duration=8.20,setpts=PTS-STARTPTS[s1]"
            ),
            (
                "[0:v]trim=start=1.00:end=1.20,"
                "setpts=PTS-STARTPTS,"
                "crop=1920:1080:60:420,"
                "fps=30,settb=1/30,"
                "tpad=stop_mode=clone:stop_duration=14.35,"
                "trim=duration=14.35,setpts=PTS-STARTPTS,format=yuv420p[s2]"
            ),
            (
                "[0:v]trim=start=11.80:end=15.60,"
                "setpts=(2.15/3.80)*(PTS-STARTPTS),"
                "crop=2160:1215:47:280,"
                "scale=1920:1080:flags=lanczos,"
                "fps=30,settb=1/30,format=yuv420p,"
                "trim=duration=2.15,setpts=PTS-STARTPTS[s3]"
            ),
            (
                "[0:v]trim=start=21.40:end=23.30,"
                "setpts=(2.05/1.90)*(PTS-STARTPTS),"
                "crop=1946:1095:47:325,"
                "scale=1920:1080:flags=lanczos,"
                "fps=30,settb=1/30,"
                "trim=duration=2.05,setpts=PTS-STARTPTS,format=yuv420p[s4a]"
            ),
            (
                "[0:v]trim=start=23.30:end=25.85,"
                "setpts=(4.55/2.55)*(PTS-STARTPTS),"
                "crop=1946:1095:47:325,"
                "scale=1920:1080:flags=lanczos,"
                "fps=30,settb=1/30,"
                "trim=duration=4.55,setpts=PTS-STARTPTS,format=yuv420p[s4b]"
            ),
            (
                "[s4a][s4b]concat=n=2:v=1:a=0,"
                "fps=30,settb=1/30,trim=duration=6.60,setpts=PTS-STARTPTS[s4]"
            ),
            (
                "[0:v]trim=start=31.80:end=37.10,"
                "setpts=(6.35/5.30)*(PTS-STARTPTS),"
                "crop=1946:1095:47:370,"
                "scale=1920:1080:flags=lanczos,"
                "fps=30,settb=1/30,"
                "tpad=stop_mode=clone:stop_duration=1.20,"
                "trim=duration=7.35,setpts=PTS-STARTPTS,format=yuv420p[s5]"
            ),
            "[s1][s2]xfade=transition=fade:duration=0.45:offset=7.75[v12]",
            "[v12][s3]xfade=transition=fade:duration=0.40:offset=21.70[v123]",
            "[v123][s4]xfade=transition=fade:duration=0.40:offset=23.45[v1234]",
            (
                "[v1234][s5]xfade=transition=smoothup:duration=0.40:offset=29.65,"
                "fps=30,trim=duration=37.00,format=yuv420p[vout]"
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
