# yakin.sh ad harf etiket : rota boyunca yakın çekim kontak kağıtları (12'lik)
cd /root/w; node cek.cjs $1 yk_$2.json | tail -2; python3 - $2 $3 <<'P'
import json,sys
from PIL import Image,ImageDraw
k,e=sys.argv[1:];L=json.load(open(f'yk_{k}.json'))
for s in range(0,len(L),8):
    W=Image.new('RGB',(1600,1800))
    for i,l in enumerate(L[s:s+8]):
        im=Image.open(f'out/{l[0]}.jpg').resize((800,450)); ImageDraw.Draw(im).text((5,5),l[0],fill='red'); W.paste(im,(i%2*800,i//2*450))
    W.save(f'out/yk_{k}{s//8}_{e}.jpg',quality=88)
P
