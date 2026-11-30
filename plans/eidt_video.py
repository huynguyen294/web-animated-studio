#!/usr/bin/env python3
"""
28.00s (840 frames) vertical 9:16 edit, timed to a voice-over.  1080x1920, 30fps CFR, H.264, silent AAC track.

  python3 render_vertical_28s.py --src <dir with get-started-1/2.mp4> --out out.mp4 --work ./work

Camera: zoom 1.0x = whole 1728px-wide screen fitted to 1080px.  Pose = (cx, cy, zoom, ay): source pixel (cx,cy) -> output (540, ay).
Source time is a monotone PCHIP curve through (output_time, source_time) control points, so speed changes and freezes
ease in/out by themselves (a flat stretch = frozen frame).
"""
import argparse, math, os, subprocess, numpy as np
from PIL import Image
from scipy.interpolate import PchipInterpolator

ap = argparse.ArgumentParser()
ap.add_argument('--src', default='/mnt/user-data/uploads'); ap.add_argument('--out', default='out28.mp4'); ap.add_argument('--work', default='work')
args = ap.parse_args()

W, H, FPS, NFR = 1080, 1920, 30, 840
BASE = W / 1728.0
SRC_W, SRC_H = 1728, 1028            # 1728x1080 minus taskbar strip (taskbar starts at y=1030)
SOURCES = {'g1': ('get-started-1.mp4', 0.5, 9.6), 'g2': ('get-started-2.mp4', 31.8, 55.6)}
for sid, (fn, a, b) in SOURCES.items():
    d = os.path.join(args.work, sid)
    if not (os.path.isdir(d) and os.listdir(d)):
        os.makedirs(d, exist_ok=True)
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', str(a), '-to', str(b), '-i', os.path.join(args.src, fn),
                        '-vf', f'crop={SRC_W}:{SRC_H}:0:0,fps={FPS}', '-fps_mode', 'cfr', '-compression_level', '1',
                        os.path.join(d, '%04d.png')], check=True)
NSRC = {sid: len(os.listdir(os.path.join(args.work, sid))) for sid in SOURCES}

# ------------------------------------------------------------------ camera poses (cx, cy, zoom, ay)
WIDE   = (864, 514, 1.00, 880)
TYPE   = (411, 110, 2.10, 620);  TYPE2 = (411, 125, 2.16, 630)
LIST   = (432, 235, 2.00, 700)
DET    = (640, 270, 2.10, 700);  DET_B = (640, 270, 2.125, 700)     # Install button + title + "Marketplace · Open VSX · GitHub" row
TOAST  = (376, 962, 2.30, 1000); TOAST_B = (376, 958, 2.33, 1000)
DLG    = (864, 470, 2.00, 800);  DLG_B = (864, 470, 2.026, 800); DLG_C = (864, 470, 2.06, 800)
RELOAD = (376, 930, 2.30, 980);  RELOAD_B = (376, 930, 2.33, 980)
READY  = (691, 514, 1.25, 880);  READY_B = (691, 514, 1.265, 880)

CAM = [  # (t, pose[, bezier control pose for the move that ENDS at this key])
    (0.0, WIDE), (0.3, WIDE), (1.5, TYPE), (2.0, TYPE2),                 # 1  wide -> sidebar, typing
    (2.7, LIST), (3.2, LIST), (4.4, DET),                                # 1  list -> Install / details
    (9.3, DET_B),                                                        # 1b near-still hold on Extension Details
    (11.1, WIDE),                                                        # 1b slow zoom-out to whole IDE
    (13.1, TOAST), (15.4, TOAST_B),                                      # 2  slow zoom-in to toast, hold
    (17.0, DLG, (620, 720, 0.9, 900)), (19.3, DLG_C),                    # 3  slow arc into the dialog, continuous (no freeze)
    (20.6, WIDE),                                                        # 3  slow zoom-out
    (22.8, RELOAD), (24.3, RELOAD_B),                                    # 4  slow zoom-in to toast, hold
    (26.3, READY), (28.0, READY_B)]                                      # 4  zoom-out + reload, clean final hold

# ------------------------------------------------------------------ source time curves: (output_t, source_t)
G1 = [(0.0, 0.0), (2.0, 3.0), (3.4, 5.0), (4.6, 7.1), (5.8, 8.73), (11.1, 8.73)]       # typing -> click Install -> "Installing" -> freeze
G2 = [(11.1, 0.3), (13.1, 2.6), (13.9, 5.8), (14.95, 7.0), (15.4, 7.45),                # toast, click Run Installer (T=7.0)
      (17.0, 9.5), (17.8, 11.9), (18.5, 13.0), (19.2, 13.95),                           # dialog: hover, toggle clients (T 12.2-12.6), click OK (T=13.95)
      (20.6, 16.0), (22.8, 19.4), (23.85, 20.8), (24.1, 20.97),                         # install wait, toast 2, click Reload Window (T~20.8)
      (24.35, 21.8), (25.6, 22.9), (28.0, 22.9)]                                        # compressed reload flash, ready, final freeze
SHOTS = [('g1', 0.0, 11.1, PchipInterpolator(*zip(*G1))), ('g2', 11.1, 28.01, PchipInterpolator(*zip(*G2)))]

def smoother(u):
    u = min(max(u, 0.0), 1.0); return u*u*u*(u*(u*6-15)+10)

def pose_at(t):
    if t <= CAM[0][0]: return CAM[0][1]
    for k0, k1 in zip(CAM, CAM[1:]):
        t0, p0, t1, p1 = k0[0], k0[1], k1[0], k1[1]
        if t <= t1:
            e = smoother((t-t0)/(t1-t0)); c = k1[2] if len(k1) > 2 else None
            mix = lambda a, b, cc=None: a+(b-a)*e if cc is None else (1-e)**2*a+2*(1-e)*e*cc+e*e*b
            lg = math.log
            z = math.exp(mix(lg(p0[2]), lg(p1[2]), None if c is None else lg(c[2])))
            g = lambda i: mix(p0[i], p1[i], None if c is None else c[i])
            return (g(0), g(1), z, g(3))
    return CAM[-1][1]

def render(img, pose):
    cx, cy, z, ay = pose; s = BASE*z
    left, top = 540-cx*s, ay-cy*s; right, bottom = left+SRC_W*s, top+SRC_H*s
    dx0, dy0 = max(0, math.ceil(left)), max(0, math.ceil(top)); dx1, dy1 = min(W, math.floor(right)), min(H, math.floor(bottom))
    canvas = Image.new('RGB', (W, H), (0, 0, 0))
    if dx1 > dx0 and dy1 > dy0:
        box = ((dx0-left)/s, (dy0-top)/s, (dx1-left)/s, (dy1-top)/s)      # float source box -> sub-pixel exact, no jitter
        canvas.paste(img.resize((dx1-dx0, dy1-dy0), Image.LANCZOS, box=box), (dx0, dy0))
    return np.asarray(canvas)

enc = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-',
    '-f', 'lavfi', '-i', 'anullsrc=r=48000:cl=stereo', '-vf', 'scale=out_color_matrix=bt709:out_range=tv,format=yuv420p',
    '-c:v', 'libx264', '-preset', 'slow', '-crf', '14', '-profile:v', 'high', '-r', str(FPS), '-fps_mode', 'cfr',
    '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-color_range', 'tv',
    '-c:a', 'aac', '-b:a', '64k', '-shortest', '-movflags', '+faststart', args.out], stdin=subprocess.PIPE)
log = []
for i in range(NFR):
    t = i / FPS
    sid, _, _, curve = next(sh for sh in SHOTS if sh[1] <= t < sh[2])
    st = float(curve(t))
    idx = min(max(int(round(st*FPS))+1, 1), NSRC[sid])
    fr = render(Image.open(os.path.join(args.work, sid, f'{idx:04d}.png')).convert('RGB'), pose_at(t))
    enc.stdin.write(fr.tobytes()); log.append((i, sid, idx))
enc.stdin.close(); enc.wait()
print('frames', len(log), f'{len(log)/FPS:.2f}s ->', args.out)
