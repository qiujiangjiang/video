import { Composition } from 'remotion'
import { SubtitleVideo } from './components/SubtitleVideo'

const FPS = 30

export function Root() {
  return (
    <Composition
      id="subtitle-video"
      component={SubtitleVideo as any}
      durationInFrames={1}
      fps={FPS}
      width={1080}
      height={1920}
      defaultProps={{ segments: [] }}
      calculateMetadata={({ props }: { props: { segments: { durationInFrames: number }[] } }) => {
        const totalFrames = props.segments.reduce(
          (sum, s) => sum + s.durationInFrames,
          0
        )
        return { durationInFrames: totalFrames || 1 }
      }}
    />
  )
}
