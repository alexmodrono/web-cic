#!/bin/sh
# Turn a finished clip into the frame tiers the film scrubber uses.
#   scripts/extract-frames.sh source/video/entrance.mp4 entrance [fps]
# Writes public/film/<name>.<hash>/ with four tiers of WebP frames at <fps> frames per second (default 12):
#   hd  1920 wide: large and high-density desktop screens. Skipped when the source is 1280 wide or
#       less, and the film uses md there instead.
#   md  1280 wide: laptops and landscape tablets
#   pt  a centred 3:4 slice at full source height: portrait phones and tablets, which only ever
#       show the middle of a landscape frame, so they get every source pixel where it is seen
#   lo  480 wide: a light preview, shown only until a sharp frame is near
# The folder name carries a hash of the source and these settings, so the frames can be cached
# forever: new footage or new settings get a new URL. Then prints the manifest line for clips.ts.
# Needs ffmpeg and cwebp (brew install ffmpeg webp).
set -e
VIDEO="$1"; NAME="$2"; FPS="${3:-12}"
[ -n "$VIDEO" ] && [ -n "$NAME" ] || { echo "usage: $0 <video> <name> [fps]"; exit 1; }
command -v ffmpeg >/dev/null && command -v ffprobe >/dev/null && command -v cwebp >/dev/null || { echo "ffmpeg and cwebp are required"; exit 1; }
SETTINGS="v2 fps=$FPS hd=1920q76 md=1280q76 pt=3:4q78 lo=480q55"
WIDTH=$(ffprobe -v error -select_streams v:0 -show_entries stream=width -of csv=p=0 "$VIDEO")
HASH=$( (shasum -a 256 "$VIDEO" | cut -d' ' -f1; echo "$SETTINGS") | shasum -a 256 | cut -c1-8)
OUT="public/film/$NAME.$HASH"
TMP="$(mktemp -d)"; trap 'rm -rf "$TMP"' EXIT
rm -rf public/film/"$NAME".*; mkdir -p "$OUT"
SCALE="flags=lanczos"
extract() { # tier, filter, cwebp options
  mkdir -p "$TMP/$1" "$OUT/$1"
  ffmpeg -v error -y -i "$VIDEO" -an -vf "fps=$FPS,$2" "$TMP/$1/frame-%03d.png"
  ls "$TMP/$1"/*.png | xargs -P 8 -I{} sh -c 'f="{}"; cwebp -quiet '"$3"' "$f" -o "'"$OUT/$1"'/$(basename "${f%.png}").webp"'
}
if [ "$WIDTH" -gt 1280 ]; then HD=""; extract hd "scale='min(1920,iw)':-2:$SCALE" "-q 76 -m 6 -sharp_yuv"; else HD=", { hd: false }"; fi
extract md "scale='min(1280,iw)':-2:$SCALE" "-q 76 -m 6 -sharp_yuv"
extract pt "crop=trunc(ih*3/8)*2:ih,scale=-2:'min(1080,ih)':$SCALE" "-q 78 -m 6 -sharp_yuv"
extract lo "scale=480:-2:$SCALE" "-q 55 -m 6"
COUNT=$(ls "$OUT/md" | wc -l | tr -d ' ')
for t in hd md pt lo; do [ -d "$OUT/$t" ] && printf '%s %s  ' "$t" "$(du -sh "$OUT/$t" | cut -f1)"; done; echo
echo "Wrote $COUNT frames per tier to $OUT. Add to src/app/film/clips.ts:"
echo "  const ${NAME}Frame = film('$NAME.$HASH'$HD);"
echo "  { id: '$NAME', frame: ${NAME}Frame, count: $COUNT, transition: 'wipe' | 'zoom', reverse?: true },"
