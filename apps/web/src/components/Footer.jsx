import logo from '../assets/logo.png'
import { CONTATO } from '../config.js'

const PATHS = {
  facebook: 'M14 8V6.5c0-.7.3-1 1-1h2V2h-3c-3 0-4.5 1.8-4.5 4.5V8H7v3.5h2.5V22H14V11.5h2.8L17.5 8H14z',
  instagram: 'M7 2h10a5 5 0 015 5v10a5 5 0 01-5 5H7a5 5 0 01-5-5V7a5 5 0 015-5zm5 5.5A4.5 4.5 0 1016.5 12 4.5 4.5 0 0012 7.5zm0 2A2.5 2.5 0 1114.5 12 2.5 2.5 0 0112 9.5zM17.2 5.8a1.1 1.1 0 101.1 1.1 1.1 1.1 0 00-1.1-1.1z',
  linkedin: 'M4.5 9h3v11h-3V9zm1.5-5a1.75 1.75 0 110 3.5A1.75 1.75 0 016 4zM10 9h2.9v1.5c.5-.9 1.6-1.8 3.3-1.8 3.2 0 3.8 2.1 3.8 4.9V20h-3v-5.7c0-1.4 0-3.1-1.9-3.1s-2.1 1.5-2.1 3V20h-3V9z',
}
const COLORS = { facebook: '#0866ff', instagram: '#e1306c', linkedin: '#0a66c2' }
const LINKS = ['Home', 'Quem Somos', 'Projetos', 'Impacto', 'Notícias', 'Faça Parte']

export default function Footer() {
  return (
    <footer className="footer" id="contato">
      <div className="container footer__grid">
        <div className="footer__brand">
          <img src={logo} alt="Enactus UFRA PA" />
          <p>Unindo a força da Amazônia e o orgulho do Pará aos Objetivos de Desenvolvimento Sustentável, transformando nossa identidade regional em impacto e propósito global.</p>
          <div className="social">
            {Object.entries(CONTATO.redes).map(([nome, href]) => (
              <a key={nome} href={href} aria-label={nome} style={{ background: COLORS[nome] }}>
                <svg viewBox="0 0 24 24" width="14" height="14" fill="#fff" aria-hidden="true"><path d={PATHS[nome]} /></svg>
              </a>
            ))}
          </div>
        </div>
        <div>
          <h4>Navegação</h4>
          <ul>{LINKS.map((l) => <li key={l}><a href="#">{l}</a></li>)}</ul>
        </div>
        <div>
          <h4>Fale conosco</h4>
          <a className="footer__mail" href={`mailto:${CONTATO.email}`}>{CONTATO.email}</a>
          <a className="footer__form" href="#contato">Formulário de contato →</a>
        </div>
        <div>
          <h4>Endereço</h4>
          <address>{CONTATO.endereco.map((l) => <span key={l}>{l}</span>)}</address>
          <p className="footer__ufra">Universidade Federal Rural da Amazônia</p>
        </div>
      </div>
    </footer>
  )
}
