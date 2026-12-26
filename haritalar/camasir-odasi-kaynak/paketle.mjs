import fs from 'fs';
const kit = fs.readFileSync('src/kit.js', 'utf8').replace('export function', 'function'), oda = fs.readFileSync('src/oda.js', 'utf8');
fs.writeFileSync('camasir-odasi.js', oda + '\n// ---------- yapım takımı ----------\n' + kit);
