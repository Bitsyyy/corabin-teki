# her beceriden birer deneme, üçü yan yana: sh kovalama-olc.sh [tohum]
for t in ${1:-1}; do for k in usta orta acemi; do node test/kovalama-oyna.mjs $k $t & done; wait; done
