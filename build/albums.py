from PIL import Image, ImageOps
import pathlib
V=pathlib.Path(r"C:\git\japan-trip\video-kit"); A=pathlib.Path(r"C:\git\japan-trip\build\assets")
for name,src in (("alb1","IMG_20260805_175312.jpg"),("alb2","IMG_20260911_183421.jpg"),("alb3","IMG_20260925_084652.jpg"),("alb4","IMG_20261017_142446.jpg"),("alb5","ref1-evgeny-inessa.jpg")):
    im=ImageOps.exif_transpose(Image.open(V/src)).convert("RGB"); im.thumbnail((640,860))
    im.save(A/f"{name}.webp",quality=78,method=6); print(name,im.size,(A/f"{name}.webp").stat().st_size//1024,"KB")
