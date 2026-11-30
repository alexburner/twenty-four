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

export const r11ColorsRings = (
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

  // Circle geometry
  const center = new paper.Point(visX + visW / 2, visY + visH / 2)
  const maxRadius = Math.min(visW, visH) / 2

  // Root + emergent color layers
  const colorCounts = [3, 6, 12, 24, 48, 96, 192, 192 * 2]
  const ringCount = colorCounts.length
  const ringThickness = maxRadius / ringCount

  // 0° = top, increasing clockwise.
  // Root red spans 0°–120°, centered at 60°.
  const ROOT_OFFSET = 60

  const paths: paper.Path[] = []

  /**
   * Color helpers
   */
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
   * Position every color by its center angle.
   *
   * Existing colors retain their angular position.
   * New colors appear halfway between existing colors.
   */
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

  /**
   * Convert polar coordinates into a Paper.js point.
   */
  const pointAt = (radius: number, angleDeg: number): paper.Point => {
    const angleRad = ((angleDeg - 90) * Math.PI) / 180

    return new paper.Point(
      center.x + Math.cos(angleRad) * radius,
      center.y + Math.sin(angleRad) * radius,
    )
  }

  /**
   * Root color: standard pie slice from center.
   *
   * Used only for R, G, B.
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
   * Child color: radial sector with a perfectly
   * circular, tangent inner nose.
   *
   * The nose tip is anchored at innerRadius.
   * Its circle is tangent to both radial side walls.
   *
   * Geometry:
   *
   * alpha = half the wedge angle
   * d = innerRadius / (1 - sin(alpha))
   * r = d * sin(alpha)
   * t = d * cos(alpha)
   *
   * d: distance from wheel center to nose circle center
   * r: nose circle radius
   * t: distance from wheel center to tangency points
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
    // Half-angle in radians
    const halfAngle = (((endAngle - startAngle) / 2) * Math.PI) / 180

    // Exact tangent-circle geometry
    const sinHalf = Math.sin(halfAngle)

    const circleCenterRadius = innerRadius / (1 - sinHalf)

    const circleRadius = circleCenterRadius * sinHalf

    const tangentRadius = circleCenterRadius * Math.cos(halfAngle)

    // Outer arc
    const outerStart = pointAt(outerRadius, startAngle)
    const outerEnd = pointAt(outerRadius, endAngle)
    const outerMid = pointAt(outerRadius, centerAngle)

    // Tangency points on the radial sides
    const tangentStart = pointAt(tangentRadius, startAngle)
    const tangentEnd = pointAt(tangentRadius, endAngle)

    // Innermost point of the circular nose
    const noseTip = pointAt(circleCenterRadius - circleRadius, centerAngle)

    const path = new paper.Path()

    // Outer circular boundary
    path.moveTo(outerStart)
    path.arcTo(outerMid, outerEnd)

    // Straight right side to tangency
    path.lineTo(tangentEnd)

    // Perfect circular nose
    path.arcTo(noseTip, tangentStart)

    // Straight left side from tangency
    path.lineTo(outerStart)

    path.closed = true

    return path
  }

  /**
   * Render emergent color layers.
   *
   * Root: 3 colors (R, G, B)
   * Layer 1: 3 new colors (Y, C, M)
   * Layer 2: 6 new colors
   * Layer 3: 12 new colors
   * Layer 4: 24 new colors
   * Layer 5: 48 new colors
   * Layer 6: 96 new colors
   *
   * Every path extends to maxRadius.
   *
   * Existing colors are never redrawn.
   * New colors overlay their parents.
   */
  colorCounts.forEach((count, layerIndex) => {
    const isRoot = layerIndex === 0

    const innerRadius = layerIndex * ringThickness
    const outerRadius = maxRadius

    for (let i = 0; i < count; i++) {
      // Even indices already exist in the parent layer.
      // Only odd indices introduce new colors.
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

      paths.push(path)
    }
  })

  // Clip all color paths to visualization area
  const visGroup = new paper.Group([visMask, ...paths])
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
