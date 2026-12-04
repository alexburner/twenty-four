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

export const r11ColorsRings = (
  canvas: HTMLCanvasElement,
  args: { saturation: number; brightness: number },
): void => {
  canvas.style.width = `${CANVAS_W}px`
  canvas.style.height = `${CANVAS_H}px`
  paper.setup(canvas)

  const BG_COLOR = new paper.Color('#222')
  const STROKE_COLOR = BG_COLOR
  const STROKE_WIDTH = 2
  const ROOT_OFFSET = 60
  const NOSE_ANCHOR: 'tip' | 'tangency' = 'tip'

  // Vis area
  const visX = 0
  const visY = 0
  const visW = CANVAS_W
  const visH = CANVAS_H

  // Circle geometry
  const center = new paper.Point(visX + visW / 2, visY + visH / 2)
  const maxRadius = visH / 2 - BLEED * 1.25 //visH * 0.47

  // Emergent color layers
  const colorCounts = [3, 6, 12, 24, 48, 96, 192, 384, 768, 1536]

  // +1 for white center, +1 for outer rainbow ring
  const ringCount = colorCounts.length + 2
  const ringThickness = maxRadius / ringCount
  const whiteRadius = ringThickness * 0.5
  const rainbowInner = maxRadius - ringThickness - whiteRadius

  // BACKGROUND: Full-density radial rainbow
  // const rainbowPaths = drawRainbowPaths({
  //   center,
  //   radius: Math.hypot(visW / 2, visH / 2),
  //   saturation: args.saturation,
  //   brightness: args.brightness,
  //   offset: ROOT_OFFSET,
  // })

  const colorPaths: paper.Path[] = []

  // Color helpers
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

  // Center-aligned angular geometry
  const getSectorAngles = (
    index: number,
    count: number,
  ): {
    startAngle: number
    endAngle: number
    centerAngle: number
  } => {
    const centerAngle = ROOT_OFFSET + (index / count) * 360
    const halfAngle = 180 / count

    return {
      startAngle: centerAngle - halfAngle,
      endAngle: centerAngle + halfAngle,
      centerAngle,
    }
  }

  // Polar coordinates
  const pointAt = (radius: number, angleDeg: number): paper.Point => {
    const angleRad = ((angleDeg - 90) * Math.PI) / 180

    return new paper.Point(
      center.x + Math.cos(angleRad) * radius,
      center.y + Math.sin(angleRad) * radius,
    )
  }

  /**
   * Standard pie slice originating at the center.
   * Used for the three root colors.
   */
  const makeCenterSlice = ({
    radius,
    startAngle,
    endAngle,
  }: {
    radius: number
    startAngle: number
    endAngle: number
  }): paper.Path => {
    const p1 = pointAt(radius, startAngle)
    const p2 = pointAt(radius, endAngle)
    const mid = pointAt(radius, (startAngle + endAngle) / 2)

    const path = new paper.Path()
    path.moveTo(center)
    path.lineTo(p1)
    path.arcTo(mid, p2)
    path.closed = true

    return path
  }

  /**
   * Child color: persistent radial sector with a
   * perfectly circular nose tangent to both sides.
   *
   * Nose tip is anchored at innerRadius.
   */
  const makeNosedSector = ({
    innerRadius,
    outerRadius,
    startAngle,
    endAngle,
    centerAngle,
  }: {
    innerRadius: number
    outerRadius: number
    startAngle: number
    endAngle: number
    centerAngle: number
  }): paper.Path => {
    const halfAngle = (((endAngle - startAngle) / 2) * Math.PI) / 180

    const sinHalf = Math.sin(halfAngle)
    const cosHalf = Math.cos(halfAngle)

    // Toggle between anchoring the nose tip or tangency points
    const circleCenterRadius =
      NOSE_ANCHOR === 'tip'
        ? innerRadius / (1 - sinHalf)
        : innerRadius / cosHalf

    const circleRadius = circleCenterRadius * sinHalf
    const tangentRadius = circleCenterRadius * cosHalf
    const tipRadius = circleCenterRadius - circleRadius

    // Outer arc
    const outerStart = pointAt(outerRadius, startAngle)
    const outerEnd = pointAt(outerRadius, endAngle)
    const outerMid = pointAt(outerRadius, centerAngle)

    // Tangency points
    const tangentStart = pointAt(tangentRadius, startAngle)
    const tangentEnd = pointAt(tangentRadius, endAngle)

    // Nose tip
    const noseTip = pointAt(tipRadius, centerAngle)

    const path = new paper.Path()

    path.moveTo(outerStart)
    path.arcTo(outerMid, outerEnd)
    path.lineTo(tangentEnd)
    path.arcTo(noseTip, tangentStart)
    path.lineTo(outerStart)
    path.closed = true

    return path
  }

  /**
   * FOREGROUND: Emergent color layers.
   *
   * Each unique hue is drawn exactly once.
   * New colors emerge as rounded child sectors.
   *
   * All layers are shifted outward by one ring
   * to accommodate the white center.
   */
  colorCounts.forEach((count, layerIndex) => {
    const isRoot = layerIndex === 0

    // Shift all layers outward by one ring
    const innerRadius = layerIndex * ringThickness + whiteRadius
    const outerRadius = rainbowInner

    for (let i = 0; i < count; i++) {
      // Existing colors are inherited from parent layers.
      if (!isRoot && i % 2 === 0) continue

      const { startAngle, endAngle, centerAngle } = getSectorAngles(i, count)
      const hue = getHue(i, count)

      const path = isRoot
        ? makeCenterSlice({
            radius: outerRadius,
            startAngle,
            endAngle,
          })
        : makeNosedSector({
            innerRadius,
            outerRadius,
            startAngle,
            endAngle,
            centerAngle,
          })

      path.fillColor = getColor(hue)
      path.strokeColor = STROKE_COLOR
      path.strokeWidth = STROKE_WIDTH
      path.strokeJoin = 'round'

      colorPaths.push(path)
    }
  })

  /**
   * CENTER: White innermost ring.
   *
   * Drawn above the RGB root slices, covering their
   * center and leaving a clean circular boundary.
   */
  const whiteCenter = new paper.Path.Circle({
    center,
    radius: ringThickness * 0.75, // whiteRadius
    fillColor: new paper.Color('white'),
    strokeColor: STROKE_COLOR,
    strokeWidth: STROKE_WIDTH,
  })

  // Clip the emergent rings to remove their outer stroke
  const wheelMask = new paper.Path.Circle({
    center,
    radius: rainbowInner - STROKE_WIDTH / 2,
  })

  const wheelGroup = new paper.Group([wheelMask, ...colorPaths, whiteCenter])
  wheelGroup.clipped = true

  // const visGroup = new paper.Group([...rainbowPaths, wheelGroup])
  const visGroup = new paper.Group([wheelGroup])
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
