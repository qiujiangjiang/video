import { bundle } from '@remotion/bundler'
import { renderMedia, selectComposition } from '@remotion/renderer'
import path from 'path'
import fs from 'fs'
import { fileURLToPath } from 'url'
import { parseInputText } from './utils/textParser'
import { generateSRT } from './utils/srtGenerator'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

async function main() {
  const args = process.argv.slice(2)
  const inputFile = args[0]

  if (!inputFile || inputFile === '-o') {
    console.error('Usage: tsx src/cli.ts <input.txt> [-o output.mp4]')
    process.exit(1)
  }

  const outputIndex = args.indexOf('-o')
  const outputFile = outputIndex !== -1 ? args[outputIndex + 1] : 'output.mp4'

  if (!fs.existsSync(inputFile)) {
    console.error(`File not found: ${inputFile}`)
    process.exit(1)
  }

  const text = fs.readFileSync(inputFile, 'utf-8')
  const fps = 30
  const segments = parseInputText(text, fps)

  if (segments.length === 0) {
    console.error('No valid segments found in input file')
    process.exit(1)
  }

  const totalDuration = segments.reduce((s, seg) => s + seg.durationInFrames, 0) / fps
  console.log(`Parsed ${segments.length} segments, total duration: ${totalDuration.toFixed(1)}s`)

  const inputProps = { segments }

  console.log('Bundling project...')
  const serveUrl = await bundle({
    entryPoint: path.resolve(__dirname, '..', 'src', 'index.ts'),
    webpackOverride: (config) => config,
  })

  console.log('Selecting composition...')
  const composition = await selectComposition({
    serveUrl,
    id: 'subtitle-video',
    inputProps,
  })

  console.log('Rendering video...')
  await renderMedia({
    composition,
    serveUrl,
    codec: 'h264',
    outputLocation: path.resolve(outputFile),
    inputProps,
  })

  console.log(`Video saved to ${outputFile}`)

  const srtOutput = outputFile.replace(/\.\w+$/, '.srt')
  const srtContent = generateSRT(segments, fps)
  fs.writeFileSync(srtOutput, srtContent, 'utf-8')
  console.log(`Subtitles saved to ${srtOutput}`)
}

main().catch((err) => {
  console.error('Error:', err)
  process.exit(1)
})
