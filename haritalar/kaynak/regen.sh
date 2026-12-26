cd /root/w; ad=$1; python3 - $ad <<'P'
import sys,json
ad=sys.argv[1]; js=open('/root/w/src/sablon.js').read().replace('__AD__',ad).replace('__OZEL__',open('/root/w/src/ozel_%s.js'%ad.replace('-','_')).read()); open('/root/w/haritalar/%s.js'%ad,'w').write(js)
P
