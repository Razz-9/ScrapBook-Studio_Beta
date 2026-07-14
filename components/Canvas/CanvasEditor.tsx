'use client'

import { useEffect, useRef, useState } from 'react'
import { Canvas as FabricCanvas } from 'fabric'
import { motion } from 'framer-motion'

type FabricCanvas = any

interface CanvasEditorProps {
  width?: number
  height?: number
  backgroundColor?: string
  onCanvasReady?: (canvas: FabricCanvas) => void
}

export function CanvasEditor({
  width = 800,
  height = 600,
  backgroundColor = '#FFFBF7',
  onCanvasReady
}: CanvasEditorProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [canvas, setCanvas] = useState<FabricCanvas | null>(null)
  const [isReady, setIsReady] = useState(false)

  useEffect(() => {
    if (!canvasRef.current) return

    const fabricCanvas = new FabricCanvas(canvasRef.current, {
      width,
      height,
      backgroundColor,
      selection: true,
      preserveObjectStacking: true,
    })

    // Enable object selection with bounding box
    fabricCanvas.set({
      controlsAboveObjects: true,
    })

    // Add grid lines for reference (optional)
    fabricCanvas.renderOnAddRemove = true

    setCanvas(fabricCanvas)
    setIsReady(true)

    onCanvasReady?.(fabricCanvas)

    return () => {
      fabricCanvas.dispose()
    }
  }, [width, height])

  // Update background color
  useEffect(() => {
    if (canvas) {
      canvas.backgroundColor = backgroundColor
      canvas.renderAll()
    }
  }, [backgroundColor, canvas])

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="rounded-lg shadow-xl overflow-hidden border-4 border-dashed border-border"
    >
      <canvas
        ref={canvasRef}
        className="block"
        style={{
          cursor: canvas ? 'grab' : 'default',
          touchAction: 'none'
        }}
      />
    </motion.div>
  )
}
