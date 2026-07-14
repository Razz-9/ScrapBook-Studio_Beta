'use client'

import { useEffect, useRef } from 'react'
import { useEditorStore } from '@/store/editorStore'
import { useAlbumStore } from '@/store/albumStore'

const AUTO_SAVE_INTERVAL = 5000 // 5 seconds

export function useAutoSave(albumId: string) {
  const { isDirty, markSaved } = useEditorStore()
  const { updateAlbumLastEdited } = useAlbumStore()
  const saveTimeoutRef = useRef<NodeJS.Timeout | null>(null)

  useEffect(() => {
    if (!isDirty) return

    // Clear existing timeout
    if (saveTimeoutRef.current) {
      clearTimeout(saveTimeoutRef.current)
    }

    // Set new timeout for auto-save
    saveTimeoutRef.current = setTimeout(() => {
      // Save to localStorage
      const state = useEditorStore.getState()
      try {
        localStorage.setItem(`scrapbook_${albumId}`, JSON.stringify({
          pages: state.pages.map(p => ({
            id: p.id,
            index: p.index,
            backgroundColor: p.backgroundColor,
            elements: [] // Simplified for now
          })),
          currentPageIndex: state.currentPageIndex,
          timestamp: Date.now()
        }))

        // Update album last edited time
        updateAlbumLastEdited(albumId)

        // Mark as saved
        markSaved()

        console.log('[v0] Auto-saved album:', albumId)
      } catch (error) {
        console.error('[v0] Auto-save failed:', error)
      }
    }, AUTO_SAVE_INTERVAL)

    return () => {
      if (saveTimeoutRef.current) {
        clearTimeout(saveTimeoutRef.current)
      }
    }
  }, [isDirty, albumId, markSaved, updateAlbumLastEdited])
}

export function useLoadAutoSave(albumId: string) {
  const { setPages, setCurrentPage } = useEditorStore()

  useEffect(() => {
    try {
      const saved = localStorage.getItem(`scrapbook_${albumId}`)
      if (saved) {
        const data = JSON.parse(saved)
        if (data.pages && Array.isArray(data.pages)) {
          setPages(data.pages)
          if (data.currentPageIndex !== undefined) {
            setCurrentPage(data.currentPageIndex)
          }
          console.log('[v0] Loaded auto-saved album:', albumId)
        }
      }
    } catch (error) {
      console.error('[v0] Failed to load auto-save:', error)
    }
  }, [albumId, setPages, setCurrentPage])
}
