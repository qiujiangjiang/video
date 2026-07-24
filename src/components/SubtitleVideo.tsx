import { AbsoluteFill, useCurrentFrame, interpolate, useVideoConfig } from 'remotion'
import { TypingText } from './TypingText'
import { BounceText } from './BounceText'
import { FadeInText } from './FadeInText'
import type { SubtitleVideoProps, AnimationMode } from '../types'

const bgColors = ['#0f0c29', '#302b63', '#24243e']

function Background() {
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()
  const cycle = frame % (fps * 15)
  const progress = cycle / (fps * 15)

  const r = Math.round(
    interpolate(progress, [0, 0.5, 1], [15, 48, 36], { extrapolateRight: 'clamp' })
  )
  const g = Math.round(
    interpolate(progress, [0, 0.5, 1], [12, 43, 36], { extrapolateRight: 'clamp' })
  )
  const b = Math.round(
    interpolate(progress, [0, 0.5, 1], [41, 99, 62], { extrapolateRight: 'clamp' })
  )

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(135deg, rgb(${r}, ${g}, ${b}), rgb(36, 36, 62))`,
      }}
    />
  )
}

const animationComponents: Record<AnimationMode, typeof TypingText> = {
  typing: TypingText,
  bounce: BounceText,
  fade: FadeInText,
}

export function SubtitleVideo({ segments }: SubtitleVideoProps) {
  const frame = useCurrentFrame()

  return (
    <div style={{ width: 1080, height: 1920, position: 'relative', overflow: 'hidden' }}>
      <Background />
      {segments
        .filter((s) => frame >= s.startFrame && frame < s.startFrame + s.durationInFrames)
        .map((seg, i) => {
          const Component = animationComponents[seg.animation]
          return (
            <div
              key={i}
              style={{
                position: 'absolute',
                left: `${seg.positionX}%`,
                top: `${seg.positionY}%`,
                transform: 'translate(-50%, -50%)',
                width: '80%',
                textAlign: 'center',
              }}
            >
              <Component
                text={seg.text}
                startFrame={seg.startFrame}
                durationInFrames={seg.durationInFrames}
                fontSize={seg.fontSize}
                color={seg.color}
              />
            </div>
          )
        })}
    </div>
  )
}
