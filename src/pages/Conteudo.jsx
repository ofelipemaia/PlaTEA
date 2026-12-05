import { useEffect } from 'react'
import { Link, useParams } from 'react-router'
import conteudosApoio from '../data/conteudosApoio'
import { IconeLinkExterno, IconeSeta } from '../components/Icones'

const temLink = (valor) => /^https?:\/\//.test(valor ?? '')

function ConteudoNaoEncontrado({ id }) {
  return (
    <div className="pagina-jogo pagina-conteudo">
      <h1>Conteúdo não encontrado</h1>
      <p>Não encontramos nenhum conteúdo com o código “{id}”.</p>
      <Link to="/">Voltar para o início</Link>
    </div>
  )
}

function DetalhesConteudo({ conteudo }) {
  useEffect(() => {
    const tituloAnterior = document.title
    document.title = `${conteudo.titulo} | PlaTEA+`
    return () => {
      document.title = tituloAnterior
    }
  }, [conteudo.titulo])

  const autores = (conteudo.autores ?? []).filter(Boolean)

  // Usa o resumo; se o conteúdo ainda não tiver, mostra a descrição do card.
  // Parágrafos separados por uma linha em branco ("\n\n").
  const resumo = conteudo.resumo ?? conteudo.descricao ?? ''
  const paragrafos = resumo.split(/\n{2,}/).filter(Boolean)

  const linkOriginal = conteudo.linkOriginal ?? conteudo.url

  return (
    <div className="pagina-jogo pagina-conteudo">
      <nav className="breadcrumbs" aria-label="Caminho de navegação">
        <span className="breadcrumb-step">
          <Link to="/">Início</Link>
          <IconeSeta />
        </span>
        <span className="breadcrumb-step">
          <Link to="/conteudo-apoio">Conteúdos de apoio</Link>
          <IconeSeta />
        </span>
        <span aria-current="page">{conteudo.titulo}</span>
      </nav>

      <article className="conteudo-card">
        <header className="conteudo-header">
          <h1>{conteudo.titulo}</h1>

          {autores.length > 0 && (
            <p className="conteudo-autores">
              <span className="conteudo-rotulo">Autores</span>
              {autores.join('; ')}
            </p>
          )}
        </header>

        <section className="conteudo-resumo" aria-labelledby="titulo-resumo">
          <h2 id="titulo-resumo">Resumo</h2>
          {paragrafos.length > 0 ? (
            paragrafos.map((texto, i) => (
              <p key={i} className="body-text">
                {texto}
              </p>
            ))
          ) : (
            <p className="muted-text">Resumo não informado.</p>
          )}
        </section>

        <div className="conteudo-acoes">
          {temLink(linkOriginal) ? (
            <a
              className="conteudo-acao"
              href={linkOriginal}
              target="_blank"
              rel="noopener noreferrer"
            >
              Acessar fonte original
              <IconeLinkExterno />
            </a>
          ) : (
            <span className="conteudo-acao is-disabled" aria-disabled="true">
              Fonte original indisponível
            </span>
          )}
        </div>
      </article>
    </div>
  )
}

export default function Conteudo() {
  const { id } = useParams()
  const conteudo = conteudosApoio.find((c) => String(c.id) === id)

  if (!conteudo) return <ConteudoNaoEncontrado id={id} />

  return <DetalhesConteudo key={conteudo.id} conteudo={conteudo} />
}