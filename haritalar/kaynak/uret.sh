# uret.sh <betik> <ad> <bakis.json> [--hizli|--veri]
cd /root/w; python3 src/$1.py $4 > out/$2.log 2>&1; grep -E "ucgen|^\[\(|Error:|TOPLAM|Trace|File \"/root" out/$2.log; bash /tmp/regen.sh $2
(node test-rota.mjs $2 | grep -v "^ok .*8/8") & [ "$4" = --veri ] || bash bakis.sh $2 $3 | grep -v 404; wait
