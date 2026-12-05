import { Link } from 'react-router'
import conteudosApoio from '../data/conteudosApoio'

export default function ConteudosApoio({ mostrarCabecalho = false }) {
  return (
    <section
      id="apoio"
      className="section"
      aria-labelledby={mostrarCabecalho ? 'titulo-apoio' : undefined}
      aria-label={mostrarCabecalho ? undefined : 'Conteúdos de apoio'}
    >
      {mostrarCabecalho && (
        <div className="section-heading">
          <h2 id="titulo-apoio">Conteúdos de apoio em destaque</h2>
          <Link className="text-button" to="/conteudo-apoio">
            Ver todos
          </Link>
        </div>
      )}

      <div className="card-grid">
        {conteudosApoio.map((item) => (
          <article key={item.id} className="card support-card">
            <div className="card-meta">
              <span className="badge">Artigo</span>
              <time dateTime={String(item.ano)}>{item.ano}</time>
            </div>

            <h3>
              <Link to={`/conteudos/${item.id}`}>{item.titulo}</Link>
            </h3>

            <p>{item.descricao}</p>

            <Link className="text-button" to={`/conteudos/${item.id}`}>
              Abrir
            </Link>
          </article>
        ))}
      </div>
    </section>
  )
}
