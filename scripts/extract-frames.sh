#!/bin/sh
# Turn a finished clip into the frame tiers the film scrubber uses.
#   scripts/extract-frames.sh source/video/entrance.mp4 entrance [fps]
# Produces public/<name>-frames/hd (1280 wide), /sd (768 wide) and /lo (a 320 wide preview) as WebP at <fps> frames per second
# (default 12), then prints the manifest entry to add in src/app/film/clips.ts.
# Needs ffmpeg and cwebp (brew install ffmpeg webp).
set -e
VIDEO="$1"; NAME="$2"; FPS="${3:-12}"
[ -n "$VIDEO" ] && [ -n "$NAME" ] || { echo "usage: $0 <video> <name> [fps]"; exit 1; }
command -v ffmpeg >/dev/null && command -v cwebp >/dev/null || { echo "ffmpeg and cwebp are required"; exit 1; }
TMP="$(mktemp -d)"; trap 'rm -rf "$TMP"' EXIT
OUT="public/$NAME-frames"; rm -rf "$OUT"; mkdir -p "$OUT/hd" "$OUT/sd" "$OUT/lo" "$TMP/hd" "$TMP/sd" "$TMP/lo"
ffmpeg -v error -y -i "$VIDEO" -an -vf "fps=$FPS,scale=1280:-2" "$TMP/hd/frame-%03d.png"
ffmpeg -v error -y -i "$VIDEO" -an -vf "fps=$FPS,scale=768:-2" "$TMP/sd/frame-%03d.png"
ffmpeg -v error -y -i "$VIDEO" -an -vf "fps=$FPS,scale=320:-2" "$TMP/lo/frame-%03d.png"
for f in "$TMP"/hd/*.png; do cwebp -quiet -size 95000 -pass 4 -m 6 "$f" -o "$OUT/hd/$(basename "${f%.png}").webp"; done
for f in "$TMP"/sd/*.png; do cwebp -quiet -q 70 -m 6 "$f" -o "$OUT/sd/$(basename "${f%.png}").webp"; done
for f in "$TMP"/lo/*.png; do cwebp -quiet -q 50 -m 6 "$f" -o "$OUT/lo/$(basename "${f%.png}").webp"; done
COUNT=$(ls "$OUT/hd" | wc -l | tr -d ' ')
echo "Wrote $COUNT frames per tier to $OUT ($(du -sh "$OUT/hd" | cut -f1) hd, $(du -sh "$OUT/sd" | cut -f1) sd)."
echo "Add to src/app/film/clips.ts:"
echo "  const ${NAME}Frame = (index: number, tier: Tier) => \`/$NAME-frames/\${tier}/frame-\${pad(index)}.webp\`;"
echo "  { id: '$NAME', frame: ${NAME}Frame, count: $COUNT, transition: 'wipe' | 'zoom', reverse?: true },"
