import json, subprocess, os
D = os.path.dirname(os.path.abspath(__file__))
scenes = json.load(open(f'{D}/scenes.json'))
LEAD = 0.25
parts = []
for sid, start, ln in scenes:
    src = f'{D}/audio/{sid}.mp3'
    out = f'{D}/audio/pad_{sid}.wav'
    if os.path.exists(src):
        cmd = ['ffmpeg', '-y', '-v', 'error', '-i', src, '-af',
               f'adelay={int(LEAD*1000)}:all=1,apad', '-t', f'{ln:.4f}', '-ar', '48000', '-ac', '2', out]
    else:
        cmd = ['ffmpeg', '-y', '-v', 'error', '-f', 'lavfi', '-i', 'anullsrc=r=48000:cl=stereo', '-t', f'{ln:.4f}', out]
    subprocess.check_call(cmd)
    parts.append(out)
with open(f'{D}/audio/list.txt', 'w') as f:
    for p in parts:
        f.write(f"file '{p}'\n")
subprocess.check_call(['ffmpeg', '-y', '-v', 'error', '-f', 'concat', '-safe', '0', '-i', f'{D}/audio/list.txt',
                       '-af', 'loudnorm=I=-14:TP=-1.5:LRA=11', '-ar', '48000', f'{D}/voice.wav'])
print('ok', [s for s, *_ in scenes if not os.path.exists(f'{D}/audio/{s}.mp3')], 'missing')
