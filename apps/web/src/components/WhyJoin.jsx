import hero from '../assets/hero.jpg'

const ITEMS = [
  'Liderança e gestão de projetos sociais reais',
  'Habilidades de empreendedorismo e inovação',
  'Rede de contatos com empresas e profissionais',
  'Experiência prática na sua área de formação',
  'Participação em competições nacionais e internacionais',
  'Impacto real em comunidades amazônidas',
]

export default function WhyJoin() {
  return (
    <section className="section container why">
      <div>
        <p className="eyebrow">Por que se juntar?</p>
        <h2>O que você vai desenvolver</h2>
        <ul className="checks">
          {ITEMS.map((t) => <li key={t}>{t}</li>)}
        </ul>
      </div>
      <img className="why__img" src={hero} alt="Membros da Enactus UFRA trabalhando em equipe" />
    </section>
  )
}
