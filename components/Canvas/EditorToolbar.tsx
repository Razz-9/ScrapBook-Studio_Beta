'use client'

import { useEffect, useState } from 'react'
import { Button } from '@/components/ui/button'
import { useEditorStore } from '@/store/editorStore'
import { motion } from 'framer-motion'

interface EditorToolbarProps {
  onAddPage: () => void
  onNavigatePrev: () => void
  onNavigateNext: () => void
  currentPageIndex: number
  totalPages: number
  onExport?: () => void
}

export function EditorToolbar({
  onAddPage,
  onNavigatePrev,
  onNavigateNext,
  currentPageIndex,
  totalPages,
  onExport
}: EditorToolbarProps) {
  const { undo, redo, isDirty, lastSavedAt } = useEditorStore()
  const [canUndo, setCanUndo] = useState(false)
  const [canRedo, setCanRedo] = useState(false)
  const [saveStatus, setSaveStatus] = useState<'saved' | 'saving' | 'unsaved'>('saved')
  const [timeSinceSave, setTimeSinceSave] = useState('just now')

  // Update undo/redo availability
  useEffect(() => {
    const state = useEditorStore.getState()
    setCanUndo(state.historyIndex > 0)
    setCanRedo(state.historyIndex < state.history.length - 1)
  }, [])

  // Update save status based on isDirty
  useEffect(() => {
    if (isDirty) {
      setSaveStatus('unsaved')
    } else {
      setSaveStatus('saved')
    }
  }, [isDirty])

  // Update time since save
  useEffect(() => {
    const interval = setInterval(() => {
      const elapsed = Date.now() - lastSavedAt
      const seconds = Math.floor(elapsed / 1000)
      const minutes = Math.floor(seconds / 60)

      if (seconds < 60) {
        setTimeSinceSave('just now')
      } else if (minutes < 60) {
        setTimeSinceSave(`${minutes}m ago`)
      } else {
        setTimeSinceSave('long ago')
      }
    }, 1000)

    return () => clearInterval(interval)
  }, [lastSavedAt])

  const handleUndo = () => {
    undo()
    const state = useEditorStore.getState()
    setCanUndo(state.historyIndex > 0)
    setCanRedo(state.historyIndex < state.history.length - 1)
  }

  const handleRedo = () => {
    redo()
    const state = useEditorStore.getState()
    setCanUndo(state.historyIndex > 0)
    setCanRedo(state.historyIndex < state.history.length - 1)
  }

  return (
    <div className="flex items-center justify-between gap-4 px-6 py-3 bg-background border-b border-border">
      {/* Left: Undo/Redo */}
      <div className="flex items-center gap-2">
        <Button
          variant="outline"
          size="sm"
          onClick={handleUndo}
          disabled={!canUndo}
          className="rounded-lg"
          title="Undo (Ctrl+Z)"
        >
          ↶ Undo
        </Button>

        <Button
          variant="outline"
          size="sm"
          onClick={handleRedo}
          disabled={!canRedo}
          className="rounded-lg"
          title="Redo (Ctrl+Y)"
        >
          ↷ Redo
        </Button>

        <div className="w-px h-6 bg-border" />

        {/* Save Status */}
        <motion.div
          animate={{
            opacity: saveStatus === 'unsaved' ? 1 : 0.7
          }}
          className="flex items-center gap-2 text-sm"
        >
          {saveStatus === 'unsaved' && (
            <>
              <div className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
              <span className="text-muted-foreground">Unsaved</span>
            </>
          )}
          {saveStatus === 'saved' && (
            <>
              <div className="w-2 h-2 rounded-full bg-emerald-500" />
              <span className="text-muted-foreground">Saved {timeSinceSave}</span>
            </>
          )}
        </motion.div>
      </div>

      {/* Center: Page Navigation */}
      <div className="flex items-center gap-3">
        <Button
          variant="outline"
          size="sm"
          onClick={onAddPage}
          className="rounded-lg"
        >
          ➕ Add Page
        </Button>

        <Button
          variant="outline"
          size="sm"
          onClick={onNavigatePrev}
          disabled={currentPageIndex === 0}
          className="rounded-lg"
        >
          ← Prev
        </Button>

        <span className="text-sm text-muted-foreground min-w-20 text-center">
          {currentPageIndex + 1} / {totalPages}
        </span>

        <Button
          variant="outline"
          size="sm"
          onClick={onNavigateNext}
          disabled={currentPageIndex === totalPages - 1}
          className="rounded-lg"
        >
          Next →
        </Button>
      </div>

      {/* Right: Export */}
      {onExport && (
        <Button
          variant="outline"
          size="sm"
          onClick={onExport}
          className="rounded-lg"
        >
          📥 Export
        </Button>
      )}
    </div>
  )
}
