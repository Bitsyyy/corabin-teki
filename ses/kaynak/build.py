import json,base64,os,shutil,glob,sys
D='/mnt/project-files/corabin-teki/ses/'; man=json.load(open('sfx.json'))
man['sfx'].update({k:[k] for k in('chapter_win','lose','final_win')})
man['music']={k:{'calm':'music_'+k,'chase':f'music_{k}_chase'} for k in('laundry','clothesline','underbed','drawer')}; man['music']['menu']={'calm':'music_menu','chase':None}
need=[x for v in man['sfx'].values() for x in v]+list(man['loops'].values())+[f for m in man['music'].values() for f in m.values() if f]
man['files']={n:n+'.ogg' for n in need}; assert all(os.path.exists(f'ogg/{n}.ogg') for n in need)
src=open('ses.js').read().replace('/*LISTE*/null/*LISTE*/',json.dumps(man,separators=(',',':')))
os.makedirs(D+'ogg',exist_ok=True); open(D+'ses.js','w').write(src)
for n in need: shutil.copyfile(f'ogg/{n}.ogg',f'{D}ogg/{n}.ogg')
b={n+'.ogg':base64.b64encode(open(f'ogg/{n}.ogg','rb').read()).decode() for n in need}
g=src.replace('export function createAudio(','function kur(')+'''
// Bütün sesler bu dosyanın içinde: ağ ve disk gerekmez.
const VERI = %s;
export async function gomulu(yol) { const s = atob(VERI[yol.replace('ogg/', '')]), a = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) a[i] = s.charCodeAt(i); return a.buffer; }
export const createAudio = (o = {}) => kur({ yukle: gomulu, ...o });
'''%json.dumps(b)
open(D+'ses-gomulu.js','w').write(g); print(len(need),'files, embedded MB',round(len(g)/1e6,1),'ogg MB',round(sum(os.path.getsize(f'ogg/{n}.ogg') for n in need)/1e6,1))
