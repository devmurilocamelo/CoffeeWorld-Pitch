#!/bin/sh
set -e
HERE=$(cd "$(dirname "$0")" && pwd)
FFMPEG="/c/Users/muril/AppData/Local/Microsoft/WinGet/Packages/Gyan.FFmpeg_Microsoft.Winget.Source_8wekyb3d8bbwe/ffmpeg-9.1-full_build/bin/ffmpeg.exe"

echo "=== Mixing voice lines ==="

# Create a silent base track matching video duration (~39.5s at 44100 Hz)
"$FFMPEG" -y -f lavfi -i "anullsrc=r=44100:cl=mono" -t 40 -ar 44100 -ac 1 "$HERE/out/silence.wav" 2>/dev/null

# Mix all voice lines at their correct timestamps using amerge + adelay
"$FFMPEG" -y \
  -i "$HERE/out/silence.wav" \
  -i "$HERE/voices/L1.wav" \
  -i "$HERE/voices/L2.wav" \
  -i "$HERE/voices/L3.wav" \
  -i "$HERE/voices/L4.wav" \
  -i "$HERE/voices/L5.wav" \
  -i "$HERE/voices/L6.wav" \
  -filter_complex "
    [1]adelay=3000|3000[v1];
    [2]adelay=6000|6000[v2];
    [3]adelay=10000|10000[v3];
    [4]adelay=14000|14000[v4];
    [5]adelay=22000|22000[v5];
    [6]adelay=34000|34000[v6];
    [0][v1][v2][v3][v4][v5][v6]amix=inputs=7:duration=first:dropout_transition=0,
    loudnorm=I=-14:TP=-1.5:LRA=11[out]
  " \
  -map "[out]" -ar 44100 -ac 1 "$HERE/out/mix.wav" 2>/dev/null

echo "=== Muxing video + audio ==="

# Mux video with voice mix
"$FFMPEG" -y \
  -i "$HERE/out/video.mp4" \
  -i "$HERE/out/mix.wav" \
  -c:v copy -c:a aac -b:a 192k \
  -shortest \
  "$HERE/out/coffeeworld-pitch.mp4" 2>/dev/null

echo "=== Burning subtitles ==="

# Add subtitles
"$FFMPEG" -y \
  -i "$HERE/out/coffeeworld-pitch.mp4" \
  -vf "subtitles='$HERE/subs.srt':force_style='FontName=Josefin Sans,FontSize=28,PrimaryColour=&H00D2E8F2,OutlineColour=&H00040506,BorderStyle=3,BackColour=&H80040506,Outline=2,Shadow=0,MarginV=60'" \
  -c:a copy \
  "$HERE/coffeeworld-pitch-final.mp4" 2>/dev/null

echo "=== Done ==="
echo "Final video: $HERE/coffeeworld-pitch-final.mp4"
ls -la "$HERE/coffeeworld-pitch-final.mp4" "$HERE/out/coffeeworld-pitch.mp4"
