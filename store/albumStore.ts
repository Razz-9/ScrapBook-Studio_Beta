'use client'

import { create } from 'zustand'

export interface Album {
  id: string
  name: string
  createdAt: Date
  updatedAt: Date
  coverImage?: string
  data: string // Serialized canvas data
}

export interface AlbumState {
  albums: Album[]
  currentAlbumId: string | null
  autoSaveEnabled: boolean
  lastSaved: Date | null

  // Album operations
  createAlbum: (name: string) => string
  renameAlbum: (id: string, name: string) => void
  deleteAlbum: (id: string) => void
  duplicateAlbum: (id: string, newName: string) => void
  setCurrentAlbum: (id: string) => void
  getAlbum: (id: string) => Album | undefined

  // Auto-save
  saveAlbumData: (id: string, data: string) => void
  setLastSaved: (date: Date) => void
  setAutoSaveEnabled: (enabled: boolean) => void
  updateAlbumLastEdited: (id: string) => void

  // Loading
  loadAlbums: (albums: Album[]) => void
}

const generateId = () => Math.random().toString(36).substr(2, 9)

export const useAlbumStore = create<AlbumState>((set, get) => ({
  albums: [],
  currentAlbumId: null,
  autoSaveEnabled: true,
  lastSaved: null,

  createAlbum: (name) => {
    const id = generateId()
    const newAlbum: Album = {
      id,
      name,
      createdAt: new Date(),
      updatedAt: new Date(),
      data: '[]'
    }
    set((state) => ({
      albums: [...state.albums, newAlbum],
      currentAlbumId: id,
      lastSaved: new Date()
    }))
    return id
  },

  renameAlbum: (id, name) => set((state) => ({
    albums: state.albums.map((album) =>
      album.id === id ? { ...album, name, updatedAt: new Date() } : album
    )
  })),

  deleteAlbum: (id) => set((state) => ({
    albums: state.albums.filter((album) => album.id !== id),
    currentAlbumId: state.currentAlbumId === id ? null : state.currentAlbumId
  })),

  duplicateAlbum: (id, newName) => {
    const state = get()
    const albumToDuplicate = state.albums.find((a) => a.id === id)
    if (!albumToDuplicate) return

    const newId = generateId()
    const duplicatedAlbum: Album = {
      ...albumToDuplicate,
      id: newId,
      name: newName,
      createdAt: new Date(),
      updatedAt: new Date()
    }

    set((state) => ({
      albums: [...state.albums, duplicatedAlbum],
      currentAlbumId: newId
    }))
  },

  setCurrentAlbum: (id) => set(() => ({
    currentAlbumId: id
  })),

  getAlbum: (id) => {
    return get().albums.find((album) => album.id === id)
  },

  saveAlbumData: (id, data) => set((state) => ({
    albums: state.albums.map((album) =>
      album.id === id
        ? { ...album, data, updatedAt: new Date() }
        : album
    ),
    lastSaved: new Date()
  })),

  setLastSaved: (date) => set(() => ({
    lastSaved: date
  })),

  setAutoSaveEnabled: (enabled) => set(() => ({
    autoSaveEnabled: enabled
  })),

  loadAlbums: (albums) => set(() => ({
    albums
  })),

  updateAlbumLastEdited: (id) => set((state) => ({
    albums: state.albums.map((album) =>
      album.id === id ? { ...album, updatedAt: new Date() } : album
    )
  }))
}))
