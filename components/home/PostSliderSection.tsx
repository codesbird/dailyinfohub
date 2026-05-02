'use client'
import Slider from 'react-slick'
import Link from 'next/link'
import Image from 'next/image'
import { posts } from '@/lib/data'

export default function PostSliderSection() {
  const settings = {
    dots: false, arrows: true, infinite: true, speed: 500,
    slidesToShow: 3, slidesToScroll: 1, autoplay: true, autoplaySpeed: 3000,
    prevArrow: <span className="prev"><i className="fal fa-angle-left" /></span>,
    nextArrow: <span className="next"><i className="fal fa-angle-right" /></span>,
    responsive: [
      { breakpoint: 992, settings: { slidesToShow: 2 } },
      { breakpoint: 576, settings: { slidesToShow: 1 } },
    ],
  }

  return (
    <section className="post-area">
      <div className="container">
        <div style={{ position: 'relative' }}>
          <Slider {...settings} className="post-slider">
            {posts.map(post => (
              <div key={post.id}>
                <div className="single__post d-flex align-items-center">
                  <div className="post-thumb">
                    <Image src={post.image} alt={post.title} width={90} height={70} style={{ objectFit: 'cover', width: 90, height: 70 }} />
                  </div>
                  <div className="post-content">
                    <h4 className="title"><Link href={`/post/${post.slug}`}>{post.title}</Link></h4>
                    <p>{post.excerpt?.slice(0, 55)}…</p>
                  </div>
                </div>
              </div>
            ))}
          </Slider>
        </div>
      </div>
    </section>
  )
}
