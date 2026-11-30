import { bgColor, BLEED } from './constants'
import { beginnerBack } from './release-1/beginner-back'
import { beginnerFace } from './release-1/beginner-face'
import { elementaryBack } from './release-1/elementary-back'
import { elementaryFace } from './release-1/elementary-face'
import { r10ColorsSegment } from './release-10/r10_colors_segment'
import { r10ColorsWheel } from './release-10/r10_colors_wheel'
import { r10DarkSwatch } from './release-10/r10_dark_swatch'
import { r10DarkWhole } from './release-10/r10_dark_whole'
import { r10LightSpread } from './release-10/r10_light_spread'
import { r10LightText } from './release-10/r10_light_text'
import { r10TableD } from './release-10/r10_table_d'
import { r10TableSpread } from './release-10/r10_table_spread'
import {
  r11ColorsRings,
  r11ColorsSegment,
  r11ColorsSpace,
} from './release-11/r11_colors'
import { r11DarkSwatch } from './release-11/r11_dark_swatch'
import { r11DarkWhole } from './release-11/r11_dark_whole'
import { r11LightSpread } from './release-11/r11_light_spread'
import { r11LightText } from './release-11/r11_light_text'
import { r11bColorsSegment, r11bColorsSpace } from './release-11b/r11b_colors'
import { r11bDarkSwatch } from './release-11b/r11b_dark_swatch'
import { r11bDarkWhole } from './release-11b/r11b_dark_whole'
import { r11bLightSpread } from './release-11b/r11b_light_spread'
import { r11bLightText } from './release-11b/r11b_light_text'
import { advancedBack } from './release-2/advanced-back'
import { advancedFace } from './release-2/advanced-face'
import { introBack } from './release-2/intro-back'
import { introFace } from './release-2/intro-face'
import { r3AdvancedBack } from './release-3/r3_advanced-back'
import { r3AdvancedFace } from './release-3/r3_advanced-face'
import { r3IntroBack } from './release-3/r3_intro-back'
import { r3IntroFace } from './release-3/r3_intro-face'
import { r4AdvancedBack } from './release-4/r4_advanced-back'
import { r4AdvancedFace } from './release-4/r4_advanced-face'
import { r5AdvancedBack } from './release-5/r5_advanced-back'
import { r5AdvancedFace } from './release-5/r5_advanced-face'
import { r5DimensionBack } from './release-5/r5_dimension-back'
import { r5DimensionFace } from './release-5/r5_dimension-face'
import { r6AdvancedBack } from './release-6/r6_advanced-back'
import { r6AdvancedBackBack } from './release-6/r6_advanced-back-back'
import { r6AdvancedFace } from './release-6/r6_advanced-face'
import { r6AdvancedFaceBack } from './release-6/r6_advanced-face-back'
import { r7InfoAngles } from './release-7/r7-info-angles'
import { r7InfoColors } from './release-7/r7-info-colors'
import { r7InfoColors2 } from './release-7/r7-info-colors-2'
import { r7TimesTable } from './release-7/r7-times-table'
import { r7TimesTableBack } from './release-7/r7-times-table-back'
import { r7BigBack } from './release-7/r7_big-back'
import { r7BigFace } from './release-7/r7_big-face'
import { r7BigSpiritBack } from './release-7/r7_big-spirit-back'
import { r7BigSpiritFace } from './release-7/r7_big-spirit-face'
import { r7DimensionBack } from './release-7/r7_dimension-back'
import { r7DimensionFace } from './release-7/r7_dimension-face'
import { r7ScienceBack } from './release-7/r7_science_back'
import { r7ScienceFace } from './release-7/r7_science_face'
import { r7SpiritBack } from './release-7/r7_spirit_back'
import { r7SpiritFace } from './release-7/r7_spirit_face'
import { r8BigSpread } from './release-8/r8_big_spread'
import { r8BigWhole } from './release-8/r8_big_whole'
import { r8DSpread } from './release-8/r8_d_spread'
import { r8DWhole } from './release-8/r8_d_whole'
import { r8HueSpread } from './release-8/r8_hue_spread'
import { r8HueWhole } from './release-8/r8_hue_whole'
import { r8Jumbo, r8JumboSimple } from './release-8/r8_jumbo'
import { r8MetaAngles } from './release-8/r8_meta_angles'
import { r8MetaColors } from './release-8/r8_meta_colors'
import { r9LaserSpread } from './release-9/r9-laser-spread'
import { r9LaserWhole } from './release-9/r9-laser-whole'
import { r9HueSpread } from './release-9/r9_hue_spread'
import { r9HueWhole } from './release-9/r9_hue_whole'
import { chainOfBeing } from './routes/chain-of-being'
import { circleDots } from './routes/circle-dots'
import { circleGraph } from './routes/circle-graph'
import { colorTest } from './routes/color-test'
import { fields } from './routes/fields'
import { r1 } from './routes/flyers/r1'
import { perlin } from './routes/perlin'
import { splitOldBack } from './routes/split-old-back'
import { splitOldFront } from './routes/split-old-front'
import { splitYoungBack } from './routes/split-young-back'
import { splitYoungFront } from './routes/split-young-front'
import { split2OldBack } from './routes/split2-old-back'
import { split2OldFront } from './routes/split2-old-front'
import { split2YoungBack } from './routes/split2-young-back'
import { split2YoungFront } from './routes/split2-young-front'
import { tarotDots } from './routes/tarot-dots'
import { tarotGraph } from './routes/tarot-graph'
import { terrain } from './routes/terrain'
import { wave } from './routes/wave'
import './style.css'

document.body.style.backgroundColor = bgColor
document.title = document.location.hash.substring(1) ?? 'learning cards'

const r11DrawFns = (drawFns: ((canvas: HTMLCanvasElement) => void)[]): void => {
  document.body.style.backgroundColor = '#EEE'
  document.body.style.padding = '50px'
  for (const drawFn of drawFns) {
    const canvas = document.createElement('canvas')
    canvas.style.margin = `${50 - BLEED}px`
    canvas.style.display = 'inline-block'
    canvas.style.borderRadius = '100px'
    document.body.appendChild(canvas)
    drawFn(canvas)
  }
}

const r10DrawArgs = <Args>(
  drawFns: ((canvas: HTMLCanvasElement, args: Args) => void)[],
  args: Args,
): void => {
  document.body.style.backgroundColor = '#EEE'
  document.body.style.padding = '50px'
  for (const drawFn of drawFns) {
    const canvas = document.createElement('canvas')
    canvas.style.margin = `${50 - BLEED}px`
    canvas.style.display = 'inline-block'
    canvas.style.borderRadius = '100px'
    document.body.appendChild(canvas)
    drawFn(canvas, args)
  }
}

const r7Index = (drawFn: typeof r7TimesTable, count: number): void => {
  document.body.style.backgroundColor = '#EEE'
  document.body.style.padding = '50px'
  for (let i = 0; i < count; i++) {
    const canvas = document.createElement('canvas')
    canvas.style.margin = `${50 - BLEED}px`
    canvas.style.display = 'inline-block'
    canvas.style.borderRadius = '100px'
    document.body.appendChild(canvas)
    drawFn(canvas, i, count)
  }
}

const r7Range = (
  drawFn: typeof r7ScienceFace,
  start: number,
  end: number,
): void => {
  document.body.style.backgroundColor = '#EEE'
  document.body.style.padding = '50px'
  const next: (x: number) => number = start < end ? (x) => x + 1 : (x) => x - 1
  const diff = Math.abs(start - end)
  const max = Math.max(start, end)
  let n = start
  for (let i = 0; i <= diff; i++) {
    const canvas = document.createElement('canvas')
    canvas.style.margin = `${50 - BLEED}px`
    canvas.style.display = 'inline-block'
    canvas.style.borderRadius = '100px'
    document.body.appendChild(canvas)
    drawFn(canvas, n, max, false)
    n = next(n)
  }
}

const r7List = (drawFn: typeof r7ScienceFace, list: number[]): void => {
  document.body.style.backgroundColor = '#EEE'
  document.body.style.padding = '50px'
  list.forEach((n) => {
    const canvas = document.createElement('canvas')
    canvas.style.margin = `${50 - BLEED}px`
    canvas.style.display = 'inline-block'
    canvas.style.borderRadius = '100px'
    document.body.appendChild(canvas)
    drawFn(canvas, n, n, false)
  })
}

const r6Advanced = (
  drawFn: typeof r5AdvancedFace,
  init: number,
  limit: number,
): void => {
  document.body.style.backgroundColor = '#EEE'
  document.body.style.padding = '50px'
  for (let i = init; i <= limit; i++) {
    const canvas = document.createElement('canvas')
    canvas.style.margin = `${50 - BLEED}px`
    canvas.style.display = 'inline-block'
    canvas.style.borderRadius = '100px'
    document.body.appendChild(canvas)
    drawFn(canvas, i, limit, false)
  }
}

const r5Advanced = (
  drawFn: typeof r5AdvancedFace,
  init: number,
  limit: number,
): void => {
  document.body.style.backgroundColor = '#EEE'
  document.body.style.padding = '50px'
  for (let i = init; i <= limit; i++) {
    const canvas = document.createElement('canvas')
    canvas.style.margin = `${50 - BLEED}px`
    canvas.style.display = 'inline-block'
    canvas.style.borderRadius = '100px'
    document.body.appendChild(canvas)
    drawFn(canvas, i, limit, false)
  }
}

const r4Advanced = (drawFn: typeof r4AdvancedFace): void => {
  document.body.style.backgroundColor = '#EEE'
  document.body.style.padding = '50px'
  for (let i = 0, l = 22; i <= l; i++) {
    const canvas = document.createElement('canvas')
    canvas.style.margin = `${50 - BLEED}px`
    canvas.style.display = 'inline-block'
    canvas.style.borderRadius = '100px'
    document.body.appendChild(canvas)
    drawFn(canvas, i, l, false)
  }
}

const r3Advanced = (drawFn: typeof advancedBack): void => {
  document.body.style.backgroundColor = '#EEE'
  document.body.style.padding = '50px'
  for (let i = 0, l = 13; i <= l; i++) {
    const canvas = document.createElement('canvas')
    canvas.style.margin = `${50 - BLEED}px`
    canvas.style.display = 'inline-block'
    canvas.style.borderRadius = '100px'
    document.body.appendChild(canvas)
    drawFn(canvas, i, l)
  }
}

const r3Intro = (drawFn: typeof advancedBack): void => {
  document.body.style.backgroundColor = '#EEE'
  document.body.style.padding = '50px'
  for (let i = 1, l = 9; i <= l; i++) {
    const canvas = document.createElement('canvas')
    canvas.style.margin = `${50 - BLEED}px`
    canvas.style.display = 'inline-block'
    canvas.style.borderRadius = '1000px'
    document.body.appendChild(canvas)
    drawFn(canvas, i, l)
  }
}

switch (document.location.hash) {
  case '#color-test': {
    const canvas = document.createElement('canvas')
    document.body.appendChild(canvas)
    colorTest(canvas)
    break
  }
  case '#fields': {
    const canvas = document.createElement('canvas')
    document.body.appendChild(canvas)
    fields(canvas)
    break
  }
  case '#terrain': {
    document.body.style.backgroundColor = '#EEE'
    document.body.style.padding = '300px'
    const canvas = document.createElement('canvas')
    canvas.style.margin = '300px'
    canvas.style.display = 'inline-block'
    canvas.style.borderRadius = '50px'
    document.body.appendChild(canvas)
    terrain(canvas)
    break
  }
  case '#wave': {
    document.body.style.backgroundColor = '#EEE'
    document.body.style.padding = '300px'
    const canvas = document.createElement('canvas')
    canvas.style.margin = '300px'
    canvas.style.display = 'inline-block'
    canvas.style.borderRadius = '50px'
    document.body.appendChild(canvas)
    wave(canvas)
    break
  }
  case '#perlin': {
    document.body.style.backgroundColor = '#EEE'
    document.body.style.padding = '300px'
    const canvas = document.createElement('canvas')
    canvas.style.margin = '300px'
    canvas.style.display = 'inline-block'
    // canvas.style.borderRadius = '50px'
    document.body.appendChild(canvas)
    perlin(canvas)
    break
  }
  case '#flyers/r1': {
    document.body.style.backgroundColor = '#EEE'
    document.body.style.padding = '50px'
    for (let i = 0, l = 11; i <= l; i++) {
      const canvas = document.createElement('canvas')
      canvas.style.margin = `${50 - BLEED}px`
      canvas.style.display = 'inline-block'
      document.body.appendChild(canvas)
      r1(canvas, i, l)
    }
    break
  }
  case '#chain-of-being': {
    chainOfBeing()
    break
  }
  case '#tarot-graph': {
    const canvas = document.createElement('canvas')
    document.body.appendChild(canvas)
    const hash = document.location.hash.substring(1) || undefined
    const hashN = hash ? Number(hash) : NaN
    const n = Number.isFinite(hashN) ? hashN : 12
    tarotGraph(canvas, n, 20)
    break
  }
  case '#tarot-dots': {
    const canvas = document.createElement('canvas')
    document.body.appendChild(canvas)
    const hash = document.location.hash.substring(1) || undefined
    const hashN = hash ? Number(hash) : NaN
    const n = Number.isFinite(hashN) ? hashN : 12
    tarotDots(canvas, n, 20)
    break
  }
  case '#tarot-graph-spread': {
    document.body.style.backgroundColor = '#EEE'
    document.body.style.padding = '50px'
    for (let i = 0, l = 20; i <= l; i++) {
      const canvas = document.createElement('canvas')
      canvas.style.margin = '50px'
      canvas.style.display = 'inline-block'
      canvas.style.borderRadius = '50px'
      document.body.appendChild(canvas)
      tarotGraph(canvas, i, l)
    }
    break
  }
  case '#tarot-dots-spread': {
    document.body.style.backgroundColor = '#EEE'
    document.body.style.padding = '50px'
    for (let i = 0, l = 20; i <= l; i++) {
      const canvas = document.createElement('canvas')
      canvas.style.margin = '50px'
      canvas.style.display = 'inline-block'
      canvas.style.borderRadius = '50px'
      document.body.appendChild(canvas)
      tarotDots(canvas, i, l)
    }
    break
  }
  case '#circle-graph-spread': {
    document.body.style.backgroundColor = '#EEE'
    document.body.style.padding = '50px'
    for (let i = 0, l = 20; i <= l; i++) {
      const canvas = document.createElement('canvas')
      canvas.style.margin = '50px'
      canvas.style.display = 'inline-block'
      canvas.style.borderRadius = '1000px'
      document.body.appendChild(canvas)
      circleGraph(canvas, i, l)
    }
    break
  }
  case '#circle-dots-spread': {
    document.body.style.backgroundColor = '#EEE'
    document.body.style.padding = '50px'
    for (let i = 0, l = 20; i <= l; i++) {
      const canvas = document.createElement('canvas')
      canvas.style.margin = '50px'
      canvas.style.display = 'inline-block'
      canvas.style.borderRadius = '1000px'
      document.body.appendChild(canvas)
      circleDots(canvas, i, l)
    }
    break
  }
  case '#split-young-front': {
    document.body.style.backgroundColor = '#EEE'
    document.body.style.padding = '50px'
    for (let i = 0, l = 10; i <= l; i++) {
      const canvas = document.createElement('canvas')
      canvas.style.margin = '50px'
      canvas.style.display = 'inline-block'
      canvas.style.borderRadius = '1000px'
      document.body.appendChild(canvas)
      splitYoungFront(canvas, i, l)
    }
    break
  }
  case '#split-young-back': {
    document.body.style.backgroundColor = '#EEE'
    document.body.style.padding = '50px'
    for (let i = 0, l = 10; i <= l; i++) {
      const canvas = document.createElement('canvas')
      canvas.style.margin = '50px'
      canvas.style.display = 'inline-block'
      canvas.style.borderRadius = '1000px'
      document.body.appendChild(canvas)
      splitYoungBack(canvas, i, l)
    }
    break
  }
  case '#split-old-front': {
    document.body.style.backgroundColor = '#EEE'
    document.body.style.padding = '50px'
    for (let i = 0, l = 20; i <= l; i++) {
      const canvas = document.createElement('canvas')
      canvas.style.margin = '50px'
      canvas.style.display = 'inline-block'
      canvas.style.borderRadius = '1000px'
      document.body.appendChild(canvas)
      splitOldFront(canvas, i, l)
    }
    break
  }
  case '#split-old-back': {
    document.body.style.backgroundColor = '#EEE'
    document.body.style.padding = '50px'
    for (let i = 0, l = 20; i <= l; i++) {
      const canvas = document.createElement('canvas')
      canvas.style.margin = '50px'
      canvas.style.display = 'inline-block'
      canvas.style.borderRadius = '1000px'
      document.body.appendChild(canvas)
      splitOldBack(canvas, i, l)
    }
    break
  }
  case '#split2-young-front': {
    document.body.style.backgroundColor = '#EEE'
    document.body.style.padding = '50px'
    for (let i = 1, l = 10; i <= l; i++) {
      const canvas = document.createElement('canvas')
      canvas.style.margin = '50px'
      canvas.style.display = 'inline-block'
      canvas.style.borderRadius = '50px'
      document.body.appendChild(canvas)
      split2YoungFront(canvas, i, l)
    }
    break
  }
  case '#split2-young-back': {
    document.body.style.backgroundColor = '#EEE'
    document.body.style.padding = '50px'
    for (let i = 1, l = 10; i <= l; i++) {
      const canvas = document.createElement('canvas')
      canvas.style.margin = '50px'
      canvas.style.display = 'inline-block'
      canvas.style.borderRadius = '50px'
      document.body.appendChild(canvas)
      split2YoungBack(canvas, i, l)
    }
    break
  }
  case '#split2-old-front': {
    document.body.style.backgroundColor = '#EEE'
    document.body.style.padding = '50px'
    for (let i = 0, l = 20; i <= l; i++) {
      const canvas = document.createElement('canvas')
      canvas.style.margin = '50px'
      canvas.style.display = 'inline-block'
      canvas.style.borderRadius = '50px'
      document.body.appendChild(canvas)
      split2OldFront(canvas, i, l)
    }
    break
  }
  case '#split2-old-back': {
    document.body.style.backgroundColor = '#EEE'
    document.body.style.padding = '50px'
    for (let i = 0, l = 20; i <= l; i++) {
      const canvas = document.createElement('canvas')
      canvas.style.margin = '50px'
      canvas.style.display = 'inline-block'
      canvas.style.borderRadius = '50px'
      document.body.appendChild(canvas)
      split2OldBack(canvas, i, l)
    }
    break
  }
  case '#r1-elementary-face-zero': {
    document.body.style.backgroundColor = '#EEE'
    document.body.style.padding = '50px'
    const i = 0
    const l = 12
    const canvas = document.createElement('canvas')
    canvas.style.margin = `${50 - BLEED}px`
    canvas.style.display = 'inline-block'
    canvas.style.borderRadius = '100px'
    document.body.appendChild(canvas)
    elementaryFace(canvas, i, l)
    break
  }
  case '#r1-elementary-face': {
    document.body.style.backgroundColor = '#EEE'
    document.body.style.padding = '50px'
    for (let i = 0, l = 12; i <= l; i++) {
      const canvas = document.createElement('canvas')
      canvas.style.margin = `${50 - BLEED}px`
      canvas.style.display = 'inline-block'
      canvas.style.borderRadius = '100px'
      document.body.appendChild(canvas)
      elementaryFace(canvas, i, l)
    }
    break
  }
  case '#r1-elementary-back': {
    document.body.style.backgroundColor = '#EEE'
    document.body.style.padding = '50px'
    for (let i = 0, l = 12; i <= l; i++) {
      const canvas = document.createElement('canvas')
      canvas.style.margin = `${50 - BLEED}px`
      canvas.style.display = 'inline-block'
      canvas.style.borderRadius = '100px'
      document.body.appendChild(canvas)
      elementaryBack(canvas, i, l)
    }
    break
  }
  case '#r1-elementary': {
    document.body.style.backgroundColor = '#EEE'
    document.body.style.padding = '50px'
    for (let i = 0, l = 12; i <= l; i++) {
      {
        const canvas = document.createElement('canvas')
        canvas.style.margin = `${120 - BLEED}px`
        canvas.style.marginRight = '0px'
        canvas.style.display = 'inline-block'
        canvas.style.borderRadius = '100px'
        document.body.appendChild(canvas)
        elementaryFace(canvas, i, l)
      }
      {
        const canvas = document.createElement('canvas')
        canvas.style.margin = `${120 - BLEED}px`
        canvas.style.marginLeft = '0px'
        canvas.style.display = 'inline-block'
        canvas.style.borderRadius = '100px'
        document.body.appendChild(canvas)
        elementaryBack(canvas, i, l)
      }
    }
    break
  }
  case '#r1-beginner-face': {
    document.body.style.backgroundColor = '#EEE'
    document.body.style.padding = '50px'
    for (let i = 1, l = 10; i <= l; i++) {
      const canvas = document.createElement('canvas')
      canvas.style.margin = `${50 - BLEED}px`
      canvas.style.display = 'inline-block'
      canvas.style.borderRadius = '100px'
      document.body.appendChild(canvas)
      beginnerFace(canvas, i, l)
    }
    break
  }
  case '#r1-beginner-back': {
    document.body.style.backgroundColor = '#EEE'
    document.body.style.padding = '50px'
    for (let i = 1, l = 10; i <= l; i++) {
      const canvas = document.createElement('canvas')
      canvas.style.margin = `${50 - BLEED}px`
      canvas.style.display = 'inline-block'
      canvas.style.borderRadius = '100px'
      document.body.appendChild(canvas)
      beginnerBack(canvas, i, l)
    }
    break
  }
  case '#r2-advanced': {
    document.body.style.backgroundColor = '#EEE'
    document.body.style.padding = '50px'
    for (let i = 0, l = 13; i <= l; i++) {
      {
        const canvas = document.createElement('canvas')
        canvas.style.margin = `${120 - BLEED}px`
        canvas.style.marginRight = '0px'
        canvas.style.display = 'inline-block'
        canvas.style.borderRadius = '100px'
        document.body.appendChild(canvas)
        advancedBack(canvas, i, l)
      }
      {
        const canvas = document.createElement('canvas')
        canvas.style.margin = `${120 - BLEED}px`
        canvas.style.marginLeft = '0px'
        canvas.style.display = 'inline-block'
        canvas.style.borderRadius = '100px'
        document.body.appendChild(canvas)
        advancedFace(canvas, i, l)
      }
    }
    break
  }
  case '#r2-advanced-face-zero': {
    document.body.style.backgroundColor = '#EEE'
    document.body.style.padding = '50px'
    const i = 0
    const l = 13
    const canvas = document.createElement('canvas')
    canvas.style.display = 'inline-block'
    canvas.style.borderRadius = '100px'
    document.body.appendChild(canvas)
    advancedFace(canvas, i, l)
    break
  }
  case '#r2-advanced-face': {
    document.body.style.backgroundColor = '#EEE'
    document.body.style.padding = '50px'
    for (let i = 0, l = 13; i <= l; i++) {
      const canvas = document.createElement('canvas')
      canvas.style.margin = `${50 - BLEED}px`
      canvas.style.display = 'inline-block'
      canvas.style.borderRadius = '100px'
      document.body.appendChild(canvas)
      advancedFace(canvas, i, l)
    }
    break
  }
  case '#r2-advanced-back': {
    document.body.style.backgroundColor = '#EEE'
    document.body.style.padding = '50px'
    for (let i = 0, l = 13; i <= l; i++) {
      const canvas = document.createElement('canvas')
      canvas.style.margin = `${50 - BLEED}px`
      canvas.style.display = 'inline-block'
      canvas.style.borderRadius = '100px'
      document.body.appendChild(canvas)
      advancedBack(canvas, i, l)
    }
    break
  }
  case '#r2-intro': {
    document.body.style.backgroundColor = '#EEE'
    document.body.style.padding = '50px'
    for (let i = 1, l = 10; i <= l; i++) {
      {
        const canvas = document.createElement('canvas')
        canvas.style.margin = `${120 - BLEED}px`
        canvas.style.marginRight = '0px'
        canvas.style.display = 'inline-block'
        canvas.style.borderRadius = '1000px'
        document.body.appendChild(canvas)
        introFace(canvas, i, l)
      }
      {
        const canvas = document.createElement('canvas')
        canvas.style.margin = `${120 - BLEED}px`
        canvas.style.marginLeft = '0px'
        canvas.style.display = 'inline-block'
        canvas.style.borderRadius = '1000px'
        document.body.appendChild(canvas)
        introBack(canvas, i, l)
      }
    }
    break
  }
  case '#r2-intro-face': {
    document.body.style.backgroundColor = '#EEE'
    document.body.style.padding = '50px'
    for (let i = 1, l = 10; i <= l; i++) {
      const canvas = document.createElement('canvas')
      canvas.style.margin = `${50 - BLEED}px`
      canvas.style.display = 'inline-block'
      canvas.style.borderRadius = '1000px'
      document.body.appendChild(canvas)
      introFace(canvas, i, l)
    }
    break
  }
  case '#r2-intro-back': {
    document.body.style.backgroundColor = '#EEE'
    document.body.style.padding = '50px'
    for (let i = 1, l = 10; i <= l; i++) {
      const canvas = document.createElement('canvas')
      canvas.style.margin = `${50 - BLEED}px`
      canvas.style.display = 'inline-block'
      canvas.style.borderRadius = '1000px'
      document.body.appendChild(canvas)
      introBack(canvas, i, l)
    }
    break
  }
  case '#r3-advanced-face': {
    r3Advanced(r3AdvancedFace)
    break
  }
  case '#r3-advanced-back': {
    r3Advanced(r3AdvancedBack)
    break
  }
  case '#r3-intro-face': {
    r3Intro(r3IntroFace)
    break
  }
  case '#r3-intro-back': {
    r3Intro(r3IntroBack)
    break
  }
  case '#r4-face': {
    r4Advanced(r4AdvancedFace)
    break
  }
  case '#r4-back': {
    r4Advanced(r4AdvancedBack)
    break
  }
  case '#r5-face': {
    r5Advanced(r5AdvancedFace, 0, 14)
    break
  }
  case '#r5-back': {
    r5Advanced(r5AdvancedBack, 0, 14)
    break
  }
  case '#r5-d-face': {
    r5Advanced(r5DimensionFace, 1, 6)
    break
  }
  case '#r5-d-back': {
    r5Advanced(r5DimensionBack, 1, 6)
    break
  }
  case '#r6-face': {
    r6Advanced(r6AdvancedFace, 0, 14)
    break
  }
  case '#r6-back': {
    r6Advanced(r6AdvancedBack, 0, 14)
    break
  }
  case '#r6-face-back': {
    r6Advanced(r6AdvancedFaceBack, 0, 14)
    break
  }
  case '#r6-back-back': {
    r6Advanced(r6AdvancedBackBack, 0, 14)
    break
  }
  case '#r7-science-face': {
    r7Range(r7ScienceFace, 0, 14)
    break
  }
  case '#r7-science-back': {
    r7Range(r7ScienceBack, 0, 14)
    break
  }
  case '#r7-spirit-face': {
    r7Range(r7SpiritFace, 0, 14)
    break
  }
  case '#r7-spirit-back': {
    r7Range(r7SpiritBack, 0, 14)
    break
  }
  case '#r7-big-spirit-face': {
    r7List(r7BigSpiritFace, [47, 48, 359, 360])
    break
  }
  case '#r7-big-spirit-back': {
    r7List(r7BigSpiritBack, [47, 48, 359, 360])
    break
  }
  case '#r7-big-face': {
    // 360 = highly composite number
    // 1, 2, 4, 6, 12, 24, 36, 48, 60, 120, 180, 240, 360
    r7List(r7BigFace, [47, 48, 359, 360])
    break
  }
  case '#r7-playingcards': {
    const init = [24, 35, 54]
    const grow = 2
    const count = 4
    // diamond
    // club
    // heart
    // spade
    for (let i = 0; i < count; i++) {
      r7List(
        r7BigFace,
        init.map((v) => v + i * grow),
      )
    }
    break
  }
  case '#r7-big-back': {
    r7List(r7BigBack, [47, 48, 359, 360])
    break
  }
  case '#r7-d-face': {
    r7Range(r7DimensionFace, 1, 7)
    break
  }
  case '#r7-d-back': {
    r7Range(r7DimensionBack, 1, 7)
    break
  }
  case '#r7-table-face': {
    r7Index(r7TimesTable, 4)
    break
  }
  case '#r7-table-back': {
    r7Index(r7TimesTableBack, 4)
    break
  }
  case '#r7-info-angles': {
    r7Index(r7InfoAngles, 1)
    break
  }
  case '#r7-info-colors': {
    r7Index(r7InfoColors, 1)
    break
  }
  case '#r7-info-colors-2': {
    r7Index(r7InfoColors2, 1)
    break
  }
  case '#r8-hue-whole': {
    r7Range(r8HueWhole, 0, 14)
    break
  }
  case '#r8-hue-spread': {
    r7Range(r8HueSpread, 0, 14)
    break
  }
  case '#r8-big-whole': {
    // r7List(r8BigWhole, [24, 48, 360, 23, 47, 359])
    r7List(r8BigWhole, [11, 12, 23, 24, 47, 48, 359, 360])
    break
  }
  case '#r8-big-spread': {
    // r7List(r8BigSpread, [24, 48, 360, 23, 47, 359])
    r7List(r8BigSpread, [11, 12, 23, 24, 47, 48, 359, 360])
    break
  }
  case '#r8-d-whole': {
    r7Range(r8DWhole, 1, 7)
    break
  }
  case '#r8-d-spread': {
    r7Range(r8DSpread, 1, 7)
    break
  }
  case '#r8-meta': {
    r7Index(r8MetaColors, 1)
    r7Index(r8MetaAngles, 1)
    break
  }
  case '#r8-jumbo': {
    r7Range(r8Jumbo, 0, 10)
    break
  }
  case '#r8-jumbo-simple': {
    r7Range(r8JumboSimple, 0, 10)
    break
  }
  case '#r9-laser-whole': {
    r7List(r9LaserWhole, [23, 24, 47, 48, 359, 360].reverse())
    r7Range(r9LaserWhole, 12, 0)
    // r7List(r9LaserWhole, [12, 24, 48, 360])
    break
  }
  case '#r9-laser-spread': {
    r7List(r9LaserSpread, [23, 24, 47, 48, 359, 360].reverse())
    r7Range(r9LaserSpread, 12, 0)
    // r7List(r9LaserSpread, [12, 24, 48, 360])
    break
  }
  case '#r9-hue-whole': {
    r7Range(r9HueWhole, 0, 24)
    r7List(r9HueWhole, [359, 360])
    break
  }
  case '#r9-hue-spread': {
    r7Range(r9HueSpread, 0, 24)
    r7List(r9HueSpread, [359, 360])
    break
  }
  case '#r10-dark-swatch': {
    r7Range(r10DarkSwatch, 0, 24)
    r7List(r10DarkSwatch, [47, 48])
    r7List(r10DarkSwatch, [359, 360])
    r7List(r10DarkSwatch, [Infinity])
    break
  }
  case '#r10-dark-whole': {
    r7Range(r10DarkWhole, 0, 24)
    r7List(r10DarkWhole, [47, 48])
    r7List(r10DarkWhole, [359, 360])
    r7List(r10DarkWhole, [Infinity])
    break
  }
  case '#r10-light-spread': {
    r7Range(r10LightSpread, 0, 24)
    r7List(r10LightSpread, [47, 48])
    // r7List(r10LightSpread, [359, 360])
    r7List(r10LightSpread, [Infinity])
    break
  }
  case '#r10-light-text': {
    r7Range(r10LightText, 0, 24)
    r7List(r10LightText, [47, 48])
    // r7List(r10LightText, [359, 360])
    r7List(r10LightText, [Infinity])
    break
  }
  case '#r10-table-d': {
    r7Index(r10TableD, 1)
    break
  }
  case '#r10-table-spread': {
    r7Index(r10TableSpread, 1)
    break
  }
  case '#r10-colors': {
    r10DrawArgs([r10ColorsWheel, r10ColorsSegment], {
      saturation: 1,
      brightness: 1,
    })
    r10DrawArgs([r10ColorsWheel, r10ColorsSegment], {
      saturation: 0.9,
      brightness: 0.9,
    })
    r10DrawArgs([r10ColorsWheel, r10ColorsSegment], {
      saturation: 0.75,
      brightness: 0.92,
    })
    r10DrawArgs([r10ColorsWheel, r10ColorsSegment], {
      saturation: 0.6,
      brightness: 0.95,
    })
    r10DrawArgs([r10ColorsWheel, r10ColorsSegment], {
      saturation: 0.42,
      brightness: 0.99,
    })
    break
  }
  case '#r11-dark-swatch': {
    r7Range(r11DarkSwatch, 0, 24)
    // r7List(r11DarkSwatch, [47, 48])
    r7List(r11DarkSwatch, [359, 360])
    r7List(r11DarkSwatch, [Infinity])
    break
  }
  case '#r11-dark-whole': {
    r7Range(r11DarkWhole, 0, 24)
    // r7List(r11DarkWhole, [47, 48])
    r7List(r11DarkWhole, [359, 360])
    r7List(r11DarkWhole, [Infinity])
    break
  }
  case '#r11-light-text': {
    r7Range(r11LightText, 0, 24)
    // r7List(r11LightText, [47, 48])
    r7List(r11LightText, [359, 360])
    r7List(r11LightText, [Infinity])

    /**
     * At 359+ -> infinitely compressible
     *            just a filled disc — a giant dot
     *
     *   information|complexity increases each n
     *   until at some point,
     *   it drowns in the resolution
     *   fuzzes out and becomes infinite
     *
     *   when there is all thing everywhere
     *    everything cancels out (light) or drowns out (ink)
     *
     */
    break
  }
  case '#r11-light-spread': {
    r7Range(r11LightSpread, 0, 24)
    // r7List(r11LightSpread, [47, 48])
    r7List(r11LightSpread, [359, 360])
    r7List(r11LightSpread, [Infinity])

    // r7List(r11LightSpread, [360])

    /**
     * The sticks and the stones
     *    2+ lines        1 dots
     *
     *
     * Eco herbiage
     *   each card a unique fingerprint
     *   raw natural chaos of plant pulp
     */
    break
  }
  case '#r11-colors': {
    r11DrawFns([r11ColorsSpace])
    r10DrawArgs([r11ColorsRings], {
      saturation: 0.9,
      brightness: 0.9,
    })
    r10DrawArgs([r11ColorsSegment], {
      saturation: 0.9,
      brightness: 0.9,
    })
    r10DrawArgs([r11bColorsSegment], {
      saturation: 0.9,
      brightness: 0.9,
    })
    r10DrawArgs([r11ColorsSegment], {
      saturation: 1,
      brightness: 1,
    })
    r10DrawArgs([r11ColorsSegment], {
      saturation: 0.9,
      brightness: 0.9,
    })
    r10DrawArgs([r11ColorsSegment], {
      saturation: 0.75,
      brightness: 0.92,
    })
    r10DrawArgs([r11ColorsSegment], {
      saturation: 0.6,
      brightness: 0.95,
    })
    r10DrawArgs([r11ColorsSegment], {
      saturation: 0.42,
      brightness: 0.99,
    })
    // const r11SwatchColor = getSwatchColor(0, 1)
    // r10DrawArgs([r11ColorsSegment], {
    //   saturation: r11SwatchColor.saturation,
    //   brightness: r11SwatchColor.brightness,
    // })
    break
  }
  case '#r11b-dark-swatch': {
    r7Range(r11bDarkSwatch, 0, 24)
    // r7List(r11bDarkSwatch, [47, 48])
    r7List(r11bDarkSwatch, [359, 360])
    r7List(r11bDarkSwatch, [Infinity])
    break
  }
  case '#r11b-dark-whole': {
    r7Range(r11bDarkWhole, 0, 24)
    // r7List(r11bDarkWhole, [47, 48])
    r7List(r11bDarkWhole, [359, 360])
    r7List(r11bDarkWhole, [Infinity])
    break
  }
  case '#r11b-light-text': {
    r7Range(r11bLightText, 0, 24)
    // r7List(r11bLightText, [47, 48])
    r7List(r11bLightText, [359, 360])
    r7List(r11bLightText, [Infinity])
    break
  }
  case '#r11b-light-spread': {
    r7Range(r11bLightSpread, 0, 24)
    // r7List(r11bLightSpread, [47, 48])
    r7List(r11bLightSpread, [359, 360])
    r7List(r11bLightSpread, [Infinity])
    break
  }
  case '#r11b-colors': {
    r11DrawFns([r11bColorsSpace])
    r10DrawArgs([r11bColorsSegment], {
      saturation: 1,
      brightness: 1,
    })
    break
  }
  default: {
    document.title = '# not found'
    break
  }
}

// Shift + D = Download
let hasDownloaded = false
document.addEventListener('keydown', async (e) => {
  if (e.key === 'D' && !hasDownloaded) {
    hasDownloaded = true
    const canvases = Array.from(document.getElementsByTagName('canvas'))
    let i = 0
    for (const canvas of canvases) {
      void (await downloadCanvas(canvas, i))
      if (e.ctrlKey) return // only download first
      i++
    }
  }
})

const downloadCanvas = (canvas: HTMLCanvasElement, i: number): Promise<void> =>
  new Promise((resolve) =>
    canvas.toBlob((blob) => {
      if (blob === null) return
      const a = window.document.createElement('a')
      const url = window.URL.createObjectURL(blob)
      a.href = url
      a.download = `${document.title} (${i})`
      document.body.appendChild(a)
      a.click()
      document.body.removeChild(a)
      window.URL.revokeObjectURL(url)
      setTimeout(resolve, 100)
      // resolve()
    }),
  )
