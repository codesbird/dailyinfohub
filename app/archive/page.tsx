import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import Sidebar from '@/components/Sidebar'
import { posts } from '@/lib/data'

export const metadata: Metadata = {
  title: 'Archive',
  description: 'Browse all news articles from Daily Info Hub.',
}

export default function ArchivePage() {
  return (
    <>
      <Header />
      <main>
        <div className="category-header">
          <div className="container">
            <h2>News <span>Archive</span></h2>
          </div>
        </div>
        <section className="archive-area">
          <div className="container">
            <div className="row">
              <div className="col-lg-8">
                <div className="row">
                  {posts.map(post => (
                    <div key={post.id} className="col-lg-6 col-md-6">
                      <div className="trending-news-item mb-30">
                        <div className="trending-news-thumb">
                          <Image src={post.image} alt={post.title} width={400} height={200} style={{ width: '100%', height: 200, objectFit: 'cover' }} />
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
                <div className="pagination-item">
                  <nav aria-label="Page navigation">
                    <ul className="pagination">
                      <li className="page-item active"><a className="page-link" href="#">01</a></li>
                      <li className="page-item"><a className="page-link" href="#">02</a></li>
                      <li className="page-item"><a className="page-link" href="#">...</a></li>
                      <li className="page-item"><a className="page-link" href="#">50</a></li>
                      <li className="page-item">
                        <a className="page-link" href="#" aria-label="Next">
                          <span aria-hidden="true"><i className="fas fa-caret-right" /></span>
                        </a>
                      </li>
                    </ul>
                  </nav>
                </div>
              </div>
              <div className="col-lg-4">
                <Sidebar />
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
