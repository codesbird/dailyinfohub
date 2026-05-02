import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import Sidebar from '@/components/Sidebar'
import { posts } from '@/lib/data'

export const metadata: Metadata = {
  title: 'About',
  description: 'Learn about Daily Info Hub and our team of dedicated journalists.',
}

export default function AboutPage() {
  return (
    <>
      <Header />
      <main>
        <section className="about-author-area">
          <div className="container">
            <div className="row">
              <div className="col-lg-12">
                <div className="about-author-content">
                  <nav aria-label="breadcrumb">
                    <ol className="breadcrumb">
                      <li className="breadcrumb-item"><Link href="/">Home</Link></li>
                      <li className="breadcrumb-item"><Link href="#">Author</Link></li>
                      <li className="breadcrumb-item active" aria-current="page">Subash Chandra</li>
                    </ol>
                  </nav>
                  <div className="author-content">
                    <div className="thumb">
                      <Image src="/images/author.png" alt="Author" width={80} height={80} style={{ borderRadius: '50%' }} />
                    </div>
                    <div>
                      <h3 className="title">Subash Chandra</h3>
                      <ul>
                        <li>News Writer</li>
                        <li><span>Since: <span>April 25, 2020</span></span></li>
                      </ul>
                      <div className="text">
                        <p>Subash Chandra is an investigative reporter for Daily Info Hub, based in Bangladesh. He started at The Times in 1999 covering Mayor Rudolph W. Giuliani and then the Sept. 11, 2001, attacks.</p>
                        <p>He is a three-time winner of the Pulitzer Prize for explanatory reporting, investigative reporting and as part of team for foreign reporting. He previously worked at The Bangladesh Post and The Hartford Courant.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="about-item-area" style={{ padding: '0 0 60px' }}>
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
                </div>
              </div>
              <div className="col-lg-4">
                <div className="mt-40">
                  <Sidebar />
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
