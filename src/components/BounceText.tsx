import { useCurrentFrame, spring, useVideoConfig } from 'remotion'

interface BounceTextProps {
  text: string
  startFrame: number
  durationInFrames: number
  fontSize: number
  color: string
}

export function BounceText({ text, startFrame, durationInFrames, fontSize, color }: BounceTextProps) {
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()
  const localFrame = frame - startFrame

  if (localFrame < 0 || localFrame > durationInFrames) return null

  const chars = text.split('')

  return (
    <span
      style={{
        fontSize,
        color,
        fontFamily: '"PingFang SC", "Microsoft YaHei", sans-serif',
        fontWeight: 700,
        textShadow: '0 2px 10px rgba(0,0,0,0.5)',
        letterSpacing: '0.05em',
        lineHeight: 1.5,
        whiteSpace: 'pre-wrap',
        display: 'inline-block',
      }}
    >
      {chars.map((char, i) => {
        const delay = i * 3
        const animFrame = localFrame - delay
        const bounce = spring({
          frame: animFrame,
          fps,
          config: { damping: 10, stiffness: 200, mass: 0.5 },
        })
        const opacity = animFrame < 0 ? 0 : Math.min(animFrame / 5, 1)

        return (
          <span
            key={i}
            style={{
              display: 'inline-block',
              transform: `translateY(${(1 - bounce) * 50}px)`,
              opacity,
            }}
          >
            {char}
          </span>
        )
      })}
    </span>
  )
}
