import { CalendarDays } from 'lucide-react'
import type { CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import type { Post } from '../../api/types'
import { Avatar } from '../../components/UserBadges'
import { excerpt, formatDate } from '../../utils/format'

interface PostCardProps {
  post: Post
  index: number
}

export function PostCard({ post, index }: PostCardProps) {
  return (
    <article className="card post-card list-enter" style={{ '--i': index } as CSSProperties}>
      <h3 className="post-card__title">
        <Link to={`/categories/${post.categoryId}/posts/${post.id}`}>{post.title}</Link>
      </h3>
      <p className="post-card__text">{excerpt(post.content, 180)}</p>
      <footer className="post-card__meta">
        <span className="author">
          <Avatar name={post.authorName} size="small" /> {post.authorName}
        </span>
        <span>
          <CalendarDays size={14} aria-hidden="true" /> {formatDate(post.createdAt)}
        </span>
      </footer>
    </article>
  )
}
