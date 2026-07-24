export type AnimationMode = 'typing' | 'bounce' | 'fade'

export interface SubtitleSegment {
  text: string
  animation: AnimationMode
  startFrame: number
  durationInFrames: number
  fontSize: number
  color: string
  positionX: number
  positionY: number
}

export interface SubtitleVideoProps {
  segments: SubtitleSegment[]
}
