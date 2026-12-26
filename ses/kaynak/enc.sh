f=$(basename $1 .wav); case $f in music_*_chase) b=48k;; music_*) b=76k;; loop_wind|loop_room) b=56k;; loop_*) b=48k;; chapter_win|lose|final_win|checkpoint|unlock) b=80k;; *) b=64k;; esac
ffmpeg -y -v error -i $1 -c:a libopus -b:a $b ogg/$f.ogg
