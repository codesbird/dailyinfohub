'use client'
import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import {
  ChevronLeft, ChevronRight,
  Facebook, Twitter, Youtube, Instagram,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
} from 'lucide-react'
import { posts } from '@/lib/data'

// ── data slices ──────────────────────────────────────────
const featurePosts  = posts.slice(0, 6)   // carousel, 4 visible
const trendingBig   = posts.slice(0, 2)   // 2 large cards (slider)
const trendingSmall = posts.slice(2, 4)   // 2 small horizontal cards below
const mostViewPosts = posts.slice(0, 4)   // numbered list

// ── Follow Us config ─────────────────────────────────────
const socialBoxes = [
  { icon: <Facebook size={16} />, label: 'Fans',        count: '34,456', bg: 'bg-[#3b5998]' },
  { icon: <Twitter  size={16} />, label: 'Followers',   count: '34,456', bg: 'bg-[#1da1f2]' },
  { icon: <Youtube  size={16} />, label: 'Subscribers', count: '34,456', bg: 'bg-[#ff0000]' },
  { icon: <Instagram size={16}/>, label: 'Followers',   count: '34,456', bg: 'bg-[#e1306c]' },
  // Vimeo & Medium via SVG paths
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
        <path d="M23.977 6.416c-.105 2.338-1.739 5.543-4.894 9.609-3.268 4.247-6.026 6.37-8.29 6.37-1.409 0-2.578-1.294-3.553-3.881L5.322 11.4C4.603 8.816 3.834 7.522 3.01 7.522c-.179 0-.806.378-1.881 1.132L0 7.197a315.065 315.065 0 003.501-3.128C5.08 2.701 6.266 1.984 7.055 1.91c1.867-.18 3.016 1.1 3.447 3.838.465 2.953.789 4.789.971 5.507.539 2.45 1.131 3.674 1.776 3.674.502 0 1.256-.796 2.265-2.385 1.004-1.589 1.54-2.797 1.612-3.628.144-1.371-.395-2.061-1.614-2.061-.574 0-1.167.121-1.777.391 1.186-3.868 3.434-5.757 6.762-5.637 2.473.06 3.628 1.664 3.48 4.807z"/>
      </svg>
    ),
    label: 'Followers', count: '34,456', bg: 'bg-[#1ab7ea]',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
        <path d="M2.846 6.887c.03-.295-.083-.586-.303-.784l-2.24-2.7v-.403h6.958l5.378 11.795 4.728-11.795h6.633v.403l-1.916 1.837c-.165.126-.247.333-.213.538v13.498c-.034.204.048.411.213.537l1.871 1.837v.403h-9.412v-.403l1.939-1.882c.19-.19.19-.246.19-.537v-10.91l-5.389 13.688h-.728l-6.275-13.688v9.174c-.052.385.076.774.347 1.052l2.521 3.058v.404h-7.148v-.404l2.521-3.058c.27-.279.39-.67.325-1.052v-10.608z"/>
      </svg>
    ),
    label: 'Fans', count: '34,456', bg: 'bg-[#00b900]',
  },
]

// ── small reusable section header ────────────────────────
function SectionHeader({
  title, onPrev, onNext,
}: { title: string; onPrev?: () => void; onNext?: () => void }) {
  return (
    <div className="flex items-center justify-between mb-4">
      <h2 className="text-[17px] font-bold text-gray-800">{title}</h2>
      {(onPrev || onNext) && (
        <div className="flex gap-1">
          <button
            onClick={onPrev}
            className="w-7 h-7 border border-gray-300 flex items-center justify-center text-gray-500 hover:border-red-500 hover:text-red-500 transition-colors"
          >
            <ChevronLeft size={14} />
          </button>
          <button
            onClick={onNext}
            className="w-7 h-7 border border-gray-300 flex items-center justify-center text-gray-500 hover:border-red-500 hover:text-red-500 transition-colors"
          >
            <ChevronRight size={14} />
          </button>
        </div>
      )}
    </div>
  )
}

// ── category + date meta line ─────────────────────────────
function PostMeta({ category, date }: { category: string; date: string; slug: string }) {
  return (
    <div className="flex items-center gap-1.5 flex-wrap">
      <Link
        href={`/${category.toLowerCase()}`}
        className="text-[10px] font-bold text-blue-500 uppercase tracking-wide hover:text-red-500 transition-colors"
      >
        {category}
      </Link>
      <span className="text-gray-300 text-[10px]">/</span>
      <span className="text-gray-400 text-[11px]">{date}</span>
    </div>
  )
}

export default function FeatureAndTrendingSection() {
  // Feature carousel state
  const [featStart, setFeatStart] = useState(0)
  const FEAT_VISIBLE = 4
  const featPrev = () => setFeatStart(s => Math.max(0, s - 1))
  const featNext = () => setFeatStart(s => Math.min(featurePosts.length - FEAT_VISIBLE, s + 1))

  // Trending big slider state (index tracked for future use)
  const [, setTrendIdx] = useState(0)
  const trendPrev = () => setTrendIdx(i => (i - 1 + trendingBig.length) % trendingBig.length)
  const trendNext = () => setTrendIdx(i => (i + 1) % trendingBig.length)

  const visibleFeature = featurePosts.slice(featStart, featStart + FEAT_VISIBLE)

  return (
    <div className="bg-white">
      <div className="max-w-[1140px] mx-auto px-4 py-6 space-y-8">

        {/* ════════════════════════════════════════
            FEATURE NEWS — full-width 4-card carousel
        ════════════════════════════════════════ */}
        <div>
          <SectionHeader
            title="Feature News"
            onPrev={featPrev}
            onNext={featNext}
          />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {visibleFeature.map(post => (
              <Link key={post.id} href={`/post/${post.slug}`} className="group block">
                <div className="relative overflow-hidden" style={{ aspectRatio: '3/4' }}>
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  {/* gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  {/* overlay text */}
                  <div className="absolute bottom-0 left-0 right-0 p-3">
                    <div className="flex items-center gap-1 mb-1">
                      <span className="text-[10px] font-bold text-white uppercase tracking-wide">
                        {post.category}
                      </span>
                      <span className="text-white/50 text-[10px]">/</span>
                      <span className="text-white/70 text-[10px]">{post.date}</span>
                    </div>
                    <h3 className="text-white text-[13px] font-bold leading-snug line-clamp-2">
                      {post.title}
                    </h3>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* ════════════════════════════════════════
            TRENDING NEWS (left) + FOLLOW US / MOST VIEW (right)
        ════════════════════════════════════════ */}
        <div className="flex gap-6">

          {/* ── LEFT: Trending News ── */}
          <div className="flex-1 min-w-0">
            <SectionHeader
              title="Trending News"
              onPrev={trendPrev}
              onNext={trendNext}
            />

            {/* 2 big cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
              {trendingBig.map(post => (
                <div key={post.id} className="group">
                  {/* Image with red bolt */}
                  <div className="relative overflow-hidden mb-3" style={{ aspectRatio: '4/3' }}>
                    <Image
                      src={post.image}
                      alt={post.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    {/* red bolt badge */}
                    <div className="absolute top-3 left-3 w-7 h-7 bg-red-500 rounded-full flex items-center justify-center z-10">
                      <svg viewBox="0 0 24 24" fill="white" className="w-3.5 h-3.5">
                        <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
                      </svg>
                    </div>
                  </div>
                  <PostMeta category={post.category} date={post.date} slug={post.slug} />
                  <h3 className="text-[15px] font-bold text-gray-800 leading-snug mt-1 mb-2 group-hover:text-red-500 transition-colors">
                    <Link href={`/post/${post.slug}`}>{post.title}</Link>
                  </h3>
                  <p className="text-[13px] text-gray-500 leading-relaxed line-clamp-3">
                    {post.excerpt}
                  </p>
                </div>
              ))}
            </div>

            {/* 2 small horizontal cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-gray-100">
              {trendingSmall.map(post => (
                <div key={post.id} className="flex gap-3 group">
                  <div className="relative shrink-0 w-[80px] h-[60px] overflow-hidden rounded-sm">
                    <Image src={post.image} alt={post.title} fill className="object-cover" />
                    {/* red bolt */}
                    <div className="absolute top-1 left-1 w-5 h-5 bg-red-500 rounded-full flex items-center justify-center">
                      <svg viewBox="0 0 24 24" fill="white" className="w-2.5 h-2.5">
                        <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
                      </svg>
                    </div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <PostMeta category={post.category} date={post.date} slug={post.slug} />
                    <h4 className="text-[13px] font-semibold text-gray-800 leading-snug mt-0.5 line-clamp-2 group-hover:text-red-500 transition-colors">
                      <Link href={`/post/${post.slug}`}>{post.title}</Link>
                    </h4>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* ── RIGHT: Follow Us + Most View ── */}
          <div className="hidden lg:block w-[280px] shrink-0 space-y-6">

            {/* Follow Us */}
            <div>
              <h2 className="text-[17px] font-bold text-gray-800 mb-4">Follow Us</h2>
              <div className="grid grid-cols-3 gap-2">
                {socialBoxes.map((s, i) => (
                  <a
                    key={i}
                    href="#"
                    className={`${s.bg} text-white flex flex-col items-center justify-center py-3 px-2 rounded-sm hover:opacity-90 transition-opacity`}
                  >
                    {s.icon}
                    <span className="text-[13px] font-bold mt-1 leading-none">{s.count}</span>
                    <span className="text-[10px] opacity-80 mt-0.5">{s.label}</span>
                  </a>
                ))}
              </div>
            </div>

            {/* Most View */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-[17px] font-bold text-gray-800">Most View</h2>
                <div className="flex gap-1">
                  <button className="w-7 h-7 border border-gray-300 flex items-center justify-center text-gray-500 hover:border-red-500 hover:text-red-500 transition-colors">
                    <ChevronLeft size={14} />
                  </button>
                  <button className="w-7 h-7 border border-gray-300 flex items-center justify-center text-gray-500 hover:border-red-500 hover:text-red-500 transition-colors">
                    <ChevronRight size={14} />
                  </button>
                </div>
              </div>

              <div className="space-y-0 divide-y divide-gray-100">
                {mostViewPosts.map((post, i) => (
                  <div key={post.id} className="flex gap-3 py-3 group items-start">
                    {/* Thumbnail with red bolt */}
                    <div className="relative shrink-0 w-[70px] h-[55px] overflow-hidden rounded-sm">
                      <Image src={post.image} alt={post.title} fill className="object-cover" />
                      <div className="absolute top-1 left-1 w-5 h-5 bg-red-500 rounded-full flex items-center justify-center">
                        <svg viewBox="0 0 24 24" fill="white" className="w-2.5 h-2.5">
                          <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
                        </svg>
                      </div>
                    </div>
                    {/* Text */}
                    <div className="flex-1 min-w-0">
                      <PostMeta category={post.category} date={post.date} slug={post.slug} />
                      <h4 className="text-[12px] font-semibold text-gray-800 leading-snug mt-0.5 line-clamp-2 group-hover:text-red-500 transition-colors">
                        <Link href={`/post/${post.slug}`}>{post.title}</Link>
                      </h4>
                    </div>
                    {/* Number */}
                    <span className="shrink-0 text-[28px] font-bold text-gray-200 leading-none self-center">
                      {i + 1}
                    </span>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  )
}
