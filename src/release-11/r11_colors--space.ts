import paper from 'paper'
import { drawBleed } from '../draw'
import { BLEED, CANVAS_H, CANVAS_W } from './r11_common'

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
