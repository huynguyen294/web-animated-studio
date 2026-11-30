#!/usr/bin/env python3
"""
v2: 46.40s (1392 frames) vertical 9:16 Full HD clean-plate edit for Short 1 Section 5.
Directly refined according to user instructions:
- Hold initial prompt a bit longer for viewers to read (3.40s).
- Comment 1 cut immediately after enter is pressed (source 74.6..78.5).
- After clicking Review, camera pans to Chat to see AI response acknowledging review,
  then pans back to Artifact to show Round 2 diff update,
  then zooms out to WIDE straight to Close artifact (skipping HTTP 429 question entirely).
- Close artifact in WIDE and Reopen prompt/animation kept as approved.
- After clicking Proceed, camera pans to Chat to see AI reading Proceed and stays in that
  framing cut straight to tests pass (5/5 passed), omitting opening retry.js file.
- Inspect prompt kept, hold review prompt in chat longer (3.0s) for viewers to read,
  then zoom to Code Review Report (Mermaid, Pass, Findings).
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
DEFAULT_OUT = r"d:\workspace\my-projects\ai-artifacts-animated\public\demo\short1-sec5-demo_9x16_v2.mp4"
DEFAULT_WORK = (
    r"C:\Users\Admin\.gemini\antigravity\brain\22becdb1-cc9e-4242-8966-2208ae890714"
    r"\scratch\sec5_render_work_v2"
)

W, H, FPS = 1080, 1920, 30
SRC_W, SRC_H = 2320, 1656
BASE = W / float(SRC_W)
BG = (6, 5, 13)  # #06050d matching Section4Installation.jsx
TOTAL_SEC = 46.40
NFR = int(round(TOTAL_SEC * FPS))

# Source windows: sid -> (abs_start_sec, abs_end_sec)
WINDOWS = {
    "s1a": (15.5, 19.8),      # Prompt highlight in chat
    "s1b": (28.9, 32.4),      # Artifact opens beside chat
    "s1c": (47.0, 62.2),      # Scroll preview (Mermaid, Backoff table, code, plan)
    "s2a": (74.6, 78.8),      # Comment 1: cut right when enter is pressed (78.5s)
    "s2b": (89.2, 93.8),      # Comment 2 in code
    "s2c": (96.0, 99.8),      # Click Review (2)
    "s2_ack": (113.0, 115.3), # Chat: AI acknowledges review and updates artifact
    "s2d": (115.0, 124.7),    # Artifact: Round 2 update in-place (diff)
    "s4a": (241.7, 243.8),    # Close tab in WIDE
    "s4b": (246.8, 248.8),    # Reopen prompt in chat (shifted up)
    "s4c": (253.4, 256.4),    # Artifact tab reopens in WIDE
    "s5a": (267.8, 270.5),    # Click Proceed at 268.8s
    "s5_ack": (271.8, 274.2), # Chat: AI reads proceed and begins implementation
    "s5_done": (303.2, 305.8),# Chat: AI completes implementation (5/5 tests passed)
    "s6a": (325.0, 327.0),    # Click Inspect button
    "s6b": (331.5, 334.2),    # New Chat paste prompt
    "s6c": (365.2, 368.5),    # Hold on Review prompt in chat for reading
    "s6d": (414.2, 428.7),    # Review Report (Mermaid, Pass, Findings)
}

# Shot timelines: (sid, out_t0, out_t1, [(out_t, abs_src_t), ...])
SHOT_SPECS = [
    # Step 1: Prompt & Open Artifact (0.00 -> 10.40s)
    ("s1a", 0.00, 3.40, [(0.00, 15.6), (0.80, 16.3), (1.60, 17.2), (2.60, 19.2), (3.40, 19.6)]),
    ("s1b", 3.40, 5.40, [(3.40, 29.0), (3.90, 29.7), (4.40, 30.6), (5.40, 32.2)]),
    ("s1c", 5.40, 10.40, [
        (5.40, 47.0), (6.15, 49.6), (6.85, 50.8),
        (7.55, 54.1), (8.35, 55.4), (9.10, 57.9),
        (9.75, 60.4), (10.40, 62.0),
    ]),
    # Step 2: Comment 1, Comment 2, Review, AI Chat Ack, Round 2 Update (10.40 -> 22.20s)
    ("s2a", 10.40, 12.60, [(10.40, 74.7), (11.10, 75.8), (11.80, 77.2), (12.60, 78.5)]),
    ("s2b", 12.60, 15.20, [(12.60, 89.3), (13.40, 90.4), (14.30, 92.2), (15.20, 93.6)]),
    ("s2c", 15.20, 17.00, [(15.20, 96.1), (15.80, 97.4), (16.40, 98.3), (17.00, 99.6)]),
    ("s2_ack", 17.00, 19.00, [(17.00, 113.1), (17.80, 113.8), (19.00, 115.1)]),
    ("s2d", 19.00, 22.20, [(19.00, 115.0), (19.60, 115.8), (20.80, 119.8), (21.50, 122.4), (22.20, 124.5)]),
    # Step 4: Close Tab & Reopen (22.20 -> 28.00s) [Step 3 skipped per user instruction]
    ("s4a", 22.20, 23.80, [(22.20, 241.8), (23.00, 242.6), (23.80, 243.6)]),
    ("s4b", 23.80, 25.80, [(23.80, 246.9), (24.70, 247.7), (25.80, 248.6)]),
    ("s4c", 25.80, 28.00, [(25.80, 253.5), (26.40, 254.2), (27.30, 255.6), (28.00, 256.2)]),
    # Step 5: Click Proceed & AI Chat Execution (28.00 -> 34.40s) [omit retry.js editor]
    ("s5a", 28.00, 30.20, [(28.00, 267.9), (28.70, 268.5), (29.50, 269.4), (30.20, 270.4)]),
    ("s5_ack", 30.20, 32.00, [(30.20, 271.9), (31.00, 272.8), (32.00, 274.0)]),
    ("s5_done", 32.00, 34.40, [(32.00, 303.3), (33.00, 304.2), (34.40, 305.6)]),
    # Step 6: Cross-Agent Inspection & Review Report (34.40 -> 46.40s)
    ("s6a", 34.40, 36.20, [(34.40, 325.1), (35.20, 325.9), (36.20, 326.8)]),
    ("s6b", 36.20, 38.40, [(36.20, 331.6), (37.10, 332.5), (37.80, 333.4), (38.40, 334.0)]),
    ("s6c", 38.40, 41.40, [(38.40, 365.3), (39.40, 366.5), (40.40, 367.4), (41.40, 368.4)]),
    ("s6d", 41.40, 46.40, [
        (41.40, 414.2), (42.10, 415.2), (43.10, 417.8),
        (44.00, 421.0), (44.90, 424.5), (45.70, 427.2), (46.40, 428.5),
    ]),
]

# Camera poses: (cx, cy, zoom, ay)
WIDE = (1160, 828, 1.00, 950)
PROMPT = (1855, 430, 2.45, 860)
PROMPT_B = (1855, 445, 2.50, 860)
PREVIEW_OPEN = (920, 740, 1.30, 920)

# Steady zoom view (~1.62x) for Artifact Preview, Comments, Review click, and Round 2
ARTIFACT_VIEW = (680, 840, 1.62, 920)
ARTIFACT_VIEW_CMT2 = (680, 900, 1.62, 920)
ARTIFACT_VIEW_TOP = (700, 800, 1.62, 920)

# Chat poses
CHAT_ACK = (1855, 820, 2.10, 900)
CHAT_REOPEN = (1855, 580, 2.15, 880)
PROCEED_VIEW = (1120, 460, 1.38, 820)
CHAT_EXEC = (1855, 920, 2.10, 920)

# Step 6 poses
INSPECT = (1030, 140, 2.20, 680)
NEWCHAT_IN = (1860, 1400, 2.20, 1020)
REV_PROMPT = (1855, 680, 2.20, 880)
REPORT_TOP = (665, 800, 1.68, 900)
FINDINGS = (620, 1130, 1.75, 920)
FINAL_HOLD = (680, 1040, 1.68, 930)

CAM = [
    # 0.00 -> 3.40: Start WIDE, zoom to Prompt, hold on prompt for reading
    (0.00, WIDE),
    (0.40, WIDE),
    (1.40, PROMPT),
    (3.40, PROMPT_B),
    # 3.40 -> 5.40: Zoom out as Preview opens
    (4.00, WIDE, (1480, 650, 1.15, 910)),
    (5.40, PREVIEW_OPEN),
    # 5.40 -> 10.40: Steady ARTIFACT_VIEW, scroll content
    (6.20, ARTIFACT_VIEW),
    (8.20, ARTIFACT_VIEW),
    (10.40, ARTIFACT_VIEW),
    # 10.40 -> 12.60: Comment 1 (steady 1.62x)
    (12.60, ARTIFACT_VIEW),
    # 12.60 -> 15.20: Comment 2 (gentle settle, 1.62x)
    (13.60, ARTIFACT_VIEW_CMT2),
    (15.20, ARTIFACT_VIEW_CMT2),
    # 15.20 -> 17.00: Click Review (2)
    (15.80, ARTIFACT_VIEW_TOP),
    (17.00, ARTIFACT_VIEW_TOP),
    # 17.00 -> 19.00: Pan to Chat to see AI response acknowledging review
    (17.80, CHAT_ACK),
    (19.00, CHAT_ACK),
    # 19.00 -> 22.20: Pan back to Artifact to see Round 2 update
    (19.80, ARTIFACT_VIEW_TOP),
    (22.20, ARTIFACT_VIEW_TOP),
    # 22.20 -> 23.80: Zoom out to WIDE, stay at WIDE during Close tab!
    (22.80, WIDE),
    (23.80, WIDE),
    # 23.80 -> 25.80: Zoom UPWARD into Reopen prompt in chat
    (24.50, CHAT_REOPEN),
    (25.80, CHAT_REOPEN),
    # 25.80 -> 28.00: Zoom out to WIDE to watch tab reopen!
    (26.80, WIDE),
    (28.00, WIDE),
    # 28.00 -> 30.20: See mouse click Proceed
    (28.80, PROCEED_VIEW),
    (30.20, PROCEED_VIEW),
    # 30.20 -> 34.40: Pan to Chat AI reading proceed & stay there until done!
    (31.00, CHAT_EXEC),
    (32.00, CHAT_EXEC),
    (32.80, CHAT_EXEC),
    (34.40, CHAT_EXEC),  # Shows 5/5 tests passed!
    # 34.40 -> 46.40: Step 6 Inspect & Review Report
    (35.20, INSPECT),
    (36.20, INSPECT),
    (37.00, NEWCHAT_IN),
    (38.40, NEWCHAT_IN),
    (39.20, REV_PROMPT),  # Hold prompt for reading!
    (41.40, REV_PROMPT),
    (42.20, WIDE),
    (43.00, REPORT_TOP),
    (44.20, REPORT_TOP),
    (45.00, FINDINGS),
    (45.80, FINDINGS),
    (46.40, FINAL_HOLD),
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
