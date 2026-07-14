'use client'

import { Button } from '@/components/ui/button'
import { FRAMES, STICKERS, DECORATIONS, createPolaroidFrame, createTextSticker, createEmojiElement, createTapeLine, addElementToCanvas } from '@/lib/elements'

interface ElementPanelProps {
  canvas: any
  activeTab: string
}

export function ElementPanel({ canvas, activeTab }: ElementPanelProps) {
  const handleAddFrame = (frameId: string) => {
    if (!canvas) return

    // For now, add emoji representation of frames
    const emoji = FRAMES.find(f => f.id === frameId)?.emoji || '📷'
    const text = createEmojiElement(canvas, emoji)
    addElementToCanvas(canvas, text)
  }

  const handleAddSticker = (stickerEmoji: string) => {
    if (!canvas) return
    const emoji = createEmojiElement(canvas, stickerEmoji)
    addElementToCanvas(canvas, emoji)
  }

  const handleAddDecoration = (decorationType: string) => {
    if (!canvas) return

    let element

    if (decorationType === 'washi-tape') {
      element = createTapeLine(canvas, 200, '#FFD4E5')
    } else if (decorationType === 'ribbon') {
      element = createTapeLine(canvas, 150, '#FFB6D9')
    } else {
      const emoji = DECORATIONS.find(d => d.id === decorationType)?.emoji || '✨'
      element = createEmojiElement(canvas, emoji)
    }

    addElementToCanvas(canvas, element)
  }

  const handleAddText = () => {
    if (!canvas) return
    const text = createTextSticker(canvas, 'Click to edit')
    addElementToCanvas(canvas, text)
  }

  if (activeTab === 'frames') {
    return (
      <div className="grid grid-cols-2 gap-2 p-4">
        {FRAMES.map(frame => (
          <Button
            key={frame.id}
            variant="outline"
            size="sm"
            onClick={() => handleAddFrame(frame.id)}
            className="flex flex-col items-center gap-2 h-auto py-3"
          >
            <span className="text-2xl">{frame.emoji}</span>
            <span className="text-xs text-center">{frame.name}</span>
          </Button>
        ))}
      </div>
    )
  }

  if (activeTab === 'stickers') {
    return (
      <div className="grid grid-cols-2 gap-2 p-4">
        {STICKERS.map(sticker => (
          <Button
            key={sticker.id}
            variant="outline"
            size="sm"
            onClick={() => handleAddSticker(sticker.emoji)}
            className="flex flex-col items-center gap-2 h-auto py-3"
          >
            <span className="text-2xl">{sticker.emoji}</span>
            <span className="text-xs text-center">{sticker.name}</span>
          </Button>
        ))}
      </div>
    )
  }

  if (activeTab === 'text') {
    return (
      <div className="p-4 space-y-3">
        <Button
          onClick={handleAddText}
          className="w-full"
          variant="default"
        >
          Add Text Sticker
        </Button>
        <div className="grid grid-cols-2 gap-2">
          {['❤️', '⭐', '🎀', '✨'].map((emoji, idx) => (
            <Button
              key={idx}
              variant="outline"
              size="sm"
              onClick={() => handleAddSticker(emoji)}
              className="text-2xl h-12"
            >
              {emoji}
            </Button>
          ))}
        </div>
      </div>
    )
  }

  if (activeTab === 'backgrounds') {
    return (
      <div className="p-4 space-y-3">
        <p className="text-sm text-muted-foreground">Background colors:</p>
        <div className="grid grid-cols-3 gap-2">
          {['#FFFBF7', '#FFE5EC', '#F0F0F0', '#FFF5F7', '#FFFEF9', '#F5F5F5'].map(color => (
            <button
              key={color}
              onClick={() => {
                if (canvas) {
                  canvas.backgroundColor = color
                  canvas.renderAll()
                }
              }}
              className="w-full h-12 rounded-lg border-2 border-border hover:border-primary transition-all"
              style={{ backgroundColor: color }}
              title={color}
            />
          ))}
        </div>
      </div>
    )
  }

  if (activeTab === 'decorations') {
    return (
      <div className="grid grid-cols-2 gap-2 p-4">
        {DECORATIONS.map(decoration => (
          <Button
            key={decoration.id}
            variant="outline"
            size="sm"
            onClick={() => handleAddDecoration(decoration.id)}
            className="flex flex-col items-center gap-2 h-auto py-3"
          >
            <span className="text-2xl">{decoration.emoji}</span>
            <span className="text-xs text-center">{decoration.name}</span>
          </Button>
        ))}
      </div>
    )
  }

  return (
    <div className="p-4 text-sm text-muted-foreground">
      Select a category to add elements
    </div>
  )
}
