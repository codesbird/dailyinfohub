import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import Sidebar from '@/components/Sidebar'
import { getPostsByCategory, categories } from '@/lib/data'

interface Props { params: { category: string } }

const validCategories = ['business', 'entertainment', 'sports', 'technology', 'trending', 'features']

export async function generateStaticParams() {
  return validCategories.map(c => ({ category: c }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const cat = params.category
  const label = cat.charAt(0).toUpperCase() + cat.slice(1)
  return {
    title: `${label} News`,
    description: `Latest ${label} news and updates from Daily Info Hub.`,
  }
}

export default function CategoryPage({ params }: Props) {
  const { category } = params
  if (!validCategories.includes(category)) notFound()

  const label = category.charAt(0).toUpperCase() + category.slice(1)
  const catPosts = getPostsByCategory(label)
  // fallback: show all posts if category has no specific posts
  const displayPosts = catPosts.length > 0 ? catPosts : []

  return (
    <>
      <Header />
      <main>
        <div className="category-header">
          <div className="container">
            <h2>{label} <span>News</span></h2>
          </div>
        </div>
        <div className="category-page-area">
          <div className="container">
            <div className="row">
              <div className="col-lg-8">
                <div className="about-tab-btn mt-40">
                  <ul className="nav-pills">
                    <li className="nav-item"><button className="nav-link active">Latest news</button></li>
                    <li className="nav-item"><button className="nav-link">Popular news</button></li>
                  </ul>
                  <div className="about-post-items">
                    <div className="row">
                      {displayPosts.length > 0 ? displayPosts.map(post => (
                        <div key={post.id} className="col-lg-6 col-md-6">
                          <div className="trending-news-item mb-30">
                            <div className="trending-news-thumb">
                              <Image src={post.image} alt={post.title} width={400} height={200} style={{ width: '100%', height: 200, objectFit: 'cover' }} />
                            </div>
                            <div className="trending-news-content">
                              <div className="post-meta">
                                <div className="meta-categories"><Link href={`/${category}`}>{label.toUpperCase()}</Link></div>
                                <div className="meta-date"><span>{post.date}</span></div>
                              </div>
                              <h3 className="title"><Link href={`/post/${post.slug}`}>{post.title}</Link></h3>
                              <p className="text">{post.excerpt}</p>
                            </div>
                          </div>
                        </div>
                      )) : (
                        <div className="col-12">
                          <p style={{ color: '#666', padding: '40px 0' }}>No posts found in this category yet.</p>
                        </div>
                      )}
                    </div>
                    {displayPosts.length > 0 && (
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
                    )}
                  </div>
                </div>
              </div>
              <div className="col-lg-4">
                <div className="mt-40">
                  <Sidebar />
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
