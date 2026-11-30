import sys
from PIL import Image
from rembg import remove, new_session
src, out, maxh = sys.argv[1], sys.argv[2], int(sys.argv[3])
im = Image.open(src).convert("RGB")
s = new_session("u2net_human_seg")
r = remove(im, session=s)
bbox = r.getchannel("A").point(lambda a: 255 if a > 20 else 0).getbbox()
r = r.crop(bbox)
r.thumbnail((maxh*2, maxh))
r.save(out)
print(out, r.size)
