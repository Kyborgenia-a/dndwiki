import { FileText, FolderOpen, MessageSquare, MessagesSquare } from 'lucide-react'
import type { CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import { dashboardApi } from '../api/forum'
import { useAuth } from '../auth/useAuth'
import { Spinner } from '../components/Spinner'
import { ErrorState } from '../components/StateMessages'
import { Avatar } from '../components/UserBadges'
import { useApiData } from '../hooks/useApiData'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { excerpt, formatDate, formatDateTime, pluralize } from '../utils/format'
import { displayAuthorName } from '../utils/systemAuthor'

export function DashboardPage() {
  useDocumentTitle('Panelė')
  const { user } = useAuth()
  const dashboard = useApiData((signal) => dashboardApi.get(signal), [])

  if (dashboard.error) {
    return <ErrorState error={dashboard.error} onRetry={dashboard.reload} />
  }
  if (dashboard.data === null) {
    return <Spinner />
  }

  const { totals, categories, mostDiscussedPosts, latestComments } = dashboard.data
  const maxPosts = Math.max(1, ...categories.map((category) => category.postCount))
  const stats = [
    { label: 'Kategorijos', value: totals.categories, icon: FolderOpen },
    { label: 'Įrašai', value: totals.posts, icon: FileText },
    { label: 'Komentarai', value: totals.comments, icon: MessageSquare },
  ]

  return (
    <>
      <h1 className="page-title">Sveiki, {user?.userName}!</h1>
      <p className="page-lead">Kas vyksta forume šiuo metu.</p>

      <div className="stat-grid">
        {stats.map(({ label, value, icon: Icon }, index) => (
          <div key={label} className="card stat list-enter" style={{ '--i': index } as CSSProperties}>
            <Icon size={28} aria-hidden="true" className="stat__icon" />
            <span className="stat__value">{value}</span>
            <span className="stat__label">{label}</span>
          </div>
        ))}
      </div>

      <div className="dashboard-grid">
        <section className="card panel" aria-labelledby="activity-title">
          <h2 id="activity-title" className="panel__title">Kategorijų aktyvumas</h2>
          <ul className="activity-list">
            {categories.map((category) => (
              <li key={category.id}>
                <div className="activity-list__head">
                  <Link to={`/categories/${category.id}`}>{category.name}</Link>
                  <span>
                    {pluralize(category.postCount, 'įrašas', 'įrašai', 'įrašų')} ·{' '}
                    {pluralize(category.commentCount, 'komentaras', 'komentarai', 'komentarų')}
                  </span>
                </div>
                <div className="meter" aria-hidden="true">
                  <span className="meter__fill" style={{ width: `${(category.postCount / maxPosts) * 100}%` }} />
                </div>
                {category.latestPostAt && <small>Paskutinis įrašas {formatDate(category.latestPostAt)}</small>}
              </li>
            ))}
          </ul>
        </section>

        <section className="card panel" aria-labelledby="discussed-title">
          <h2 id="discussed-title" className="panel__title">
            <MessagesSquare size={20} aria-hidden="true" /> Komentuojamiausi įrašai
          </h2>
          <ol className="ranked-list">
            {mostDiscussedPosts.map((post) => (
              <li key={post.id}>
                <Link to={`/categories/${post.categoryId}/posts/${post.id}`}>{post.title}</Link>
                <small>
                  {post.categoryName} · {displayAuthorName(post.authorName)} · {pluralize(post.commentCount, 'komentaras', 'komentarai', 'komentarų')}
                </small>
              </li>
            ))}
          </ol>
        </section>

        <section className="card panel panel--wide" aria-labelledby="latest-title">
          <h2 id="latest-title" className="panel__title">
            <MessageSquare size={20} aria-hidden="true" /> Naujausi komentarai
          </h2>
          <ul className="feed">
            {latestComments.map((comment) => (
              <li key={comment.id} className="feed__item">
                <Avatar name={comment.authorName} size="small" />
                <div>
                  <p>
                    <strong>{comment.authorName}</strong> įraše{' '}
                    <Link to={`/categories/${comment.categoryId}/posts/${comment.postId}`}>{comment.postTitle}</Link>
                  </p>
                  <p className="feed__text">„{excerpt(comment.content, 140)}“</p>
                  <small>
                    {comment.categoryName} · {formatDateTime(comment.createdAt)}
                  </small>
                </div>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </>
  )
}
