#!/usr/bin/env python3
"""
18.00s (540 frames) vertical 9:16 clean-plate edit for VT1 Section 3 (How to Get Started).
Synced to new sec3.mp3 (16.666s) beats with calm ~5.85s hold on Select AI Clients:
- 0.00 -> 6.00s: Search AI Artifacts in Extensions & click Install
- 6.00 -> 8.35s: Toast notification -> click Run Installer
- 8.35 -> 14.20s: Select AI clients dialog -> click OK (calm breathing room)
- 14.20 -> 15.80s: Toast notification -> click Reload Window
- 15.80 -> 18.00s: Reload flash -> clean IDE ready hold

Output: 1080x1920, 30fps CFR, H.264 High bt709 yuv420p, #06050d canvas, silent 48kHz AAC track.
"""
import argparse
import math
import os
import shutil
import subprocess
import numpy as np
from PIL import Image
from scipy.interpolate import PchipInterpolator

DEFAULT_FFMPEG = (
    r"C:\Users\Admin\AppData\Local\Microsoft\WinGet\Packages"
    r"\Gyan.FFmpeg_Microsoft.Winget.Source_8wekyb3d8bbwe"
    r"\ffmpeg-9.1-full_build\bin\ffmpeg.exe"
)
DEFAULT_SRC_DIR = r"d:\workspace\my-projects\ai-artifacts-animated\plans\installation"
DEFAULT_OUT = r"d:\workspace\my-projects\ai-artifacts-animated\public\installation\vt1-sec3-install_9x16.mp4"
DEFAULT_WORK = (
    r"C:\Users\Admin\.gemini\antigravity\brain\24693132-2a13-49af-b1a1-1e5f36b28b33"
    r"\scratch\vt1_sec3_work"
)

W, H, FPS, NFR = 1080, 1920, 30, 540
SRC_W, SRC_H = 1728, 1028
BASE = W / float(SRC_W)
BG = (6, 5, 13)  # #06050d

SOURCES = {
    "g1": ("get-started-1.mp4", 0.5, 9.6),
    "g2": ("get-started-2.mp4", 31.8, 55.6),
}

WIDE = (864, 514, 1.00, 880)
TYPE = (411, 110, 2.10, 620)
TYPE2 = (411, 125, 2.16, 630)
LIST = (432, 235, 2.00, 700)
DET = (640, 270, 2.10, 700)
TOAST = (376, 962, 2.30, 1000)
TOAST_B = (376, 958, 2.33, 1000)
DLG = (864, 470, 2.00, 800)
DLG_C = (864, 470, 2.06, 800)
RELOAD = (376, 930, 2.30, 980)
RELOAD_B = (376, 930, 2.33, 980)
READY = (691, 514, 1.25, 880)
READY_B = (691, 514, 1.265, 880)

CAM = [
    (0.00, WIDE),
    (0.45, WIDE),
    (1.75, TYPE),
    (2.50, TYPE2),
    (3.40, LIST),
    (3.95, LIST),
    (4.80, DET),
    (5.85, DET),
    (6.45, WIDE),
    (7.25, TOAST),
    (8.20, TOAST_B),
    (9.20, DLG, (620, 720, 0.95, 900)),
    (14.00, DLG_C),
    (14.55, WIDE),
    (15.15, RELOAD),
    (15.80, RELOAD_B),
    (16.65, READY),
    (18.00, READY_B),
]

G1 = [(0.00, 0.0), (1.70, 2.2), (3.10, 4.4), (4.20, 6.2), (5.20, 8.2), (6.00, 8.73)]
G2 = [
    (6.00, 0.4), (6.80, 2.8), (7.50, 6.6), (7.90, 7.05), (8.35, 7.55),
    (9.20, 9.6), (10.80, 11.4), (12.20, 12.4), (13.20, 13.0), (13.95, 13.95),
    (14.40, 16.0), (15.05, 19.6), (15.50, 20.8), (15.75, 21.0),
    (16.15, 21.9), (16.80, 22.9), (18.05, 22.9),
]
SHOTS = [
    ("g1", 0.00, 6.00, PchipInterpolator(*zip(*G1))),
    ("g2", 6.00, 18.05, PchipInterpolator(*zip(*G2))),
]


def smoother(u: float) -> float:
    u = min(max(u, 0.0), 1.0)
    return u * u * u * (u * (u * 6.0 - 15.0) + 10.0)


def pose_at(t: float):
    if t <= CAM[0][0]:
        return CAM[0][1]
    for k0, k1 in zip(CAM, CAM[1:]):
        t0, p0, t1, p1 = k0[0], k0[1], k1[0], k1[1]
        if t <= t1:
            e = smoother((t - t0) / (t1 - t0)) if t1 > t0 else 1.0
            c = k1[2] if len(k1) > 2 else None

            def mix(a, b, cc=None):
                if cc is None:
                    return a + (b - a) * e
                return (1 - e) ** 2 * a + 2 * (1 - e) * e * cc + e * e * b

            z = math.exp(
                mix(
                    math.log(p0[2]),
                    math.log(p1[2]),
                    None if c is None else math.log(c[2]),
                )
            )
            return (
                mix(p0[0], p1[0], None if c is None else c[0]),
                mix(p0[1], p1[1], None if c is None else c[1]),
                z,
                mix(p0[3], p1[3], None if c is None else c[3]),
            )
    return CAM[-1][1]


def clamp_pose_x(pose):
    cx, cy, z, ay = pose
    if z > 1.0:
        half_vis_w = (W / 2.0) / (BASE * z)
        cx = min(max(cx, half_vis_w), SRC_W - half_vis_w)
    return (cx, cy, z, ay)


def render(img: Image.Image, pose):
    cx, cy, z, ay = clamp_pose_x(pose)
    s = BASE * z
    left, top = W / 2.0 - cx * s, ay - cy * s
    right, bottom = left + SRC_W * s, top + SRC_H * s

    dx0, dy0 = max(0, math.ceil(left)), max(0, math.ceil(top))
    dx1, dy1 = min(W, math.floor(right)), min(H, math.floor(bottom))
    canvas = Image.new("RGB", (W, H), BG)
    if dx1 > dx0 and dy1 > dy0:
        box = ((dx0 - left) / s, (dy0 - top) / s, (dx1 - left) / s, (dy1 - top) / s)
        canvas.paste(img.resize((dx1 - dx0, dy1 - dy0), Image.LANCZOS, box=box), (dx0, dy0))
    return np.asarray(canvas)


def resolve_ffmpeg(cli_ffmpeg: str) -> str:
    if cli_ffmpeg and os.path.isfile(cli_ffmpeg):
        return cli_ffmpeg
    if os.path.isfile(DEFAULT_FFMPEG):
        return DEFAULT_FFMPEG
    found = shutil.which("ffmpeg")
    if found:
        return found
    raise FileNotFoundError("Full ffmpeg binary not found.")


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--src", default=DEFAULT_SRC_DIR)
    ap.add_argument("--out", default=DEFAULT_OUT)
    ap.add_argument("--work", default=DEFAULT_WORK)
    ap.add_argument("--ffmpeg", default="")
    args = ap.parse_args()

    ffmpeg_bin = resolve_ffmpeg(args.ffmpeg)
    os.makedirs(os.path.dirname(os.path.abspath(args.out)), exist_ok=True)
    os.makedirs(args.work, exist_ok=True)

    for sid, (fn, a, b) in SOURCES.items():
        d = os.path.join(args.work, sid)
        if not (os.path.isdir(d) and os.listdir(d)):
            os.makedirs(d, exist_ok=True)
            subprocess.run(
                [
                    ffmpeg_bin, "-v", "error", "-y",
                    "-ss", str(a), "-to", str(b), "-i", os.path.join(args.src, fn),
                    "-vf", f"crop={SRC_W}:{SRC_H}:0:0,fps={FPS}", "-fps_mode", "cfr",
                    "-compression_level", "1", os.path.join(d, "%04d.png"),
                ],
                check=True,
            )
    nsrc = {sid: len(os.listdir(os.path.join(args.work, sid))) for sid in SOURCES}

    enc = subprocess.Popen(
        [
            ffmpeg_bin, "-v", "error", "-y",
            "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{W}x{H}", "-r", str(FPS), "-i", "-",
            "-f", "lavfi", "-i", "anullsrc=r=48000:cl=stereo",
            "-vf", "scale=out_color_matrix=bt709:out_range=tv,format=yuv420p",
            "-c:v", "libx264", "-preset", "slow", "-crf", "14", "-profile:v", "high",
            "-r", str(FPS), "-fps_mode", "cfr",
            "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709", "-color_range", "tv",
            "-c:a", "aac", "-b:a", "64k", "-shortest", "-movflags", "+faststart",
            args.out,
        ],
        stdin=subprocess.PIPE,
    )

    frame_cache = {}
    for i in range(NFR):
        t = i / float(FPS)
        sid, _, _, curve = next(sh for sh in SHOTS if sh[1] <= t < sh[2])
        st = float(curve(t))
        idx = min(max(int(round(st * FPS)) + 1, 1), nsrc[sid])
        key = (sid, idx)
        if key not in frame_cache:
            if len(frame_cache) > 8:
                frame_cache.clear()
            path = os.path.join(args.work, sid, f"{idx:04d}.png")
            frame_cache[key] = Image.open(path).convert("RGB")
        fr = render(frame_cache[key], pose_at(t))
        enc.stdin.write(fr.tobytes())

    enc.stdin.close()
    rc = enc.wait()
    if rc != 0:
        raise RuntimeError(f"ffmpeg exited with code {rc}")
    print(f"Done: {NFR} frames ({NFR / FPS:.2f}s) -> {args.out}")


if __name__ == "__main__":
    main()
