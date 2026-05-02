import Link from 'next/link'
import Image from 'next/image'
import { posts } from '@/lib/data'

export default function TrendingSection() {
  const trendingPosts = posts.slice(0, 4)

  return (
    <section style={{ padding: '40px 0', background: '#f8f9fa' }}>
      <div className="container">
        <div className="section-title">
          <h3 className="title">Trending News</h3>
          <Link href="/trending" className="view-all">View All</Link>
        </div>
        <div className="row">
          {trendingPosts.map(post => (
            <div key={post.id} className="col-lg-3 col-md-6">
              <div className="trending-news-item mb-30">
                <div className="trending-news-thumb">
                  <Image src={post.image} alt={post.title} width={400} height={200} style={{ width: '100%', height: 200, objectFit: 'cover' }} />
                  <div className="icon"><a href="#"><i className="fas fa-bolt" /></a></div>
                </div>
                <div className="trending-news-content">
                  <div className="post-meta">
                    <div className="meta-categories"><Link href={`/${post.category.toLowerCase()}`}>{post.category.toUpperCase()}</Link></div>
                    <div className="meta-date"><span>{post.date}</span></div>
                  </div>
                  <h3 className="title"><Link href={`/post/${post.slug}`}>{post.title}</Link></h3>
                  <p className="text">{post.excerpt}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
