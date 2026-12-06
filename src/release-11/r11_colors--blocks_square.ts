import paper from 'paper'
import { drawBleed } from '../draw'
import { BLEED, CANVAS_H, CANVAS_W, VIS_HEIGHT, VIS_WIDTH } from './r11_common'

export const r11ColorsBlocksSquare = (
  canvas: HTMLCanvasElement,
  args: { saturation: number; brightness: number },
): void => {
  canvas.style.width = `${CANVAS_W}px`
  canvas.style.height = `${CANVAS_H}px`
  paper.setup(canvas)

  const BG_COLOR = new paper.Color('#333')
  const STROKE_COLOR = BG_COLOR
  const STROKE_WIDTH = 2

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
  visMask.fillColor = new paper.Color('red') // temp

  // Color rectangles
  const colorCounts = [3, 6, 12, 24, 48, 96, 96 * Math.floor(visH / 96)] // visH
  const columnWidth = visW / colorCounts.length
  const colorRects: paper.Path.Rectangle[] = []

  // v3 overlap
  const colorBridges: paper.Path.Rectangle[] = []
  colorCounts.forEach((count, columnIndex) => {
    const x = visX + columnIndex * columnWidth
    const rectHeight = visH / count
    const redCenterY = visY + visH / 6

    const prevCount = colorCounts[columnIndex - 1]
    const prevRectHeight = prevCount ? visH / prevCount : 0

    const startIndex = Math.floor((visY - redCenterY) / rectHeight - 0.5)
    const endIndex = Math.ceil((visY + visH - redCenterY) / rectHeight + 0.5)

    for (let i = startIndex; i <= endIndex; i++) {
      const hue = ((((i % count) + count) % count) / count) * 360
      const y = redCenterY + i * rectHeight - rectHeight / 2

      const fillColor = new paper.Color({
        hue,
        saturation: args.saturation,
        brightness: args.brightness,
      })

      const isLastColumn = columnIndex === colorCounts.length - 1

      const rect = new paper.Path.Rectangle({
        point: [x, y],
        size: [columnWidth, rectHeight],
        fillColor,
        strokeColor: STROKE_COLOR,
        strokeWidth: isLastColumn ? 0 : STROKE_WIDTH,
        strokeCap: 'round',
        strokeJoin: 'round',
      })

      if (isLastColumn) {
        rect.position.x += STROKE_WIDTH / 2
        rect.scale(1.2, new paper.Point(rect.bounds.leftCenter))
      }

      colorRects.push(rect)

      // Does this hue also exist in the previous column?
      const prevIndex = prevCount ? (i * prevCount) / count : 0
      const existsInPrev =
        columnIndex > 0 && Math.abs(prevIndex - Math.round(prevIndex)) < 1e-8

      if (existsInPrev) {
        // Bridge across the vertical white stroke.
        const bridgeWidth = STROKE_WIDTH * 2 + 1

        // Keep the bridge within the smaller color segment.
        const bridgeHeight = Math.min(rectHeight, prevRectHeight)

        const bridge = new paper.Path.Rectangle({
          point: [x - bridgeWidth / 2, y + (rectHeight - bridgeHeight) / 2],
          size: [bridgeWidth, bridgeHeight],
          fillColor,
        })

        colorBridges.push(bridge)
      }
    }
  })

  // Draw bridges above the rectangles so they cover the strokes.
  colorBridges.forEach((bridge) => bridge.bringToFront())

  // Clip all color rectangles to the rounded vis area
  // const visGroup = new paper.Group([visMask, ...colorRects])
  const visGroup = new paper.Group([visMask, ...colorRects, ...colorBridges])
  visGroup.clipped = true

  // Card background
  const swatch = new paper.Path.Rectangle({
    point: [0, 0],
    size: [CANVAS_W, CANVAS_H],
  })
  swatch.fillColor = BG_COLOR
  swatch.sendToBack()
  drawBleed(CANVAS_W, CANVAS_H, BLEED)
}
