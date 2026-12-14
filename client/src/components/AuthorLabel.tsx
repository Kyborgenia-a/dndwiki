import { BookOpen } from 'lucide-react'
import { isSystemAuthor, SYSTEM_AUTHOR_LABEL } from '../utils/systemAuthor'
import { Avatar } from './UserBadges'

export function AuthorLabel({ name, size = 'medium' }: { name: string; size?: 'small' | 'medium' }) {
  if (isSystemAuthor(name)) {
    return (
      <span className="author author--system" title="Sisteminė informacija, ne naudotojo įrašas">
        <span className={`avatar avatar--${size} avatar--system`} aria-hidden="true">
          <BookOpen size={size === 'small' ? 14 : 18} />
        </span>
        {SYSTEM_AUTHOR_LABEL}
      </span>
    )
  }

  return (
    <span className="author">
      <Avatar name={name} size={size} /> {name}
    </span>
  )
}
