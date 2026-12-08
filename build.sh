#!/bin/sh
set -e
HERE=$(cd "$(dirname "$0")" && pwd)
LIB=/c/Users/muril/lemo-opuscar
export LIB
[ -f "$LIB/core/render/video.mjs" ] || { echo "set LIB to the library folder"; exit 1; }

FFMPEG="C:/Users/muril/AppData/Local/Microsoft/WinGet/Packages/Gyan.FFmpeg_Microsoft.Winget.Source_8wekyb3d8bbwe/ffmpeg-9.1-full_build/bin/ffmpeg.exe"
export FFMPEG_PATH="$FFMPEG"

mkdir -p "$HERE/out"

echo "=== Rendering stills ==="
cd "$LIB"
node core/render/still.mjs "$HERE" 1 5 10 15 20 25 30 35

echo "=== Rendering video ==="
node core/render/video.mjs "$HERE" --fps 24 --out "$HERE/out/video.mp4"

echo "=== Done ==="
echo "Video: $HERE/out/video.mp4"
