// Tek kişide bekleyen çorap yanındaki kola kendiliğinden asılmaz: yoksa oyuncu daha sepete binmeden makara yürüyor. Oyuncunun kendi astığı çorap Tab'dan sonra da asılı kalır.
// Harita verisi: tutamakta kol:<id> yanında kal:true (oyun.js, Tab satırı da buna bakar). Kal'sız kollar eskisi gibi çalışır.
import { S } from './fizik.js';
export function kolYap(K) {
  const { m, D, c } = K; if (!(m.grabs || []).some(g => g.kal)) return null;
  return {
    once(i, g) {
      const b = c[i]; if (K.mod() !== 'solo' || i === K.aktif() || !g.tut || b.tut) return;
      const t = D.tutamak(b.p) || !b.yer && D.tutamak(b.p, S.UZAN); if (!t || !t.g.kal) return;
      if (b.yer) b.tut = { g: null }; else g.tut = false; // yerdeyse olduğu yere tutunur, havadaysa kolu boş geçer
    },
  };
}
