"""Makes -640/-1280 webp variants of every photo and writes tools/dims.json (run after adding/replacing photos)."""
from PIL import Image
import glob,json,re,os
d={}
for f in sorted(glob.glob('img/**/*.webp',recursive=True)):
    if '/brand/' in f or re.search(r'-(640|1280)\.webp$',f): continue
    im=Image.open(f); w,h=im.size; d['/'+f]=[w,h]
    for t in (640,1280):
        if w>t:
            im.resize((t,round(h*t/w)),Image.LANCZOS).save(f[:-5]+f'-{t}.webp','WEBP',quality=74,method=6)
json.dump(d,open('tools/dims.json','w'),indent=1)
print(len(d),'photos')
