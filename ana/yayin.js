// Yayın dosyalarını hazırlar: node yayin.js <sürüm no>  ->  yayin/surum.json + yayin/oyun-N.html.gz (indirme deposuna konur)
import fs from 'fs'; import zlib from 'zlib'; import { createHash } from 'crypto'; const n = +process.argv[2]; if (!Number.isInteger(n) || n < 1) throw new Error('sürüm numarası gerekli');
fs.rmSync('yayin', { recursive: true, force: true }); fs.mkdirSync('yayin'); const g = zlib.gzipSync(fs.readFileSync('cikti/corabin-teki.html'), { level: 9 }), dosya = `oyun-${n}.html.gz`;
fs.writeFileSync('yayin/' + dosya, g); fs.writeFileSync('yayin/surum.json', JSON.stringify({ surum: n, kabuk: 1, dosya, sha256: createHash('sha256').update(g).digest('hex'), boyut: g.length }, null, 1)); console.log(dosya, (g.length / 1e6).toFixed(1) + ' MB');
