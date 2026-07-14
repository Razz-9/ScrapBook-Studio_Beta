'use client'

import { useRef, useEffect } from 'react'
import { motion } from 'framer-motion'

interface BookProps {
  pages: Array<{
    id: string
    backgroundColor: string
    elements?: any[]
  }>
  currentPageIndex: number
  onPageChange: (index: number) => void
}

export function Book({ pages, currentPageIndex, onPageChange }: BookProps) {
  const bookRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft' && currentPageIndex > 0) {
        onPageChange(currentPageIndex - 1)
      } else if (e.key === 'ArrowRight' && currentPageIndex < pages.length - 1) {
        onPageChange(currentPageIndex + 1)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [currentPageIndex, pages.length, onPageChange])

  return (
    <div ref={bookRef} className="w-full h-full flex items-center justify-center perspective">
      <div className="relative" style={{ perspective: '1200px' }}>
        {/* Book container with shadow */}
        <div className="relative" style={{ width: '1600px', height: '600px' }}>
          {/* Left page */}
          <motion.div
            initial={{ rotationY: 0 }}
            animate={{ rotationY: currentPageIndex * 20 }}
            transition={{ duration: 0.6, ease: 'easeInOut' }}
            className="absolute left-0 w-1/2 h-full bg-white dark:bg-card rounded-r-xl shadow-2xl overflow-hidden"
            style={{
              transformStyle: 'preserve-3d',
              backgroundColor: pages[Math.max(0, currentPageIndex - 1)]?.backgroundColor || '#FFFBF7'
            }}
          >
            <div className="w-full h-full flex items-center justify-center border-r-4 border-primary/20">
              {currentPageIndex > 0 && (
                <div className="text-center p-8">
                  <p className="text-sm text-muted-foreground mb-4">
                    Page {currentPageIndex}
                  </p>
                  <div className="w-full h-48 bg-background/20 rounded-lg flex items-center justify-center">
                    <span className="text-muted-foreground">Page {currentPageIndex}</span>
                  </div>
                </div>
              )}
            </div>
          </motion.div>

          {/* Right page */}
          <motion.div
            initial={{ rotationY: 0 }}
            animate={{ rotationY: -currentPageIndex * 20 }}
            transition={{ duration: 0.6, ease: 'easeInOut' }}
            className="absolute right-0 w-1/2 h-full bg-white dark:bg-card rounded-l-xl shadow-2xl overflow-hidden"
            style={{
              transformStyle: 'preserve-3d',
              backgroundColor: pages[currentPageIndex]?.backgroundColor || '#FFFBF7'
            }}
          >
            <div className="w-full h-full flex items-center justify-center border-l-4 border-primary/20">
              <div className="text-center p-8 w-full">
                <p className="text-sm text-muted-foreground mb-4">
                  Page {currentPageIndex + 1}
                </p>
                <div className="w-full h-48 bg-background/20 rounded-lg flex items-center justify-center">
                  <span className="text-muted-foreground">Page {currentPageIndex + 1}</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Book spine shadow */}
        <div
          className="absolute top-0 left-1/2 w-1 h-full bg-gradient-to-r from-black/20 to-transparent"
          style={{ transform: 'translateX(-50%)' }}
        />
      </div>
    </div>
  )
}
