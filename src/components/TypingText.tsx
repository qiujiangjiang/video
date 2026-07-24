import { useCurrentFrame } from 'remotion'

interface TypingTextProps {
  text: string
  startFrame: number
  durationInFrames: number
  fontSize: number
  color: string
}

export function TypingText({ text, startFrame, durationInFrames, fontSize, color }: TypingTextProps) {
  const frame = useCurrentFrame()
  const localFrame = frame - startFrame

  if (localFrame < 0 || localFrame > durationInFrames) return null

  const charsPerFrame = text.length / (durationInFrames - 5)
  const visibleCount = Math.min(Math.max(Math.floor(localFrame * charsPerFrame), 0), text.length)
  const showCursor = Math.floor(localFrame / 10) % 2 === 0
  const completed = visibleCount >= text.length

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
      {text.slice(0, visibleCount)}
      {!completed && showCursor && (
        <span style={{ opacity: 0.8, marginLeft: 2 }}>|</span>
      )}
    </span>
  )
}
