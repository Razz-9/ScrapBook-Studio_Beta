'use client'

import Link from 'next/link'
import { ThemeSwitcher } from './ThemeSwitcher'

export function Navbar() {
  return (
    <nav className="border-b border-border bg-card">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <Link href="/" className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
                <span className="text-sm font-bold text-primary-foreground">✨</span>
              </div>
              <span className="hidden text-lg font-bold sm:inline">
                ScrapBook Studio
              </span>
            </Link>
          </div>

          {/* Navigation Links */}
          <div className="hidden gap-8 md:flex">
            <Link
              href="/"
              className="text-sm font-medium transition-colors hover:text-primary"
            >
              Home
            </Link>
            <Link
              href="/albums"
              className="text-sm font-medium transition-colors hover:text-primary"
            >
              Albums
            </Link>
          </div>

          {/* Right side controls */}
          <div className="flex items-center gap-2">
            <ThemeSwitcher />
          </div>
        </div>
      </div>
    </nav>
  )
}
