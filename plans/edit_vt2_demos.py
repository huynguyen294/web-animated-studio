#!/usr/bin/env python3
"""
Vertical 9:16 Full HD clean-plate demo edits for VT2 (How to Plan Better with Your Coding Agent).
Generates 3 independent section demo MP4s from plans/emhKVZGtEf.mp4 synced to measured audio:
- vt2-sec1-demo_9x16.mp4: 23.60s (708 frames @ 30fps)
- vt2-sec2-demo_9x16.mp4: 11.40s (342 frames @ 30fps)
- vt2-sec3-demo_9x16.mp4: 13.20s (396 frames @ 30fps)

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
DEFAULT_OUT_DIR = r"d:\workspace\my-projects\ai-artifacts-animated\public\demo"
DEFAULT_WORK = (
    r"C:\Users\Admin\.gemini\antigravity\brain\72b72537-011e-4291-a013-f16c163e23a6"
    r"\scratch\vt2_render_work"
)

W, H, FPS = 1080, 1920, 30
SRC_W, SRC_H = 2320, 1656
BASE = W / float(SRC_W)
BG = (6, 5, 13)  # #06050d

# Shared source windows: sid -> (abs_start_sec, abs_end_sec)
WINDOWS = {
    # Sec 1
    "s1a": (14.4, 20.2),      # Prompt read + blue highlight "Create an artifact for me to review."
    "s1b": (28.9, 34.4),      # Auto-open Round 1 beside chat + top preview
    "s1c": (45.2, 60.0),      # Smooth scroll: Mermaid diagram -> multi-column Backoff table -> JS code
    "s2a": (74.6, 78.8),      # Inline Comment #1 (Backoff)
    "s2b": (89.2, 93.8),      # Inline Comment #2 (Rollback)
    "s2c": (96.0, 99.8),      # Hover & click Review (2)
    "s2_ack": (111.4, 115.3), # Chat right: AI reads comments & confirms both edits
    "s2d": (115.0, 124.8),    # Artifact left: Round 2 live diff update + Rollback removed
    # Sec 2
    "s3a": (147.6, 151.1),    # Chat right: send HTTP 429 side question
    "s3b1": (220.6, 222.9),   # Chat right: AI 1-sentence answer (stops BEFORE 223.0s JSON expand)
    "s3b2": (225.5, 227.2),   # Clean post-JSON hold for WIDE reveal showing Round 2 untouched
    "s4a": (240.6, 243.8),    # Close tab -> empty editor (LEFT_CLOSE crop hides right column)
    "s4b": (246.5, 248.8),    # Chat right: send Reopen prompt
    "s4c": (253.4, 256.5),    # Tab Round 2 reopens intact in WIDE
    # Sec 3
    "s5a": (267.3, 270.6),    # Hover & click Proceed + Artifact approved banner
    "s5_ack": (271.7, 274.3), # Chat right: AI reads Proceed
    "s5_log": (289.6, 295.4), # Chat right: Analyzed artifact.md -> Created retry.js / retry.test.js -> tests
    "s5_code": (296.0, 300.0),# Editor left: real retry.js (stops strictly BEFORE 300.8s diff flash)
    "s5_done": (303.1, 305.8),# Chat right: 7/7 tests across 2 suites passed
}

# Reusable camera poses: (cx, cy, zoom, ay)
WIDE = (1160, 828, 1.00, 950)
PROMPT = (1855, 430, 2.35, 860)
PROMPT_B = (1855, 445, 2.42, 860)
PREVIEW_OPEN = (920, 740, 1.30, 920)
ARTIFACT_VIEW = (680, 840, 1.62, 920)
ARTIFACT_VIEW_CMT2 = (680, 900, 1.62, 920)
ARTIFACT_VIEW_TOP = (700, 800, 1.62, 920)
CHAT_ACK = (1855, 820, 2.10, 900)

CHAT_IN = (1855, 1500, 2.40, 1100)
CHAT_ANS = (1855, 670, 2.35, 860)
LEFT_CLOSE = (660, 520, 1.66, 760)  # Clamps x <= ~1397 so right chat column stays out of frame
CHAT_REOPEN = (1855, 580, 2.15, 880)

PROCEED_VIEW = (1120, 460, 1.38, 820)
CHAT_EXEC = (1855, 880, 2.10, 910)
CODE = (680, 800, 1.70, 940)
VERIFY = (1855, 940, 2.42, 940)
VERIFY_B = (1855, 955, 2.46, 940)

SECTIONS = {
    "sec1": {
        "filename": "vt2-sec1-demo_9x16.mp4",
        "nfr": 708,  # 23.60s
        "shots": [
            ("s1a", 0.00, 5.55, [(0.00, 14.5), (1.40, 15.8), (2.85, 17.1), (4.20, 18.6), (5.55, 19.9)]),
            ("s1b", 5.55, 8.00, [(5.55, 29.0), (6.15, 29.9), (6.95, 31.6), (8.00, 34.0)]),
            ("s1c", 8.00, 12.25, [(8.00, 45.4), (9.05, 49.4), (9.95, 52.8), (10.95, 55.8), (12.25, 59.6)]),
            ("s2a", 12.25, 14.20, [(12.25, 74.7), (12.90, 75.9), (13.55, 77.3), (14.20, 78.6)]),
            ("s2b", 14.20, 15.75, [(14.20, 89.3), (14.95, 91.3), (15.75, 93.6)]),
            ("s2c", 15.75, 17.55, [(15.75, 96.1), (16.35, 97.5), (16.95, 98.4), (17.55, 99.6)]),
            ("s2_ack", 17.55, 19.85, [(17.55, 111.6), (18.65, 113.5), (19.85, 115.1)]),
            ("s2d", 19.85, 23.65, [(19.85, 115.0), (20.45, 116.0), (21.45, 119.8), (22.45, 122.8), (23.65, 124.6)]),
        ],
        "cam": [
            (0.00, PROMPT),
            (2.85, PROMPT),
            (5.55, PROMPT_B),
            (6.20, WIDE, (1480, 650, 1.15, 910)),
            (7.05, PREVIEW_OPEN),
            (8.00, ARTIFACT_VIEW),
            (14.20, ARTIFACT_VIEW),
            (14.75, ARTIFACT_VIEW_CMT2),
            (15.75, ARTIFACT_VIEW_CMT2),
            (16.35, ARTIFACT_VIEW_TOP),
            (17.55, ARTIFACT_VIEW_TOP),
            (18.20, CHAT_ACK),
            (19.85, CHAT_ACK),
            (20.45, ARTIFACT_VIEW_TOP),
            (23.60, ARTIFACT_VIEW_TOP),
        ],
    },
    "sec2": {
        "filename": "vt2-sec2-demo_9x16.mp4",
        "nfr": 342,  # 11.40s
        "shots": [
            ("s3a", 0.00, 2.55, [(0.00, 147.8), (0.90, 148.9), (1.80, 150.0), (2.55, 150.9)]),
            ("s3b1", 2.55, 4.35, [(2.55, 220.7), (3.45, 221.8), (4.35, 222.8)]),
            ("s3b2", 4.35, 5.65, [(4.35, 225.6), (5.00, 226.4), (5.65, 227.0)]),
            ("s4a", 5.65, 7.45, [(5.65, 240.8), (6.55, 242.2), (7.45, 243.6)]),
            ("s4b", 7.45, 9.20, [(7.45, 246.7), (8.30, 247.7), (9.20, 248.6)]),
            ("s4c", 9.20, 11.45, [(9.20, 253.5), (9.80, 254.2), (10.60, 255.6), (11.45, 256.3)]),
        ],
        "cam": [
            (0.00, CHAT_IN),
            (2.55, CHAT_IN),
            (3.15, CHAT_ANS, (1855, 1080, 1.85, 980)),
            (4.25, CHAT_ANS),
            (4.85, WIDE),
            (5.65, WIDE),
            (6.10, LEFT_CLOSE),
            (7.45, LEFT_CLOSE),
            (7.95, CHAT_REOPEN, (1280, 550, 1.35, 840)),
            (9.20, CHAT_REOPEN),
            (9.75, WIDE),
            (11.40, WIDE),
        ],
    },
    "sec3": {
        "filename": "vt2-sec3-demo_9x16.mp4",
        "nfr": 396,  # 13.20s
        "shots": [
            ("s5a", 0.00, 2.40, [(0.00, 267.5), (0.80, 268.4), (1.60, 269.4), (2.40, 270.4)]),
            ("s5_ack", 2.40, 4.30, [(2.40, 271.8), (3.35, 272.9), (4.30, 274.1)]),
            ("s5_log", 4.30, 7.55, [(4.30, 289.8), (5.40, 291.8), (6.50, 293.6), (7.55, 295.2)]),
            ("s5_code", 7.55, 9.85, [(7.55, 296.2), (8.40, 297.6), (9.15, 298.8), (9.85, 299.8)]),
            ("s5_done", 9.85, 13.25, [(9.85, 303.2), (10.75, 304.2), (11.85, 305.2), (12.60, 305.5), (13.25, 305.6)]),
        ],
        "cam": [
            (0.00, PROCEED_VIEW),
            (2.40, PROCEED_VIEW),
            (3.00, CHAT_EXEC),
            (7.55, CHAT_EXEC),
            (8.15, CODE, (1240, 760, 1.30, 900)),
            (9.85, CODE),
            (10.45, VERIFY, (1260, 900, 1.25, 920)),
            (12.20, VERIFY_B),
            (13.20, VERIFY_B),
        ],
    },
}


def smoother(u: float) -> float:
    u = min(max(u, 0.0), 1.0)
    return u * u * u * (u * (u * 6.0 - 15.0) + 10.0)


def pose_at(cam, t: float):
    if t <= cam[0][0]:
        return cam[0][1]
    for k0, k1 in zip(cam, cam[1:]):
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
    return cam[-1][1]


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


def build_shots(nsrc, shot_specs):
    shots = []
    for sid, out_t0, out_t1, pts in shot_specs:
        win_start, _ = WINDOWS[sid]
        max_local = (nsrc[sid] - 1) / float(FPS)
        out_ts = [p[0] for p in pts]
        local_ts = [min(max(p[1] - win_start, 0.0), max_local) for p in pts]
        shots.append((sid, out_t0, out_t1, PchipInterpolator(out_ts, local_ts)))
    return shots


def render_section(ffmpeg_bin: str, work: str, nsrc, out_path: str, spec: dict):
    nfr = spec["nfr"]
    shots = build_shots(nsrc, spec["shots"])
    cam = spec["cam"]

    print(f"Rendering {nfr} frames ({nfr / FPS:.2f}s) -> {out_path}...")
    enc = subprocess.Popen(
        [
            ffmpeg_bin, "-v", "error", "-y",
            "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{W}x{H}", "-r", str(FPS), "-i", "-",
            "-f", "lavfi", "-i", "anullsrc=r=48000:cl=stereo",
            "-vf", "scale=out_color_matrix=bt709:out_range=tv,format=yuv420p",
            "-c:v", "libx264", "-preset", "medium", "-crf", "16", "-profile:v", "high",
            "-r", str(FPS), "-fps_mode", "cfr",
            "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709", "-color_range", "tv",
            "-c:a", "aac", "-b:a", "64k", "-shortest", "-movflags", "+faststart",
            out_path,
        ],
        stdin=subprocess.PIPE,
    )

    frame_cache = {}
    for i in range(nfr):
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
            path = os.path.join(work, sid, f"{idx:04d}.png")
            frame_cache[key] = Image.open(path).convert("RGB")
        fr = render(frame_cache[key], pose_at(cam, t))
        enc.stdin.write(fr.tobytes())

    enc.stdin.close()
    rc = enc.wait()
    if rc != 0:
        raise RuntimeError(f"ffmpeg exited with code {rc}")
    print(f"Done: {nfr} frames ({nfr / FPS:.2f}s) -> {out_path}")


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--src", default=DEFAULT_SRC)
    ap.add_argument("--out-dir", default=DEFAULT_OUT_DIR)
    ap.add_argument("--work", default=DEFAULT_WORK)
    ap.add_argument("--ffmpeg", default="")
    args = ap.parse_args()

    ffmpeg_bin = resolve_ffmpeg(args.ffmpeg)
    os.makedirs(args.out_dir, exist_ok=True)
    os.makedirs(args.work, exist_ok=True)

    print(f"Extracting {len(WINDOWS)} active windows from {args.src}...")
    nsrc = extract_windows(ffmpeg_bin, args.src, args.work)

    for key in ("sec1", "sec2", "sec3"):
        spec = SECTIONS[key]
        out_path = os.path.join(args.out_dir, spec["filename"])
        render_section(ffmpeg_bin, args.work, nsrc, out_path, spec)


if __name__ == "__main__":
    main()
