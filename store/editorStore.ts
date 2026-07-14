'use client'

import { create } from 'zustand'
import { fabric } from 'fabric'

export interface Page {
  id: string
  index: number
  canvas: fabric.Canvas | null
  backgroundColor: string
  elements: fabric.Object[]
}

export interface EditorState {
  pages: Page[]
  currentPageIndex: number
  selectedElement: fabric.Object | null
  history: string[]
  historyIndex: number
  isDirty: boolean
  lastSavedAt: number

  // Page actions
  addPage: () => void
  deletePage: (index: number) => void
  duplicatePage: (index: number) => void
  reorderPage: (fromIndex: number, toIndex: number) => void
  setCurrentPage: (index: number) => void
  setPageBackgroundColor: (index: number, color: string) => void

  // Canvas actions
  setPages: (pages: Page[]) => void
  selectElement: (element: fabric.Object | null) => void
  updateCanvas: (index: number, canvas: fabric.Canvas) => void

  // History actions
  pushHistory: (state: string) => void
  undo: () => void
  redo: () => void

  // Auto-save actions
  markDirty: () => void
  markSaved: () => void

  // State
  setIsDirty: (dirty: boolean) => void
}

const generateId = () => Math.random().toString(36).substr(2, 9)

const createBlankPage = (index: number): Page => ({
  id: generateId(),
  index,
  canvas: null,
  backgroundColor: '#FFFBF7',
  elements: []
})

export const useEditorStore = create<EditorState>((set) => ({
  pages: [createBlankPage(0)],
  currentPageIndex: 0,
  selectedElement: null,
  history: [],
  historyIndex: -1,
  isDirty: false,
  lastSavedAt: Date.now(),

  addPage: () => set((state) => {
    const newPage = createBlankPage(state.pages.length)
    return {
      pages: [...state.pages, newPage],
      isDirty: true
    }
  }),

  deletePage: (index) => set((state) => {
    if (state.pages.length <= 1) return state
    const newPages = state.pages.filter((_, i) => i !== index)
    const newPages_reindexed = newPages.map((p, i) => ({ ...p, index: i }))
    return {
      pages: newPages_reindexed,
      currentPageIndex: Math.min(index, newPages.length - 1),
      isDirty: true
    }
  }),

  duplicatePage: (index) => set((state) => {
    const page = state.pages[index]
    if (!page) return state
    
    const newPage = createBlankPage(state.pages.length)
    newPage.backgroundColor = page.backgroundColor
    
    return {
      pages: [...state.pages, newPage],
      isDirty: true
    }
  }),

  reorderPage: (fromIndex, toIndex) => set((state) => {
    const newPages = [...state.pages]
    const [movedPage] = newPages.splice(fromIndex, 1)
    newPages.splice(toIndex, 0, movedPage)
    
    const reindexed = newPages.map((p, i) => ({ ...p, index: i }))
    return {
      pages: reindexed,
      currentPageIndex: toIndex,
      isDirty: true
    }
  }),

  setCurrentPage: (index) => set(() => ({
    currentPageIndex: Math.max(0, Math.min(index, 999))
  })),

  setPageBackgroundColor: (index, color) => set((state) => {
    const newPages = [...state.pages]
    if (newPages[index]) {
      newPages[index].backgroundColor = color
    }
    return {
      pages: newPages,
      isDirty: true
    }
  }),

  setPages: (pages) => set(() => ({
    pages
  })),

  selectElement: (element) => set(() => ({
    selectedElement: element
  })),

  updateCanvas: (index, canvas) => set((state) => {
    const newPages = [...state.pages]
    if (newPages[index]) {
      newPages[index].canvas = canvas
    }
    return { pages: newPages }
  }),

  pushHistory: (state) => set((prevState) => {
    const newHistory = prevState.history.slice(0, prevState.historyIndex + 1)
    newHistory.push(state)
    return {
      history: newHistory,
      historyIndex: newHistory.length - 1
    }
  }),

  undo: () => set((state) => {
    if (state.historyIndex > 0) {
      return { historyIndex: state.historyIndex - 1 }
    }
    return state
  }),

  redo: () => set((state) => {
    if (state.historyIndex < state.history.length - 1) {
      return { historyIndex: state.historyIndex + 1 }
    }
    return state
  }),

  setIsDirty: (dirty) => set(() => ({
    isDirty: dirty
  })),

  markDirty: () => set(() => ({
    isDirty: true
  })),

  markSaved: () => set(() => ({
    isDirty: false,
    lastSavedAt: Date.now()
  }))
}))
