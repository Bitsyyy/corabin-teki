from kit import *
import kit, pisir, shutil, subprocess, sys, time
from PIL import Image
GRI={'terry_cloth','waffle_pique_cotton','rough_linen','cotton_jersey','knitted_fleece','curly_teddy_natural','velour_velvet','painted_plaster_wall','wool_boucle','beige_wall_001','concrete_wall_006','oak_g'}
def malzeme_seti():
    m=mat; K=kit.K
    # yapı
    m('siva1','#ffd3a4','painted_plaster_wall',.07,.92,nor=1.2); m('siva2','#f0ad8c','painted_plaster_wall',.07,.92,nor=1.2); m('beton','#d8d0c2','painted_plaster_wall',.09,.9)
    m('terrazo','#ffffff','karo',.125,.5,kay=0,nor=.8); m('mermer','#fbf4ea','marble_01',.14,.4,nor=.3); m('kiremit','#ffffff','clay_roof_tiles_02',.09,.85); m('tugla','#ffffff','red_brick_03',.12,.9)
    m('boya_beyaz','#f6f1e6','beige_wall_001',.3,.45,nor=.25); m('boya_krem','#ece3d0',None,rough=.42); m('boya_yesil','#4d8a76',None,rough=.4,metal=.1); m('boya_mavi','#3f7f96','beige_wall_001',.3,.45,nor=.25); m('boya_kirmizi','#d8432f',None,rough=.38)
    m('ahsap','#ffffff','oak_veneer_01',.16,.5); m('kasa','#f2d9ae','plywood',.2,.75); m('parke','#ffffff','wood_floor',.05,.4); m('duvar_ic','#f0c9a8','painted_plaster_wall',.07,.9)
    m('celik','#c9ccd0',None,rough=.28,metal=.9); m('celik_mat','#8f969b',None,rough=.55,metal=.6); m('pirinc','#d9a441',None,rough=.28,metal=.9); m('plastik_gri','#c9c6be',None,rough=.5); m('plastik_mavi','#2f86c4',None,rough=.3); m('plastik_kirmizi','#df4a3c',None,rough=.35)
    m('siyah','#1b1a1c',None,rough=.6); m('beyaz','#ffffff',None,rough=.6); m('boru_bej','#d9cdb4',None,rough=.5); m('canak','#e4e3dd',None,rough=.4,cift=1); m('pismis','#c8643f','beige_wall_001',.3,.85,nor=.8)
    m('su','#8fd0e6',None,rough=.05,alpha=.62); m('kopuk','#ffffff',None,rough=.25); m('cam','#dfeef2',None,rough=.04,alpha=.22,golge=0); m('cam_koyu','#24313a',None,rough=.1)
    m('ic_oda','#ffffff','ic',fit=1,emis=.8,isik=.3,golge=0); m('ic_karanlik','#3a3634',None,rough=1); m('ic_goz','#6b5a4e',None,rough=1)
    m('teneke_sari','#e6b23a',None,rough=.36,metal=.25); m('teneke_mavi','#a9c4da',None,rough=.36,metal=.25); m('teneke_kirmizi','#d8402e',None,rough=.36,metal=.25); m('teneke','#d6d2c6',None,rough=.3,metal=.8); m('toprak','#b08a72','brown_mud',.3,1)
    for a in ('et_yag','et_peynir','et_salca','kopuruk'): m(a,'#ffffff',a,fit=1,rough=.4,pof=1)
    m('okkagit','#ffffff','ok',fit=1,rough=.9,pof=1,cift=1); m('yazi_kasa','#ffffff','yazi_kasa',fit=1,rough=.8,pof=1); m('karton_mavi','#2f6f78',None,rough=.7)
    m('yaprak','#4f8f4a',None,rough=.65,cift=1,kumas=1); m('sap','#6f9a4c',None,rough=.7); m('cicek1','#e8364f',None,rough=.7); m('cicek2','#ff8fa8',None,rough=.7); m('cicek3','#f4f0ea',None,rough=.7)
    m('hasir','#ffffff','hasir',.9,.7,nor=1.1); m('saman','#e0bd6a','rough_linen',.5,.95,nor=1.6); m('ip','#ffffff','halat',.8,.85,nor=1)
    for a,c in (('mandal1','#e2a93b'),('mandal2','#e2725b'),('mandal3','#3f8f98')): m(a,c,None,rough=.42)
    # kumaş
    k=dict(kumas=1); f='ruzgar'
    m('havlu_cizgi','#ffffff','cizgili',.12,.95,ntex='terry_cloth',ruzgar=.8,don=1,**k); m('havlu_mercan','#e2725b','terry_cloth',.3,.95,nor=1.4,ruzgar=.8,**k); m('havlu_sari','#eab545','terry_cloth',.3,.95,nor=1.4,ruzgar=.8,**k); m('havlu_beyaz','#f6efe2','terry_cloth',.3,.95,nor=1.4,**k)
    m('kot','#ffffff','denim_fabric',.22,.85,ruzgar=.5,**k); m('kot_dikis','#4a76a0',None,rough=.8)
    for a in ('basma','basma2','basma3'): m(a,'#ffffff',a,.13,.88,ntex='rough_linen',nor=.5,ruzgar=1,**k)
    m('pike','#f2c9b6','waffle_pique_cotton',.35,.9,nor=1.5,ruzgar=.8,**k); m('pike_beyaz','#f8f3e8','waffle_pique_cotton',.35,.9,nor=1.5,ruzgar=.8,**k); m('pitikare','#ffffff','pitikare',.22,.88,ntex='rough_linen',nor=.5,ruzgar=.9,**k); m('puantiye','#ffffff','puantiye',.3,.88,ntex='cotton_jersey',nor=.5,ruzgar=.8,**k); m('leopar','#ffffff','leopar',.3,.88,ntex='cotton_jersey',nor=.5,ruzgar=.8,**k)
    m('battaniye','#ffffff','wool_ekose',.2,.95,ntex='wool_boucle',nor=1,ruzgar=.4,**k); m('forma','#ffffff','forma',fit=1,rough=.6,ruzgar=.7,**k); m('forma_kol','#b5121b',None,rough=.6,ruzgar=.7,**k)
    for a,c in (('petrol','#2f7f8a'),('sari','#e9b13c'),('mercan','#e8745c'),('beyaz','#f5efe4')): m('jarse_'+a,c,'cotton_jersey',.4,.9,nor=1.2,ruzgar=.8,**k)
    m('bez_beyaz','#f5efe4','rough_linen',.4,.9,**k); m('tente','#ffffff','tente',.3,.85,ntex='rough_linen',nor=.5,**k); m('tul','#fbf7ee','rough_linen',.5,.9,cift=1); m('perde1','#d98f76','rough_linen',.3,.9,cift=1); m('perde2','#7fa9a0','rough_linen',.3,.9,cift=1); m('perde_ucus','#f7ead2','rough_linen',.3,.9,ruzgar=.6,**k)
    m('yatak_bez','#f3e6d2','waffle_pique_cotton',.3,.9); m('abajur','#ffd9a0',None,emis=1.6,isik=6,cift=1)
    # canlılar, sebzeler
    m('kedi','#ffffff','kedi',.35,.95); m('kedi_beyaz','#fbf3e6','curly_teddy_natural',.5,.95); m('burun','#e79a90',None,rough=.6); m('serce','#9a7757',None,rough=.9); m('limon','#f2cf3a',None,rough=.45); m('biber','#c9281e',None,rough=.35); m('patlican','#4a2550',None,rough=.35)
    # küçük parçalar gölge düşürmez
    for a in ('mandal1','mandal2','mandal3','sap','cicek1','cicek2','cicek3','plastik_gri','celik','siyah','beyaz','kopuk','pirinc'): K.mats[a]['golge']=0
    # uzak
    for a,c in (('uzak1','#efd0a8'),('uzak2','#d9b8a4'),('uzak3','#c7cfc2')): m(a,c,'apt',.028,.95,kay=0)
    m('uzak4','#e3a184','apt',.028,.95,kay=0); m('uzak5','#a9c3bd','apt',.028,.95,kay=0); m('cam_uzak','#4d6b7c',None,rough=.12,metal=.1); m('tepe','#5f8468',None,rough=1)
    for a,c in (('uzak1','#efd0a8'),('uzak2','#d9b8a4'),('uzak3','#c7cfc2'),('uzak4','#e3a184'),('uzak5','#a9c3bd')): m(a+'a',c,'apt',.028,.95,kay=0)
    for a,c in (('uzak1','#f1d9b4'),('uzak2','#dcbca6'),('uzak3','#c9d0c4'),('uzak4','#e8a98c'),('uzak5','#b2cac4')): K.mats[a].update(tex='painted_plaster_wall',uv=.05,renk=c,nor=0)
    m('cimen','#c8e0a0','leafy_grass',.1,1); m('agac','#5f9a4c','curly_teddy_natural',.2,1); m('kabuk','#ffffff','bark_brown_02',.2,1); m('araba1','#d8432f',None,rough=.25,metal=.2); m('araba2','#e9e4d8',None,rough=.25,metal=.2); m('araba3','#3f7f96',None,rough=.25,metal=.2)
# ---- yüzey ayrıntısı: tür -> (birim başına tekrar, kabartma, ton, pürüz)
DT=dict(plastik=(.34,.22,.09,.2),boya=(.4,.24,.12,.18),metal=(.34,.14,.14,.26),seramik=(.24,.2,.07,.16),kaucuk=(.5,.45,.14,.12),deri=(.42,.8,.2,.15),kagit=(.3,.4,.12,.08),karton=(.3,.4,.13,.08),siva=(.32,.6,.15,.06),tas=(.26,.45,.12,.16),
 bez=(.34,.95,.3,.05),orgu=(.36,1.1,.34,.05),havlu=(.36,1.1,.3,.03),tuy=(.4,.9,.36,.03),yaprak=(.6,.5,.14,.12))
_ayr={
 'siva':'siva1 siva2 beton duvark uzak1a',
 'tas':'mermer','seramik':'saksi_sir porselen lale fon_pembe ayna0','kaucuk':'kalem_pembe lastik lastik_koyu siyah pismis',
 'boya':'boya_beyaz boya_krem boya_yesil boya_mavi boya_kirmizi teneke_sari teneke_mavi teneke_kirmizi canak radyator araba1 araba2 araba3 kalem_sari lambri',
 'metal':'celik celik_mat pirinc teneke altin kursun','plastik':'plastik_gri plastik_mavi plastik_kirmizi mandal1 mandal2 mandal3 boru_bej beyaz supur_beyaz supur_koyu supurx kurabiye kurabiye_yan limon biber patlican burun',
 'karton':'karton_mavi karton_kir karton yazi_kasa kopuruk adimsan','kagit':'okkagit et_yag et_peynir et_salca et_parfum et_nafta et_pudra kart tablo saat sayfa kup_c kup_o kup_r kup_a kup_p saray dantel',
 'bez':'kitap1 kitap2 kitap3 kitap4 kt_ceza ks_ceza kt_ans ks_ans kt_kara ks_kara ks_su havlu_cizgi basma basma2 basma3 pitikare puantiye leopar tente bez_beyaz tul perde1 perde2 perde_ucus battaniye kot_dikis hali_puskul',
 'orgu':'jarse_petrol jarse_sari jarse_mercan jarse_beyaz forma forma_kol orgu1 orgu2 orgu3 orgu4','havlu':'havlu_mercan havlu_sari havlu_beyaz','tuy':'hav kedi kedi_beyaz serce toz toz_pembe terlik terlik2 kadife','deri':'deri deri_acik','yaprak':'yaprak sap cicek1 cicek2 cicek3'}
AYRINTI={a:t for t,l in _ayr.items() for a in l.split()}
OZEL={'jarse_petrol':dict(k=.24),'orgu1':dict(k=.2),'orgu2':dict(k=.2),'orgu3':dict(k=.2),'orgu4':dict(k=.2),'forma':dict(k=.5,t=.2),'forma_kol':dict(k=.5,t=.2),'kadife':dict(k=.6,t=.2,n=.4),'pismis':dict(k=.3,n=.5),'battaniye':dict(k=.24),'pike':None}
HAFIF={'terlik','terlik2','toz','toz_pembe','hav'}
for _a in ('jarse_sari','jarse_mercan','jarse_beyaz'): OZEL[_a]=dict(k=.24)
BUYUK={'wood_floor','karo','oak_veneer_01','basma','basma2','basma3','kilim','forma','kurabiye'}   # 2048
RUHS={'karo','hasir','wood_floor','oak_veneer_01','plywood','marble_01','clay_roof_tiles_02','red_brick_03','fabric_leather_02','painted_plaster_wall'}
def _bul(t,tur):
    for p in ('/root/w/tex2k/%s_%s.jpg'%(t,tur),'/root/w/tex/%s_%s.jpg'%(t,tur)):
        if os.path.exists(p): return p
def doku_yaz(kl,mats):
    """kullanılan dokuları webp olarak yaz; gri dokuları nötrle"""
    s={}
    for ad,i in mats.items():
        t=i['tex']; i['d']=i['n']=i['r']=None; i.pop('a',None)
        if t:
            src=_bul(t,'diff') or '/root/w/doku/%s.png'%t
            s['d_'+t]=(src,'gri' if t in GRI else 'renk',t); i['d']='d_%s.webp'%t
            if t in RUHS and _bul(t,'rough'): s['r_'+t]=(_bul(t,'rough'),'r',t); i['r']='r_%s.webp'%t
        nt=i.get('ntex') or t
        if nt and _bul(nt,'nor_gl') and i['nor']>0: s['n_'+nt]=(_bul(nt,'nor_gl'),'n',nt); i['n']='n_%s.webp'%nt
        a=AYRINTI.get(ad)
        if a and not i['emis'] and i['alpha']==1:
            k,n,to,pu=DT[a]; o=OZEL.get(ad) or {}; s['a_'+a]=('/root/w/detay/%s.webp'%a,'a',a); i['a']=['a_%s.webp'%a,o.get('k',k),o.get('n',n),o.get('t',to),o.get('r',pu)]
    top=0
    for k,(src,tur,t) in s.items():
        p='%s/%s.webp'%(kl,k)
        if tur=='a': Image.open(src).convert('L').save(p,quality=48,method=6); top+=os.path.getsize(p); continue
        im=Image.open(src).convert('RGB')
        if tur=='gri':
            a=np.asarray(im.convert('L'),float); a=a/a.mean(); a=1+(a-1)*(.45 if 'plaster' in src else 1.15); im=Image.fromarray((np.clip(a*.88,0,1)*255).astype('u1')).convert('RGB')
        if tur=='r':   # ortalaması .7'ye çekilir; JS malzeme pürüzünü .7'ye böler
            a=np.asarray(im.convert('L'),float); im=Image.fromarray((a*(.7*255/a.mean())).clip(0,255).astype('u1')).convert('RGB')
        S=2048 if t in BUYUK and tur!='r' else 1024
        if max(im.size)>S: im=im.resize((round(im.size[0]*S/max(im.size)),round(im.size[1]*S/max(im.size))),Image.LANCZOS)
        im.save(p,quality=66 if S==2048 else (72 if tur=='renk' else 58),method=6); top+=os.path.getsize(p)
    shutil.copy('/root/w/doku/kir.webp',kl+'/kir.webp')
    print('dokular',len(s),top//1024,'KB'); print('ayrintisiz',[a for a,i in mats.items() if not i.get('a') and not i['emis'] and i['alpha']==1])
def malzeme_verisi(mats): return {a:{k:v for k,v in i.items() if k in('renk','rough','metal','nor','emis','alpha','kumas','ruzgar','cift','d','n','r','a','golge','pof','kesik','fog','kir') } for a,i in mats.items()}
def bitir(K,rota,spawns,goal,killY,bounds,sun,env,gok=None,gokguc=1,ortam=(0,5,0),ruzgarUst=None,spekular=1.2,isiklar=(),lambalar=(),ozel=None,dunya=None,intro=None,si=.1,se=.00004):
    hizli='--hizli' in sys.argv; ad=K.ad; kl='/root/w/haritalar/'+ad; os.makedirs(kl,exist_ok=True); any(b in sys.argv for b in ('--veri','--say','--vur','--denet','--sizinti')) or [os.remove(kl+'/'+f) for f in os.listdir(kl) if f.startswith(('d_','n_','r_','a_'))]
    print('parca',len(K.objs),'carpisma',len(K.col),'tutunma',len(K.grabs)); print('eksik malzeme kullanimi yok')
    print('ters duzeltilen',getattr(K,'ters',0))
    if '--say' in sys.argv:
        from collections import Counter
        C=Counter(); top=0
        for o in K.objs:
            t=sum(len(q.vertices)-2 for q in o.data.polygons); top+=t; C[(o.get('satir','?'),o.get('mat','?'))]+=t
        print('UCGEN',top); [print(n,*k) for k,n in C.most_common(34)]; return
    if '--vur' in sys.argv: import denetim; denetim.vur(K,rota); return
    if '--sizinti' in sys.argv: import denetim; denetim.sizinti(K,rota,not gok); return
    if '--denet' in sys.argv:
        import denetim; denetim.denetle(K,rota,spawns); return
    if '--doku' in sys.argv:   # ışığa ve geometriye dokunmadan yalnız dokuları ve malzemeleri yenile
        v=json.load(open(kl+'/veri.json')); mats={a:K.mats[a] for a in v['mats']}; doku_yaz(kl,mats); v['mats']=malzeme_verisi(mats); json.dump(v,open(kl+'/veri.json','w'),separators=(',',':'),ensure_ascii=False); return
    if '--veri' in sys.argv:
        v=json.load(open(kl+'/veri.json')); K.extra.pop('_t',None); [z.pop('q') for z in K.zones if z['q']==[0,0,0,1]]
        v.update(colliders=K.col,grabs=K.grabs,zones=K.zones,movers=K.movers,spawns=spawns,checkpoints=K.cp,goal=goal,killY=killY,bounds=bounds,sesler=K.sesler,kisimlar=K.kisim,rota=rota,intro=intro,ek=K.extra,env=dict(env,gok=bool(gok)),isiklar=list(isiklar)); json.dump(v,open(kl+'/veri.json','w'),separators=(',',':'),ensure_ascii=False); return
    kit.bosalt(); kull={o['mat'] for o in K.objs}; mats={a:i for a,i in K.mats.items() if a in kull}
    outs=pisir.birlestir(); pisir.malzemeler(GRI)
    sc=bpy.context.scene; w=bpy.data.worlds.new('w'); sc.world=w; w.use_nodes=True; nt=w.node_tree; bg=nt.nodes.get('Background') or nt.nodes.new('ShaderNodeBackground')
    if gok:
        # dünya: oyun ekseninde (Y yukarı) equirect -> yön dönüşümü
        im=bpy.data.images.load('/root/w/doku/%s.png'%gok); te=nt.nodes.new('ShaderNodeTexEnvironment'); te.image=im; tc=nt.nodes.new('ShaderNodeTexCoord'); mp=nt.nodes.new('ShaderNodeMapping'); mp.inputs['Rotation'].default_value=(pi/2,0,0)
        nt.links.new(tc.outputs['Generated'],mp.inputs[0]); nt.links.new(mp.outputs[0],te.inputs[0]); nt.links.new(te.outputs[0],bg.inputs[0]); bg.inputs[1].default_value=gokguc
    else: c=hexlin(dunya[0]); bg.inputs[0].default_value=(*c,1); bg.inputs[1].default_value=dunya[1]
    def isik(tip,p,yon,renk,guc,**k):
        l=bpy.data.lights.new('l',tip); l.color=hexlin(renk); l.energy=guc
        for a,b in k.items(): setattr(l,a,b)
        o=bpy.data.objects.new('l',l); sc.collection.objects.link(o); o.location=p
        if yon is not None: o.rotation_mode='QUATERNION'; o.rotation_quaternion=(-V(yon)).to_track_quat('-Z','Y') if tip!='POINT' else (1,0,0,0)
        return o
    # three: ışıma = guc*renk/pi*albedo ; blender güneşi: W/m2 -> aynı E
    g=isik('SUN',(0,0,0),sun['yon'],sun['renk'],sun['guc'],angle=.02)
    for l in lambalar: isik(**l)
    ob=outs['']; N=1024 if hizli else 2560; pisir.uv2(ob,N)
    lm=pisir.pisir(ob,N,8 if hizli else 32,[g],ad); r=pisir.yaz_lm(lm,kl+'/isik.webp')
    for n,o in outs.items():
        if n: o.hide_render=False
    er=pisir.cevre(ortam,kl+'/cevre.webp')
    raw=pisir.aktar(ad,kl)
    subprocess.run(['node','/root/w/node_modules/.bin/gltfpack','-i',raw,'-o',kl+'/oda.glb','-cc','-kn','-km','-kv','-vp','16','-vtf','-ce','ext',*(['-si',str(si),'-se',str(se),'-slb'] if si<1 else [])],check=True)
    doku_yaz(kl,mats)
    if gok: Image.open('/root/w/doku/%s.png'%gok).save(kl+'/gok.webp',quality=78)
    rr=lambda x: [rr(y) for y in x] if isinstance(x,(list,tuple)) else ({a:rr(b) for a,b in x.items()} if isinstance(x,dict) else (round(float(x),4) if isinstance(x,(float,np.floating)) else x))
    M2=malzeme_verisi(mats)
    for z in K.zones: 
        if z['q']==[0,0,0,1]: z.pop('q')
    env=dict(env,gok=bool(gok))
    veri=dict(mats=M2,lm=r,cevreGuc=er,speculark=spekular,ruzgarUst=ruzgarUst,colliders=K.col,grabs=K.grabs,zones=K.zones,movers=K.movers,spawns=spawns,checkpoints=K.cp,goal=goal,killY=killY,bounds=bounds,env=env,sun=sun,isiklar=list(isiklar),sesler=K.sesler,kisimlar=K.kisim,rota=rota,intro=intro,ek=K.extra)
    json.dump(rr(veri),open(kl+'/veri.json','w'),separators=(',',':'),ensure_ascii=False)
    js=open('/root/w/src/sablon.js').read().replace('__AD__',ad).replace('__OZEL__',open('/root/w/src/ozel_%s.js'%ad.replace('-','_')).read()); open('/root/w/haritalar/%s.js'%ad,'w').write(js)
    print('TOPLAM',sum(os.path.getsize(kl+'/'+f) for f in os.listdir(kl))//1024,'KB')
