import { Home } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useDocumentTitle } from '../hooks/useDocumentTitle'

export function NotFoundPage() {
  useDocumentTitle('Puslapis nerastas')
  return (
    <section className="not-found">
      <img src="/images/empty-scroll.svg" alt="" className="not-found__image" />
      <p className="not-found__code">404</p>
      <h1 className="page-title">Šis kelias veda į tuščią požemį</h1>
      <p className="page-lead">Puslapis neegzistuoja arba buvo ištrintas.</p>
      <Link to="/" className="button button--primary">
        <Home size={18} aria-hidden="true" /> Grįžti į pradžią
      </Link>
    </section>
  )
}
