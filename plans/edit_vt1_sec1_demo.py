#!/usr/bin/env python3
"""
20.00s (600 frames) vertical 9:16 clean-plate edit for VT1 Section 1 (What Is an Artifact?).
Synced to new sec1.mp3 (19.148s) beats:
- 0.00 -> 1.80s: Sits under Opening Title Card ("What is an artifact?")
- 1.80 -> 5.40s: Prompt highlight in chat ("when planning with AI, I just ask it to create an artifact—")
- 5.40 -> 8.40s: Tab auto-opens Round 1 + clean Markdown preview walkthrough
- 8.40 -> 11.50s: Scroll Mermaid diagram, Backoff table, and code snippet
- 11.50 -> 15.40s: Inline Comment #1, Comment #2, click Review (2)
- 15.40 -> 17.20s: Chat AI ack reply ("The AI reads your feedback")
- 17.20 -> 20.00s: Round 2 live diff + scroll ("and updates the doc right in place.")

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
DEFAULT_OUT = r"d:\workspace\my-projects\ai-artifacts-animated\public\demo\vt1-sec1-demo_9x16.mp4"
DEFAULT_WORK = (
    r"C:\Users\Admin\.gemini\antigravity\brain\24693132-2a13-49af-b1a1-1e5f36b28b33"
    r"\scratch\vt1_sec1_work"
)

W, H, FPS = 1080, 1920, 30
SRC_W, SRC_H = 2320, 1656
BASE = W / float(SRC_W)
BG = (6, 5, 13)  # #06050d
NFR = 600
TOTAL_SEC = NFR / float(FPS)

WINDOWS = {
    "s1a": (16.0, 20.0),      # Prompt highlight
    "s1b": (29.0, 38.0),      # Auto-open Round 1 + walkthrough top
    "s1c": (46.5, 60.2),      # Scroll Mermaid, Backoff table, Code
    "s2a": (74.6, 78.8),      # Inline Comment #1 (Backoff)
    "s2b": (89.2, 93.8),      # Inline Comment #2 (Rollback)
    "s2c": (96.0, 99.8),      # Click Review (2)
    "s2_ack": (112.4, 115.3), # Chat AI acknowledges review
    "s2d": (115.0, 124.8),    # Round 2 live diff + Rollback gone
}

SHOT_SPECS = [
    ("s1a", 0.00, 5.40, [(0.00, 16.2), (1.75, 16.4), (2.70, 17.3), (3.90, 18.6), (5.40, 19.7)]),
    ("s1b", 5.40, 8.40, [(5.40, 29.1), (6.00, 29.9), (6.70, 31.5), (7.60, 34.4), (8.40, 37.2)]),
    ("s1c", 8.40, 11.50, [(8.40, 46.8), (9.30, 49.6), (10.00, 52.8), (10.75, 55.8), (11.50, 59.6)]),
    ("s2a", 11.50, 13.00, [(11.50, 74.7), (12.05, 76.0), (12.55, 77.4), (13.00, 78.5)]),
    ("s2b", 13.00, 14.00, [(13.00, 89.3), (13.45, 91.2), (14.00, 93.6)]),
    ("s2c", 14.00, 15.40, [(14.00, 96.2), (14.45, 97.6), (14.90, 98.5), (15.40, 99.6)]),
    ("s2_ack", 15.40, 17.20, [(15.40, 112.6), (16.30, 113.9), (17.20, 115.1)]),
    ("s2d", 17.20, 20.05, [(17.20, 115.0), (17.75, 115.9), (18.45, 119.4), (19.05, 122.4), (19.55, 124.5), (20.05, 124.65)]),
]

WIDE = (1160, 828, 1.00, 950)
PROMPT = (1855, 430, 2.35, 860)
PROMPT_B = (1855, 445, 2.42, 860)
PREVIEW_OPEN = (920, 740, 1.30, 920)
ARTIFACT_VIEW = (680, 840, 1.62, 920)
ARTIFACT_VIEW_CMT2 = (680, 900, 1.62, 920)
ARTIFACT_VIEW_TOP = (700, 800, 1.62, 920)
CHAT_ACK = (1855, 820, 2.10, 900)

CAM = [
    (0.00, PROMPT),
    (1.80, PROMPT),
    (5.40, PROMPT_B),
    (6.15, WIDE, (1480, 650, 1.15, 910)),
    (7.10, PREVIEW_OPEN),
    (8.10, ARTIFACT_VIEW),
    (13.00, ARTIFACT_VIEW),
    (13.50, ARTIFACT_VIEW_CMT2),
    (14.00, ARTIFACT_VIEW_CMT2),
    (14.60, ARTIFACT_VIEW_TOP),
    (15.40, ARTIFACT_VIEW_TOP),
    (16.10, CHAT_ACK),
    (17.20, CHAT_ACK),
    (17.90, ARTIFACT_VIEW_TOP),
    (20.00, ARTIFACT_VIEW_TOP),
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
