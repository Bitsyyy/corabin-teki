from PIL import Image
import numpy as np
def load(n): return Image.open(f'ham/{n}.jpg').convert('RGB')
def grey(a,size,contrast,out):
    g=np.asarray(load(a+'_diff').convert('L').resize((size,size),Image.LANCZOS),dtype=np.float32)
    low=np.asarray(Image.fromarray(g.astype(np.uint8)).resize((8,8),Image.BOX).resize((size,size),Image.BICUBIC),dtype=np.float32)
    d=(g-low)/max(1,g.std()); v=np.clip(228+d*contrast,0,255).astype(np.uint8); Image.fromarray(v).convert('RGB').save(f'doku/{out}.webp',quality=86)
def nor(a,size,out): load(a+'_nor_gl').resize((size,size),Image.LANCZOS).save(f'doku/{out}_n.webp',quality=88)
for a,o,s,c in [('terry_cloth','havlu',512,16),('waffle_pique_cotton','petek',512,16),('rough_linen','keten',512,11),('cotton_jersey','penye',512,9),('denim_fabric','kot',512,16),('white_plaster_02','siva',512,6)]:
    grey(a,s,c,o); nor(a,s,o)
load('oak_veneer_01_diff').save('doku/mese.webp',quality=86); nor('oak_veneer_01',512,'mese'); load('oak_veneer_01_rough').resize((512,512)).save('doku/mese_r.webp',quality=80)
