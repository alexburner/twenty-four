import paper from 'paper'
import { drawBleed } from '../draw'
import { BLEED, CANVAS_H, CANVAS_W, VIS_HEIGHT, VIS_WIDTH } from './r11_common'

export const r11ColorsGradientRadial = (
  canvas: HTMLCanvasElement,
  args: { saturation: number; brightness: number },
): void => {
  canvas.style.width = `${CANVAS_W}px`
  canvas.style.height = `${CANVAS_H}px`
  paper.setup(canvas)

  const BG_COLOR = new paper.Color('#222')
  // const STROKE_COLOR = BG_COLOR
  // const STROKE_WIDTH = 2
  const ROOT_OFFSET = 60

  // Circle geometry
  const center = new paper.Point(0 + CANVAS_W / 2, 0 + CANVAS_H / 2)

  // BACKGROUND: Full-density radial rainbow
  const rainbowPaths = drawRainbowPaths({
    center,
    radius: Math.hypot(CANVAS_W / 2, CANVAS_H / 2),
    saturation: args.saturation,
    brightness: args.brightness,
    offset: ROOT_OFFSET,
  })

  /**
   * CENTER: White innermost ring.
   */
  const whiteCenter = new paper.Path.Circle({
    center,
    // radius: VIS_HEIGHT / 16 / 2,
    radius: BLEED * 0.75,
    // fillColor: new paper.Color('white'),
    // strokeColor: STROKE_COLOR,
    // strokeWidth: STROKE_WIDTH,
  })

  // Vis area / mask
  const visX = BLEED * 2
  const visY = BLEED * 2
  const visW = VIS_WIDTH - BLEED * 2
  const visH = VIS_HEIGHT - BLEED * 2
  const visMask = new paper.Path.Rectangle({
    point: [visX, visY],
    size: [visW, visH],
    radius: 30,
  })

  const visGroup = new paper.Group([visMask, ...rainbowPaths, whiteCenter])
  visGroup.clipped = true
  visGroup.rotate(180)
  visGroup.scale(-1, 1)

  // Card background
  const swatch = new paper.Path.Rectangle({
    point: [0, 0],
    size: [CANVAS_W, CANVAS_H],
  })
  swatch.fillColor = BG_COLOR
  swatch.sendToBack()

  drawBleed(CANVAS_W, CANVAS_H, BLEED)
}

export const drawRainbowPaths = ({
  center,
  radius,
  saturation,
  brightness,
  steps = 1536,
  offset = 60,
  overlap = 0.02,
}: {
  center: paper.Point
  radius: number
  saturation: number
  brightness: number
  steps?: number
  offset?: number
  overlap?: number
}): paper.Path[] => {
  const paths: paper.Path[] = []
  const halfAngle = 180 / steps

  // 0° = top, increasing clockwise.
  const pointAt = (angleDeg: number): paper.Point => {
    const angleRad = ((angleDeg - 90) * Math.PI) / 180

    return new paper.Point(
      center.x + Math.cos(angleRad) * radius,
      center.y + Math.sin(angleRad) * radius,
    )
  }

  for (let i = 0; i < steps; i++) {
    const hue = (i / steps) * 360
    const centerAngle = offset + hue
    const startAngle = centerAngle - halfAngle
    const endAngle = centerAngle + halfAngle

    const path = new paper.Path({
      segments: [
        center,
        pointAt(startAngle - overlap),
        pointAt(endAngle + overlap),
      ],
      closed: true,
      fillColor: new paper.Color({
        hue,
        saturation,
        brightness,
      }),
    })

    paths.push(path)
  }

  return paths
}
