'use client'

import { Button } from '@/components/ui/button'
import { Undo2, Redo2, Trash2, Copy, Lock, Unlock } from 'lucide-react'
import { fabric } from 'fabric'

interface ToolbarProps {
  canvas: fabric.Canvas | null
  selectedElement: fabric.Object | null
  onUndo: () => void
  onRedo: () => void
  canUndo: boolean
  canRedo: boolean
}

export function Toolbar({
  canvas,
  selectedElement,
  onUndo,
  onRedo,
  canUndo,
  canRedo
}: ToolbarProps) {
  const handleDelete = () => {
    if (canvas && selectedElement) {
      canvas.remove(selectedElement)
      canvas.renderAll()
    }
  }

  const handleDuplicate = () => {
    if (canvas && selectedElement) {
      const cloned = fabric.util.object.clone(selectedElement.toObject())
      cloned.left = (cloned.left || 0) + 10
      cloned.top = (cloned.top || 0) + 10
      fabric.util.enlivenObjects([cloned], (objects) => {
        objects.forEach((obj) => canvas.add(obj))
        canvas.renderAll()
      })
    }
  }

  const handleLock = () => {
    if (selectedElement) {
      selectedElement.selectable = !selectedElement.selectable
      canvas?.renderAll()
    }
  }

  return (
    <div className="flex items-center gap-2 px-4 py-3 border-b border-border bg-card">
      <Button
        variant="outline"
        size="sm"
        onClick={onUndo}
        disabled={!canUndo}
        className="rounded-lg"
        title="Undo (Ctrl+Z)"
      >
        <Undo2 className="h-4 w-4" />
      </Button>

      <Button
        variant="outline"
        size="sm"
        onClick={onRedo}
        disabled={!canRedo}
        className="rounded-lg"
        title="Redo (Ctrl+Y)"
      >
        <Redo2 className="h-4 w-4" />
      </Button>

      <div className="w-px h-6 bg-border" />

      <Button
        variant="outline"
        size="sm"
        onClick={handleDuplicate}
        disabled={!selectedElement}
        className="rounded-lg"
        title="Duplicate (Ctrl+D)"
      >
        <Copy className="h-4 w-4" />
      </Button>

      <Button
        variant="outline"
        size="sm"
        onClick={handleDelete}
        disabled={!selectedElement}
        className="rounded-lg text-destructive hover:text-destructive"
        title="Delete (Del)"
      >
        <Trash2 className="h-4 w-4" />
      </Button>

      <Button
        variant="outline"
        size="sm"
        onClick={handleLock}
        disabled={!selectedElement}
        className="rounded-lg"
        title="Lock/Unlock"
      >
        {selectedElement?.selectable !== false ? (
          <Lock className="h-4 w-4" />
        ) : (
          <Unlock className="h-4 w-4" />
        )}
      </Button>
    </div>
  )
}
