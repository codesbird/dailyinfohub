import Link from 'next/link'
import Image from 'next/image'
import { Post } from '@/lib/types'

interface Props {
  post: Post
  variant?: 'default' | 'small' | 'horizontal'
}

export default function PostCard({ post, variant = 'default' }: Props) {
  if (variant === 'horizontal') {
    return (
      <div className="single__post d-flex align-items-center">
        <div className="post-thumb">
          <Image src={post.image} alt={post.title} width={90} height={70} style={{ objectFit: 'cover', width: 90, height: 70 }} />
        </div>
        <div className="post-content">
          <h4 className="title"><Link href={`/post/${post.slug}`}>{post.title}</Link></h4>
          <p>{post.excerpt?.slice(0, 60)}…</p>
        </div>
      </div>
    )
  }

  if (variant === 'small') {
    return (
      <div className="gallery_item">
        <div className="gallery_item_thumb">
          <Image src={post.image} alt={post.title} width={80} height={65} style={{ objectFit: 'cover', width: '100%', height: '100%' }} />
        </div>
        <div className="gallery_item_content">
          <div className="post-meta">
            <div className="meta-categories"><Link href={`/${post.category.toLowerCase()}`}>{post.category.toUpperCase()}</Link></div>
            <div className="meta-date"><span>{post.date}</span></div>
          </div>
          <h4 className="title"><Link href={`/post/${post.slug}`}>{post.title}</Link></h4>
        </div>
      </div>
    )
  }

  return (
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
  )
}
