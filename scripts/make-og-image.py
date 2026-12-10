# Regenerates public/og-image.png (the picture shown when the site is shared).
# Edit the text below, then run from the project folder:
#   pip install pillow
#   python scripts/make-og-image.py . public/og-image.png
import sys
from PIL import Image, ImageDraw, ImageFont
root, out = sys.argv[1], sys.argv[2]
F = root + '/node_modules/@fontsource/'
head = lambda s: ImageFont.truetype(F+'schibsted-grotesk/files/schibsted-grotesk-latin-700-normal.woff', s)
body = lambda s: ImageFont.truetype(F+'inter/files/inter-latin-400-normal.woff', s)
mono = lambda s: ImageFont.truetype(F+'jetbrains-mono/files/jetbrains-mono-latin-700-normal.woff', s)
W,H=1200,630; navy=(10,26,51); accent=(240,169,59)
im=Image.new('RGB',(W,H),navy); d=ImageDraw.Draw(im)
for x in range(0,W,56): d.line([(x,0),(x,H)],fill=(20,38,66))
for y in range(0,H,56): d.line([(0,y),(W,y)],fill=(20,38,66))
d.rounded_rectangle([80,80,140,140],12,fill=(255,255,255))
d.line([(96,124),(107,102),(114,114),(118,108),(124,124),(96,124)],fill=navy,width=4,joint='curve')
d.text((160,92),'[Company Name]',font=head(34),fill=(255,255,255))
d.rectangle([80,232,124,237],fill=accent)
d.text((140,220),'IT COMPANY IN NEPAL',font=mono(24),fill=accent)
d.text((80,270),'We engineer software',font=head(76),fill=(255,255,255))
d.text((80,356),'that businesses run on.',font=head(76),fill=(255,255,255))
d.text((80,480),'Custom software · Web & mobile apps · IT outsourcing · SaaS',font=body(28),fill=(201,212,227))
d.text((80,530),'Kathmandu, Nepal',font=body(24),fill=(159,176,200))
im.save(out,optimize=True)
