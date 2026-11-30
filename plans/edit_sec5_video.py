#!/usr/bin/env python3
"""
53.00s (1590 frames) vertical 9:16 Full HD clean-plate edit for Short 1 Section 5.
Output: 1080x1920, 30fps CFR, H.264 High bt709 yuv420p, silent 48kHz AAC track.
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
DEFAULT_SRC = r"d:\workspace\my-projects\ai-artifacts-animated\plans\emhKVZGtEf.mp4"
DEFAULT_OUT = r"d:\workspace\my-projects\ai-artifacts-animated\public\demo\short1-sec5-demo_9x16.mp4"
DEFAULT_WORK = (
    r"C:\Users\Admin\.gemini\antigravity\brain\21d4019a-4fdc-4f9c-bc2b-441c0b7ce8a9"
    r"\scratch\sec5_render_work"
)

W, H, FPS = 1080, 1920, 30
SRC_W, SRC_H = 2320, 1656
BASE = W / float(SRC_W)
BG = (6, 5, 13)  # #06050d matching Section4Installation.jsx
TOTAL_SEC = 53.0
NFR = int(round(TOTAL_SEC * FPS))

# Source windows extracted selectively: sid -> (abs_start_sec, abs_end_sec)
WINDOWS = {
    "s1a": (15.5, 19.8),
    "s1b": (28.9, 32.4),
    "s1c": (47.0, 62.2),
    "s2a": (74.6, 81.0),
    "s2b": (89.2, 94.0),
    "s2c": (96.0, 99.8),
    "s2d": (115.0, 124.7),
    "s3a": (147.8, 151.0),
    "s3b": (221.0, 224.2),
    "s4a": (241.7, 243.8),
    "s4b": (246.8, 248.8),
    "s4c": (253.4, 256.4),
    "s5a": (270.3, 273.4),
    "s5b": (296.0, 300.4),
    "s5c": (303.5, 305.5),
    "s6a": (325.0, 327.0),
    "s6b": (331.5, 334.2),
    "s6c": (365.2, 368.0),
    "s6d": (414.2, 428.7),
}

# Shot timelines: (sid, out_t0, out_t1, [(out_t, abs_src_t), ...])
# All out_t strictly increasing, all abs_src_t non-decreasing inside WINDOWS[sid].
SHOT_SPECS = [
    ("s1a", 0.00, 2.60, [(0.00, 15.6), (0.60, 16.3), (1.30, 17.2), (2.20, 19.2), (2.60, 19.6)]),
    ("s1b", 2.60, 4.60, [(2.60, 29.0), (3.10, 29.7), (3.60, 30.6), (4.60, 32.2)]),
    ("s1c", 4.60, 9.60, [
        (4.60, 47.0), (5.35, 49.6), (6.05, 50.8),
        (6.75, 54.1), (7.55, 55.4), (8.30, 57.9),
        (8.95, 60.4), (9.60, 62.0),
    ]),
    ("s2a", 9.60, 13.40, [(9.60, 74.7), (10.50, 75.8), (11.50, 77.6), (12.50, 78.6), (13.40, 80.7)]),
    ("s2b", 13.40, 16.10, [(13.40, 89.3), (14.20, 90.4), (15.10, 92.2), (16.10, 93.7)]),
    ("s2c", 16.10, 18.30, [(16.10, 96.1), (16.90, 97.4), (17.50, 98.2), (18.30, 99.6)]),
    ("s2d", 18.30, 22.10, [(18.30, 115.0), (18.90, 115.8), (20.50, 119.8), (21.30, 122.4), (22.10, 124.5)]),
    ("s3a", 22.10, 24.30, [(22.10, 147.9), (22.90, 148.9), (23.70, 150.0), (24.30, 150.8)]),
    ("s3b", 24.30, 27.60, [(24.30, 221.1), (25.10, 222.1), (26.50, 223.2), (27.60, 223.9)]),
    ("s4a", 27.60, 29.00, [(27.60, 241.8), (28.25, 242.5), (29.00, 243.6)]),
    ("s4b", 29.00, 30.70, [(29.00, 246.9), (29.85, 247.7), (30.70, 248.6)]),
    ("s4c", 30.70, 33.10, [(30.70, 253.5), (31.30, 254.2), (32.30, 255.6), (33.10, 256.2)]),
    ("s5a", 33.10, 35.40, [(33.10, 270.4), (33.85, 271.1), (34.60, 272.2), (35.40, 273.2)]),
    ("s5b", 35.40, 38.10, [(35.40, 296.0), (36.30, 297.2), (37.20, 298.8), (38.10, 300.1)]),
    ("s5c", 38.10, 41.60, [(38.10, 303.6), (39.10, 304.2), (40.70, 305.1), (41.60, 305.4)]),
    ("s6a", 41.60, 43.40, [(41.60, 325.1), (42.45, 325.9), (43.40, 326.8)]),
    ("s6b", 43.40, 45.90, [(43.40, 331.6), (44.30, 332.5), (45.20, 333.4), (45.90, 334.0)]),
    ("s6c", 45.90, 47.90, [(45.90, 365.3), (46.85, 366.5), (47.90, 367.8)]),
    ("s6d", 47.90, 53.00, [
        (47.90, 414.2), (48.55, 415.1), (49.60, 417.6),
        (50.55, 420.8), (51.50, 424.5), (52.35, 427.4), (53.00, 428.5),
    ]),
]

# Camera poses: (cx, cy, zoom, ay)
WIDE = (1160, 828, 1.00, 950)
PROMPT = (1855, 430, 2.45, 860)
PROMPT_B = (1855, 445, 2.52, 860)
PREVIEW_OPEN = (920, 740, 1.32, 920)
SCROLL_TOP = (665, 860, 1.72, 940)
SCROLL_MID = (680, 860, 1.68, 940)
SCROLL_BOT = (680, 900, 1.68, 940)
CMT1 = (495, 820, 2.35, 900)
CMT1_B = (495, 820, 2.40, 900)
CMT2 = (495, 1200, 2.35, 940)
CMT2_B = (495, 1200, 2.40, 940)
REV2 = (1070, 120, 2.45, 640)
REV2_B = (1070, 120, 2.50, 640)
R2_TBL = (680, 740, 1.72, 900)
R2_TBL_B = (680, 740, 1.78, 900)
R2_VER = (680, 1080, 1.72, 940)
CHAT_IN = (1855, 1500, 2.45, 1120)
CHAT_ANS = (1855, 670, 2.45, 860)
CHAT_ANS_B = (1855, 670, 2.50, 860)
PROCEED = (1130, 155, 2.35, 660)
PROCEED_B = (1130, 155, 2.40, 660)
CODE = (680, 800, 1.70, 940)
VERIFY = (1855, 940, 2.42, 940)
VERIFY_B = (1855, 955, 2.46, 940)
INSPECT = (1030, 120, 2.45, 640)
INSPECT_B = (1030, 120, 2.50, 640)
NEWCHAT_IN = (1860, 1460, 2.52, 1060)
NEWCHAT_IN_B = (1860, 1460, 2.56, 1060)
REV_PROMPT = (1855, 670, 2.45, 880)
REV_PROMPT_B = (1855, 670, 2.50, 880)
REPORT_TOP = (665, 800, 1.75, 900)
FINDINGS = (620, 1130, 1.90, 920)
FINAL_HOLD = (680, 1040, 1.70, 930)

CAM = [
    (0.00, WIDE),
    (0.45, WIDE),
    (1.40, PROMPT),
    (2.60, PROMPT_B),
    (3.30, WIDE, (1480, 650, 1.15, 910)),
    (4.60, PREVIEW_OPEN),
    (5.50, SCROLL_TOP),
    (7.60, SCROLL_MID),
    (9.60, SCROLL_BOT),
    (10.40, CMT1),
    (13.40, CMT1_B),
    (14.30, CMT2, (620, 1020, 1.75, 920)),
    (16.10, CMT2_B),
    (16.95, REV2, (820, 620, 1.30, 820)),
    (18.30, REV2_B),
    (19.00, R2_TBL, (900, 480, 1.35, 840)),
    (20.70, R2_TBL_B),
    (22.10, R2_VER),
    (22.75, WIDE),
    (23.55, CHAT_IN, (1500, 1180, 1.35, 1020)),
    (24.30, CHAT_IN),
    (25.05, CHAT_ANS, (1855, 1080, 1.85, 980)),
    (26.45, CHAT_ANS_B),
    (27.60, WIDE),
    (28.30, (1080, 760, 1.08, 940)),
    (29.00, WIDE),
    (29.75, CHAT_IN, (1500, 1180, 1.35, 1020)),
    (30.70, CHAT_IN),
    (31.50, WIDE, (1500, 1100, 1.25, 980)),
    (33.10, (1160, 828, 1.04, 950)),
    (33.90, PROCEED, (1130, 480, 1.35, 800)),
    (35.40, PROCEED_B),
    (36.30, CODE, (900, 520, 1.35, 850)),
    (38.10, CODE),
    (39.00, VERIFY, (1260, 900, 1.25, 920)),
    (40.90, VERIFY_B),
    (41.60, (1480, 620, 1.35, 840)),
    (42.25, INSPECT),
    (43.40, INSPECT_B),
    (44.20, NEWCHAT_IN, (1480, 820, 1.25, 900)),
    (45.90, NEWCHAT_IN_B),
    (46.70, REV_PROMPT, (1855, 1060, 1.80, 960)),
    (47.90, REV_PROMPT_B),
    (48.75, WIDE, (1480, 760, 1.20, 920)),
    (49.60, REPORT_TOP),
    (50.65, REPORT_TOP),
    (51.45, FINDINGS),
    (52.35, FINDINGS),
    (53.00, FINAL_HOLD),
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


def extract_windows(ffmpeg_bin: str, src: str, work: str):
    nsrc = {}
    for sid, (a, b) in WINDOWS.items():
        d = os.path.join(work, sid)
        existing = [f for f in os.listdir(d) if f.endswith(".png")] if os.path.isdir(d) else []
        if not existing:
            os.makedirs(d, exist_ok=True)
            dur = b - a
            subprocess.run(
                [
                    ffmpeg_bin, "-v", "error", "-y",
                    "-ss", f"{a:.3f}", "-t", f"{dur:.3f}", "-i", src,
                    "-vf", f"fps={FPS}", "-fps_mode", "cfr", "-compression_level", "1",
                    os.path.join(d, "%04d.png"),
                ],
                check=True,
            )
            existing = [f for f in os.listdir(d) if f.endswith(".png")]
        nsrc[sid] = len(existing)
    return nsrc


def build_shots(nsrc):
    shots = []
    for sid, out_t0, out_t1, pts in SHOT_SPECS:
        win_start, _ = WINDOWS[sid]
        max_local = (nsrc[sid] - 1) / float(FPS)
        out_ts = [p[0] for p in pts]
        local_ts = [min(max(p[1] - win_start, 0.0), max_local) for p in pts]
        shots.append((sid, out_t0, out_t1, PchipInterpolator(out_ts, local_ts)))
    return shots


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--src", default=DEFAULT_SRC)
    ap.add_argument("--out", default=DEFAULT_OUT)
    ap.add_argument("--work", default=DEFAULT_WORK)
    ap.add_argument("--ffmpeg", default="")
    args = ap.parse_args()

    ffmpeg_bin = resolve_ffmpeg(args.ffmpeg)
    os.makedirs(os.path.dirname(os.path.abspath(args.out)), exist_ok=True)
    os.makedirs(args.work, exist_ok=True)

    print(f"Extracting {len(WINDOWS)} active windows from {args.src}...")
    nsrc = extract_windows(ffmpeg_bin, args.src, args.work)
    shots = build_shots(nsrc)

    print(f"Rendering {NFR} frames ({TOTAL_SEC:.2f}s) -> {args.out}...")
    enc = subprocess.Popen(
        [
            ffmpeg_bin, "-v", "error", "-y",
            "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{W}x{H}", "-r", str(FPS), "-i", "-",
            "-f", "lavfi", "-i", "anullsrc=r=48000:cl=stereo",
            "-vf", "scale=out_color_matrix=bt709:out_range=tv,format=yuv420p",
            "-c:v", "libx264", "-preset", "slow", "-crf", "15", "-profile:v", "high",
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
        sid, _, _, curve = next(
            (sh for sh in shots if sh[1] <= t < sh[2]),
            shots[-1],
        )
        local_st = float(curve(t))
        idx = min(max(int(round(local_st * FPS)) + 1, 1), nsrc[sid])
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
