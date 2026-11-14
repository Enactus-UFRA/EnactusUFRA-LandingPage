const DIRETORIAS = [
  ['Administrativo', 'Defina o rumo da organização e tome decisões estratégicas.'],
  ['Financeiro', 'Gerencie recursos e desenvolva habilidades financeiras.'],
  ['Projetos', 'Desenvolva e gerencie projetos de impacto social.'],
  ['Marketing & Comunicação', 'Crie conteúdo e gerencie as redes sociais da organização.'],
  ['Recursos Humanos', 'Cuide do bem-estar e desenvolvimento dos membros.'],
]

export default function Committees() {
  return (
    <section className="section container committees">
      <p className="eyebrow center">Diretorias</p>
      <h2 className="center">Saiba com o que trabalhamos</h2>
      <div className="committees__grid">
        {DIRETORIAS.map(([titulo, texto]) => (
          <article key={titulo}>
            <h3>{titulo}</h3>
            <p>{texto}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
