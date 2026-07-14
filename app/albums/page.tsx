'use client'

import { Navbar } from '@/components/Navbar'
import { Button } from '@/components/ui/button'
import { useAlbumStore } from '@/store/albumStore'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { motion } from 'framer-motion'

export default function AlbumsPage() {
  const router = useRouter()
  const { albums, createAlbum, deleteAlbum, renameAlbum } = useAlbumStore()
  const [editingId, setEditingId] = useState<string | null>(null)
  const [editingName, setEditingName] = useState('')

  const handleNewAlbum = () => {
    const albumId = createAlbum('My Album')
    router.push(`/albums/${albumId}`)
  }

  const handleRename = (id: string) => {
    if (editingName.trim()) {
      renameAlbum(id, editingName)
      setEditingId(null)
    }
  }

  const handleDelete = (id: string) => {
    if (confirm('Delete this album?')) {
      deleteAlbum(id)
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="mb-8 flex items-center justify-between">
          <h1 className="text-3xl font-bold">Albums</h1>
          <Button
            onClick={handleNewAlbum}
            className="rounded-lg bg-primary hover:bg-primary/90"
          >
            New Album
          </Button>
        </div>

        {albums.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {albums.map((album, index) => (
              <motion.div
                key={album.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="group rounded-lg border border-border bg-card overflow-hidden transition-all hover:shadow-lg"
              >
                <div className="aspect-square bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center text-6xl">
                  {album.coverImage ? (
                    <img src={album.coverImage} alt={album.name} className="w-full h-full object-cover" />
                  ) : (
                    '📔'
                  )}
                </div>

                <div className="p-4">
                  {editingId === album.id ? (
                    <div className="mb-4 flex gap-2">
                      <input
                        type="text"
                        value={editingName}
                        onChange={(e) => setEditingName(e.target.value)}
                        className="flex-1 rounded-lg border border-border bg-background px-3 py-1 text-sm"
                        autoFocus
                      />
                      <Button
                        size="sm"
                        onClick={() => handleRename(album.id)}
                        className="rounded-lg"
                      >
                        Save
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => setEditingId(null)}
                        className="rounded-lg"
                      >
                        Cancel
                      </Button>
                    </div>
                  ) : (
                    <>
                      <h3 className="mb-1 font-semibold truncate">{album.name}</h3>
                      <p className="mb-4 text-sm text-muted-foreground">
                        {new Date(album.createdAt).toLocaleDateString()}
                      </p>
                    </>
                  )}

                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      variant="default"
                      className="flex-1 rounded-lg"
                      onClick={() => router.push(`/albums/${album.id}`)}
                    >
                      Open
                    </Button>
                    {editingId !== album.id && (
                      <>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => {
                            setEditingId(album.id)
                            setEditingName(album.name)
                          }}
                          className="rounded-lg"
                        >
                          ✏️
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleDelete(album.id)}
                          className="rounded-lg text-destructive hover:text-destructive"
                        >
                          🗑️
                        </Button>
                      </>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <motion.div
            className="rounded-lg border-2 border-dashed border-border bg-card/50 p-12 text-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <div className="mb-4 text-5xl">📔</div>
            <h3 className="mb-2 text-xl font-semibold">No albums yet</h3>
            <p className="mb-6 text-muted-foreground">Create your first album</p>
            <Button onClick={handleNewAlbum} className="rounded-lg">
              Create Album
            </Button>
          </motion.div>
        )}
      </main>
    </div>
  )
}
