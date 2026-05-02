'use client'
import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { posts } from '@/lib/data'

const tabs = ['TRENDY', 'LATEST', 'POPULAR'] as const

// Different post sets per tab to feel distinct
const tabPosts = {
  TRENDY:  posts.slice(0, 5),
  LATEST:  posts.slice(1, 6),
  POPULAR: posts.slice(2, 7),
}

export default function Sidebar() {
  const [activeTab, setActiveTab] = useState<typeof tabs[number]>('TRENDY')
  const items = tabPosts[activeTab]

  return (
    <div className="w-full">

      {/* ── TABS ── */}
      <div className="flex border-b border-gray-200 mb-0">
        {tabs.map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2.5 text-[12px] font-bold tracking-wide transition-colors border-b-2 -mb-px
              ${activeTab === tab
                ? 'border-blue-500 bg-blue-500 text-white'
                : 'border-transparent text-gray-500 hover:text-gray-700 bg-white'
              }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* ── POST LIST ── */}
      <div className="divide-y divide-gray-100 border border-gray-100 border-t-0">
        {items.map(post => (
          <div key={post.id} className="flex gap-3 p-3 hover:bg-gray-50 transition-colors">

            {/* Thumbnail */}
            <div className="shrink-0 w-[80px] h-[60px] overflow-hidden rounded-sm">
              <Image
                src={post.image}
                alt={post.title}
                width={80}
                height={60}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Content */}
            <div className="flex-1 min-w-0">
              {/* Category / date */}
              <div className="flex items-center gap-1.5 mb-1 flex-wrap">
                <Link
                  href={`/${post.category.toLowerCase()}`}
                  className="text-[10px] font-bold text-blue-500 uppercase tracking-wide hover:text-red-500 transition-colors"
                >
                  {post.category}
                </Link>
                <span className="text-gray-300 text-[10px]">/</span>
                <span className="text-gray-400 text-[11px]">{post.date}</span>
              </div>

              {/* Title */}
              <h4 className="text-[13px] font-semibold text-gray-800 leading-snug line-clamp-2">
                <Link href={`/post/${post.slug}`} className="hover:text-red-500 transition-colors">
                  {post.title}
                </Link>
              </h4>
            </div>

          </div>
        ))}
      </div>

    </div>
  )
}
