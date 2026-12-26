cd /root/w; for a in "$@"; do b=${a%%:*}; n=${a##*:}; nice -n 8 python3 src/$b.py > out/$n.log 2>&1; bash /root/w/regen.sh $n; echo "$n bitti $(date +%T)" >> out/pisir.log; done
