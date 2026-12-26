# Denetim sonuçları
`denet-<bölüm>.json`, `ana/test/denetim.js` ile üretildi. Biçim: `x,y,z engel <görünen parça> = kaç nokta,en büyük fark`. Konum 2 birimlik kümeye yuvarlanır.
- `son.gomulu`: çorap o engelin üstünde dururken görünen bir parçanın içine bu kadar batıyor (parçanın engeli yok ya da alçak).
- `son.havada`: çorap görünen yüzeyin bu kadar üstünde duruyor (engel fazla büyük). -9: altında hiç görüntü yok.
- `mm`: 10 dakikalık rastgele oyun. `icte`: çorabın gövdesi engelin içinde.
Ulaşılamayan tavan, dış duvar gibi yerler de listede, onları atlayın.
