import { useState } from 'react'
import logo from '../assets/logo.png'
import { NAV, INSCRICOES_ABERTAS } from '../config.js'

export default function Header() {
  const [open, setOpen] = useState(false)
  return (
    <header className="header">
      <div className="container header__inner">
        <a href="#" aria-label="Enactus UFRA">
          <img className="header__logo" src={logo} alt="Enactus UFRA PA" />
        </a>
        <button className="header__toggle" aria-label="Abrir menu" aria-expanded={open} onClick={() => setOpen(!open)}>
          <span /><span /><span />
        </button>
        <nav className={`nav ${open ? 'nav--open' : ''}`}>
          {NAV.map((i) => (
            <a key={i.label} href={i.href} onClick={() => setOpen(false)}>{i.label}</a>
          ))}
          <span className="nav__lang" title="Idioma">BR</span>
          {INSCRICOES_ABERTAS && <a className="btn" href="#">Fazer Parte</a>}
        </nav>
      </div>
    </header>
  )
}
