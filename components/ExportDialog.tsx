'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Download, FileJson, Image as ImageIcon, File } from 'lucide-react'
import html2canvas from 'html2canvas'
import jsPDF from 'jspdf'

interface ExportDialogProps {
  canvas: any
  albumName: string
}

export function ExportDialog({ canvas, albumName }: ExportDialogProps) {
  const [isExporting, setIsExporting] = useState(false)
  const [showMenu, setShowMenu] = useState(false)

  const exportAsImage = async (format: 'png' | 'jpeg') => {
    if (!canvas) return
    setIsExporting(true)

    try {
      const dataUrl = canvas.toDataURL({
        format,
        quality: 1,
        multiplier: 2,
      })

      const link = document.createElement('a')
      link.href = dataUrl
      link.download = `${albumName}-page.${format}`
      link.click()
    } catch (error) {
      console.error('Export failed:', error)
    } finally {
      setIsExporting(false)
      setShowMenu(false)
    }
  }

  const exportAsPDF = async () => {
    if (!canvas) return
    setIsExporting(true)

    try {
      const dataUrl = canvas.toDataURL({
        format: 'png',
        quality: 1,
        multiplier: 2,
      })

      const pdf = new jsPDF({
        orientation: 'landscape',
        unit: 'px',
        format: [800, 600],
      })

      pdf.addImage(dataUrl, 'PNG', 0, 0, 800, 600)
      pdf.save(`${albumName}-page.pdf`)
    } catch (error) {
      console.error('Export failed:', error)
    } finally {
      setIsExporting(false)
      setShowMenu(false)
    }
  }

  return (
    <div className="relative">
      <Button
        onClick={() => setShowMenu(!showMenu)}
        disabled={isExporting}
        className="gap-2"
        size="sm"
      >
        <Download className="w-4 h-4" />
        Export
      </Button>

      {showMenu && (
        <div className="absolute top-full right-0 mt-2 bg-card border border-border rounded-lg shadow-lg z-50">
          <button
            onClick={() => exportAsImage('png')}
            disabled={isExporting}
            className="w-full px-4 py-2 text-left hover:bg-secondary flex gap-2 items-center rounded-t-lg"
          >
            <ImageIcon className="w-4 h-4" />
            Export as PNG
          </button>
          <button
            onClick={() => exportAsImage('jpeg')}
            disabled={isExporting}
            className="w-full px-4 py-2 text-left hover:bg-secondary flex gap-2 items-center"
          >
            <ImageIcon className="w-4 h-4" />
            Export as JPEG
          </button>
          <button
            onClick={exportAsPDF}
            disabled={isExporting}
            className="w-full px-4 py-2 text-left hover:bg-secondary flex gap-2 items-center rounded-b-lg"
          >
            <File className="w-4 h-4" />
            Export as PDF
          </button>
        </div>
      )}
    </div>
  )
}
