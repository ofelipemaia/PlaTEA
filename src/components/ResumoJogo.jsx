import { IconeLinkExterno } from './Icones'
import { ehValorPadrao } from '../utils/filtros'
import { urlPublica } from '../utils/urlPublica'
import { listaOuNaoInformado, semPadrao, temLink } from '../utils/formatarJogo'

function CapaJogo({ jogo }) {
  const galeria = jogo.galeria ?? []

  const imagens = [
    jogo.imagem ? { src: jogo.imagem, alt: `Capa do jogo ${jogo.titulo}` } : null,
    galeria[0] ?? null,
    galeria[1] ?? null,
    galeria[2] ?? null,
  ]

  return (
    <div className="cover-gallery" role="group" aria-label={`Imagens do jogo ${jogo.titulo}`}>
      {imagens.map((imagem, i) => {
        const classe = i === 0 ? 'cover-main' : 'cover-thumb'

        return imagem ? (
          <img key={i} className={classe} src={urlPublica(imagem.src)} alt={imagem.alt} />
        ) : (
          <div key={i} className={`${classe} cover-placeholder`}>
            {i === 0 ? 'Capa do jogo não disponível' : 'Sem imagem'}
          </div>
        )
      })}
    </div>
  )
}

// mostrarAcesso: false esconde o bloco "Acesso ao Jogo" (usado no overlay).
export default function ResumoJogo({
  jogo,
  TituloTag = 'h1',
  idTitulo,
  mostrarAcesso = true,
}) {
  const faixas = semPadrao(jogo.faixasEtarias)
  const idadeConhecida = !ehValorPadrao(jogo.idade)
  const faixaEtaria =
    faixas.length > 0
      ? faixas.join(', ') + (idadeConhecida ? ` (${jogo.idade})` : '')
      : idadeConhecida
        ? jogo.idade
        : 'Não informado'

  const totalRecursos = jogo.recursosAcessibilidade.length

  return (
    <div className="game-overview">
      <CapaJogo jogo={jogo} />

      <article className="game-card">
        <div className="game-header">
          <TituloTag id={idTitulo}>{jogo.titulo}</TituloTag>

          <div className="byline">
            <span className="year-badge">{jogo.ano}</span>
            <span>{jogo.autores.join('; ')}</span>
          </div>

          <p className="game-summary">{jogo.descricao}</p>
        </div>

        <dl className="game-facts">
          <div>
            <dt>Plataformas</dt>
            <dd>{listaOuNaoInformado(jogo.plataformas)}</dd>
          </div>
          <div>
            <dt>Faixa etária</dt>
            <dd>{faixaEtaria}</dd>
          </div>
          <div>
            <dt>Nível educacional</dt>
            <dd>{listaOuNaoInformado(jogo.nivelEducacional)}</dd>
          </div>
          <div>
            <dt>Recursos de acessibilidade</dt>
            <dd>
              {totalRecursos} {totalRecursos === 1 ? 'recurso descrito' : 'recursos descritos'}
            </dd>
          </div>
        </dl>

        {mostrarAcesso && (
          <div className="access-block">
            <h2>Acesso ao Jogo</h2>

            <div className="action-row">
              {temLink(jogo.linkAcesso) ? (
                <a
                  className="primary-action"
                  href={jogo.linkAcesso}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Acessar Jogo
                  <IconeLinkExterno />
                </a>
              ) : (
                <span className="primary-action is-disabled" aria-disabled="true">
                  Acesso indisponível
                </span>
              )}

              {temLink(jogo.linkArtigo) && (
                <a
                  className="secondary-action"
                  href={jogo.linkArtigo}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Ler artigo científico
                  <IconeLinkExterno />
                </a>
              )}
            </div>

            {!temLink(jogo.linkAcesso) && <p className="access-note">{jogo.linkAcesso}</p>}
          </div>
        )}
      </article>
    </div>
  )
}