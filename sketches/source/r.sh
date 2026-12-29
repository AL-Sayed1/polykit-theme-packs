cd /home/claude/sk; export E=/home/claude/al-sayed1/polykit/node_modules/electron/dist/electron
grep "${1:-.}" o/list | xargs -P 5 -L 1 sh -c 'timeout 40 xvfb-run -a -s "-screen 0 2600x1200x24" $E --no-sandbox render.js o/$0.html o/$0.png $1 $2 2 >/dev/null 2>&1'
