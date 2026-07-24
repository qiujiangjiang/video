import type { SubtitleSegment, AnimationMode } from '../types'

const DEFAULT_FPS = 30
const DEFAULT_DURATION = 4
const DEFAULT_FONT_SIZE = 64
const DEFAULT_COLOR = '#FFFFFF'
const DEFAULT_POSITION_X = 50
const DEFAULT_POSITION_Y = 50

export function parseInputText(
  text: string,
  fps: number = DEFAULT_FPS
): SubtitleSegment[] {
  const lines = text.trim().split('\n').map(l => l.trim()).filter(Boolean)
  const segments: SubtitleSegment[] = []
  let currentFrame = 0

  for (const line of lines) {
    let animation: AnimationMode = 'typing'
    let content = line
    let positionX = DEFAULT_POSITION_X
    let positionY = DEFAULT_POSITION_Y

    const animMatch = line.match(/^\[(typing|bounce|fade)\]\s*(.*)/)
    if (animMatch) {
      animation = animMatch[1] as AnimationMode
      content = animMatch[2]
    }

    const posMatch = content.match(/^\((\d+),(\d+)\)\s*(.*)/)
    if (posMatch) {
      positionX = parseInt(posMatch[1], 10)
      positionY = parseInt(posMatch[2], 10)
      content = posMatch[3]
    }

    if (!content) continue

    const durationInFrames = DEFAULT_DURATION * fps

    segments.push({
      text: content,
      animation,
      startFrame: currentFrame,
      durationInFrames,
      fontSize: DEFAULT_FONT_SIZE,
      color: DEFAULT_COLOR,
      positionX,
      positionY,
    })

    currentFrame += durationInFrames
  }

  return segments
}
