'use client'

import { useEditorStore } from '@/store/editorStore'
import { Button } from '@/components/ui/button'
import { Type, Image, Square } from 'lucide-react'

interface ElementToolsProps {
  canvas: any
}

export function ElementTools({ canvas }: ElementToolsProps) {
  const { pages, currentPageIndex } = useEditorStore()
  const currentPage = pages[currentPageIndex]

  const addText = () => {
    if (!canvas) return

    const text = new (window as any).fabric.Text('Click to edit', {
      left: 50,
      top: 50,
      fontSize: 24,
      fill: '#000000',
      fontFamily: 'Arial',
      editable: true,
    })

    canvas.add(text)
    canvas.setActiveObject(text)
    canvas.renderAll()
  }

  const addRectangle = () => {
    if (!canvas) return

    const rect = new (window as any).fabric.Rect({
      left: 50,
      top: 50,
      width: 200,
      height: 150,
      fill: 'transparent',
      stroke: '#FFB6D9',
      strokeWidth: 2,
    })

    canvas.add(rect)
    canvas.setActiveObject(rect)
    canvas.renderAll()
  }

  const deleteSelected = () => {
    if (!canvas) return

    const activeObject = canvas.getActiveObject()
    if (activeObject) {
      canvas.remove(activeObject)
      canvas.renderAll()
    }
  }

  return (
    <div className="flex gap-2 p-4 bg-card rounded-lg border border-border">
      <Button
        size="sm"
        variant="outline"
        onClick={addText}
        title="Add Text"
      >
        <Type className="w-4 h-4" />
      </Button>
      <Button
        size="sm"
        variant="outline"
        onClick={addRectangle}
        title="Add Frame"
      >
        <Square className="w-4 h-4" />
      </Button>
      <Button
        size="sm"
        variant="destructive"
        onClick={deleteSelected}
        title="Delete Selected"
      >
        Delete
      </Button>
    </div>
  )
}
