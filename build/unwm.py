"""Remove the 'Pavo' corner watermark: clone/inpaint the box region frame by frame, keep original audio."""
import sys, subprocess, numpy as np, cv2
FF = r"C:\Users\z004jkhj\AppData\Local\Programs\Python\Python314\Lib\site-packages\imageio_ffmpeg\binaries\ffmpeg-win-x86_64-v9.0.2.exe"
src, dst, x, y, w, h, mode = sys.argv[1], sys.argv[2], *map(int, sys.argv[3:7]), sys.argv[7]
cap = cv2.VideoCapture(src); W = int(cap.get(3)); H = int(cap.get(4)); fps = cap.get(5)
p = subprocess.Popen([FF, '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'bgr24', '-s', f'{W}x{H}', '-r', str(fps), '-i', '-', '-i', src,
    '-map', '0:v', '-map', '1:a?', '-c:v', 'libx264', '-crf', '17', '-preset', 'slow', '-pix_fmt', 'yuv420p', '-c:a', 'copy', '-shortest', '-movflags', '+faststart', dst], stdin=subprocess.PIPE)
mask = np.zeros((H, W), np.uint8); mask[y:y+h, x:x+w] = 255
rng = np.random.default_rng(1)
fm = cv2.GaussianBlur(mask, (0, 0), 4)[..., None] / 255.0
ringm = (cv2.dilate(mask, np.ones((21, 21), np.uint8)) & ~cv2.dilate(mask, np.ones((5, 5), np.uint8))) > 0
off = None
while True:
    ok, f = cap.read()
    if not ok: break
    if mode == 'clone2':          # plain clone, temporally smoothed colour offset, feathered edge (no flicker)
        sh = np.roll(f, w + 20, axis=1).astype(np.float32)
        o = f[ringm].mean(axis=0) - sh[np.roll(ringm, w + 20, axis=1)].mean(axis=0)
        off = o if off is None else off * .9 + o * .1
        out = np.clip(f * (1 - fm) + (sh + off) * fm, 0, 255).astype(np.uint8)
    elif mode == 'clone':           # copy texture from just above, blend with Poisson
        s = np.roll(f, w + 20, axis=1)
        out = cv2.seamlessClone(s, f, mask, (x + w // 2, y + h // 2), cv2.NORMAL_CLONE)
    else:                          # smooth inpaint + matching grain
        out = cv2.inpaint(f, mask, 6, cv2.INPAINT_TELEA)
        ring = cv2.dilate(mask, np.ones((25, 25), np.uint8)) & ~mask
        sd = float(f[ring > 0].std(axis=0).mean()) * .22
        g = np.repeat(cv2.GaussianBlur(rng.normal(0, sd, (H, W)).astype(np.float32), (3, 3), 0)[..., None], 3, axis=2)
        m3 = cv2.GaussianBlur(mask, (9, 9), 0)[..., None] / 255.0
        out = np.clip(out.astype(np.float32) + g * m3, 0, 255).astype(np.uint8)
    p.stdin.write(out.tobytes())
p.stdin.close(); p.wait()
