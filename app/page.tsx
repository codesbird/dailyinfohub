import type { Metadata } from 'next'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import PostSliderSection from '@/components/home/PostSliderSection'
import PostGallerySection from '@/components/home/PostGallerySection'
import FeatureAndTrendingSection from '@/components/home/FeatureAndTrendingSection'
import CategorySection from '@/components/home/CategorySection'

export const metadata: Metadata = {
  title: 'Daily Info Hub - Breaking News, Business, Sports & Entertainment',
  description: 'Stay informed with Daily Info Hub. Get the latest breaking news, business updates, sports scores, entertainment news, and technology insights.',
}

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <PostSliderSection />
        <PostGallerySection />
        <FeatureAndTrendingSection />
        <CategorySection category="Business" />
        <CategorySection category="Entertainment" />
        <CategorySection category="Sports" />
        <CategorySection category="Technology" />
      </main>
      <Footer />
    </>
  )
}
