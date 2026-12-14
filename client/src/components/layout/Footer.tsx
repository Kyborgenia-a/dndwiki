import { BookOpen, FileJson, ScrollText, Swords } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { RulesModal } from '../RulesModal'

export function Footer() {
  const [isRulesOpen, setIsRulesOpen] = useState(false)

  return (
    <footer className="site-footer">
      <div className="site-footer__inner container">
        <section className="site-footer__column">
          <h2 className="site-footer__title">
            <Swords size={18} aria-hidden="true" /> D&amp;D Forumas
          </h2>
          <p>Bendruomenė žaidėjams ir žaidimų vedėjams: klasės, rasės, burtai, homebrew kūryba ir patarimai prie stalo.</p>
        </section>

        <section className="site-footer__column">
          <h2 className="site-footer__title">Naršyti</h2>
          <ul className="site-footer__links">
            <li>
              <Link to="/">Kategorijos</Link>
            </li>
            <li>
              <Link to="/dashboard">Forumo panelė</Link>
            </li>
            <li>
              <Link to="/register">Prisijunk prie bendruomenės</Link>
            </li>
          </ul>
        </section>

        <section className="site-footer__column">
          <h2 className="site-footer__title">Informacija</h2>
          <ul className="site-footer__links">
            <li>
              <button type="button" className="footer-link-button" onClick={() => setIsRulesOpen(true)}>
                <ScrollText size={16} aria-hidden="true" /> Forumo taisyklės
              </button>
            </li>
            <li>
              <a href="/openapi/v1.json" target="_blank" rel="noreferrer">
                <FileJson size={16} aria-hidden="true" /> API specifikacija
              </a>
            </li>
            <li>
              <a href="https://www.dndbeyond.com/srd" target="_blank" rel="noreferrer">
                <BookOpen size={16} aria-hidden="true" /> D&amp;D taisyklių santrauka (SRD)
              </a>
            </li>
          </ul>
        </section>
      </div>
      <p className="site-footer__bottom site-footer__attribution">
        Oficiali informacija pagal{' '}
        <a href="https://www.dndbeyond.com/srd" target="_blank" rel="noreferrer">
          System Reference Document 5.2.1
        </a>{' '}
        (Wizards of the Coast), licencija{' '}
        <a href="https://creativecommons.org/licenses/by/4.0/legalcode" target="_blank" rel="noreferrer">
          CC-BY-4.0
        </a>
        .
      </p>
      <p className="site-footer__bottom">© {new Date().getFullYear()} D&amp;D Forumas · Saityno taikomųjų programų projektavimas</p>
      {isRulesOpen && <RulesModal onClose={() => setIsRulesOpen(false)} />}
    </footer>
  )
}
