from PIL import Image
import numpy as np
Image.MAX_IMAGE_PIXELS=None
def L(p,s): return np.asarray(Image.open('ham2/'+p).convert('L').resize((s,s),Image.LANCZOS),np.float32)
def norm(g,m,c,lo=0,hi=255):
    low=np.asarray(Image.fromarray(g.astype(np.uint8)).resize((4,4),Image.BOX).resize(g.shape,Image.BICUBIC),np.float32); d=(g-low)/g.std(); return np.clip(m+d*c,lo,hi).astype(np.uint8)
def sv(a,n,q=84): Image.fromarray(a).convert('RGB').save(f'doku/{n}.webp',quality=q)
sv(norm(L('concrete_floor_02_diff.jpg',1024),226,13),'kir'); sv(norm(L('painted_plaster_wall_diff.jpg',512)*.6+L('concrete_floor_02_diff.jpg',512)*.4,185,26,70),'leke')
Image.open('ham2/clay_roof_tiles_02_diff.jpg').resize((512,512),Image.LANCZOS).save('doku/kiremit.webp',quality=84); Image.open('ham2/clay_roof_tiles_02_nor_gl.jpg').convert('RGB').resize((512,512),Image.LANCZOS).save('doku/kiremit_n.webp',quality=84)
sv(norm(L('asphalt_02_diff.jpg',512),200,20),'asfalt'); sv(norm(L('scuffed_cement_diff.jpg',512),215,13),'eskitme')
s=Image.open('ham2/sky_kloofendal_48d_partly_cloudy_puresky.jpg').convert('RGB'); s.crop((0,0,8192,2200)).resize((2048,550),Image.LANCZOS).save('doku/gok.webp',quality=88); s.crop((0,0,8192,2200)).resize((1024,275)).save('/tmp/gok.png')
for k,n in (('diff','saksi'),('nor_gl','saksi_n')): Image.open(f'ham2/m/potted_plant_04/textures/potted_plant_04_{k}_1k.jpg').convert('RGB').resize((512,512),Image.LANCZOS).save(f'doku/{n}.webp',quality=86)
