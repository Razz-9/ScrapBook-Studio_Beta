'use client'

import { useState } from 'react'
import { Button } from './ui/button'
import { motion, AnimatePresence } from 'framer-motion'
import { ElementPanel } from './Canvas/ElementPanel'

type SidebarTab = 'frames' | 'stickers' | 'text' | 'backgrounds' | 'uploads' | 'decorations'

interface SidebarProps {
  onElementAdd?: (elementType: string) => void
  canvas?: any
}

export function Sidebar({ onElementAdd, canvas }: SidebarProps) {
  const [activeTab, setActiveTab] = useState<SidebarTab>('frames')

  const tabs: { id: SidebarTab; label: string }[] = [
    { id: 'frames', label: 'Frames' },
    { id: 'stickers', label: 'Stickers' },
    { id: 'text', label: 'Text' },
    { id: 'backgrounds', label: 'Backgrounds' },
    { id: 'uploads', label: 'Uploads' }
  ]

  const frames = [
    { id: 'polaroid', label: 'Polaroid', icon: '📷' },
    { id: 'photoCard', label: 'Photo Card', icon: '📸' }
  ]

  const stickers = [
    { id: 'washiTape', label: 'Washi Tape', icon: '🎀' },
    { id: 'stickyNote', label: 'Sticky Note', icon: '📝' },
    { id: 'flower', label: 'Flower', icon: '🌸' },
    { id: 'heart', label: 'Heart', icon: '💗' },
    { id: 'star', label: 'Star', icon: '⭐' },
    { id: 'sparkle', label: 'Sparkle', icon: '✨' },
    { id: 'ribbon', label: 'Ribbon', icon: '🎗️' },
    { id: 'paperClip', label: 'Paper Clip', icon: '📎' },
    { id: 'tornPaper', label: 'Torn Paper', icon: '📄' }
  ]

  const handleElementAdd = (elementType: string) => {
    onElementAdd?.(elementType)
  }

  return (
    <div className="h-full w-64 overflow-y-auto border-r border-border bg-card p-4">
      {/* Tab Navigation */}
      <div className="mb-6 flex flex-col gap-2">
        {tabs.map((tab) => (
          <Button
            key={tab.id}
            variant={activeTab === tab.id ? 'default' : 'outline'}
            className="w-full justify-start rounded-lg"
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.label}
          </Button>
        ))}
      </div>

      {/* Tab Content */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.2 }}
          className="max-h-96 overflow-y-auto"
        >
          <ElementPanel canvas={canvas} activeTab={activeTab} />

          {/* Uploads Tab */}
          {activeTab === 'uploads' && (
            <div className="space-y-3 p-4">
              <Button
                variant="outline"
                className="w-full rounded-lg justify-center"
              >
                Upload Photo
              </Button>
              <p className="text-xs text-muted-foreground text-center">
                Upload your photos to add to the scrapbook
              </p>
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  )
}
