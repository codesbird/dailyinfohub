'use client'
import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import {
  ChevronDown, ChevronLeft, ChevronRight,
  Search, User, Menu, X, Facebook,
  Twitter, Youtube, Instagram, Cloud,
} from 'lucide-react'
import { trendingHeadlines } from '@/lib/data'

const navLinks = [
  {
    label: 'Home', href: '/',
    sub: [
      { label: 'Home 1', href: '/' },
      { label: 'Home 2', href: '/' },
    ],
  },
  {
    label: 'Pages', href: '#',
    sub: [
      { label: 'About', href: '/about' },
      { label: 'Archive', href: '/archive' },
      { label: 'Contact Us', href: '/contact' },
      { label: '404', href: '/404' },
    ],
  },
  {
    label: 'Posts', href: '#',
    sub: [
      { label: 'Post Style 1', href: '/post/japans-virus-success-puzzled-world' },
      { label: 'Post Style 2', href: '/post/us-response-label-regions-risk' },
      { label: 'Post Style 3', href: '/post/stimulus-package-transform-government' },
    ],
  },
  {
    label: 'Categories', href: '#',
    sub: [
      { label: 'Business', href: '/business' },
      { label: 'Entertainment', href: '/entertainment' },
      { label: 'Features', href: '/features' },
      { label: 'Sports', href: '/sports' },
      { label: 'Trending', href: '/trending' },
      { label: 'Technology', href: '/technology' },
    ],
  },
  { label: 'World', href: '/trending' },
  { label: 'Sports', href: '/sports' },
  { label: 'Contact', href: '/contact' },
]

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [openMobileSub, setOpenMobileSub] = useState<string | null>(null)
  const [currentDate, setCurrentDate] = useState('')
  const [trendingIdx, setTrendingIdx] = useState(0)
  const [searchOpen, setSearchOpen] = useState(false)
  const searchRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    setCurrentDate(
      new Date().toLocaleDateString('en-US', {
        weekday: 'long', year: 'numeric', month: 'long', day: 'numeric',
      })
    )
  }, [])

  // Auto-advance trending ticker
  useEffect(() => {
    const t = setInterval(() => {
      setTrendingIdx(i => (i + 1) % trendingHeadlines.length)
    }, 3500)
    return () => clearInterval(t)
  }, [])

  useEffect(() => {
    if (searchOpen) searchRef.current?.focus()
  }, [searchOpen])

  const prevTrending = () =>
    setTrendingIdx(i => (i - 1 + trendingHeadlines.length) % trendingHeadlines.length)
  const nextTrending = () =>
    setTrendingIdx(i => (i + 1) % trendingHeadlines.length)

  return (
    <>
      {/* ── OFFCANVAS OVERLAY ── */}
      {menuOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-[9998]"
          onClick={() => setMenuOpen(false)}
        />
      )}

      {/* ── OFFCANVAS MENU ── */}
      <div
        className={`fixed top-0 left-0 h-full w-[300px] bg-white z-[9999] overflow-y-auto
          transition-transform duration-300 shadow-2xl
          ${menuOpen ? 'translate-x-0' : '-translate-x-full'}`}
      >
        <div className="flex items-center justify-between p-4 border-b">
          <Image src="/images/logo/logo-black.png" alt="Daily Info Hub" width={130} height={36} />
          <button onClick={() => setMenuOpen(false)} className="p-1 text-gray-500 hover:text-red-500">
            <X size={22} />
          </button>
        </div>
        <ul className="py-2">
          {navLinks.map(link => (
            <li key={link.label} className="border-b border-gray-100">
              <div className="flex items-center justify-between">
                <Link
                  href={link.href}
                  className="flex-1 px-5 py-3 text-sm font-semibold text-gray-700 hover:text-red-500"
                  onClick={() => !link.sub && setMenuOpen(false)}
                >
                  {link.label}
                </Link>
                {link.sub && (
                  <button
                    className="px-4 py-3 text-gray-400"
                    onClick={() => setOpenMobileSub(openMobileSub === link.label ? null : link.label)}
                  >
                    <ChevronDown
                      size={16}
                      className={`transition-transform ${openMobileSub === link.label ? 'rotate-180' : ''}`}
                    />
                  </button>
                )}
              </div>
              {link.sub && openMobileSub === link.label && (
                <ul className="bg-gray-50 border-t border-gray-100">
                  {link.sub.map(s => (
                    <li key={s.label}>
                      <Link
                        href={s.href}
                        className="block px-8 py-2.5 text-sm text-gray-600 hover:text-red-500 hover:bg-gray-100"
                        onClick={() => setMenuOpen(false)}
                      >
                        {s.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
      </div>

      <header className="w-full bg-white">

        {/* ══════════════════════════════════════
            ROW 1 — TOPBAR
            dark bg | trending ticker | date | social
        ══════════════════════════════════════ */}
        <div className="bg-[#1a1a2e] border-b border-[#2d2d4e]">
          <div className="max-w-[1140px] mx-auto px-4">
            <div className="flex items-center justify-between h-9">

              {/* Left: Trending label + ticker */}
              <div className="flex items-center gap-0 flex-1 min-w-0 overflow-hidden">
                <span className="shrink-0 bg-red-500 text-white text-[11px] font-bold uppercase px-3 py-1 mr-3">
                  Trending
                </span>
                {/* Ticker text */}
                <div className="flex-1 overflow-hidden relative h-full flex items-center">
                  <p className="text-[#ccc] text-[13px] truncate">
                    {trendingHeadlines[trendingIdx]}
                  </p>
                </div>
                {/* Prev / Next arrows */}
                <div className="flex items-center gap-1 ml-3 shrink-0">
                  <button
                    onClick={prevTrending}
                    className="w-6 h-6 border border-[#444] text-[#aaa] hover:border-red-500 hover:text-red-500 flex items-center justify-center transition-colors"
                  >
                    <ChevronLeft size={13} />
                  </button>
                  <button
                    onClick={nextTrending}
                    className="w-6 h-6 border border-[#444] text-[#aaa] hover:border-red-500 hover:text-red-500 flex items-center justify-center transition-colors"
                  >
                    <ChevronRight size={13} />
                  </button>
                </div>
              </div>

              {/* Right: date | social icons */}
              <div className="flex items-center gap-4 ml-6 shrink-0">
                <span className="hidden md:block text-[#aaa] text-[12px] border-l border-[#444] pl-4">
                  {currentDate}
                </span>
                <div className="flex items-center gap-2">
                  {[
                    { icon: <Facebook size={12} />, href: '#' },
                    { icon: <Twitter size={12} />, href: '#' },
                    { icon: <Youtube size={12} />, href: '#' },
                    { icon: <Instagram size={12} />, href: '#' },
                  ].map((s, i) => (
                    <a
                      key={i}
                      href={s.href}
                      className="w-[26px] h-[26px] border border-[#444] text-[#aaa] hover:bg-red-500 hover:border-red-500 hover:text-white flex items-center justify-center rounded-full transition-all"
                    >
                      {s.icon}
                    </a>
                  ))}
                </div>
              </div>

            </div>
          </div>
        </div>

        {/* ══════════════════════════════════════
            ROW 2 — CENTERBAR
            logo | ad banner
        ══════════════════════════════════════ */}
        <div className="border-b border-gray-100 py-3">
          <div className="max-w-[1140px] mx-auto px-4">
            <div className="flex items-center justify-between gap-4">

              {/* Logo */}
              <div className="shrink-0">
                <Link href="/">
                  <Image
                    src="/images/logo/logo-black.png"
                    alt="Daily Info Hub"
                    width={160}
                    height={45}
                    priority
                    className="h-[45px] w-auto"
                  />
                </Link>
              </div>

              {/* Ad banner */}
              <div className="hidden md:block flex-1 max-w-[700px]">
                <Link href="#">
                  <div className="bg-[#1a2744] rounded flex items-center gap-4 px-5 py-3 h-[70px]">
                    {/* Icon */}
                    <div className="shrink-0 text-white opacity-60">
                      <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
                        <rect width="36" height="36" rx="4" fill="rgba(255,255,255,0.1)" />
                        <path d="M8 10h20v16H8z" stroke="white" strokeWidth="1.5" fill="none" />
                        <path d="M12 14h12M12 18h8" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
                      </svg>
                    </div>
                    <div className="text-white">
                      <div className="font-bold text-[15px] leading-tight">Newspark</div>
                      <div className="text-[12px] text-gray-300 leading-tight">
                        Newspark responsive newspaper and<br />magazine Wordpress theme.
                      </div>
                    </div>
                    <div className="ml-auto text-right border-l border-white/20 pl-5">
                      <div className="text-white font-bold text-[13px]">ADS</div>
                      <div className="text-gray-300 text-[11px]">670×85px Area!</div>
                    </div>
                  </div>
                </Link>
              </div>

            </div>
          </div>
        </div>

        {/* ══════════════════════════════════════
            ROW 3 — MAIN NAV
            sticky | nav links | search | user | lang | weather
        ══════════════════════════════════════ */}
        <div className="sticky top-0 z-[999] bg-white border-b-2 border-red-500 shadow-sm">
          <div className="max-w-[1140px] mx-auto px-4">
            <div className="flex items-center justify-between h-[52px]">

              {/* Hamburger (mobile only) */}
              <button
                className="lg:hidden p-2 text-gray-600 hover:text-red-500 mr-2"
                onClick={() => setMenuOpen(true)}
              >
                <Menu size={22} />
              </button>

              {/* Desktop nav links */}
              <nav className="hidden lg:flex items-center h-full">
                {navLinks.map(link => (
                  <div key={link.label} className="relative group h-full flex items-center">
                    <Link
                      href={link.href}
                      className="flex items-center gap-1 px-[14px] h-full text-[13px] font-semibold text-gray-700 uppercase tracking-wide hover:text-red-500 transition-colors whitespace-nowrap"
                    >
                      {link.label}
                      {link.sub && <ChevronDown size={12} className="mt-0.5 group-hover:rotate-180 transition-transform duration-200" />}
                    </Link>

                    {/* Dropdown */}
                    {link.sub && (
                      <div className="absolute top-full left-0 bg-white min-w-[190px] shadow-lg border-t-2 border-red-500 z-50 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 translate-y-1 group-hover:translate-y-0">
                        {link.sub.map(s => (
                          <Link
                            key={s.label}
                            href={s.href}
                            className="block px-4 py-2.5 text-[13px] text-gray-600 hover:text-red-500 hover:bg-gray-50 border-b border-gray-100 last:border-0"
                          >
                            {s.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </nav>

              {/* Right controls */}
              <div className="flex items-center gap-3 ml-auto lg:ml-0">

                {/* Search */}
                <div className="relative flex items-center">
                  {searchOpen && (
                    <input
                      ref={searchRef}
                      type="text"
                      placeholder="Search..."
                      onBlur={() => setSearchOpen(false)}
                      className="absolute right-8 w-[180px] border-b border-gray-300 text-[13px] outline-none py-1 px-2 bg-white"
                    />
                  )}
                  <button
                    onClick={() => setSearchOpen(v => !v)}
                    className="text-gray-600 hover:text-red-500 transition-colors p-1"
                  >
                    <Search size={17} />
                  </button>
                </div>

                {/* User */}
                <button className="text-gray-600 hover:text-red-500 transition-colors p-1">
                  <User size={17} />
                </button>

                {/* Language select */}
                <div className="hidden sm:block">
                  <select className="border border-gray-300 text-[12px] px-2 py-1 rounded outline-none cursor-pointer text-gray-600 bg-white hover:border-red-400 transition-colors">
                    <option>English</option>
                    <option>Bangla</option>
                    <option>Hindi</option>
                  </select>
                </div>

                {/* Weather widget */}
                <div className="hidden lg:flex items-center gap-2 pl-3 border-l border-gray-200">
                  <Cloud size={22} className="text-blue-400" />
                  <div className="leading-none">
                    <div className="text-[15px] font-bold text-gray-800 leading-tight">
                      13 <sup className="text-[10px] font-normal">0C</sup>
                    </div>
                    <div className="text-[11px] text-gray-400">San Francisco</div>
                  </div>
                </div>

              </div>
            </div>
          </div>
        </div>

      </header>
    </>
  )
}
