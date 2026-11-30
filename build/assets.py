from PIL import Image
import os
B=r"C:\git\japan-trip\build"
os.makedirs(B+r"\assets",exist_ok=True)
for n,h in (("couple",620),("family",560)):
    im=Image.open(rf"{B}\{n}.png"); im.thumbnail((h*2,h))
    im.save(rf"{B}\assets\{n}.webp",quality=84,method=6)
c=Image.open(r"C:\Users\z004jkhj\OneDrive - Siemens AG\Documents\WhatsApp Image 2026-10-29 at 13.34.59.jpeg").convert("RGB")
f=Image.open(r"C:\Temp\IMG_20260911_183456.jpg").convert("RGB")
faces={"evgeny":(c,685,490,195),"inessa":(c,955,660,205),
 "shahar":(f,153,372,58),"alon":(f,232,418,56),"alina":(f,303,388,62),"liron":(f,380,566,48),"liam":(f,423,380,56)}
for k,(im,x,y,r) in faces.items():
    a=im.crop((x-r,y-r,x+r,y+r)).resize((144,144),Image.LANCZOS)
    a.save(rf"{B}\assets\{k}.jpg",quality=82)
# contact sheet to check
sheet=Image.new("RGB",(144*7,144))
for i,k in enumerate(faces): sheet.paste(Image.open(rf"{B}\assets\{k}.jpg"),(i*144,0))
sheet.save(rf"{B}\sheet.png")
for fn in os.listdir(B+r"\assets"): print(fn,os.path.getsize(rf"{B}\assets\{fn}"))
