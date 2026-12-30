cd "$(dirname "$0")"
echo $@ | tr ' ' '\n' | xargs -P 6 -I{} sh -c 'timeout 80 node t_{}.js > fA_{}.out 2>&1; echo "{} rc $? $(grep -iE "ERR|LARGURA|Timeout|not defined|is not" fA_{}.out | head -4 | cut -c1-260)"'
