'use client'

import { useParams, useRouter } from 'next/navigation'
import { useEffect, useState, useRef } from 'react'
import { Navbar } from '@/components/Navbar'
import { Sidebar } from '@/components/Sidebar'
import { Button } from '@/components/ui/button'
import { CanvasEditor } from '@/components/Canvas/CanvasEditor'
import { ElementTools } from '@/components/Canvas/ElementTools'
import { ExportDialog } from '@/components/ExportDialog'
import { EditorToolbar } from '@/components/Canvas/EditorToolbar'
import { useEditorStore } from '@/store/editorStore'
import { useAlbumStore } from '@/store/albumStore'
import { useAutoSave, useLoadAutoSave } from '@/hooks/useAutoSave'
import { useKeyboardShortcuts } from '@/hooks/useKeyboardShortcuts'
import { motion } from 'framer-motion'
import { fabric } from 'fabric'

export default function AlbumEditorPage() {
  const params = useParams()
  const router = useRouter()
  const albumId = params.id as string
  const [isLoading, setIsLoading] = useState(true)
  const [selectedElement, setSelectedElement] = useState<fabric.Object | null>(null)
  const [canvas, setCanvas] = useState<any>(null)

  const { pages, currentPageIndex, setCurrentPage, addPage, updateCanvas, selectElement, markDirty, pushHistory } = useEditorStore()
  const { getAlbum, setCurrentAlbum } = useAlbumStore()

  // Load auto-saved data
  useLoadAutoSave(albumId)

  // Enable auto-save
  useAutoSave(albumId)

  // Enable keyboard shortcuts
  useKeyboardShortcuts()

  const exportDialogRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const album = getAlbum(albumId)
    if (album) {
      setCurrentAlbum(albumId)
      setIsLoading(false)
    } else {
      router.push('/albums')
    }
  }, [albumId, getAlbum, setCurrentAlbum, router])

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <p className="text-muted-foreground">Loading...</p>
      </div>
    )
  }

  const currentPage = pages[currentPageIndex]

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Navbar />

      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <Sidebar onElementAdd={(elementType) => {
          console.log('Element added:', elementType)
        }} canvas={canvas} />

        {/* Main Editor Area */}
        <div className="flex-1 flex flex-col overflow-hidden">
          {/* Toolbar with Undo/Redo */}
          <EditorToolbar
            onAddPage={() => addPage()}
            onNavigatePrev={() => setCurrentPage(Math.max(0, currentPageIndex - 1))}
            onNavigateNext={() => setCurrentPage(Math.min(pages.length - 1, currentPageIndex + 1))}
            currentPageIndex={currentPageIndex}
            totalPages={pages.length}
            onExport={() => {
              if (canvas) {
                exportDialogRef.current?.click()
              }
            }}
          />
          
          {/* Hidden export trigger button */}
          {canvas && (
            <div className="hidden">
              <ExportDialog canvas={canvas} albumName={`Album-${albumId}`} />
            </div>
          )}

          {/* Canvas Area */}
          <div className="flex-1 overflow-auto bg-gradient-to-b from-background to-secondary/5 flex items-center justify-center p-8">
            <motion.div
              key={currentPageIndex}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
            >
              <CanvasEditor
                width={800}
                height={600}
                backgroundColor={currentPage?.backgroundColor || '#FFFBF7'}
                onCanvasReady={(fabricCanvas) => {
                  setCanvas(fabricCanvas)
                  updateCanvas(currentPageIndex, fabricCanvas)

                  // Function to save canvas state to history
                  const saveToHistory = () => {
                    const state = JSON.stringify(fabricCanvas.toJSON())
                    pushHistory(state)
                  }

                  // Mark as dirty and save to history on any changes
                  fabricCanvas.on('object:added', () => {
                    markDirty()
                    saveToHistory()
                  })
                  fabricCanvas.on('object:modified', () => {
                    markDirty()
                    saveToHistory()
                  })
                  fabricCanvas.on('object:removed', () => {
                    markDirty()
                    saveToHistory()
                  })
                  
                  // Handle object selection
                  fabricCanvas.on('selection:created', (e) => {
                    if (e.selected && e.selected[0]) {
                      setSelectedElement(e.selected[0])
                      selectElement(e.selected[0])
                    }
                  })

                  fabricCanvas.on('selection:updated', (e) => {
                    if (e.selected && e.selected[0]) {
                      setSelectedElement(e.selected[0])
                      selectElement(e.selected[0])
                    }
                  })

                  fabricCanvas.on('selection:cleared', () => {
                    setSelectedElement(null)
                    selectElement(null)
                  })
                }}
              />
            </motion.div>
          </div>

          {/* Status Bar */}
          <div className="border-t border-border bg-card px-6 py-2 text-xs text-muted-foreground">
            Page {currentPageIndex + 1} • Elements: {pages[currentPageIndex]?.elements?.length || 0}
          </div>
        </div>
      </div>
    </div>
  )
}
