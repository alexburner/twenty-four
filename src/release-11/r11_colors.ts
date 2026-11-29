import paper from 'paper'
import { drawBleed } from '../draw'
import { BLEED, CANVAS_H, CANVAS_W, VIS_HEIGHT, VIS_WIDTH } from './r11_common'

export const r11ColorsSegment = (
  canvas: HTMLCanvasElement,
  args: { saturation: number; brightness: number },
): void => {
  canvas.style.width = `${CANVAS_W}px`
  canvas.style.height = `${CANVAS_H}px`
  paper.setup(canvas)

  const BG_COLOR = new paper.Color('white')
  const STROKE_COLOR = new paper.Color('white')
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

  // Layers: RGB roots, then progressively finer hues
  const colorCounts = [3, 6, 12, 24, 48, 96]
  const columnWidth = visW / (colorCounts.length + 1)
  const rainbowX = visX + colorCounts.length * columnWidth

  // All hues share the same fixed vertical origin
  const redCenterY = visY + visH / 6

  const colorPaths: paper.Path[] = []

  const getHue = (index: number, count: number): number => {
    return ((((index % count) + count) % count) / count) * 360
  }

  const getColor = (hue: number): paper.Color => {
    return new paper.Color({
      hue,
      saturation: args.saturation,
      brightness: args.brightness,
    })
  }

  /**
   * A horizontal color band extending to the rainbow column.
   *
   * Root bands have square left edges.
   * Child bands have a semicircular cap on the left.
   */
  const drawColorBand = ({
    x,
    y,
    height,
    hue,
    capped,
  }: {
    x: number
    y: number
    height: number
    hue: number
    capped: boolean
  }): void => {
    let path: paper.Path

    if (capped) {
      const radius = height / 2

      path = new paper.Path()
      path.moveTo(new paper.Point(x + radius, y))
      path.lineTo(new paper.Point(rainbowX, y))
      path.lineTo(new paper.Point(rainbowX, y + height))
      path.lineTo(new paper.Point(x + radius, y + height))

      // Semicircular left cap
      path.arcTo(new paper.Point(x, y + radius), new paper.Point(x + radius, y))

      path.closed = true
    } else {
      path = new paper.Path.Rectangle({
        point: [x, y],
        size: [rainbowX - x, height],
      })
    }

    path.fillColor = getColor(hue)
    path.strokeColor = STROKE_COLOR
    path.strokeWidth = STROKE_WIDTH
    path.strokeJoin = 'round'

    colorPaths.push(path)
  }

  /**
   * Build emergent color layers.
   *
   * Root: R, G, B
   * Layer 1: M/2, Y, C, M/2
   * Layer 2+: Only new intermediate hues
   */
  colorCounts.forEach((count, layerIndex) => {
    const x = visX + layerIndex * columnWidth
    const height = visH / count
    const isRoot = layerIndex === 0

    // Include wrapped hues crossing the top/bottom edges
    const startIndex = isRoot ? 0 : Math.floor((visY - redCenterY) / height) - 1

    const endIndex = isRoot
      ? count - 1
      : Math.ceil((visY + visH - redCenterY) / height) + 1

    for (let i = startIndex; i <= endIndex; i++) {
      // Every even index already exists in the parent layer.
      // Only odd indices represent newly introduced hues.
      if (!isRoot && i % 2 === 0) continue

      const y = redCenterY + i * height - height / 2

      // Skip bands completely outside the visualization
      if (y + height <= visY || y >= visY + visH) continue

      drawColorBand({
        x,
        y,
        height,
        hue: getHue(i, count),
        capped: !isRoot,
      })
    }
  })

  /**
   * Final column: high-resolution rainbow.
   *
   * No stroke or rounded caps.
   * Uses the same hue alignment as all previous layers.
   */
  const rainbowCount = Math.max(1, Math.round(visH))
  const rainbowHeight = visH / rainbowCount
  const rainbowStartX = rainbowX + STROKE_WIDTH / 2

  const rainbowStartIndex = Math.floor((visY - redCenterY) / rainbowHeight) - 1
  const rainbowEndIndex =
    Math.ceil((visY + visH - redCenterY) / rainbowHeight) + 1

  for (let i = rainbowStartIndex; i <= rainbowEndIndex; i++) {
    const y = redCenterY + i * rainbowHeight - rainbowHeight / 2

    if (y + rainbowHeight <= visY || y >= visY + visH) continue

    const rect = new paper.Path.Rectangle({
      point: [rainbowStartX, y],
      size: [visX + visW - rainbowStartX, rainbowHeight],
      fillColor: getColor(getHue(i, rainbowCount)),
    })

    colorPaths.push(rect)
  }

  // Clip all layers to the rounded visualization area
  const visGroup = new paper.Group([visMask, ...colorPaths])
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

export const r11ColorsSpace = (canvas: HTMLCanvasElement): void => {
  canvas.style.width = `${CANVAS_W}px`
  canvas.style.height = `${CANVAS_H}px`
  paper.setup(canvas)

  const positionGroup = new paper.Group()

  const spectrumRaster = new paper.Raster('spectrum')
  spectrumRaster.scale(1.25)
  spectrumRaster.position.x = CANVAS_W / 2
  spectrumRaster.bounds.top = BLEED
  spectrumRaster.bounds.top += CANVAS_H / 12
  positionGroup.addChild(spectrumRaster)

  const cieRaster = new paper.Raster('cie-1931-e')
  cieRaster.scale(0.62)
  cieRaster.position.x = CANVAS_W / 2
  cieRaster.position.x += cieRaster.bounds.width * 0.0075
  cieRaster.bounds.bottom = CANVAS_H - BLEED
  cieRaster.bounds.bottom -= CANVAS_H / 220
  positionGroup.addChild(cieRaster)

  positionGroup.position.y = CANVAS_H / 2
  // positionGroup.position.y += CANVAS_H / 480

  const BG_COLOR = new paper.Color('white')
  const bg = new paper.Path.Rectangle({
    point: [0, 0],
    size: [CANVAS_W, CANVAS_H],
  })
  bg.fillColor = BG_COLOR
  bg.sendToBack()
  drawBleed(CANVAS_W, CANVAS_H, BLEED)
}
