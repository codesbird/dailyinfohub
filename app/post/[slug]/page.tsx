import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import Sidebar from '@/components/Sidebar'
import { getPostBySlug, posts } from '@/lib/data'

interface Props { params: { slug: string } }

export async function generateStaticParams() {
  return posts.map(p => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = getPostBySlug(params.slug)
  if (!post) return { title: 'Post Not Found' }
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: { title: post.title, description: post.excerpt, images: [post.image] },
  }
}

export default function PostPage({ params }: Props) {
  const post = getPostBySlug(params.slug)
  if (!post) notFound()

  const relatedPosts = posts.filter(p => p.category === post.category && p.id !== post.id).slice(0, 2)

  return (
    <>
      <Header />
      <main>
        <section className="post-layout-1-area pb-80">
          <div className="container">
            <div className="row">
              <div className="col-12">
                <div className="about-author-content pt-15">
                  <nav aria-label="breadcrumb">
                    <ol className="breadcrumb">
                      <li className="breadcrumb-item"><Link href="/">Home</Link></li>
                      <li className="breadcrumb-item"><Link href={`/${post.category.toLowerCase()}`}>{post.category}</Link></li>
                      <li className="breadcrumb-item active" aria-current="page">{post.title.slice(0, 40)}…</li>
                    </ol>
                  </nav>
                </div>
              </div>
              <div className="col-lg-8">
                <div className="post-layout-top-content">
                  <div className="post-categories d-flex justify-content-between align-content-center">
                    <div className="categories-item">
                      <span>{post.category.toUpperCase()}</span>
                    </div>
                    <div className="categories-share">
                      <ul>
                        <li><i className="fas fa-comment" /> 45020</li>
                        <li><i className="fas fa-fire" /> 45020</li>
                      </ul>
                    </div>
                  </div>
                  <div className="post-content">
                    <h3 className="title">{post.title}</h3>
                    <p>{post.excerpt}</p>
                    <div className="thumb">
                      <Image src={post.image} alt={post.title} width={800} height={450} style={{ width: '100%', height: 'auto' }} />
                    </div>
                  </div>
                  <div className="post-author">
                    <div className="author-info">
                      <div className="thumb">
                        <Image src="/images/author.png" alt={post.author} width={45} height={45} style={{ borderRadius: '50%' }} />
                      </div>
                      <h5 className="title">{post.author}</h5>
                      <ul>
                        <li>{post.date}</li>
                        <li>Updated 1:58 p.m. ET</li>
                      </ul>
                    </div>
                    <div className="author-social">
                      <ul>
                        <li><a href="#"><i className="fab fa-facebook-f" /></a></li>
                        <li><a href="#"><i className="fab fa-twitter" /></a></li>
                        <li><a href="#"><i className="fab fa-youtube" /></a></li>
                        <li><a href="#"><i className="fab fa-instagram" /></a></li>
                        <li><a href="#"><i className="fal fa-heart" /></a></li>
                        <li><a href="#"><i className="fal fa-bookmark" /></a></li>
                      </ul>
                    </div>
                  </div>
                  <div className="post-text mt-30">
                    <p>{post.content || post.excerpt}</p>
                    <p>Ventilators will be taken from certain New York hospitals and redistributed to the worst-hit parts of the state under an order to be signed by Governor Andrew Cuomo. New York saw its highest single-day increase in deaths, up by 562 to 2,935 - nearly half of all virus-related US deaths recorded yesterday.</p>
                    <p>The White House may advise those in virus hotspots to wear face coverings in public to help stem the spread. The US now has 245,658 Covid-19 cases.</p>
                  </div>
                  <div className="post-text pt-20">
                    <h5 className="title">What&apos;s the debate over masks?</h5>
                    <p>Both the US Centers for Disease Control (CDC) and the World Health Organization (WHO) are reassessing their guidance on face masks, as experts race to find ways to fight the highly contagious virus.</p>
                    <p>Covid-19 is carried in airborne droplets from people coughing or sneezing, but there is some dispute over how far people should distance themselves from each other, and whether masks are useful when used by the public.</p>
                  </div>
                  <div className="post-quote d-block d-md-flex align-items-center">
                    <div className="thumb">
                      <Image src="/images/post-quote.jpg" alt="quote" width={80} height={80} style={{ borderRadius: '50%' }} />
                    </div>
                    <div className="post-quote-content">
                      <Image src="/images/quote-icon.png" alt="quote icon" width={30} height={25} />
                      <p>I must explain to you how all this mistake idea denouncing pleasure and praising pain was born and I will give you a complete account of the system, and expound the actual teachings of the great explorer of the truth.</p>
                      <div className="user">
                        <Image src="/images/author.png" alt={post.author} width={35} height={35} style={{ borderRadius: '50%' }} />
                        <h5 className="title">{post.author}</h5>
                        <span>Founder at Seative Digital</span>
                      </div>
                    </div>
                  </div>
                  {post.tags && (
                    <div className="post-tags" style={{ marginTop: 25 }}>
                      <ul>
                        <li><a href="#"><i className="fas fa-tag" /> Tags</a></li>
                        {post.tags.map(tag => <li key={tag}><a href="#">{tag}</a></li>)}
                      </ul>
                    </div>
                  )}
                  <div className="post-reader-text pt-50">
                    <div className="row">
                      {relatedPosts[0] && (
                        <div className="col-md-6">
                          <div className="post-reader-prev">
                            <span>PREVIOUS NEWS</span>
                            <h4 className="title"><Link href={`/post/${relatedPosts[0].slug}`}>{relatedPosts[0].title}</Link></h4>
                          </div>
                        </div>
                      )}
                      {relatedPosts[1] && (
                        <div className="col-md-6">
                          <div className="post-reader-prev">
                            <span>NEXT NEWS</span>
                            <h4 className="title"><Link href={`/post/${relatedPosts[1].slug}`}>{relatedPosts[1].title}</Link></h4>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-lg-4">
                <div className="mt-40">
                  <Sidebar />
                </div>
                <div className="trending-right-sidebar mt-30">
                  <div className="trending-social">
                    <div className="section-title">
                      <h3 className="title">Follow us</h3>
                    </div>
                    <ul>
                      <li><a href="#"><i className="fab fa-facebook-f" /><span>34,456</span><p>Fans</p></a></li>
                      <li><a className="item-2" href="#"><i className="fab fa-twitter" /><span>34,456</span><p>Followers</p></a></li>
                      <li><a className="item-3" href="#"><i className="fab fa-youtube" /><span>34,456</span><p>Subscribers</p></a></li>
                    </ul>
                    <ul>
                      <li><a className="item-4" href="#"><i className="fab fa-instagram" /><span>34,456</span><p>Followers</p></a></li>
                      <li><a className="item-5" href="#"><i className="fab fa-vimeo-v" /><span>34,456</span><p>Followers</p></a></li>
                      <li><a className="item-6" href="#"><i className="fab fa-maxcdn" /><span>34,456</span><p>Fans</p></a></li>
                    </ul>
                  </div>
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
