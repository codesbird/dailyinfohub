'use client'
import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { ChevronLeft, ChevronRight, Play } from 'lucide-react'
import { posts } from '@/lib/data'
import Sidebar from '@/components/Sidebar'

const slides = [
  {
    ...posts[0],
    image: '/images/post-1.jpg',
  },
  {
    ...posts[1],
    image: '/images/post-2.jpg',
  },
  {
    ...posts[2],
    image: '/images/post-3.jpg',
  },
  {
    ...posts[3],
    image: '/images/gallery-1.jpg',
  },
  {
    ...posts[4],
    image: '/images/gallery-2.jpg',
  },
  {
    ...posts[5],
    image: '/images/gallery-3.jpg',
  },
  {
    ...posts[6],
    image: '/images/gallery-4.jpg',
  },
]

// how many thumbnails visible at once
const THUMB_VISIBLE = 5

export default function PostGallerySection() {
  const [active, setActive] = useState(0)
  const [thumbStart, setThumbStart] = useState(0)

  const goTo = (idx: number) => {
    setActive(idx)
    // keep thumb strip in view
    if (idx < thumbStart) setThumbStart(idx)
    if (idx >= thumbStart + THUMB_VISIBLE) setThumbStart(idx - THUMB_VISIBLE + 1)
  }

  const prev = () => goTo((active - 1 + slides.length) % slides.length)
  const next = () => goTo((active + 1) % slides.length)

  const thumbPrev = () => setThumbStart(s => Math.max(0, s - 1))
  const thumbNext = () => setThumbStart(s => Math.min(slides.length - THUMB_VISIBLE, s + 1))

  const current = slides[active]
  const visibleThumbs = slides.slice(thumbStart, thumbStart + THUMB_VISIBLE)

  return (
    <section className="py-6 bg-white">
      <div className="max-w-[1140px] mx-auto px-4">
        <div className="flex gap-6">

          {/* ── LEFT: MAIN GALLERY SLIDER ── */}
          <div className="w-full lg:w-[65%] shrink-0">

            {/* Main image area */}
            <div className="relative w-full overflow-hidden" style={{ aspectRatio: '16/10' }}>

              {/* Background image */}
              <Image
                src={current.image}
                alt={current.title}
                fill
                className="object-cover"
                priority
              />

              {/* Dark gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

              {/* Red play button — top right */}
              <Link
                href={`/post/${current.slug}`}
                className="absolute top-4 right-4 z-10 w-12 h-12 bg-red-500 hover:bg-red-600 rounded-full flex items-center justify-center shadow-lg transition-colors"
              >
                <Play size={18} fill="white" className="text-white ml-0.5" />
              </Link>

              {/* Bottom overlay content */}
              <div className="absolute bottom-0 left-0 right-0 p-5 z-10">
                {/* Category + date */}
                <div className="flex items-center gap-2 mb-2">
                  <Link
                    href={`/${current.category.toLowerCase()}`}
                    className="text-[11px] font-bold uppercase tracking-wider text-white bg-transparent border-0"
                  >
                    {current.category.toUpperCase()}
                  </Link>
                  <span className="text-white/60 text-[11px]">/</span>
                  <span className="text-white/70 text-[12px]">{current.date}</span>
                </div>

                {/* Title */}
                <h2 className="text-white font-bold text-[22px] leading-tight mb-2 max-w-[90%]">
                  <Link href={`/post/${current.slug}`} className="hover:text-red-300 transition-colors">
                    {current.title}
                  </Link>
                </h2>

                {/* Excerpt */}
                <p className="text-white/75 text-[13px] leading-snug line-clamp-2 max-w-[85%]">
                  {current.excerpt}
                </p>
              </div>
            </div>

            {/* ── THUMBNAIL STRIP ── */}
            <div className="relative flex items-center bg-gray-100 border border-gray-200">

              {/* Prev arrow */}
              <button
                onClick={thumbPrev}
                disabled={thumbStart === 0}
                className="shrink-0 w-9 h-full min-h-[72px] flex items-center justify-center bg-white border-r border-gray-200 text-gray-500 hover:text-red-500 hover:bg-gray-50 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
              >
                <ChevronLeft size={18} />
              </button>

              {/* Thumbnails */}
              <div className="flex flex-1 overflow-hidden">
                {visibleThumbs.map((slide, i) => {
                  const realIdx = thumbStart + i
                  const isActive = realIdx === active
                  return (
                    <button
                      key={slide.id}
                      onClick={() => goTo(realIdx)}
                      className={`relative flex-1 h-[72px] overflow-hidden border-r border-gray-200 last:border-r-0 transition-all
                        ${isActive ? 'ring-2 ring-inset ring-red-500' : 'opacity-70 hover:opacity-100'}`}
                    >
                      <Image
                        src={slide.image}
                        alt={slide.title}
                        fill
                        className="object-cover"
                      />
                      {/* Active indicator */}
                      {isActive && (
                        <div className="absolute inset-0 bg-red-500/20" />
                      )}
                    </button>
                  )
                })}
              </div>

              {/* Next arrow */}
              <button
                onClick={thumbNext}
                disabled={thumbStart + THUMB_VISIBLE >= slides.length}
                className="shrink-0 w-9 h-full min-h-[72px] flex items-center justify-center bg-white border-l border-gray-200 text-gray-500 hover:text-red-500 hover:bg-gray-50 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
              >
                <ChevronRight size={18} />
              </button>

            </div>
          </div>

          {/* ── RIGHT: SIDEBAR ── */}
          <div className="hidden lg:block flex-1 min-w-0">
            <Sidebar />
          </div>

        </div>
      </div>
    </section>
  )
}
