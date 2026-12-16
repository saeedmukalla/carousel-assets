#!/bin/bash
# usage: ./build.sh A|B  -> ep2-<V>.mp4 (silent, hands-only)
set -e; cd "$(dirname "$0")"; V=$1
cp timeline-$V.js timeline.js
timeout 1500 node render.js frames | tail -1
D=$(python3 -c "import json;print(sum(l for _,_,l in json.load(open('scenes.json'))))")
ffmpeg -y -v error -f lavfi -i "aevalsrc='0.05*sin(2*PI*110*t)*(0.6+0.4*sin(2*PI*0.25*t))+0.035*sin(2*PI*164.81*t)*(0.6+0.4*sin(2*PI*0.21*t+1))+0.03*sin(2*PI*220*t)*(0.6+0.4*sin(2*PI*0.17*t+2))+0.02*sin(2*PI*329.63*t)*(0.5+0.5*sin(2*PI*0.5*t))':s=48000:d=$D" -af "lowpass=f=900,afade=t=in:d=0.5,afade=t=out:st=$(python3 -c "print($D-2)"):d=2,volume=0.55,alimiter=limit=0.9" -ac 2 music.wav
MOUTH=0 python3 avatar_anim.py none $D 2>avatar.log | ffmpeg -y -v error -f concat -safe 0 -i frames.txt -f rawvideo -pix_fmt rgba -s 1280x1369 -r 30 -i - -i music.wav \
 -filter_complex "[0:v]fps=30,scale=2160:3840,format=yuv420p[bg];[1:v]format=rgba[av];[bg][av]overlay=x=0:y='H-h+10+8*sin(2*PI*t/3.4)':eval=frame:shortest=1,format=yuv420p[v]" \
 -map "[v]" -map 2:a -c:v libx264 -preset medium -crf 20 -r 30 -c:a aac -b:a 192k -movflags +faststart -t $D ep2-$V.mp4
echo "$V $D"
