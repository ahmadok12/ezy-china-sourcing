# Renders the dock models: pip install bpy pillow, then python3 spin.py (about 25 minutes). Writes out/<category>.webp (24 views in a row) and out/<category>-0.webp (first view).
import sys;sys.path.insert(0,__file__.rsplit('/',1)[0] or '.')
from models import *
from PIL import Image
import os
N=24; S=224; out='out'; os.makedirs(out,exist_ok=True)
for s in M:
    if os.path.exists(f'{out}/{s}.webp'): continue
    sp,a=build(s,S,26); C.scene.render.use_persistent_data=True; o=Image.new('RGBA',(S*N,S))
    for i in range(N):
        sp.rotation_euler[2]=R(a+i*360/N); C.scene.render.filepath='/tmp/f.png'; bpy.ops.render.render(write_still=True); o.paste(Image.open('/tmp/f.png'),(S*i,0))
    o.save(f'{out}/{s}.webp',quality=80,method=6); o.crop((0,0,S,S)).save(f'{out}/{s}-0.webp',quality=88,method=6); print('##',s,os.path.getsize(f'{out}/{s}.webp')//1024,flush=True)
