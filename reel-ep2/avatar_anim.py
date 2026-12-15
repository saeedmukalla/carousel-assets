"""Free avatar animation: jaw-warp mouth driven by voice loudness + pointing-hand taps.
Writes raw RGBA frames to stdout (W x H at FPS) for ffmpeg. Also: `python avatar_anim.py preview` saves test PNGs.
Coordinates below are in the original avatar_c.png (1987x2125) space and scaled with the image."""
import sys, json, os, math, subprocess
import numpy as np
from PIL import Image

D = os.path.dirname(os.path.abspath(__file__))
FPS = 30
OUT_W = 1280                       # 640 css px at 2x
src = Image.open(f'{D}/avatar_c.png').convert('RGBA')
S = OUT_W / src.width
av = src.resize((OUT_W, round(src.height * S)), Image.LANCZOS)
A = np.asarray(av).astype(np.float32)
H, W = A.shape[:2]

# ---------- mouth (jaw warp) ----------
# split line between upper and lower teeth (original coords), left -> right
split_pts = [(640, 673), (710, 691), (780, 695), (840, 681), (875, 656), (905, 620)]
MX0, MX1 = 650 * S, 878 * S          # mouth opening span
CHIN = 905 * S                        # displacement fades to 0 here
FX0, FX1 = 470 * S, 1000 * S          # jaw region horizontal span
MAXD = 26 * S                         # max jaw drop (px)

xs = np.arange(W, dtype=np.float32)
ys = np.arange(H, dtype=np.float32)
px = np.array([p[0] * S for p in split_pts]); py = np.array([p[1] * S for p in split_pts])
y0 = np.interp(xs, px, py)            # split y per column (flat-extrapolated)

def bump(x, a, b):
    t = np.clip((x - a) / (b - a), 0, 1)
    return np.maximum(np.sin(np.pi * t), 0) ** 0.8

wx_jaw = bump(xs, FX0, FX1)           # how much the jaw moves per column
wx_gap = bump(xs, MX0, MX1)           # mouth opening shape per column

def mouth_frame(level):
    """level 0..1 -> RGBA float array with jaw opened."""
    if level <= 0.01:
        return A.copy()
    d = MAXD * level
    Y, X = np.meshgrid(ys, xs, indexing='ij')
    sy = y0[None, :]
    # vertical falloff below split: 1 at split -> 0 at chin
    fy = np.clip((CHIN - Y) / np.maximum(CHIN - sy, 1), 0, 1)
    disp = d * wx_jaw[None, :] * np.minimum(wx_gap[None, :] * 1.6 + 0.35, 1) * fy
    below = Y > sy
    srcY = np.where(below, Y - disp, Y)
    # gap: rows between split and split+gap -> dark mouth interior
    gap = d * wx_gap[None, :]
    in_gap = below & (Y < sy + gap) & (wx_gap[None, :] > 0.02)
    srcY = np.where(in_gap, sy - 0.5, srcY)  # placeholder, colored below
    y_lo = np.clip(np.floor(srcY).astype(int), 0, H - 1)
    y_hi = np.clip(y_lo + 1, 0, H - 1)
    fr = (srcY - np.floor(srcY))[..., None]
    xi = X.astype(int)
    out = A[y_lo, xi] * (1 - fr) + A[y_hi, xi] * fr
    # mouth interior: dark red-brown, darker in the middle, soft edges
    rel = np.clip((Y - sy) / np.maximum(gap, 1e-3), 0, 1)
    shade = 0.55 + 0.45 * np.abs(rel - 0.5) * 2
    col = np.stack([58 * shade, 22 * shade, 24 * shade], -1)
    edge = np.clip(np.minimum(rel, 1 - rel) * gap / 1.5, 0, 1)[..., None]
    m = in_gap[..., None]
    out[..., :3] = np.where(m, out[..., :3] * (1 - edge) + col * edge, out[..., :3])
    out[..., 3:] = np.where(m, 255, out[..., 3:])
    return out

LEVELS = 7
MOUTHS = [mouth_frame(i / (LEVELS - 1)) for i in range(LEVELS)] if os.environ.get('MOUTH', '1') == '1' else [A.copy()]

# ---------- hand (rotate about wrist) ----------
PIV = (1735 * S, 1060 * S)
HX0, HY1 = 1540 * S, 1060 * S         # hand piece = x > HX0 and y < HY1 (feathered)
FEATHER = 28 * S
Y, X = np.meshgrid(ys, xs, indexing='ij')
hmask = np.clip((HY1 - Y) / FEATHER, 0, 1) * np.clip((X - HX0) / FEATHER, 0, 1)
hand_piece = A.copy(); hand_piece[..., 3] *= hmask
# base without the hand (keep a small overlap band near the wrist to hide the seam)
cut = np.clip((HY1 - 40 * S - Y) / FEATHER, 0, 1) * np.clip((X - HX0) / FEATHER, 0, 1)
hpil = Image.fromarray(hand_piece.clip(0, 255).astype(np.uint8), 'RGBA')

def hand_rot(deg):
    return np.asarray(hpil.rotate(deg, resample=Image.BICUBIC, center=PIV)).astype(np.float32)

ANGLES = [0, 1.2, 2.4, 3.6, 4.8, 6]
HANDS = [hand_rot(a) for a in ANGLES]

def over(base, top):
    ta = top[..., 3:] / 255.0
    out = base.copy()
    ba = base[..., 3:] / 255.0
    oa = ta + ba * (1 - ta)
    out[..., :3] = (top[..., :3] * ta + base[..., :3] * ba * (1 - ta)) / np.maximum(oa, 1e-6)
    out[..., 3:] = oa * 255
    return out

def frame(mi, hi):
    base = MOUTHS[mi].copy()
    base[..., 3] *= (1 - cut)
    return over(base, HANDS[hi])

def envelope(wav, n):
    raw = subprocess.check_output(['ffmpeg', '-v', 'error', '-i', wav, '-ac', '1', '-ar', '16000', '-f', 's16le', '-'])
    a = np.frombuffer(raw, np.int16).astype(np.float32) / 32768
    hop = 16000 // FPS
    e = np.array([np.sqrt(np.mean(a[i * hop:(i + 1) * hop] ** 2)) if i * hop < len(a) else 0 for i in range(n)])
    ref = np.percentile(e[e > 0.01], 90) if (e > 0.01).any() else 1
    lv = np.clip((e - 0.012) / (ref - 0.012), 0, 1)
    # light smoothing + syllable jitter so it does not look like a flat open mouth
    sm = np.convolve(lv, [0.25, 0.5, 0.25], 'same')
    jitter = 0.75 + 0.25 * np.sin(np.arange(n) * 2.1) * np.sin(np.arange(n) * 0.7)
    return np.clip(np.sqrt(np.clip(sm, 0, 1)) * jitter, 0, 1)

if __name__ == '__main__':
    if sys.argv[1] == 'preview':
        os.makedirs(f'{D}/preview', exist_ok=True)
        for mi, hi in [(0, 0), (3, 2), (6, 5)]:
            Image.fromarray(frame(mi, hi).clip(0, 255).astype(np.uint8), 'RGBA').save(f'{D}/preview/m{mi}h{hi}.png')
        sys.exit()
    total = float(sys.argv[2]); n = math.ceil(total * FPS)
    env = np.zeros(n) if sys.argv[1] == 'none' else envelope(sys.argv[1], n)
    taps = json.load(open(f'{D}/gestures.json'))
    hand = np.zeros(n)
    for t in taps:                       # quick lift then settle: 0.6 s per tap
        for k in range(int(0.6 * FPS)):
            f = int(t * FPS) + k
            if f < n:
                u = k / (0.6 * FPS)
                hand[f] = max(hand[f], math.sin(math.pi * min(u * 1.6, 1)) * (1 - u * 0.3))
    idle = 0.15 * (0.5 + 0.5 * np.sin(np.arange(n) / FPS * 2 * np.pi / 2.6))
    hand = np.maximum(hand, idle)
    cache = {}
    out = sys.stdout.buffer
    for f in range(n):
        key = (int(round(env[f] * (LEVELS - 1))), int(round(hand[f] * (len(ANGLES) - 1))))
        if key not in cache:
            cache[key] = frame(*key).clip(0, 255).astype(np.uint8).tobytes()
        out.write(cache[key])
    sys.stderr.write(f'avatar frames {n} unique {len(cache)} size {W}x{H}\n')
