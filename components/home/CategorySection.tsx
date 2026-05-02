'use client'
import Link from 'next/link'
import Image from 'next/image'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { getPostsByCategory, posts } from '@/lib/data'
import { useState } from 'react'

interface Props {
  category: string
  variant?: 'business' | 'entertainment' | 'sports' | 'default'
  bgDark?: boolean
}

// ── Section header with red left-border accent ────────────
function SectionTitle({ title, href, dark }: { title: string; href: string; dark?: boolean }) {
  return (
    <div className={`flex items-center justify-between mb-5 pb-2 border-b-2 ${dark ? 'border-red-500' : 'border-red-500'}`}>
      <h3 className={`text-[20px] font-bold ${dark ? 'text-white' : 'text-gray-800'}`}>{title}</h3>
      <Link
        href={href}
        className="text-[11px] font-bold uppercase tracking-widest text-gray-400 hover:text-red-500 transition-colors border border-gray-200 px-3 py-1"
      >
        SEE ALL
      </Link>
    </div>
  )
}

// ── Most Share sidebar (used in Business section) ─────────
function MostShareSidebar({ dark }: { dark?: boolean }) {
  const [idx, setIdx] = useState(0)
  const sharePosts = posts.slice(0, 3)
  const post = sharePosts[idx]
  return (
    <div>
      <div className={`flex items-center justify-between mb-4 pb-2 border-b-2 border-red-500`}>
        <h3 className={`text-[18px] font-bold ${dark ? 'text-white' : 'text-gray-800'}`}>Most Share</h3>
        <div className="flex gap-1">
          <button
            onClick={() => setIdx(i => (i - 1 + sharePosts.length) % sharePosts.length)}
            className="w-7 h-7 border border-gray-300 flex items-center justify-center text-gray-400 hover:border-red-500 hover:text-red-500 transition-colors"
          >
            <ChevronLeft size={14} />
          </button>
          <button
            onClick={() => setIdx(i => (i + 1) % sharePosts.length)}
            className="w-7 h-7 border border-gray-300 flex items-center justify-center text-gray-400 hover:border-red-500 hover:text-red-500 transition-colors"
          >
            <ChevronRight size={14} />
          </button>
        </div>
      </div>
      {/* Big featured post */}
      <Link href={`/post/${post.slug}`} className="group block mb-4">
        <div className="relative overflow-hidden mb-3" style={{ aspectRatio: '4/3' }}>
          <Image src={post.image} alt={post.title} fill className="object-cover group-hover:scale-105 transition-transform duration-300" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-3">
            <div className="flex items-center gap-1 mb-1">
              <span className="text-[10px] font-bold text-red-400 uppercase">{post.category}</span>
              <span className="text-white/40 text-[10px]">/</span>
              <span className="text-white/60 text-[10px]">{post.date}</span>
            </div>
            <h4 className="text-white text-[14px] font-bold leading-snug line-clamp-2">{post.title}</h4>
          </div>
        </div>
      </Link>
      {/* Small list */}
      <div className="space-y-3">
        {posts.slice(1, 4).map(p => (
          <div key={p.id} className="flex gap-3 group">
            <div className="relative shrink-0 w-[70px] h-[55px] overflow-hidden">
              <Image src={p.image} alt={p.title} fill className="object-cover" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-1 mb-0.5">
                <span className="text-[10px] font-bold text-red-500 uppercase">{p.category}</span>
                <span className="text-gray-300 text-[10px]">/</span>
                <span className="text-gray-400 text-[10px]">{p.date}</span>
              </div>
              <h4 className={`text-[12px] font-semibold leading-snug line-clamp-2 group-hover:text-red-500 transition-colors ${dark ? 'text-gray-200' : 'text-gray-800'}`}>
                <Link href={`/post/${p.slug}`}>{p.title}</Link>
              </h4>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

// ── Business layout: vertical list (image left + text right) ──
function BusinessLayout({ category, dark }: { category: string; dark?: boolean }) {
  const catPosts = getPostsByCategory(category).slice(0, 4)
  const slug = category.toLowerCase()
  return (
    <section className={`py-10 ${dark ? 'bg-[#1a1a2e]' : 'bg-white'}`}>
      <div className="max-w-[1140px] mx-auto px-4">
        <div className="flex gap-6">
          {/* Left: post list */}
          <div className="flex-1 min-w-0">
            <SectionTitle title={`${category} News`} href={`/${slug}`} dark={dark} />
            <div className="space-y-6">
              {catPosts.map(post => (
                <div key={post.id} className="flex gap-4 group">
                  <Link href={`/post/${post.slug}`} className="relative shrink-0 w-[220px] h-[150px] overflow-hidden block">
                    <Image src={post.image} alt={post.title} fill className="object-cover group-hover:scale-105 transition-transform duration-300" />
                  </Link>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5 mb-2">
                      <Link href={`/${slug}`} className="text-[10px] font-bold text-red-500 uppercase tracking-wide hover:text-red-600">
                        {category.toUpperCase()}
                      </Link>
                      <span className="text-gray-300 text-[10px]">/</span>
                      <span className={`text-[11px] ${dark ? 'text-gray-400' : 'text-gray-400'}`}>{post.date}</span>
                    </div>
                    <h3 className={`text-[16px] font-bold leading-snug mb-2 group-hover:text-red-500 transition-colors ${dark ? 'text-white' : 'text-gray-800'}`}>
                      <Link href={`/post/${post.slug}`}>{post.title}</Link>
                    </h3>
                    <p className={`text-[13px] leading-relaxed line-clamp-2 ${dark ? 'text-gray-400' : 'text-gray-500'}`}>{post.excerpt}</p>
                    <Link href={`/post/${post.slug}`} className="inline-block mt-2 text-[11px] font-bold text-red-500 uppercase tracking-wide hover:text-red-600">
                      Read more
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
          {/* Right: Most Share sidebar */}
          <div className="hidden lg:block w-[300px] shrink-0">
            <MostShareSidebar dark={dark} />
          </div>
        </div>
      </div>
    </section>
  )
}

// ── Entertainment layout: 2x2 grid of cards ──────────────
function EntertainmentLayout({ category, dark }: { category: string; dark?: boolean }) {
  const catPosts = getPostsByCategory(category).slice(0, 4)
  const slug = category.toLowerCase()
  return (
    <section className={`py-10 ${dark ? 'bg-[#1a1a2e]' : 'bg-gray-50'}`}>
      <div className="max-w-[1140px] mx-auto px-4">
        <SectionTitle title={`${category} News`} href={`/${slug}`} dark={dark} />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
          {catPosts.map(post => (
            <div key={post.id} className="group">
              <Link href={`/post/${post.slug}`} className="block relative overflow-hidden mb-3" style={{ aspectRatio: '3/2' }}>
                <Image src={post.image} alt={post.title} fill className="object-cover group-hover:scale-105 transition-transform duration-300" />
              </Link>
              <div className="flex items-center gap-1.5 mb-1.5">
                <Link href={`/${slug}`} className="text-[10px] font-bold text-red-500 uppercase tracking-wide">
                  {category.toUpperCase()}
                </Link>
                <span className="text-gray-300 text-[10px]">/</span>
                <span className={`text-[11px] ${dark ? 'text-gray-400' : 'text-gray-400'}`}>{post.date}</span>
              </div>
              <h3 className={`text-[14px] font-bold leading-snug group-hover:text-red-500 transition-colors ${dark ? 'text-white' : 'text-gray-800'}`}>
                <Link href={`/post/${post.slug}`}>{post.title}</Link>
              </h3>
              <p className={`text-[12px] leading-relaxed mt-1 line-clamp-2 ${dark ? 'text-gray-400' : 'text-gray-500'}`}>{post.excerpt}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ── Sports layout: big post left + gallery list right ─────
function SportsLayout({ category, dark }: { category: string; dark?: boolean }) {
  const catPosts = getPostsByCategory(category).slice(0, 4)
  const slug = category.toLowerCase()
  const mainPost = catPosts[0]
  const sidePosts = catPosts.slice(1)
  if (!mainPost) return null
  return (
    <section className={`py-10 ${dark ? 'bg-[#1a1a2e]' : 'bg-white'}`}>
      <div className="max-w-[1140px] mx-auto px-4">
        <SectionTitle title={`${category} News`} href={`/${slug}`} dark={dark} />
        <div className="flex gap-6">
          {/* Left: big post */}
          <div className="flex-1 min-w-0 group">
            <Link href={`/post/${mainPost.slug}`} className="block relative overflow-hidden mb-4" style={{ aspectRatio: '4/3' }}>
              <Image src={mainPost.image} alt={mainPost.title} fill className="object-cover group-hover:scale-105 transition-transform duration-300" />
            </Link>
            <div className="flex items-center gap-1.5 mb-2">
              <Link href={`/${slug}`} className="text-[10px] font-bold text-red-500 uppercase tracking-wide">{category.toUpperCase()}</Link>
              <span className="text-gray-300 text-[10px]">/</span>
              <span className={`text-[11px] ${dark ? 'text-gray-400' : 'text-gray-400'}`}>{mainPost.date}</span>
            </div>
            <h3 className={`text-[18px] font-bold leading-snug mb-2 group-hover:text-red-500 transition-colors ${dark ? 'text-white' : 'text-gray-800'}`}>
              <Link href={`/post/${mainPost.slug}`}>{mainPost.title}</Link>
            </h3>
            <p className={`text-[13px] leading-relaxed line-clamp-3 ${dark ? 'text-gray-400' : 'text-gray-500'}`}>{mainPost.excerpt}</p>
            <Link href={`/post/${mainPost.slug}`} className="inline-block mt-3 text-[11px] font-bold text-red-500 uppercase tracking-wide hover:text-red-600">
              Read more
            </Link>
          </div>
          {/* Right: gallery list */}
          <div className="hidden lg:block w-[300px] shrink-0 space-y-4">
            {sidePosts.map(post => (
              <div key={post.id} className="flex gap-3 group">
                <Link href={`/post/${post.slug}`} className="relative shrink-0 w-[80px] h-[65px] overflow-hidden block">
                  <Image src={post.image} alt={post.title} fill className="object-cover group-hover:scale-105 transition-transform duration-300" />
                </Link>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1 mb-0.5">
                    <span className="text-[10px] font-bold text-red-500 uppercase">{category}</span>
                    <span className="text-gray-300 text-[10px]">/</span>
                    <span className={`text-[10px] ${dark ? 'text-gray-400' : 'text-gray-400'}`}>{post.date}</span>
                  </div>
                  <h4 className={`text-[13px] font-semibold leading-snug line-clamp-2 group-hover:text-red-500 transition-colors ${dark ? 'text-gray-200' : 'text-gray-800'}`}>
                    <Link href={`/post/${post.slug}`}>{post.title}</Link>
                  </h4>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default function CategorySection({ category, variant, bgDark = false }: Props) {
  const catPosts = getPostsByCategory(category)
  if (catPosts.length === 0) return null

  // Auto-detect variant if not specified
  const resolvedVariant = variant ?? (
    category === 'Entertainment' ? 'entertainment' :
    category === 'Sports' ? 'sports' :
    'business'
  )

  if (resolvedVariant === 'entertainment') {
    return <EntertainmentLayout category={category} dark={bgDark} />
  }
  if (resolvedVariant === 'sports') {
    return <SportsLayout category={category} dark={bgDark} />
  }
  return <BusinessLayout category={category} dark={bgDark} />
}
