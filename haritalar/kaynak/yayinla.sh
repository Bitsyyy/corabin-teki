D=/mnt/project-files/corabin-teki/haritalar; for n in "$@"; do rm -rf $D/$n; cp -r /root/w/haritalar/$n $D/$n; cp /root/w/haritalar/$n.js $D/; done; mkdir -p $D/kaynak; cp /root/w/src/*.py /root/w/src/*.js /root/w/{test-rota,gomul,dugme}.mjs /root/w/{uret,regen,pisirhepsi,yakin,rotahep,yayinla}.sh $D/kaynak/
cp -r /root/w/detay $D/kaynak/; for n in "$@"; do cat > $D/$n/KAYNAK.md <<'K'
Modeller ve desenler bu proje için kodla üretildi (haritalar/kaynak/). Doğal dokular ve gökyüzü: Poly Haven, CC0 (https://polyhaven.com). Doku adları dosya adlarında.
K
done; du -sh $D/*
