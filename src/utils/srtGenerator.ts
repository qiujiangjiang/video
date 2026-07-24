import type { SubtitleSegment } from '../types'

function formatTime(seconds: number): string {
  const h = Math.floor(seconds / 3600)
  const m = Math.floor((seconds % 3600) / 60)
  const s = seconds % 60
  const ms = Math.floor(s * 1000) % 1000
  return [
    String(h).padStart(2, '0'),
    String(m).padStart(2, '0'),
    `${String(Math.floor(s)).padStart(2, '0')},${String(ms).padStart(3, '0')}`,
  ].join(':')
}

export function generateSRT(segments: SubtitleSegment[], fps: number): string {
  return segments
    .map((seg, i) => {
      const startTime = seg.startFrame / fps
      const endTime = (seg.startFrame + seg.durationInFrames) / fps
      return `${i + 1}\n${formatTime(startTime)} --> ${formatTime(endTime)}\n${seg.text}\n`
    })
    .join('\n')
}
