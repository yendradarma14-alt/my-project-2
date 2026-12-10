#!/usr/bin/env bash
set -euo pipefail

if [ "$#" -lt 1 ]; then
  echo "Usage: $0 <media-file> [target-fps=30]" >&2
  exit 1
fi

MEDIA_FILE="$1"
TARGET_FPS="${2:-30}"

if [ ! -f "$MEDIA_FILE" ]; then
  echo "Error: file not found: $MEDIA_FILE" >&2
  exit 1
fi

JSON_OUT="$(npx --no-install remotion ffprobe -v error -print_format json -show_format -show_streams "$MEDIA_FILE")"

node -e '
const data = JSON.parse(process.argv[1]);
const targetFps = Number(process.argv[2]) || 30;
const format = data.format || {};
const streams = data.streams || [];
const video = streams.find((s) => s.codec_type === "video");
const audio = streams.find((s) => s.codec_type === "audio");

const durationSec = Number(format.duration || (video && video.duration) || (audio && audio.duration) || 0);
const framesAtTarget = Math.round(durationSec * targetFps);

function parseFps(rate) {
  if (!rate || rate === "0/0") return "N/A";
  const [n, d] = rate.split("/").map(Number);
  if (!d) return String(n);
  return (n / d).toFixed(2);
}

console.log(`File       : ${process.argv[3]}`);
console.log(`Duration   : ${durationSec.toFixed(2)}s (~${framesAtTarget} frames @ ${targetFps}fps)`);
if (video) {
  console.log(`Video      : ${video.width}x${video.height} | ${parseFps(video.avg_frame_rate)} fps | codec=${video.codec_name}`);
} else {
  console.log("Video      : none");
}
if (audio) {
  console.log(`Audio      : ${audio.codec_name} | ${audio.sample_rate}Hz | channels=${audio.channels}`);
} else {
  console.log("Audio      : none");
}
' "$JSON_OUT" "$TARGET_FPS" "$MEDIA_FILE"
