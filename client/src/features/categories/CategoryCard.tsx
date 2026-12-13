import { CalendarDays, ChevronRight } from 'lucide-react'
import type { CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import type { Category } from '../../api/types'
import { categoryImage } from '../../utils/categoryImages'
import { excerpt, formatDate } from '../../utils/format'

interface CategoryCardProps {
  category: Category
  index: number
}

export function CategoryCard({ category, index }: CategoryCardProps) {
  return (
    <article className="card category-card list-enter" style={{ '--i': index } as CSSProperties}>
      <Link to={`/categories/${category.id}`} className="category-card__link">
        <div className="category-card__media">
          <img src={categoryImage(category.name)} alt="" loading="lazy" />
        </div>
        <div className="category-card__body">
          <h3 className="category-card__title">{category.name}</h3>
          <p className="category-card__text">{excerpt(category.description, 120)}</p>
          <div className="category-card__meta">
            <span>
              <CalendarDays size={14} aria-hidden="true" /> {formatDate(category.createdAt)}
            </span>
            <span className="category-card__more">
              Atidaryti <ChevronRight size={16} aria-hidden="true" />
            </span>
          </div>
        </div>
      </Link>
    </article>
  )
}
