cd /root/w; node cek.cjs $1 $2 && python3 - $2 <<'P'
import json,sys
from PIL import Image
L=json.load(open(sys.argv[1]));n=len(L);W=Image.new('RGB',(1600,450*((n+1)//2)))
for i,l in enumerate(L): W.paste(Image.open(f'/root/w/out/{l[0]}.jpg').resize((800,450)),(i%2*800,i//2*450))
W.save('/root/w/out/s.jpg',quality=88)
P
