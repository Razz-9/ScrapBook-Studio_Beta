// Scrapbook element definitions and creation utilities
import {
  Canvas as FabricCanvas,
  Text as FabricText,
  Rect as FabricRect,
  Circle as FabricCircle,
  Polygon as FabricPolygon,
  Group as FabricGroup
} from 'fabric'

export type ElementType = 'polaroid' | 'photo-card' | 'sticker' | 'frame' | 'decoration'

export interface ScrapbookElement {
  id: string
  name: string
  type: ElementType
  emoji: string
  category: 'frames' | 'stickers' | 'decorations'
}

// Frame definitions
export const FRAMES: ScrapbookElement[] = [
  {
    id: 'polaroid',
    name: 'Polaroid Frame',
    type: 'polaroid',
    emoji: '📷',
    category: 'frames'
  },
  {
    id: 'photo-card',
    name: 'Photo Card',
    type: 'photo-card',
    emoji: '📸',
    category: 'frames'
  },
  {
    id: 'round-frame',
    name: 'Round Frame',
    type: 'frame',
    emoji: '⭕',
    category: 'frames'
  },
  {
    id: 'square-frame',
    name: 'Square Frame',
    type: 'frame',
    emoji: '◻️',
    category: 'frames'
  }
]

// Sticker definitions
export const STICKERS: ScrapbookElement[] = [
  {
    id: 'heart',
    name: 'Heart',
    type: 'sticker',
    emoji: '❤️',
    category: 'stickers'
  },
  {
    id: 'star',
    name: 'Star',
    type: 'sticker',
    emoji: '⭐',
    category: 'stickers'
  },
  {
    id: 'flower',
    name: 'Flower',
    type: 'sticker',
    emoji: '🌸',
    category: 'stickers'
  },
  {
    id: 'bow',
    name: 'Bow',
    type: 'sticker',
    emoji: '🎀',
    category: 'stickers'
  }
]

// Decoration definitions
export const DECORATIONS: ScrapbookElement[] = [
  {
    id: 'washi-tape',
    name: 'Washi Tape',
    type: 'decoration',
    emoji: '🎀',
    category: 'decorations'
  },
  {
    id: 'ribbon',
    name: 'Ribbon',
    type: 'decoration',
    emoji: '🎗️',
    category: 'decorations'
  },
  {
    id: 'paper-clip',
    name: 'Paper Clip',
    type: 'decoration',
    emoji: '📎',
    category: 'decorations'
  },
  {
    id: 'sparkle',
    name: 'Sparkle',
    type: 'decoration',
    emoji: '✨',
    category: 'decorations'
  }
]

// Create Polaroid frame
export function createPolaroidFrame(canvas: any, imageUrl?: string) {
  const group = new FabricGroup([], {
    left: 100,
    top: 100,
    selectable: true,
    evented: true
  })

  // White border/frame
  const frame = new FabricRect({
    width: 280,
    height: 340,
    fill: '#FFFBF7',
    stroke: '#E8DCD0',
    strokeWidth: 2,
    selectable: false,
    evented: false
  })

  // Image area
  const imageRect = new FabricRect({
    width: 260,
    height: 240,
    fill: '#F0F0F0',
    top: 20,
    left: 10,
    stroke: '#D0D0D0',
    strokeWidth: 1,
    selectable: false,
    evented: false
  })

  // Label text (bottom)
  const label = new FabricText('My Memory', {
    fontSize: 14,
    fill: '#666',
    textAlign: 'center',
    top: 280,
    left: 140,
    selectable: false,
    evented: false
  })

  group.addWithUpdate(frame)
  group.addWithUpdate(imageRect)
  group.addWithUpdate(label)

  return group
}

// Create text sticker
export function createTextSticker(canvas: any, text: string = 'New Sticker') {
  const sticker = new FabricText(text, {
    left: 50,
    top: 50,
    fontSize: 32,
    fill: '#FFB6D9',
    fontFamily: 'Courier',
    fontWeight: 'bold',
    angle: -15
  })

  return sticker
}

// Create shape decoration
export function createDecorativeShape(canvas: any, type: 'circle' | 'rect' | 'triangle', color: string = '#FFE5EC') {
  let shape

  if (type === 'circle') {
    shape = new FabricCircle({
      radius: 30,
      fill: color,
      stroke: '#FFB6D9',
      strokeWidth: 2,
      left: 100,
      top: 100
    })
  } else if (type === 'rect') {
    shape = new FabricRect({
      width: 80,
      height: 50,
      fill: color,
      stroke: '#FFB6D9',
      strokeWidth: 2,
      left: 100,
      top: 100,
      rx: 10,
      ry: 10
    })
  } else {
    // Triangle using polygon
    shape = new FabricPolygon(
      [
        { x: 0, y: 50 },
        { x: 50, y: 0 },
        { x: 100, y: 50 }
      ],
      {
        fill: color,
        stroke: '#FFB6D9',
        strokeWidth: 2,
        left: 100,
        top: 100
      }
    )
  }

  return shape
}

// Add emoji element
export function createEmojiElement(canvas: any, emoji: string) {
  const text = new FabricText(emoji, {
    left: 50,
    top: 50,
    fontSize: 60,
    selectable: true
  })

  return text
}

// Create line/tape decoration
export function createTapeLine(canvas: any, width: number = 200, color: string = '#FFD4E5') {
  const tape = new FabricRect({
    width,
    height: 30,
    fill: color,
    stroke: '#FFB6D9',
    strokeWidth: 1,
    opacity: 0.8,
    left: 50,
    top: 50,
    rx: 5,
    ry: 5
  })

  return tape
}

// Quick add to canvas
export function addElementToCanvas(canvas: any, element: any) {
  if (!canvas) return

  canvas.add(element)
  canvas.setActiveObject(element)
  canvas.renderAll()
}
