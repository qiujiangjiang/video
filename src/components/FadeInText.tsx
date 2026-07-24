import { useCurrentFrame, interpolate, Easing } from 'remotion'

interface FadeInTextProps {
  text: string
  startFrame: number
  durationInFrames: number
  fontSize: number
  color: string
}

export function FadeInText({ text, startFrame, durationInFrames, fontSize, color }: FadeInTextProps) {
  const frame = useCurrentFrame()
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
      }}
    >
      {chars.map((char, i) => {
        const delay = (i / chars.length) * (durationInFrames - 10)
        const progress = Math.min(Math.max((localFrame - delay) / 8, 0), 1)
        const opacity = interpolate(progress, [0, 1], [0, 1], { easing: Easing.ease })
        const scale = interpolate(progress, [0, 1], [0.8, 1], { easing: Easing.ease })

        return (
          <span
            key={i}
            style={{
              display: 'inline-block',
              opacity,
              transform: `scale(${scale})`,
            }}
          >
            {char}
          </span>
        )
      })}
    </span>
  )
}
