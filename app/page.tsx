'use client'

import { Navbar } from '@/components/Navbar'
import { Button } from '@/components/ui/button'
import { useAlbumStore } from '@/store/albumStore'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import Link from 'next/link'

export default function HomePage() {
  const { albums, createAlbum } = useAlbumStore()
  const router = useRouter()

  const handleNewAlbum = () => {
    const albumId = createAlbum('My Album')
    router.push(`/albums/${albumId}`)
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <motion.div
          className="mb-12 text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="mb-4 text-4xl font-bold sm:text-5xl">
            ✨ ScrapBook Studio
          </h1>
          <p className="mb-8 text-lg text-muted-foreground">
            Create beautiful digital scrapbooks with photos, stickers, and memories
          </p>
          <Button
            size="lg"
            onClick={handleNewAlbum}
            className="rounded-lg bg-primary hover:bg-primary/90"
          >
            Create Album
          </Button>
        </motion.div>

        {/* Recent Albums */}
        {albums.length > 0 && (
          <motion.section
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            <h2 className="mb-6 text-2xl font-bold">My Albums</h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {albums.map((album) => (
                <motion.div
                  key={album.id}
                  whileHover={{ y: -4 }}
                  className="group rounded-lg border border-border bg-card p-4 transition-shadow hover:shadow-md"
                >
                  <div className="mb-4 aspect-square rounded-lg bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center text-4xl">
                    {album.coverImage ? (
                      <img src={album.coverImage} alt={album.name} className="w-full h-full object-cover rounded-lg" />
                    ) : (
                      '📔'
                    )}
                  </div>
                  <h3 className="font-semibold">{album.name}</h3>
                  <p className="text-sm text-muted-foreground">
                    {new Date(album.createdAt).toLocaleDateString()}
                  </p>
                  <Link href={`/albums/${album.id}`} className="mt-4 block">
                    <Button size="sm" variant="outline" className="w-full rounded-lg">
                      Open
                    </Button>
                  </Link>
                </motion.div>
              ))}
            </div>
          </motion.section>
        )}

        {albums.length === 0 && (
          <motion.div
            className="rounded-lg border-2 border-dashed border-border bg-card/50 p-12 text-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            <div className="mb-4 text-5xl">📔</div>
            <h3 className="mb-2 text-xl font-semibold">No albums yet</h3>
            <p className="mb-6 text-muted-foreground">Create your first album to get started</p>
            <Button onClick={handleNewAlbum} className="rounded-lg">
              Create Album
            </Button>
          </motion.div>
        )}
      </main>
    </div>
  )
}
